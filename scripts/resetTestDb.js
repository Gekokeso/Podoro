// scripts/resetTestDb.js  ->  npm run db:reset:test
// Borra TODA la base de pruebas (solo si su nombre termina en "_test").
require('./loadTestEnv');                      // carga .env.test + guardia de seguridad
const mongoose = require('mongoose');

(async () => {
  await mongoose.connect(process.env.MONGO_URI);
  const name = mongoose.connection.name;
  if (!/_test$/i.test(name)) throw new Error(`Se niega a borrar "${name}": no termina en _test`);
  await mongoose.connection.dropDatabase();
  console.log(`Base de datos de pruebas "${name}" eliminada`);
  await mongoose.disconnect();
})().catch((e) => { console.error(e.message); process.exit(1); });
