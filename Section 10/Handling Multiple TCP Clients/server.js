import net from "net"

process.stdin.on('data', (chunk) => {
  const [name, message] = chunk.toString().trim().split(/\s+/)
  let isOnlyOneToSend = false
  if (name) {
    allSockets.forEach(elem => {
      if (elem.name === name) {
        elem.socket.write(message)
        isOnlyOneToSend = true
      }
    })
  }
  if (!isOnlyOneToSend) {
    allSockets.forEach(elem => {
      elem.socket.write(chunk)
    })
  }
})
const allSockets = []

const server = net.createServer((socket) => {
  let alreadyExists = false
  socket.on('data', (chunk) => {
    if (chunk.toString().includes("-n")) {
      const [name, flag] = chunk.toString().trim().split(/\s+/)
      allSockets.forEach(elem => {
        if (elem && flag === "-n" && elem.name === name) {
          socket.write("Username already exists, Please choose a unique name")
          alreadyExists = true
          socket.end()
        }
      })
      if (chunk.toString().includes("-n") && !alreadyExists) {
        allSockets.push({ name, socket })
      }
    }
    else {
      allSockets.forEach(elem => {
        elem.socket.write(chunk)
      })
      console.log(chunk.toString())
    }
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