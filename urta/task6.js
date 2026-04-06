import os from 'os'
setInterval(() => {
  let hozirgiVaqt = new Date().toLocaleTimeString();
  let bushRam = (os.freemem() / 1024 / 1024).toFixed(2);
  
  let cpu = os.cpus().length;
  
  console.clear();
  console.log(`Vaqt: ${hozirgiVaqt}`);
  console.log(`bush Ram: ${bushRam}`)
  console.log(`CPU yadrolari: ${cpu}`)
}, 3000)