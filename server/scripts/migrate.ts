import { db, initModels } from '../src/models/index.js';

async function migrate() {
  try {
    console.log('Starting migration (sequelize.sync)...');
    initModels();
    await db.sequelize.sync();
    console.log('Migration completed successfully.');
    process.exit(0);
  } catch (error) {
    console.error('Migration failed:', error);
    process.exit(1);
  }
}

migrate();
