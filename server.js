
const http = require("http");

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  res.writeHead(200, {
    "Content-Type": "application/json; charset=utf-8"
  });

  res.end(JSON.stringify({
    name: "NEXUS AI",
    status: "online",
    message: "Serveur NEXUS AI prêt !"
  }));
});

server.listen(PORT, () => {
  console.log("NEXUS AI démarre sur le port " + PORT);
});
