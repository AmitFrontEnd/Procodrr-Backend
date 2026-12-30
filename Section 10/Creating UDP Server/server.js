import dgram, { createSocket } from "dgram"

const socket = createSocket("udp4")

socket.on("message", (message, remoteInfo) => {
  console.log(message.toString())
  console.log(remoteInfo)
  socket.send("Recived succesfully...", remoteInfo.port,remoteInfo.address)
})

socket.bind(4000)