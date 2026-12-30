# CM포켓

IOS와 Android 환경에서 현장 사진·영상에 보드판을 합성하고, DXF·DWG 도면을 측정하고, 건설사업관리자(CM/감리) 관련 법령을 검색하는 오프라인 웹앱입니다.
[GitHub Pages](https://gugyun.github.io/cm-pocket/)에서 처음 열 때 오프라인 준비 완료 안내가 나올 때까지 인터넷 연결을 유지합니다.

## 개발

Node.js 24.22.1과 pnpm 11.2.0을 사용합니다. 저장소 루트에서 실행합니다.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

개발 서버는 기본적으로 http://localhost:3000 에서 실행됩니다. 개발 중에는 서비스 워커를 등록하지 않습니다.
React 19, TypeScript, TanStack Start·Router·Query, Vite 8, Tailwind CSS 4, Serwist로 구성되어 있습니다.
서버나 데이터베이스 연결 없이 브라우저에서 동작합니다. GitHub Pages에서 동작하도록 TDS Mobile 없이 React와 CSS로 화면을 구현했습니다. Inter, Pretendard 글꼴과 Phosphor 아이콘은 앱과 함께 저장됩니다.

1024px 이상에서는 왼쪽 메뉴를 접거나 경계선을 드래그해 너비를 바꿀 수 있습니다. 설정은 이 기기에 저장됩니다. 작은 화면에서는 하단 탭으로 이동합니다.

| 명령               | 동작                                                           |
| ------------------ | -------------------------------------------------------------- |
| `pnpm fmt`         | Oxfmt로 소스 정리                                              |
| `pnpm check:ci`    | 포맷, Oxlint, 타입 검사                                        |
| `pnpm check`       | Oxlint, 타입, Knip 검사                                        |
| `pnpm build`       | 정적 파일과 오프라인 캐시 목록을 `apps/web/dist/client`에 생성 |
| `pnpm preview`     | 빌드 후 로컬 미리보기                                          |
| `pnpm build:pages` | 빌드 후 GitHub Pages용 파일을 저장소 루트에 동기화             |

## 코드 구조

- `apps/web/src/app`에 TanStack 파일 라우트와 화면별 React 컴포넌트가 있습니다. 기존 링크 `#board`, `#cad`, `#handbook`을 지원하며 탭 이동 중 열린 파일과 입력 상태를 유지합니다.
- `apps/web/src/lib`에 보드 그리기, 미디어 변환, 핵심 정리와 법령 검색 로직이 있습니다.
- `apps/web/src/sw.ts`와 `apps/web/scripts/build-service-worker.mjs`가 앱, 법령, DWG 해석기까지 미리 저장합니다. 캐시 목록과 각 파일의 리비전은 빌드 시 생성됩니다.
- `apps/web/src/lib/wall3d`가 3D 배근 화면의 해석과 표시를 담당합니다. 여러 층 구조평면도와 벽체·기둥·보·기초일람표(PDF·DWG)를 기기 안에서 읽어 부호, 윤곽, 배근을 맞추고 Three.js로 그립니다. 읽은 결과는 IndexedDB `gamri-wall3d-v1`에 저장하며 어디에도 전송하지 않습니다.
- 루트의 `cad.js`는 DXF 해석과 도면 표시·측정을 담당하는 JavaScript 모듈입니다. 이 파일과 `dwg/`, `laws.json`, 아이콘, 매니페스트를 수정한 경우 개발 서버를 다시 시작합니다.
- 현장명, 공종, 보드 모양, 빠른 선택 목록에는 기존 저장 키 `gamri-board-v1`, `gamri-quick-v1`을 사용합니다. 작업 중인 미디어와 측정 기록은 페이지를 닫으면 사라집니다.

## 정적 배포

GitHub Pages는 `main` 브랜치 루트에서 `/cm-pocket/` 경로로 서비스합니다.
소스나 데이터가 바뀌면 `pnpm build:pages`를 실행하고 루트의 `index.html`, `sw.js`, `assets/` 변경 사항도 함께 커밋합니다.
이 파일들은 빌드 결과물입니다. 화면은 `apps/web/src`에서 수정합니다.
다른 정적 호스팅의 루트 경로에 배포할 때는 `PUBLIC_BASE=/ pnpm build` 후 `apps/web/dist/client`만 사용합니다.

배포 전 온라인에서 한 번 열고 오프라인 준비가 완료되면 네트워크를 끈 뒤 새로고침합니다.
보드판 사진 저장, 도면 열기, 핸드북의 법령 원문 검색을 확인합니다. 아이폰에서는 사진 앱 저장과 영상의 음성도 확인합니다.

## 데이터와 라이브러리

- DWG 해석은 @mlightcad/libredwg-web 0.9.10 (GPL-3.0)을 사용합니다. [고지문](dwg/NOTICE.txt)을 참고하세요.
- PDF 해석은 pdf.js(Apache-2.0), 3D 표시는 Three.js(MIT)를 사용합니다. 고지문은 `assets/licenses.txt`에 있습니다.
- 현장 도면과 일람표는 저장소에 올리지 않습니다.
- 법령 데이터는 legalize-kr/legalize-kr, legalize-kr/admrule-kr의 국가법령정보센터 수집본입니다.
  관련 조문은 기기에서 키워드로 찾습니다. 수록 기준일은 `laws.json`의 `built` 값과 핸드북에서 확인할 수 있습니다.
