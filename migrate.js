const db = require('./database');
async function run() {
  await db.sequelize.sync();
  console.log("Migration done!");
}
run();
