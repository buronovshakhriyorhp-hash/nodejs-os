import os from "os"

let result = os.totalmem() / 1024 / 1024
let result1 = os.freemem() / 1024 / 1024
let bandRam = (os.totalmem()-os.freemem())/1024/1024
console.log(result)
console.log(result1)
console.log(bandRam)