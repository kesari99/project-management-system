/**
 * Generates CommonJS `.cjs` migration files from model state vs `.migration-state.json`.
 * Run: `npm run migrate:generate`
 */
import fs from 'fs';
import path from 'path';
import { DataTypes, Model } from 'sequelize';
import type { ModelStatic } from 'sequelize';
import { db } from '../src/models/index.js';

const migrationsPath = path.join(process.cwd(), 'migrations');

function getModelsFromDb(): ModelStatic<Model>[] {
  const { sequelize: _seq, Sequelize: _SequelizeCtor, ...rest } = db;
  return Object.values(rest).filter(
    (value) => typeof value === 'function' && value.prototype instanceof Model
  ) as ModelStatic<Model>[];
}

function getSequelizeType(attr: { type: unknown }): string {
  const t = attr.type as { values?: string[] };
  if (attr.type instanceof DataTypes.UUID) return 'Sequelize.UUID';
  if (attr.type instanceof DataTypes.STRING) return 'Sequelize.STRING';
  if (attr.type instanceof DataTypes.TEXT) return 'Sequelize.TEXT';
  if (attr.type instanceof DataTypes.INTEGER) return 'Sequelize.INTEGER';
  if (attr.type instanceof DataTypes.DATE) return 'Sequelize.DATE';
  if (attr.type instanceof DataTypes.BOOLEAN) return 'Sequelize.BOOLEAN';
  if (attr.type instanceof DataTypes.JSON) return 'Sequelize.JSON';
  if (attr.type instanceof DataTypes.ENUM && t.values)
    return `Sequelize.ENUM(${t.values.map((v: string) => `'${v}'`).join(', ')})`;
  return 'Sequelize.STRING';
}

function getModelColumns(model: ModelStatic<Model>) {
  const attributes = model.rawAttributes;
  return Object.entries(attributes)
    .map(([key, attr]) => {
      let defaultValue = attr.defaultValue;

      if (defaultValue instanceof DataTypes.UUIDV4) {
        defaultValue = "Sequelize.literal('uuid_generate_v4()')" as unknown as string;
      } else if (typeof defaultValue === 'function') {
        defaultValue = defaultValue.toString() as unknown as string;
      } else if (defaultValue && typeof defaultValue === 'object' && 'fn' in defaultValue) {
        const dv = defaultValue as { fn: string };
        defaultValue = `Sequelize.literal('${dv.fn}')` as unknown as string;
      }

      const column = {
        type: getSequelizeType(attr),
        allowNull: attr.allowNull,
        defaultValue,
        primaryKey: attr.primaryKey,
        unique: attr.unique,
        references: attr.references,
      };
      return `      ${key}: ${JSON.stringify(column, null, 2)}`;
    })
    .join(',\n');
}

function getModelState(model: ModelStatic<Model>) {
  const attributes = model.rawAttributes;
  const state: {
    columns: Record<string, unknown>;
    indexes: unknown[];
  } = {
    columns: {},
    indexes: [...(model.options.indexes ?? [])],
  };

  Object.entries(attributes).forEach(([key, attr]) => {
    state.columns[key] = {
      type: getSequelizeType(attr),
      allowNull: attr.allowNull,
      defaultValue: attr.defaultValue,
      primaryKey: attr.primaryKey,
      unique: attr.unique,
      references: attr.references,
      comment: attr.comment,
      typeDetails: {
        isUUID: attr.type instanceof DataTypes.UUID,
        isString: attr.type instanceof DataTypes.STRING,
        isText: attr.type instanceof DataTypes.TEXT,
        isInteger: attr.type instanceof DataTypes.INTEGER,
        isDate: attr.type instanceof DataTypes.DATE,
        isBoolean: attr.type instanceof DataTypes.BOOLEAN,
        isJSON: attr.type instanceof DataTypes.JSON,
        isEnum: attr.type instanceof DataTypes.ENUM,
        enumValues:
          attr.type instanceof DataTypes.ENUM ? (attr.type as { values: string[] }).values : null,
      },
    };
  });

  return state;
}

