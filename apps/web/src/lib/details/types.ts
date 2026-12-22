// 부재별 배근 도식. 현장 구조일반사항의 기준을 참고해 직접 그린 그림이며 원본 그림은 쓰지 않는다.
//
// 그림은 한 줄에 도형 하나씩 적는다. 폭은 340으로 고정한다.
//   c 경로        콘크리트          z 경로        강조 구간(빗금)
//   x 경로        위험·부적합 구간   g 경로        보조선(점선)
//   k 경로        가는 외곽선
//   b 경로        상부근·수직근      r 경로        하부근·수평근
//   a 경로        보강근·이음근      s 경로        스터럽·띠철근
//   ob/or/oa x,y …  철근 단면(색은 위와 같음), pb/pr/pa는 작은 점
//   mr/ml/md x y 글자  부재 이름과 세모(x,y는 부재 면, 글자는 왼쪽/오른쪽/위)
//   h x1 x2 y 글자   가로 치수(글자는 위)   j x1 x2 y 글자   가로 치수(글자는 아래)
//   v y1 y2 x 글자   세로 치수(글자는 오른쪽) w y1 y2 x 글자   세로 치수(글자는 왼쪽)
//   t/ts/te x y 글자  글자(가운데/왼쪽/오른쪽 맞춤)
//   l x1 y1 x2 y2 글자  지시선(x1,y1을 가리킴)
// 글자 안의 |는 줄바꿈이다.
export interface Drawing {
  caption: string;
  height: number;
  art: string;
}

interface Detail {
  no: string;
  title: string;
  sheet: string;
  figures: Drawing[];
  notes: string[];
  tables?: string[][][];
}

export interface Member {
  id: string;
  name: string;
  groups: { title?: string; details: Detail[] }[];
}

export const fig = (caption: string, height: number, art: string): Drawing => ({
  caption,
  height,
  art,
});
