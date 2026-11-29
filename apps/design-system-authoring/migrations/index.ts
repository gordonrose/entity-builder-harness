import {designAuthoringMigrations as legacy} from './v0001-design-authoring';
import {designSystemMigrations} from './v0002-design-systems';
export const designAuthoringMigrations=[...legacy,...designSystemMigrations];
