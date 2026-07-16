// 直接用 esbuild 编译并执行关键模块，捕获真实运行时错误
import { build } from "esbuild";
import { pathToFileURL } from "url";

const files = [
  "src/lib/types.ts",
  "src/lib/phase.ts",
  "src/lib/format.ts",
  "src/lib/seed.ts",
  "src/lib/store.ts",
  "src/hooks/useVisitTracker.ts",
  "src/hooks/useGuestName.ts",
];

for (const f of files) {
  try {
    const result = await build({
      entryPoints: [f],
      bundle: false,
      format: "esm",
      write: false,
      logLevel: "silent",
    });
    console.log(`✓ ${f} 编译成功 (${result.outputFiles[0].contents.length}B)`);
  } catch (e) {
    console.log(`✗ ${f} 编译失败:`, e.message);
  }
}

// 测试 store 的实际运行（模拟 localStorage）
globalThis.localStorage = {
  _d: {},
  getItem(k) { return this._d[k] ?? null; },
  setItem(k, v) { this._d[k] = String(v); },
  removeItem(k) { delete this._d[k]; },
};
globalThis.window = { localStorage: globalThis.localStorage };

console.log("\n=== 测试 store.ts 实际执行 ===");
try {
  const mod = await import("./src/lib/store.ts");
  console.log("store 加载成功");
  console.log("settings.groomName:", mod.useWeddingStore.getState().settings.groomName);
  console.log("settings.weddingDate:", mod.useWeddingStore.getState().settings.weddingDate);
  console.log("guests 数量:", mod.useWeddingStore.getState().guests.length);
  console.log("resolvePhase:", mod.resolvePhase(mod.useWeddingStore.getState().settings));
} catch (e) {
  console.log("✗ store 执行失败:", e.stack || e.message);
}
