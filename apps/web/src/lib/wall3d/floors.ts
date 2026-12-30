// 층 표기: "B2", "지하2층", "1F", "기준(4~19)층", "22~23층"
const token = (text: string, basement: boolean) => {
  const n = Number(/\d+/u.exec(text)?.[0]);

  return basement || /^B/iu.test(text) ? -n : n;
};

export function parseFloors(text: string): [number, number] | null {
  const compact = text.replaceAll(/\s/gu, '').replaceAll('～', '~');
  const match =
    /(?<below>지하)?(?:기준층?)?\(?(?<a>B?\d+)(?:F|층)?(?:[~-](?<below2>지하)?(?<b>B?\d+))?(?:F|층)?\)?(?:F|층)?/iu.exec(
      compact,
    )?.groups;

  if (!match?.a) {
    return null;
  }

  const a = token(match.a, Boolean(match.below));
  const b = match.b ? token(match.b, Boolean(match.below2)) : a;

  return a && b ? [Math.min(a, b), Math.max(a, b)] : null;
}

/** 기초 평면도의 층 번호. 여러 장이면 1씩 줄어든다 */
export const BASE_FLOOR = -1000;

export const isBaseFloor = (floor: number) => floor <= BASE_FLOOR;

export function floorName(floor: number) {
  if (isBaseFloor(floor)) {
    const n = BASE_FLOOR - floor + 1;
    return n > 1 ? `기초 ${n}` : '기초';
  }

  return floor < 0 ? `B${-floor}` : `${floor}F`;
}

export const floorRange = (from: number, to: number) =>
  from === to ? floorName(from) : `${floorName(from)}~${floorName(to)}`;

/** 범위 안의 층 번호. 0층은 없다 */
export function floorsIn(from: number, to: number) {
  const floors: number[] = [];

  for (let floor = from; floor <= to; floor++) {
    if (floor) {
      floors.push(floor);
    }
  }

  return floors;
}
