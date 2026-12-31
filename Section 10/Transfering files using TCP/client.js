import { createReadStream } from "fs"
import net from "net"

const socket = net.createConnection({ host: "10.90.111.179", port: 4000 })

process.stdin.on('data', (chunk) => {
  if (chunk.toString().trim() === 'send') {
    const readStream = createReadStream("C:\\Users\\Amit Kumar\\Desktop\\The Paradise (2026) (Hindi DD5.1-224Kbps + Telugu) Dual Audio UnCut South Movie HD 1080p ESub.mkv")
    readStream.pipe(socket)

    readStream.on('end', () => {
      console.log("File reading completed...")
    })
  }
})
socket.on('data', (chunk) => {
  console.log(chunk.toString())
})

socket.on("error", () => {
  console.log("Server Lost")
})
