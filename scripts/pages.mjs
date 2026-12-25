import { copyFile, mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { build } from "vite";

const root = new URL("../", import.meta.url);
const dist = new URL("dist/", root);
const docs = new URL("docs/", root);

await build({ root: fileURLToPath(root) });

// Не заменяем рабочий сайт, если сборка снова потребует отдельные файлы или сервер Vite.
const files = await readdir(dist);
if (files.length !== 1 || files[0] !== "index.html") {
  throw new Error("Для публикации нужен один автономный dist/index.html.");
}
const page = new URL("index.html", dist);
const html = await readFile(page, "utf8");
if (!html.includes('<script type="module"') || /src\/main\.tsx|\.\/docs\/index\.html|<script\b[^>]*\ssrc=/.test(html)) {
  throw new Error("В сборке осталась ссылка на исходники, внешний скрипт или переадресация.");
}

await mkdir(docs, { recursive: true });
await writeFile(new URL(".nojekyll", docs), "");
await copyFile(page, new URL("index.html", docs));
console.log("Готово для GitHub Pages: docs/index.html и docs/.nojekyll");