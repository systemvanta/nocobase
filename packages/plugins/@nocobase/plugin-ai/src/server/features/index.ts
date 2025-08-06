/**
 * This file is part of the NocoBase (R) project.
 * Copyright (c) 2020-2024 NocoBase Co., Ltd.
 * Authors: NocoBase Team.
 *
 * This project is dual-licensed under AGPL-3.0 and NocoBase Commercial License.
 * For more information, please refer to: https://www.nocobase.com/agreement.
 */

import type { PluginFeatureManager } from './feature-manager';
import type { VectorDatabaseFeature } from './vector-database';
import type { VectorDatabaseProviderFeature } from './vector-database-provider';

export type AIPluginFeatures = {
  vectorDatabase: VectorDatabaseFeature;
  vectorDatabaseProvider: VectorDatabaseProviderFeature;
};

export interface AIPluginFeatureManager extends PluginFeatureManager<AIPluginFeatures> {
  get vectorDatabase(): VectorDatabaseFeature;
  get vectorDatabaseProvider(): VectorDatabaseProviderFeature;
}

export type { VectorDatabaseFeature, VectorDatabaseInfo } from './vector-database';
export type {
  VectorDatabaseProviderFeature,
  VectorDatabaseProviderInfo,
  VectorDatabaseProvider,
} from './vector-database-provider';
