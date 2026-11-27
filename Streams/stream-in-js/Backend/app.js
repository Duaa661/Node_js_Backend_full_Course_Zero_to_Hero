import http from "http"
import fs from "fs/promises"

const server = http.createServer(async(req, res) => {
    res.setHeader("access-control-allow-origin","*")
    res.setHeader("Content-Type", "text/plain")
    
const rd = await fs.open("abc.txt");
    const readstream = rd.createReadStream({highWaterMark:2});
    readstream.on("data", (chunk) => {
        res.write(chunk)
        readstream.pause();
        setTimeout(() => {
             readstream.resume()
        },200)
    })
    readstream.on("end", () => {
        res.end()
    })
})

server.listen(4000,"localhost",() => {
    console.log("Server Started");  
})