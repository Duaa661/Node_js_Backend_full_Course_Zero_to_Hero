import fs from "fs"

const fd = fs.openSync("text.txt", "w")

// fs.write(fd, "abc", (err, bytestream, writtenData) => {
//     console.log(bytestream)
//     console.log(writtenData)
// })
console.time()

for (let i = 1; i < 1000000; i++){
    fs.writeSync(fd,`${i}`)
}
fs.closeSync(fd)
console.timeEnd()