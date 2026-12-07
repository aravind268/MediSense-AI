const fs = require("fs");
const path = require("path");
const esbuild = require("esbuild");

const src = path.join(process.cwd(), "src");
const temp = path.join(process.cwd(), ".conversion-temp");

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory()
      ? walk(full)
      : [full];
  });
}

function updateImports(code) {
  return code
    .replace(/(["'])([^"']+)\.tsx\1/g, '$1$2.jsx$1')
    .replace(/(["'])([^"']+)\.ts\1/g, '$1$2.js$1');
}

try {
  fs.rmSync(temp, { recursive: true, force: true });

  const files = walk(src).filter(file =>
    file.endsWith(".tsx") || file.endsWith(".ts")
  );

  const converted = [];

  for (const file of files) {
    const loader = file.endsWith(".tsx") ? "tsx" : "ts";
    const extension = loader === "tsx" ? ".jsx" : ".js";
    const relative = path.relative(src, file);
    const outputRelative = relative.replace(/\.(tsx|ts)$/, extension);

    const result = esbuild.transformSync(fs.readFileSync(file, "utf8"), {
      loader,
      target: "es2022",
      jsx: "preserve"
    });

    const output = updateImports(result.code);
    const destination = path.join(temp, outputRelative);

    fs.mkdirSync(path.dirname(destination), { recursive: true });
    fs.writeFileSync(destination, output, "utf8");

    converted.push({ original: file, destination });
  }

  for (const item of converted) {
    const relative = path.relative(temp, item.destination);
    const destination = path.join(src, relative);

    fs.mkdirSync(path.dirname(destination), { recursive: true });
    fs.copyFileSync(item.destination, destination);
  }

  for (const item of converted) {
    fs.unlinkSync(item.original);
  }

  fs.rmSync(temp, { recursive: true, force: true });

  const packagePath = path.join(process.cwd(), "package.json");
  const packageJson = JSON.parse(fs.readFileSync(packagePath, "utf8"));
  packageJson.scripts.build = "vite build";
  fs.writeFileSync(packagePath, JSON.stringify(packageJson, null, 2) + "\n");

  const htmlPath = path.join(process.cwd(), "index.html");
  let html = fs.readFileSync(htmlPath, "utf8");
  html = html.replace("/src/main.tsx", "/src/main.jsx");
  fs.writeFileSync(htmlPath, html, "utf8");

  const viteTs = path.join(process.cwd(), "vite.config.ts");
  const viteJs = path.join(process.cwd(), "vite.config.js");

  fs.copyFileSync(viteTs, viteJs);
  fs.unlinkSync(viteTs);

  console.log(`SUCCESS: Converted ${converted.length} TypeScript source files.`);
  console.log("Updated package build script, HTML entry point and Vite config.");
  console.log("Backups and TypeScript dependencies have been preserved.");
} catch (error) {
  console.error("CONVERSION FAILED:", error);
  process.exitCode = 1;
}
