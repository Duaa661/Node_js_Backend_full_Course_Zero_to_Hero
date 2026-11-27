import http from "http"
import fs from "fs/promises"

const server = http.createServer(async(req, res) => {
    res.setHeader("access-control-allow-origin","*")
    res.setHeader("Content-Type", "image/webp")
    
const rd = await fs.open("stewam.jpg");
    const readstream = rd.createReadStream({highWaterMark:500});
    readstream.on("data", (chunk) => {
        res.write(chunk)
        readstream.pause();
        setTimeout(() => {
             readstream.resume()
        },100)
    })
    readstream.on("end", () => {
        res.end()
    })
})

server.listen(4000,"localhost",() => {
    console.log("Server Started");  
})