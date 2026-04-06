import os from 'os'
let networkData = os.networkInterfaces();

Object.keys(networkData).forEach((interfaceName) => {
    networkData[interfaceName].forEach((info) => {
      if (info.family === 'IPv4' && info.internal === false) {
            console.log(`Interfeys: ${interfaceName}`);
            console.log(`IP Manzil: ${info.address}`);
        }
    });
});