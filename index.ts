import { exec } from 'child_process';
import fs from 'fs';

const files: string[] = fs.readFileSync('./files.log', 'utf-8').split('\n').slice(0, -1);
console.log(files.length);
for(let file of files) {
    const cmd = `mv "${file}" ./moved_books/`;
    // console.log(cmd);
    //run the command
    exec(cmd, (error, stdout, stderr) => {
        if (error) {
            console.error(`Error occurred while moving ${file}: ${error}`);
        } else {
            console.log(`Successfully moved ${file}`);
        }
    });

}