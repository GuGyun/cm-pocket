import { BlueprintIcon, FolderOpenIcon } from '@phosphor-icons/react';
import { lazy, Suspense, useEffect, useState } from 'react';

import { Details } from '~/app/components/details';
import { Rebar } from '~/app/components/rebar';
import { Segments } from '~/app/components/segments';

// 3D와 PDF 해석기는 크기가 커서 열 때만 불러온다.
const Wall3d = lazy(async () => {
  const { Wall3d: component } = await import('~/app/components/wall3d');
  return { default: component };
});

// 기존 도면 엔진은 전용 캔버스와 도구 모음만 제어한다.
export function Cad() {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    const url = `${import.meta.env.BASE_URL}cad.js`;

    import(/* @vite-ignore */ new URL(url, document.baseURI).href)
      .then(({ mountCad }: { mountCad: (signal: AbortSignal) => void }) => {
        if (!controller.signal.aborted) {
          mountCad(controller.signal);
        }
      })
      .catch(() => setFailed(true));

    return () => controller.abort();
  }, []);

  const [pane, setPane] = useState('cad');

  return (
    <>
      <Segments
        label="도면 도구"
        id="cadMode"
        value={pane}
        onSelect={setPane}
        options={[
          ['cad', '도면 보기'],
          ['wall3d', '3D 배근'],
          ['rebar', '정착·이음'],
          ['details', '구조일반사항'],
        ]}
      />

      <div className="cadpane" hidden={pane !== 'cad'}>
        {failed && <p role="alert">도면 해석기를 불러오지 못했습니다.</p>}

        <div className="cadbar">
          <label className="btn pri cadopen">
            <input
              id="cadFile"
              type="file"
              accept=".dxf,.dwg,application/dxf,image/vnd.dxf,application/octet-stream"
            />
            <FolderOpenIcon weight="fill" size={20} aria-hidden />
            도면 열기
          </label>

          <div className="cadmeta">
            <b id="cadName">DWG · DXF</b>
            <span id="cadSt">기기에 저장된 도면을 열 수 있어요</span>
          </div>
        </div>

        <div className="cadwrap">
          <canvas id="cadCv" aria-label="도면" />

          <div className="cadempty" id="cadEmpty">
            <BlueprintIcon size={52} weight="duotone" aria-hidden />
            <b>도면을 열어 주세요</b>두 점을 선택하면 거리를 잴 수 있어요.
            <br />두 손가락이나 마우스로 확대하고 이동해 보세요.
          </div>

          <div className="cadtools" id="cadTools" hidden>
            <button type="button" id="cadMeasure" aria-pressed="true">
              측정
            </button>
            <button type="button" id="cadDraw" aria-pressed="false">
              선
            </button>
            <button type="button" id="cadSelect" aria-pressed="false">
              선택
            </button>
            <button type="button" id="cadSnap" aria-pressed="true">
              스냅
            </button>
            <button type="button" id="cadOrtho" aria-pressed="false">
              직교
            </button>
            <button type="button" id="cadFit">
              전체
            </button>
            <button type="button" id="cadClear">
              지우기
            </button>
          </div>

          <div className="cadline" id="cadLine" hidden>
            <button
              type="button"
              id="cadWhite"
              className="swatch"
              aria-label="흰색 선"
              aria-pressed="true"
            />
            <button
              type="button"
              id="cadRed"
              className="swatch red"
              aria-label="빨간색 선"
              aria-pressed="false"
            />

            <form id="cadLineEdit" hidden>
              <label>
                <input
                  id="cadLineLen"
                  aria-label="선 길이"
                  inputMode="decimal"
                  autoComplete="off"
                />
                <span id="cadLineUnit" />
              </label>
              <button type="submit">적용</button>
            </form>
            <button type="button" id="cadLineDel" hidden>
              삭제
            </button>
          </div>

          <div className="cadres" id="cadRes" />
        </div>
      </div>

      {pane === 'wall3d' && (
        <Suspense fallback={<p className="foot">3D 배근을 불러오는 중…</p>}>
          <Wall3d />
        </Suspense>
      )}
      {pane === 'rebar' && <Rebar />}
      {pane === 'details' && <Details />}
    </>
  );
}
