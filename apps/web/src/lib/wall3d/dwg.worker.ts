import { type DwgData, readDwgData } from '~/lib/wall3d/dwg';

// 큰 DWG를 해석하는 동안 화면이 멈추지 않도록 따로 돌린다
interface Library {
  Dwg_File_Type: { DWG: number };
  LibreDwg: {
    create: (wasm: string) => Promise<{
      dwg_read_data: (data: Uint8Array, type: number) => unknown;
      convert: (dwg: unknown) => DwgData;
    }>;
  };
}

self.addEventListener(
  'message',
  async ({
    data,
  }: MessageEvent<{ base: string; name: string; buffer: ArrayBuffer }>) => {
    try {
      const lib = (await import(
        /* @vite-ignore */ new URL('dwg/dist/libredwg-web.js', data.base).href
      )) as Library;
      const reader = await lib.LibreDwg.create(
        new URL('dwg/wasm', data.base).href,
      );
      const dwg = reader.dwg_read_data(
        new Uint8Array(data.buffer),
        lib.Dwg_File_Type.DWG,
      );

      if (!dwg) {
        throw new Error('DWG 파일을 해석하지 못했습니다');
      }

      self.postMessage({ sheet: readDwgData(reader.convert(dwg), data.name) });
    } catch (error) {
      self.postMessage({ error: String(error) });
    }
  },
);
