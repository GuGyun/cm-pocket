import { beam } from '~/lib/details/beam';
import { column } from '~/lib/details/column';
import { footing } from '~/lib/details/footing';
import { misc } from '~/lib/details/misc';
import { slab } from '~/lib/details/slab';
import type { Member } from '~/lib/details/types';
import { wall } from '~/lib/details/wall';

export const members: Member[] = [slab, beam, column, wall, footing, misc];
