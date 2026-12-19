import { Option } from '../option/option';

/**
 * Game ids are kept as a union for compatibility with old saved states and
 * migrations, but this fork only exposes Dyson Sphere Program in the UI.
 */
export type Game =
  | 'belts-of-iron'
  | 'captain-of-industry'
  | 'dyson-sphere-program'
  | 'factor-y'
  | 'factorio'
  | 'final-factory'
  | 'foundry'
  | 'mindustry'
  | 'mote-mancer'
  | 'outworld-station'
  | 'satisfactory'
  | 'skyformer'
  | 'star-rupture'
  | 'techtonica'
  | 'custom';

export const CUSTOM_MOD = 'cst';

export const gameOptions: Option<Game>[] = [
  {
    value: 'dyson-sphere-program',
    label: 'options.game.dysonSphereProgram',
    icon: 'dyson-sphere-program',
    iconType: 'system',
  },
];
