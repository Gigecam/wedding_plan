// 用 esbuild 完整打包应用，在 jsdom 中执行，捕获所有运行时错误
import { build } from "esbuild";
import { JSDOM } from "jsdom";

console.log("1. 打包应用...");
const bundle = await build({
  entryPoints: ["src/main.tsx"],
  bundle: true,
  format: "iife",
  write: false,
  logLevel: "silent",
  jsx: "automatic",
  loader: { ".ts": "ts", ".tsx": "tsx", ".css": "text" },
  define: {
    "import.meta.env": JSON.stringify({ DEV: false }),
    "process.env.NODE_ENV": JSON.stringify("production"),
  },
  tsconfig: "tsconfig.json",
  alias: {
    "@/lib": "./src/lib",
    "@/hooks": "./src/hooks",
    "@/pages": "./src/pages",
    "@/components": "./src/components",
  },
}).catch(e => {
  console.log("✗ 打包失败:", e.message);
  process.exit(1);
});

const code = new TextDecoder().decode(bundle.outputFiles[0].contents);
console.log("✓ 打包成功，大小:", code.length);

console.log("\n2. 在 jsdom 中执行...");
const dom = new JSDOM(
  `<!doctype html><html><head></head><body><div id="root"></div></body></html>`,
  {
    url: "http://127.0.0.1:5173/?guest=张伟",
    runScripts: "outside-only",
    pretendToBeVisual: true,
  },
);

const { window } = dom;
const errors = [];
window.addEventListener("error", (e) => errors.push("error: " + (e.error?.stack || e.message)));
window.addEventListener("unhandledrejection", (e) => errors.push("rejection: " + (e.reason?.stack || e.reason)));
const origErr = window.console.error.bind(window.console);
window.console.error = (...args) => {
  errors.push("console.error: " + args.map(a => a?.stack || String(a)).join(" "));
};

// 注入 react-router-dom 的 BrowserRouter 需要
window.history.replaceState({}, "", "/?guest=张伟");

try {
  window.eval(code);
} catch (e) {
  errors.push("eval 错误: " + (e.stack || e.message));
}

await new Promise(r => setTimeout(r, 2000));

console.log("\n=== 执行结果 ===");
console.log("root 内容长度:", window.document.getElementById("root")?.innerHTML?.length || 0);
console.log("root 前 1000 字符:");
console.log((window.document.getElementById("root")?.innerHTML || "(空)").slice(0, 1000));
console.log("\n错误数量:", errors.length);
errors.forEach((e, i) => console.log(`\n错误[${i}]:`, e));
process.exit(0);
