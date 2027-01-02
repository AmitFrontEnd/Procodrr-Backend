import fs from "fs";
import net from "net";

const server = net.createServer(async (socket) => {

  socket.write("HTTP/1.1 200 OKAY\n\n");

  const writeStream = fs.createWriteStream("clientFile.txt")
  socket.on("data", chunk => {
    writeStream.write(chunk)
    if (/WebKitFormBoundary.+--/.test(chunk.toString())) {
      socket.end("Got the data")
    }
  })

  socket.on("close", () => {
    console.log("Client Disconnected", socket.remoteAddress);
  });
  socket.on("error", () => {
    console.log("Client Lost", socket.remoteAddress);
  });
  console.log("Connected successfully with IP ", socket.remoteAddress);
  console.log("Connected successfully with Port ", socket.remotePort);
});

server.listen(4000, "0.0.0.0", () => {
  console.log("server is running");
});
