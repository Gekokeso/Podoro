// Genera Test_Plan_Unit.csv a partir de los títulos "UT-XX-NN [Tipo][Técnica] descripción".
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..", "__tests__");
const rows = [];
const titleRe = /"(UT-(SM|RG)-\d+) \[(\w+)\]\[([^\]]+)\]((?:[^"\\]|\\.)*)"/g;

const cleanTitle = (raw) =>
  raw
    .trim()
    .replace(/\\"/g, '"')
    .replace(/:\s*"?%s"?$/, " (data-driven)")
    .replace(/:\s*\$input$/, " (data-driven)")
    .replace("%s", "field")
    .replace(/"/g, '""');

const walk = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).forEach((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return walk(full);
    if (!entry.name.endsWith(".test.js")) return;
    const src = fs.readFileSync(full, "utf8");
    let m;
    while ((m = titleRe.exec(src))) {
      rows.push([
        m[1],
        cleanTitle(m[5]),
        "Unit",
        m[2] === "SM" ? "Smoke" : "Regression",
        m[3],
        m[4],
        path.relative(root, full).replace(/\\/g, "/"),
        "High",
        "Pass",
      ]);
    }
  });

walk(root);
rows.sort((a, b) => a[0].localeCompare(b[0]));

const header = ["ID", "Title", "Level", "Suite", "Case type", "Technique", "File", "Priority", "Status"];
fs.writeFileSync(
  path.join(__dirname, "..", "Test_Plan_Unit.csv"),
  [header, ...rows].map((r) => r.map((c) => `"${c}"`).join(",")).join("\n")
);
console.log(`${rows.length} test cases written`);
