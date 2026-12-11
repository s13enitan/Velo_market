const http = require("http");

const PORT = Number(process.env.PORT || 3003);

const slots = [
  {
    id: 1,
    date: "2026-12-15",
    time: "09:00",
    location: "Douala",
    available: true
  },
  {
    id: 2,
    date: "2026-12-15",
    time: "13:00",
    location: "Yaounde",
    available: true
  },
  {
    id: 3,
    date: "2026-12-16",
    time: "10:30",
    location: "Buea",
    available: true
  }
];

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json; charset=utf-8");

  if (req.method === "GET" && req.url === "/health") {
    res.writeHead(200);
    res.end(JSON.stringify({ status: "ok", service: "workshop-service" }));
    return;
  }

  if (req.method === "GET" && req.url === "/workshop-slots") {
    res.writeHead(200);
    res.end(JSON.stringify({ slots }));
    return;
  }

  res.writeHead(404);
  res.end(JSON.stringify({ error: "Not found" }));
});

server.listen(PORT, () => {
  console.log(`Workshop service listening on port ${PORT}`);
});
