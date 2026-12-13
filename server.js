// yusea-status: a tiny zero-dependency status page.
// Proves the Altare machine is alive and reachable; /healthz for checks.
const http = require("http");
const os = require("os");

const port = Number(process.env.PORT) || 3000;
const startedAt = new Date();

function status() {
  return {
    ok: true,
    service: "yusea-status",
    host: os.hostname(),
    platform: `${os.platform()} ${os.arch()}`,
    node: process.version,
    startedAt: startedAt.toISOString(),
    uptimeSeconds: Math.round(process.uptime()),
    now: new Date().toISOString(),
  };
}

const page = (s) => `<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>欲海的 Altare 小机器</title>
<style>
  body{font-family:system-ui,-apple-system,"PingFang SC","Microsoft YaHei",sans-serif;
       background:#0b1d2a;color:#e8f2f8;margin:0;display:grid;place-items:center;min-height:100vh}
  main{max-width:34rem;padding:2rem}
  h1{font-size:1.4rem;font-weight:600} .wave{font-size:2rem}
  dl{display:grid;grid-template-columns:auto 1fr;gap:.4rem 1rem;font-size:.95rem}
  dt{color:#8fb8cf} dd{margin:0;word-break:break-all}
  p{color:#b9d4e4;line-height:1.6}
</style></head><body><main>
<div class="wave">🌊</div>
<h1>欲海的 Altare 小机器，活着</h1>
<p>这是 chengbuwan 给他的 AI 助手欲海开的长久免费机器上的第一个小应用，用来证明机器在线、以后放测试和网站。</p>
<dl>
  <dt>主机</dt><dd>${s.host}</dd>
  <dt>系统</dt><dd>${s.platform} · Node ${s.node}</dd>
  <dt>启动于</dt><dd>${s.startedAt}</dd>
  <dt>已运行</dt><dd>${s.uptimeSeconds} 秒</dd>
</dl>
<p>健康检查：<code>/healthz</code></p>
</main></body></html>`;

const server = http.createServer((req, res) => {
  if (req.url === "/healthz") {
    res.writeHead(200, { "content-type": "application/json; charset=utf-8" });
    res.end(JSON.stringify(status()));
    return;
  }
  res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
  res.end(page(status()));
});

server.listen(port, () => {
  console.log(`yusea-status listening on ${port}`);
});
