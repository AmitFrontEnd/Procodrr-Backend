import net from "net"

const server = net.createServer()

server.listen(4000, "0.0.0.0", () => {
  console.log("server is running")
})
server.on("connection", (socket) => {
  socket.on('data', (chunk) => {
    console.log("Data Recieved ", chunk.toString())
    socket.write("Recieved your data")
  })
  console.log("Connected successfully with IP ", socket.remoteAddress)
  console.log("Connected successfully with Port ", socket.remotePort)
})