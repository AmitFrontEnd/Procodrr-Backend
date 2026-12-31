import net from "net"

const socket = net.createConnection({ host: "10.90.111.179", port: 4000 })


socket.on('data', (chunk) => {
  console.log(chunk.toString())
})

socket.on("error", () => {
  console.log("Server Lost")
})

console.log("Enter your name: after that write -n flag e.g Name -n")
process.stdin.on('data',(chunk)=>{
  socket.write(chunk)
})