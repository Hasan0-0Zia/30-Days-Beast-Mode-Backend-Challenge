// import and require() cannot be used in same file.

// import os from 'os';

// const platform = os.platform();
// console.log("Operating System platform:", platform);

const path = require('path');

const filePath = path.join('/users', 'hasan', 'documents', 'report.txt');
console.log("File Path:", filePath);