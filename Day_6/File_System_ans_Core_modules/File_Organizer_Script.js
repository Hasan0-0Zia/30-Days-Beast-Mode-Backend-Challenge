const fs = require('fs');
const path = require('path');

// Hardcoded file name
const initialFileName = 'example.txt';
const organizedFileName = 'organized_file.txt';

const initialFilePath = path.resolve(__dirname, initialFileName);
const organizedFilePath = path.resolve(__dirname, organizedFileName);


try{
    if(fs.existsSync(initialFilePath) === false){
        fs.writeFileSync(initialFilePath, '');
        console.log('Created new file:', initialFileName);
    }
    else{
        console.log("File already exists:", initialFileName);
    }

    fs.appendFileSync(initialFilePath, "File organized!\n");
    console.log('Appended "File organized!" to', initialFileName);

    fs.renameSync(initialFileName, organizedFileName);
    console.log("File renamed to", organizedFileName);
}
catch(error){
    console.error("An error occured:", error);
}
