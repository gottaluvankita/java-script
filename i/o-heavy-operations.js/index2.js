const fs = require('fs');
const path = require('path');

//ALL TASK HAPPENS ONE BY ONE 

//const contents = fs.readFileSync(path.join(__dirname, 'h.txt'), 'utf8');
//const contents2 = fs.readFileSync(path.join(__dirname, 'h2.txt'), 'utf8');
//console.log(contents2);

// ALL TASK HAPPENS SIMULTANEOUSLY
const contents = fs.readFile(path.join(__dirname, 'h.txt'), 'utf8' , function(err, contents){
        console.log(contents); 
     });
const contents2 = fs.readFile(path.join(__dirname, 'h2.txt'), 'utf8' , function(err, contents2){
        console.log(contents2); 
     });
console.log("I am the last line of code in index.js file");

// the last line of code will be executed first because the above two readFile functions are asynchronous and they will be executed in the background. So, the last line of code will be executed first and then the contents of the files will be printed in the console.
// as we used readFile function which is asynchronous, so the contents of the files will be printed in the console after the last line of code is executed unlike readFileSync function which is synchronous and it will block the execution of the code until the contents of the files are read and printed in the console.