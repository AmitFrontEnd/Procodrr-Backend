import fs from "fs/promises";
import net from "net";

const server = net.createServer(async (socket) => {
  const fileHandle = await fs.open(
    "C:\\Users\\Amit Kumar\\Desktop\\The Paradise (2026) (Hindi DD5.1-224Kbps + Telugu) Dual Audio UnCut South Movie HD 1080p ESub.mkv",
  );
  const { size: fileSize } = await fileHandle.stat();
  socket.write("HTTP/1.1 200 OKAY\n");
  socket.write("Content-Disposition:attachment; filename=test.mkv\n");
  socket.write(`Content-Length:${fileSize}\n\n`);
  const readStream = fileHandle.createReadStream();
  readStream.pipe(socket);
  // readStream.on('data',(chunk)=>{
  //   socket.write(chunk)
  //   readStream.pause()
  //   setTimeout(()=>{
  //     readStream.resume()
  //   },0)
  // })

  readStream.on('pause', () => {
    console.log("stream paused")
  })
  readStream.on('resume', () => {
    console.log("stream resumed")
  })
  socket.on('close', () => {
    readStream.destroy()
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
