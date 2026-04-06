import os from 'os';

let result = os.EOL === '\n' ? '\\n' : '\\r\\n';
console.log(result)