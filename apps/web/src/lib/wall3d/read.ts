import { readBasePlans } from '~/lib/wall3d/base-plan';
import { parseBases } from '~/lib/wall3d/base-schedule';
import { parseBeams } from '~/lib/wall3d/beams';
import { parseColumns } from '~/lib/wall3d/columns';
import { readPlans } from '~/lib/wall3d/plan';
import { parseSchedule } from '~/lib/wall3d/schedule';
import type {
  BaseRow,
  BeamRow,
  ColumnRow,
  Plan,
  Row,
  Sheet,
} from '~/lib/wall3d/types';

export interface Reading {
  plans: Plan[];
  rows: Row[];
  columns: ColumnRow[];
  beams: BeamRow[];
  bases: BaseRow[];
  /** 사용자에게 알릴 내용 */
  notes: string[];
}

function readDwg(buffer: ArrayBuffer, name: string): Promise<Sheet> {
  return new Promise((resolve, reject) => {
    const worker = new Worker(new URL('dwg.worker.ts', import.meta.url), {
      type: 'module',
    });
    const base = new URL(import.meta.env.BASE_URL, document.baseURI).href;
    worker.onmessage = ({
      data,
    }: MessageEvent<{ sheet?: Sheet; error?: string }>) => {
      worker.terminate();

      if (data.sheet) {
        resolve(data.sheet);
      } else {
        reject(new Error(data.error));
      }
    };
    worker.onerror = () => {
      worker.terminate();
      reject(new Error('DWG 해석기를 불러오지 못했습니다'));
    };
    worker.postMessage({ base, name, buffer }, [buffer]);
  });
}

/** 파일 종류와 내용을 보고 평면도와 벽체·기둥·보·기초일람표를 스스로 구분해 읽는다 */
export async function readFiles(
  files: File[],
  progress: (text: string) => void,
): Promise<Reading> {
  const result: Reading = {
    plans: [],
    rows: [],
    columns: [],
    beams: [],
    bases: [],
    notes: [],
  };

  for (const file of files) {
    try {
      progress(`${file.name} 읽는 중`);
      let sheets: Sheet[];

      if (/\.dwg$/iu.test(file.name)) {
        sheets = [await readDwg(await file.arrayBuffer(), file.name)];
      } else {
        const { readPdf } = await import('~/lib/wall3d/pdf');
        sheets = await readPdf(file, progress);
      }

      for (const sheet of sheets) {
        const { rows, bad } = parseSchedule(sheet);
        const columns = parseColumns(sheet);
        const beams = parseBeams(sheet);
        const bases = parseBases(sheet);
        const scheduled =
          rows.length +
            columns.rows.length +
            beams.rows.length +
            bases.rows.length >
          0;
        const plans = [...readPlans(sheet, scheduled), ...readBasePlans(sheet)];
        result.rows.push(...rows);
        result.columns.push(...columns.rows);
        result.beams.push(...beams.rows);
        result.bases.push(...bases.rows);
        result.plans.push(...plans);

        if (bad.length) {
          result.notes.push(
            `${sheet.name}: 일람표에서 읽지 못한 줄 ${bad.length}개 (${bad.slice(0, 3).join(', ')})`,
          );
        }

        if (columns.bad.length) {
          result.notes.push(
            `${sheet.name}: 기둥일람표에서 읽지 못한 칸 ${columns.bad.length}개 (${columns.bad.slice(0, 3).join(', ')})`,
          );
        }

        if (bases.bad.length) {
          result.notes.push(
            `${sheet.name}: 기초일람표에서 읽지 못한 칸 ${bases.bad.length}개 (${bases.bad.slice(0, 3).join(', ')})`,
          );
        }

        if (beams.bad.length) {
          result.notes.push(
            `${sheet.name}: 보일람표에서 읽지 못한 칸 ${beams.bad.length}개 (${beams.bad.slice(0, 3).join(', ')})`,
          );
        }

        if (plans.some((p) => !p.scale)) {
          result.notes.push(
            `${sheet.name}: 치수선에서 축척을 구하지 못해 평면도를 뺐습니다`,
          );
          result.plans = result.plans.filter((p) => p.scale);
        }

        if (!scheduled && !plans.length) {
          result.notes.push(
            sheet.labels.length
              ? `${sheet.name}: 벽 부호나 벽체·기둥·보·기초일람표를 찾지 못했습니다`
              : `${sheet.name}: 글자가 없습니다. 스캔본이나 글자를 선으로 바꾼 PDF는 읽을 수 없습니다`,
          );
        }
      }
    } catch (error) {
      result.notes.push(
        `${file.name}: ${error instanceof Error ? error.message : '읽지 못했습니다'}`,
      );
    }
  }

  return result;
}
