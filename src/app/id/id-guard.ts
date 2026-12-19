import { inject } from '@angular/core';
import { CanActivateFn, Router, UrlTree } from '@angular/router';

import { DEFAULT_MOD, modRecord } from '~/data/datasets';
import { Migration } from '~/state/router/migration';
import { RouterSync } from '~/state/router/router-sync';
import { coalesce } from '~/utils/nullish';

export const idGuard: CanActivateFn = (route) => {
  const router = inject(Router);
  const migration = inject(Migration);
  const routerSync = inject(RouterSync);

  const id = route.params['id'] as string | undefined;

  // Migrate old states
  switch (id) {
    case 'list':
    case 'wizard':
    case 'flow':
    case 'data': {
      const result = async (): Promise<UrlTree> => {
        const unzipParams = await routerSync.unzipQueryParams(
          route.queryParams,
        );
        const { modId, params } = migration.migrate(undefined, unzipParams);
        const queryParams = params.z
          ? await routerSync.getHashParams(params)
          : params;
        return router.createUrlTree([coalesce(modId, DEFAULT_MOD), id], {
          queryParams,
        });
      };
      return result();
    }
    case 'factorio':
    case 'dyson-sphere-program':
    case 'satisfactory':
    case 'belts-of-iron':
    case 'captain-of-industry':
    case 'final-factory':
    case 'techtonica':
    case 'factor-y':
    case 'mindustry':
    case 'mote-mancer':
    case 'foundry':
    case 'outworld-station':
    case 'skyformer':
    case 'star-rupture':
    case 'custom':
      return router.createUrlTree([DEFAULT_MOD]);
  }

  // Only Dyson Sphere Program is shipped in this fork. Unknown/removed mod ids
  // (including old bookmarks for other games) fall back to the DSP calculator.
  if (id != null && modRecord[id] == null) {
    return router.createUrlTree([DEFAULT_MOD], {
      queryParams: route.queryParams,
    });
  }

  return true;
};
