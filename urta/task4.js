import os from 'os'
let result = os.cpus()[0].times.idle
let result1 = os.cpus()[0].model
let result2 = os.cpus()[0].speed


console.log(result, "|", result1,"|", result2)



