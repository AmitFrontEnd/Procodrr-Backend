import net from "net"

const socket = net.createConnection({ host: "10.90.111.179", port: 4000 })

socket.write("HI Server")

socket.on('data', (chunk) => {
  console.log(chunk.toString())
  socket.end()
})

socket.on("error", () => {
  console.log("Server Lost")
})
