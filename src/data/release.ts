import { httpResource } from '@angular/common/http';
import { computed, Service } from '@angular/core';

import { ReleaseInfo } from '~/data/release-info';

@Service()
export class Release {
  readonly config = httpResource<ReleaseInfo>(() => 'release.json');
  readonly version = computed(() => {
    const config = this.config.value();
    if (config == null) return '';
    return `戴森球计划量化计算器 ${config.version || '开发版'}`;
  });
}