function detectColumnRenames(
  currentState: ReturnType<typeof getModelState>,
  lastState: ReturnType<typeof getModelState> | undefined
) {
  const renames: { from: string; to: string; comment: string }[] = [];
  const currentColumns = currentState.columns;
  const lastColumns = lastState?.columns || {};

  const currentCommentMap = new Map<string, string>();
  const lastCommentMap = new Map<string, string>();

  Object.entries(currentColumns).forEach(([colName, col]) => {
    const c = col as { comment?: string };
    if (c.comment) currentCommentMap.set(c.comment, colName);
  });

  Object.entries(lastColumns).forEach(([colName, col]) => {
    const c = col as { comment?: string };
    if (c.comment) lastCommentMap.set(c.comment, colName);
  });

  for (const [comment, currentColName] of currentCommentMap) {
    const lastColName = lastCommentMap.get(comment);
    if (lastColName && lastColName !== currentColName) {
      renames.push({ from: lastColName, to: currentColName, comment });
    }
  }

  return renames;
}

function getChangedColumns(
  currentState: ReturnType<typeof getModelState>,
  lastState: ReturnType<typeof getModelState> | undefined
) {
  const changedColumns: Record<string, unknown> = {};
  const currentKeys = Object.keys(currentState.columns);
  const lastKeys = Object.keys(lastState?.columns || {});
  const changes = {
    added: [] as string[],
    modified: [] as string[],
    removed: [] as string[],
    typeChanges: [] as string[],
    allowNullChanges: [] as string[],
    defaultValueChanges: [] as string[],
    uniqueChanges: [] as string[],
    renamed: [] as { from: string; to: string; comment: string }[],
  };

  const renames = detectColumnRenames(currentState, lastState);
  changes.renamed = renames;

  const renamedFrom = new Set(renames.map((r) => r.from));
  const renamedTo = new Set(renames.map((r) => r.to));

  for (const key of currentKeys) {
    if (!lastKeys.includes(key) && !renamedTo.has(key)) {
      changedColumns[key] = currentState.columns[key];
      changes.added.push(key);
    }
  }

  for (const key of currentKeys) {
    if (lastKeys.includes(key) && !renamedTo.has(key)) {
      const currentColumn = currentState.columns[key] as Record<string, unknown>;
      const lastColumn = lastState!.columns[key] as Record<string, unknown>;

      const isTypeChanged =
        JSON.stringify(currentColumn.typeDetails) !== JSON.stringify(lastColumn.typeDetails);
      const isAllowNullChanged = currentColumn.allowNull !== lastColumn.allowNull;
      const isDefaultValueChanged =
        JSON.stringify(currentColumn.defaultValue) !== JSON.stringify(lastColumn.defaultValue);
      const isUniqueChanged = currentColumn.unique !== lastColumn.unique;

      if (isTypeChanged || isAllowNullChanged || isDefaultValueChanged || isUniqueChanged) {
        changedColumns[key] = currentState.columns[key];
        changes.modified.push(key);
        if (isTypeChanged) changes.typeChanges.push(key);
        if (isAllowNullChanged) changes.allowNullChanges.push(key);
        if (isDefaultValueChanged) changes.defaultValueChanges.push(key);
        if (isUniqueChanged) changes.uniqueChanges.push(key);
      }
    }
  }

  for (const key of lastKeys) {
    if (!currentKeys.includes(key) && !renamedFrom.has(key)) {
      changes.removed.push(key);
    }
  }

  return { changedColumns, changes };
}

