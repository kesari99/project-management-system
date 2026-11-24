/**
 * Applies current Sequelize model definitions to the database (alter tables).
 * For versioned history, use generated migrations under `migrations/`.
 */
import { db, initModels } from '../src/models/index.js';

async function push() {
  initModels();
  await db.sequelize.sync({ alter: true });
  console.log('Schema push complete (sequelize.sync alter: true).');
  await db.sequelize.close();
}

push().catch((err) => {
  console.error(err);
  process.exit(1);
});
