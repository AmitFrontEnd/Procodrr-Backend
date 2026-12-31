import { createWriteStream } from "fs"
import net from "net"

const server = net.createServer((socket) => {
  const writeStream = createWriteStream("client.mkv")
  socket.pipe(writeStream)
  writeStream.on('finish',()=>{
    console.log("File Written successfully")
  })
  socket.on("close", () => {
    console.log("Client Disconnected", socket.remoteAddress)
  })
  socket.on("error", () => {
    console.log("Client Lost", socket.remoteAddress)
  })
  console.log("Connected successfully with IP ", socket.remoteAddress)
  console.log("Connected successfully with Port ", socket.remotePort)
})

server.listen(4000, "0.0.0.0", () => {
  console.log("server is running")
})