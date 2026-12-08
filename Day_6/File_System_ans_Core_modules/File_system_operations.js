const fs = require('fs');

const filePath = 'App.js';

// fs.existsSync() is used to check if a file exists
if(fs.existsSync(filePath)){
    console.log("File exists!");
}
else{
    console.log('File does not exist.');
}

// fs.renameSync() is used to rename a file. 
//              if the file doesn't exist it returns an error

const oldPath = 'old_file.txt';
const newPath = 'new_file.txt';

try{
    fs.renameSync(oldPath, newPath);
    console.log('Filed renamed successfullly!');
}
catch(error){
    console.error('Error renaming file:', error);
}


// fs.unlinkSync() is used to delete a file
//              if the file doesn't exist it returns an error

const _filePath = 'file_to_delete.txt';

try{
    fs.unlinkSync(_filePath);
    console.log("File deleted successfully!");
} catch(error){
    console.error("Error deleting file:", error);
}