// 用 jsdom 模拟浏览器环境，实际加载页面并捕获所有运行时错误
import { JSDOM } from "jsdom";

const dom = new JSDOM(
  `<!doctype html><html><head></head><body><div id="root"></div></body></html>`,
  {
    url: "http://127.0.0.1:5173/?guest=张伟",
    runScripts: "dangerously",
    resources: "usable",
    pretendToBeVisual: true,
  },
);

const { window } = dom;

// 收集所有错误
const errors = [];
window.addEventListener("error", (e) => {
  errors.push("window.error: " + (e.error?.stack || e.message));
});
window.addEventListener("unhandledrejection", (e) => {
  errors.push("unhandledrejection: " + (e.reason?.stack || e.reason));
});

// 拦截 console.error
const origErr = window.console.error.bind(window.console);
window.console.error = (...args) => {
  errors.push("console.error: " + args.map(String).join(" "));
  origErr(...args);
};

// 拦截资源加载失败
window.addEventListener("load", () => {
  setTimeout(() => {
    console.log("=== LOAD 事件触发 ===");
    console.log("页面标题:", window.document.title);
    console.log("root 内容长度:", window.document.getElementById("root")?.innerHTML?.length || 0);
    console.log("root 前 500 字符:", (window.document.getElementById("root")?.innerHTML || "").slice(0, 500));
    console.log("错误数量:", errors.length);
    errors.forEach((e, i) => console.log(`错误[${i}]:`, e));
  }, 3000);
});

setTimeout(() => {
  console.log("=== 5 秒后最终状态 ===");
  console.log("root 内容:", (window.document.getElementById("root")?.innerHTML || "").slice(0, 800));
  console.log("所有错误:", errors);
  process.exit(0);
}, 5000);

console.log("开始加载页面...");
