import type { Params } from '~/lib/wall3d/layout';
import type {
  BaseRow,
  BeamRow,
  ColumnRow,
  Plan,
  Row,
} from '~/lib/wall3d/types';

/** 읽어 둔 도면. 이 기기에만 저장하며 현장에서 다시 읽지 않고 연다 */
export interface Project {
  plans: Plan[];
  rows: Row[];
  columns: ColumnRow[];
  beams: BeamRow[];
  bases: BaseRow[];
  floor: number;
  params: Params;
}

const NAME = 'gamri-wall3d-v1';
const STORE = 'project';

function open(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(NAME, 1);
    request.onupgradeneeded = () => request.result.createObjectStore(STORE);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function run<T>(
  mode: IDBTransactionMode,
  action: (store: IDBObjectStore) => IDBRequest<T>,
): Promise<T> {
  const db = await open();

  try {
    return await new Promise<T>((resolve, reject) => {
      const request = action(db.transaction(STORE, mode).objectStore(STORE));
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  } finally {
    db.close();
  }
}

/** 예전에 저장한 도면에는 기둥·보·기초 자료와 그 피복이 없다 */
type Saved = Omit<Project, 'columns' | 'beams' | 'bases' | 'params'> & {
  columns?: ColumnRow[];
  beams?: BeamRow[];
  bases?: BaseRow[];
  params: Partial<Params>;
};

export const loadProject = () =>
  run<Saved | undefined>('readonly', (s) => s.get('last'));

export const saveProject = (project: Project) =>
  run('readwrite', (s) => s.put(project, 'last'));

export const clearProject = () => run('readwrite', (s) => s.delete('last'));
