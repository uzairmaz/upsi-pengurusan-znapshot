const fs = require("fs");
const path = require("path");

const TARGET_URL = "https://www.upsi.edu.my/pengurusan-tertinggi/";

(async () => {
  const res = await fetch(TARGET_URL, {
    headers: { "user-agent": "Mozilla/5.0 (SnapshotBot)" },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const html = await res.text();

  fs.mkdirSync("docs", { recursive: true });
  fs.writeFileSync(path.join("docs", "index.html"), html);
  console.log(`Saved snapshot of ${TARGET_URL}`);
})();
