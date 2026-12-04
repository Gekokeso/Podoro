// scripts/loadTestEnv.js
// Se precarga con `node -r` ANTES de server.js. Carga .env.test y se niega a arrancar
// si la base de datos no termina en "_test".
require('dotenv').config({ path: '.env.test', override: true, quiet: true });

const uri = process.env.MONGO_URI || '';
const match = uri.match(/^mongodb(?:\+srv)?:\/\/[^/]+\/([^/?]+)/);
const dbName = match ? match[1] : '';

if (!/_test$/i.test(dbName)) {
  console.error(`✖ Servidor de pruebas NO iniciado: la base de datos debe terminar en "_test" (encontrada: "${dbName || 'ninguna'}").`);
  console.error('  Revisa MONGO_URI en .env.test. El servidor de pruebas nunca debe usar la base real.');
  process.exit(1);
}
console.log(`[TEST] base de datos "${dbName}" · puerto ${process.env.PORT}`);
