import { createReadStream, createWriteStream } from "fs"
import net from "net"

const server = net.createServer((socket) => {
  socket.write('HTTP/1.1\n\n')
  const readStream = createReadStream("C:\\Users\\Amit Kumar\\Desktop\\The Paradise (2026) (Hindi DD5.1-224Kbps + Telugu) Dual Audio UnCut South Movie HD 1080p ESub.mkv")
  readStream.pipe(socket)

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