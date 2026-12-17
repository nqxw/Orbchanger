import swc from "@swc/core";
import { build } from "esbuild";
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const here = path.dirname(new URL(import.meta.url).pathname);
const at = p => path.join(here, p);
await build({
    entryPoints: [at("src/index.tsx")], outfile: at("index.js"), bundle: true, format: "iife", globalName: "orbChanger",
    jsx: "transform", jsxFactory: "React.createElement", jsxFragment: "React.Fragment", target: "es2020", legalComments: "inline",
});
// The phone's engine (Hermes) can't evaluate classes or async arrows, so those are rewritten, as Sycord's own build does
const { code: lowered } = await swc.transform(readFileSync(at("index.js"), "utf8"), {
    isModule: false,
    env: { targets: "fully supports es6", include: ["transform-block-scoping", "transform-classes", "transform-async-to-generator", "transform-async-generator-functions"] },
});
// The app evaluates the file as an expression
const code = `(()=>{${lowered}\nreturn orbChanger;})()`;
writeFileSync(at("index.js"), code);
const manifest = JSON.parse(readFileSync(at("manifest.json"), "utf8"));
manifest.hash = createHash("sha256").update(code).digest("hex");
writeFileSync(at("manifest.json"), JSON.stringify(manifest, null, 4) + "\n");
console.log("Built index.js", code.length);
