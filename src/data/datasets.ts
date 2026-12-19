import { Game } from '~/data/game';
import { ModInfo } from '~/data/mod';
import { Option } from '~/option/option';
import { toRecord } from '~/utils/record';

export const DEFAULT_MOD = 'dsp';

export interface Datasets {
  mods: ModInfo[];
  modHashV0: (string | null)[];
  modHash: (string | null)[];
}

export const datasets: Datasets = {
  // This fork only ships the Dyson Sphere Program calculator.
  mods: [
    { id: 'dsp', name: '戴森球计划', game: 'dyson-sphere-program' },
  ],
  modHashV0: [
    '1.1',
    '1.0',
    null,
    null,
    null,
    'bobs',
    'bobs-angels',
    'dsp',
    null,
    null,
    'krastorio2',
    'krastorio2+se',
    'pyanodons',
    'pyanodons+al',
    'seablock',
    'space-exploration',
    null,
  ],
  modHash: [
    '1.1',
    '1.0',
    'mtm',
    'str',
    'cst',
    'bob',
    'bobang',
    'dsp',
    '2x1',
    '2.1',
    'kr2',
    'kr2sxp',
    'pys',
    'pysalf',
    'sea',
    'sxp',
    'kr2spo',
    'nls',
    'boi',
    '2q1',
    null,
    'sfy',
    'coi',
    null,
    null,
    null,
    null,
    null,
    'aai',
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    'tta',
    null,
    'ffy',
    'fay',
    null,
    null,
    null,
    '2.0',
    null,
    'mds',
    'mde',
    'fdy',
    'ows',
    'spa',
    'sky',
  ],
};

export const modRecord = toRecord(datasets.mods);

export function modOptions(game: Game): Option[] {
  return datasets.mods
    .filter((m) => m.game === game)
    .map((m): Option => ({ label: m.name, value: m.id }));
}
