import langJson from '/public/i18n/en.json';
import { ModInfo } from '~/data/mod';
import { HardCodedPresetsJson } from '~/data/schema/defaults';
import { ModData } from '~/data/schema/mod-data';
import { ModHash } from '~/data/schema/mod-hash';
import { ModI18n } from '~/data/schema/mod-i18n';
import { LangData } from '~/translate/translate';

import { RecipeId } from '../recipe-id';
import modJson11 from './fixtures/1.1/data.json';
import modJson from './fixtures/2.1/data.json';
import hashJson from './fixtures/2.1/hash.json';
import i18nJson from './fixtures/2.1/i18n/zh.json';

export const mockModId = '2.0';
export const mockModInfo: ModInfo = {
  id: mockModId,
  name: '2.0',
  game: 'factorio',
};
export const mockModData = modJson as unknown as ModData;
mockModData.defaults!.excludedRecipes = [RecipeId.NuclearFuelReprocessing];
export const mockModData11 = modJson11 as unknown as ModData;
export const mockDefaults11 = mockModData11.defaults as HardCodedPresetsJson;
export const mockModHash: ModHash = hashJson;
export const mockModI18n: ModI18n = i18nJson;
export const mockLangData: LangData = langJson;
