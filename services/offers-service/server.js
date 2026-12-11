const http = require("http");

const PORT = Number(process.env.PORT || 3002);

const offers = [
  {
    id: 1,
    title: "Road Bike Week",
    discountPercent: 10,
    description: "Save 10% on selected road bikes."
  },
  {
    id: 2,
    title: "Mountain Bike Deal",
    discountPercent: 8,
    description: "Save 8% on selected mountain bikes."
  },
  {
    id: 3,
    title: "Free Workshop Check",
    discountPercent: 0,
    description: "Get a free safety check with your next bike purchase."
  }
];

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json; charset=utf-8");

  if (req.method === "GET" && req.url === "/health") {
    res.writeHead(200);
    res.end(JSON.stringify({ status: "ok", service: "offers-service" }));
    return;
  }

  if (req.method === "GET" && req.url === "/offers") {
    res.writeHead(200);
    res.end(JSON.stringify({ offers }));
    return;
  }

  res.writeHead(404);
  res.end(JSON.stringify({ error: "Not found" }));
});

server.listen(PORT, () => {
  console.log(`Offers service listening on port ${PORT}`);
});
