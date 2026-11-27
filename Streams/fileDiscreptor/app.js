import fs from "fs/promises"

// const fd = fs.openSync("text.txt", "r+")
// fs.writeSync(fd,"fmemfemfefefe1212")

// const readbuffer = Buffer.alloc(10)

// fs.read(3, {
//     buffer: readbuffer,
//     position: 2,
//     length: 5,
//     offSet:2
// }, (err, bytesRead, buffdata) => {
//     console.log(err)
//     console.log(bytesRead)
//     console.log(buffdata)
// })

const filehandle = await fs.open("C:\\Users\\Admin\\Desktop\\adhar.jpg", "r")
const writesteam=await fs.open("stewam.jpg","w")
const fh = filehandle.createReadStream()
const ws = writesteam.createWriteStream()
fh.pipe(ws)

// fh.on("data", (chunk) => {
//     console.log(chunk.toString())
// })