function hasModelChanged(
  model: ModelStatic<Model>,
  lastState: ReturnType<typeof getModelState> | undefined
) {
  const currentState = getModelState(model);
  if (!lastState) return true;

  const currentColumnKeys = Object.keys(currentState.columns);
  const lastColumnKeys = Object.keys(lastState.columns || {});

  if (
    currentColumnKeys.length !== lastColumnKeys.length ||
    !currentColumnKeys.every((key) => lastColumnKeys.includes(key)) ||
    !lastColumnKeys.every((key) => currentColumnKeys.includes(key))
  ) {
    return true;
  }

  for (const key of currentColumnKeys) {
    if (JSON.stringify(currentState.columns[key]) !== JSON.stringify(lastState.columns[key])) {
      return true;
    }
  }

  const currentIndexes = currentState.indexes || [];
  const lastIndexes = lastState.indexes || [];

  if (currentIndexes.length !== lastIndexes.length) return true;

  for (const currentIndex of currentIndexes as {
    name: string;
    fields: unknown;
    unique?: boolean;
    type?: string;
  }[]) {
    const matchingIndex = (lastIndexes as typeof currentIndex[]).find(
      (lastIndex) => lastIndex.name === currentIndex.name
    );
    if (
      !matchingIndex ||
      JSON.stringify(currentIndex.fields) !== JSON.stringify(matchingIndex.fields) ||
      currentIndex.unique !== matchingIndex.unique ||
      currentIndex.type !== matchingIndex.type
    ) {
      return true;
    }
  }

  return false;
}

