import dgram, { createSocket } from "dgram"

const socket = createSocket("udp4")

socket.on("message", (message, remoteInfo) => {
  console.log(message.toString())
  console.log(remoteInfo)
})

socket.send("Hello server...",4000,  "10.90.111.179")