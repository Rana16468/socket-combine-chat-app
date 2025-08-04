const express = require("express");

const { Server } = require("socket.io");
const app = express();
const port = 3010;

const http = require("http");
const server = http.createServer(app);

const io = new Server(server);

io.on("connection", (socket) => {
  console.log("New User Connected");
  socket.on("chat", (mst) => {
     io.emit("sendmessage", mst);
  });

  socket.on("disconnect", () => {
    console.log("Disconnected User Connection");
  });
});

app.get("/", (req, res) => {
  res.sendFile(__dirname + "/index.html");
});

server.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