async function generateMigrations() {
  console.log('Generating migrations from models...');

  try {
    const models = getModelsFromDb();

    if (!fs.existsSync(migrationsPath)) {
      fs.mkdirSync(migrationsPath, { recursive: true });
    }

    const statePath = path.join(migrationsPath, '.migration-state.json');
    let state: Record<string, ReturnType<typeof getModelState>> = {};
    if (fs.existsSync(statePath)) {
      state = JSON.parse(fs.readFileSync(statePath, 'utf8'));
    }

    const changedModels = models.filter((model) => {
      const tableNameRaw = model.getTableName();
      const name = typeof tableNameRaw === 'string' ? tableNameRaw : tableNameRaw.tableName;
      const lastState = state[name];
      return hasModelChanged(model, lastState);
    });

    if (changedModels.length === 0) {
      console.log('No changes detected in any models. No migrations needed.');
      return;
    }

    console.log(
      'Found changed models:',
      changedModels.map((m) => {
        const t = m.getTableName();
        return typeof t === 'string' ? t : t.tableName;
      })
    );

    for (const model of changedModels) {
      const tableNameRaw = model.getTableName();
      const tableName = typeof tableNameRaw === 'string' ? tableNameRaw : tableNameRaw.tableName;
      console.log(`\nProcessing model: ${tableName}`);

      const lastState = state[tableName];
      const currentState = getModelState(model);

      const timestamp = new Date().toISOString().replace(/[^0-9]/g, '').slice(0, 14);

      const hasCreateMigration = fs
        .readdirSync(migrationsPath)
        .some((file) => file.includes('-create-') && file.includes(tableName));

      if (!hasCreateMigration) {
        console.log(`Generating create migration for ${tableName}...`);
        const migrationName = `${timestamp}-create-${tableName}.cjs`;
        const migrationPath = path.join(migrationsPath, migrationName);

        const indexes = (model.options.indexes || []) as {
          name: string;
          fields: string[];
          unique?: boolean;
          type?: string;
        }[];

        const migrationContent = `'use strict';

/** Sequelize migration (queryInterface + Sequelize ctor) */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('${tableName}', {
${getModelColumns(model)}
    });

    ${indexes
      .map(
        (index) => `
    await queryInterface.addIndex('${tableName}', ${JSON.stringify(index.fields)}, {
      name: '${index.name}',
      unique: ${index.unique || false},
      type: '${index.type || 'BTREE'}'
    });`
      )
      .join('\n')}
  },

  async down (queryInterface, Sequelize) {
    ${indexes
      .map(
        (index) => `
    await queryInterface.removeIndex('${tableName}', '${index.name}');`
      )
      .join('\n')}
    
    await queryInterface.dropTable('${tableName}');
  }
};
`;

        fs.writeFileSync(migrationPath, migrationContent);
        console.log(`✓ Created new table: ${tableName}`);
      } else {
        console.log(`Generating update migration for ${tableName}...`);
        const migrationName = `${timestamp}-update-${tableName}.cjs`;
        const migrationPath = path.join(migrationsPath, migrationName);

        const { changedColumns, changes } = getChangedColumns(currentState, lastState);
        const changedColumnsString = Object.entries(changedColumns)
          .map(([key, column]) => `      ${key}: ${JSON.stringify(column, null, 2)}`)
          .join(',\n');

        if (changes.added.length > 0) {
          console.log(`✓ Added columns to ${tableName}: ${changes.added.join(', ')}`);
        }
        if (changes.modified.length > 0) {
          console.log(`✓ Modified columns in ${tableName}: ${changes.modified.join(', ')}`);
        }
        if (changes.removed.length > 0) {
          console.log(`✓ Removed columns from ${tableName}: ${changes.removed.join(', ')}`);
        }

        const migrationContent = `'use strict';

/** Sequelize migration (queryInterface + Sequelize ctor) */
module.exports = {
  async up (queryInterface, Sequelize) {
    const existingColumns = await queryInterface.describeTable('${tableName}');
    const changedColumns = {
${changedColumnsString}
    };

    ${changes.renamed
      .map(
        (rename) => `
    await queryInterface.renameColumn('${tableName}', '${rename.from}', '${rename.to}');`
      )
      .join('\n')}

    for (const [columnName, columnDef] of Object.entries(changedColumns)) {
      if (!existingColumns[columnName]) {
        await queryInterface.addColumn('${tableName}', columnName, columnDef);
      }
    }

    for (const [columnName, columnDef] of Object.entries(changedColumns)) {
      if (existingColumns[columnName]) {
        const existingColumn = existingColumns[columnName];
        if (existingColumn.type !== columnDef.type || 
            existingColumn.allowNull !== columnDef.allowNull ||
            existingColumn.defaultValue !== columnDef.defaultValue) {
          await queryInterface.changeColumn('${tableName}', columnName, columnDef);
        }
      }
    }
  },

  async down (queryInterface, Sequelize) {
    const existingColumns = await queryInterface.describeTable('${tableName}');
    const changedColumns = {
${changedColumnsString}
    };

    ${changes.renamed
      .map(
        (rename) => `
    await queryInterface.renameColumn('${tableName}', '${rename.to}', '${rename.from}');`
      )
      .join('\n')}

    for (const columnName of Object.keys(changedColumns)) {
      if (!existingColumns[columnName]) {
        await queryInterface.removeColumn('${tableName}', columnName);
      }
    }
  }
};
`;

        fs.writeFileSync(migrationPath, migrationContent);
      }

      state[tableName] = currentState;
    }

    fs.writeFileSync(statePath, JSON.stringify(state, null, 2));
    console.log('\nMigration generation completed.');
  } catch (error) {
    console.error('Error during migration generation:', error);
    throw error;
  }
}

async function updateMigrationState() {
  console.log('Updating migration state...');

  try {
    const models = getModelsFromDb();

    if (!fs.existsSync(migrationsPath)) {
      fs.mkdirSync(migrationsPath, { recursive: true });
    }

    const statePath = path.join(migrationsPath, '.migration-state.json');
    let state: Record<string, ReturnType<typeof getModelState>> = {};
    if (fs.existsSync(statePath)) {
      state = JSON.parse(fs.readFileSync(statePath, 'utf8'));
    }

    for (const model of models) {
      const tableNameRaw = model.getTableName();
      const tableName = typeof tableNameRaw === 'string' ? tableNameRaw : tableNameRaw.tableName;
      console.log(`Updating state for model: ${tableName}`);
      state[tableName] = getModelState(model);
    }

    fs.writeFileSync(statePath, JSON.stringify(state, null, 2));
    console.log('Migration state updated successfully.');
  } catch (error) {
    console.error('Error updating migration state:', error);
    throw error;
  }
}

if (process.argv[2] === '--update-state') {
  updateMigrationState().catch(console.error);
} else {
  generateMigrations().catch(console.error);
}
