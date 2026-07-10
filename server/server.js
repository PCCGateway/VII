const path = require("path");
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const app = express();
const server = http.createServer(app);
const io = new Server(server);
const PUBLIC_DIR = path.join(__dirname, "..", "public");
app.use(express.static(PUBLIC_DIR));
app.get("/", (_req, res) => res.sendFile(path.join(PUBLIC_DIR, "index.html")));
io.on("connection", socket => {
  socket.emit("serverStatus", {version:"1.0.0", multiplayerReady:false});
});
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log(`Sociologopoly running on port ${PORT}`));
