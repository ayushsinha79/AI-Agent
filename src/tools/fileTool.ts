import fs from "fs";
import path from "path";

export function saveWebsite(
  html: string,
  css: string,
  js: string
) {
  const dir = path.join(
    process.cwd(),
    "generated-site"
  );

  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir);
  }

  fs.writeFileSync(
    path.join(dir, "index.html"),
    html
  );

  fs.writeFileSync(
    path.join(dir, "styles.css"),
    css
  );

  fs.writeFileSync(
    path.join(dir, "script.js"),
    js
  );
}