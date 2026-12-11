const http = require("http");

const PORT = Number(process.env.PORT || 3001);

const reviews = [
  {
    id: 1,
    customer: "Amina",
    rating: 5,
    comment: "A smooth ride and excellent service."
  },
  {
    id: 2,
    customer: "David",
    rating: 4,
    comment: "Great bike for commuting around town."
  },
  {
    id: 3,
    customer: "Grace",
    rating: 5,
    comment: "The bike arrived in excellent condition."
  }
];

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json; charset=utf-8");

  if (req.method === "GET" && req.url === "/health") {
    res.writeHead(200);
    res.end(JSON.stringify({ status: "ok", service: "reviews-service" }));
    return;
  }

  if (req.method === "GET" && req.url === "/reviews") {
    res.writeHead(200);
    res.end(JSON.stringify({ reviews }));
    return;
  }

  res.writeHead(404);
  res.end(JSON.stringify({ error: "Not found" }));
});

server.listen(PORT, () => {
  console.log(`Reviews service listening on port ${PORT}`);
});
