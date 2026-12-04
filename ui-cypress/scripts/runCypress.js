const path = require("path");
const cypress = require("cypress");
const httpServer = require("http-server");

const suite = process.argv[2] || "all";
const SPECS = {
  smoke: "cypress/e2e/smoke/**/*.cy.js",
  regression: "cypress/e2e/regression/**/*.cy.js",
  all: "cypress/e2e/**/*.cy.js",
};

if (suite !== "open" && !SPECS[suite]) {
  console.error(`Suite desconocida "${suite}". Usa: smoke | regression | all | open`);
  process.exit(1);
}

const server = httpServer.createServer({ root: path.join(__dirname, "..", "..", "extension"), cache: -1 });

server.listen(5600, "0.0.0.0", async () => {
  console.log("[servidor] extension/ disponible en http://localhost:5600");
  let exitCode = 0;
  try {
    if (suite === "open") {
      await cypress.open();
    } else {
      const results = await cypress.run({ spec: SPECS[suite] });
      if (results.status === "failed") {            
        console.error(results.message);
        exitCode = 1;
      } else if (results.totalFailed > 0) {
        exitCode = 1;
      }
    }
  } catch (err) {
    console.error(err);
    exitCode = 1;
  }
  server.close();
  process.exit(exitCode);   
});
