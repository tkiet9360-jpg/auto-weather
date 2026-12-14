const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, "data.json");

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

function readData() {
  try {
    if (!fs.existsSync(DATA_FILE)) {
      fs.writeFileSync(DATA_FILE, JSON.stringify({ count: 0, goal: 1000, history: [] }, null, 2));
    }
    return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
  } catch (err) {
    console.error("Lỗi đọc dữ liệu:", err);
    return { count: 0, goal: 1000, history: [] };
  }
}

function writeData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

app.get("/api/status", (_req, res) => {
  res.json(readData());
});

app.post("/api/record-success", (req, res) => {
  const data = readData();
  if (data.count < data.goal) {
    data.count += 1;
    data.history.unshift({ at: new Date().toISOString() });
    data.history = data.history.slice(0, 50);
    writeData(data);
  }
  res.json({ ok: true, ...data });
});

app.post("/api/reset", (_req, res) => {
  const data = { count: 0, goal: 1000, history: [] };
  writeData(data);
  res.json({ ok: true, ...data });
});

app.listen(PORT, () => {
  console.log(`✅ Server đang chạy trên cổng ${PORT}`);
});
