// Q1
// const path = require ("node:path")
// function getpath(){
// console.log({
//     File: __filename,
//    Dir: __dirname
// });
// }
// getpath();

// Q2
// const path = require ("node:path");
// function getfileName(filepath){
//     return path.basename(filepath);
// }
// console.log(getfileName("/user/files/report.pdf"));

// Q3
// const path = require ("node:path");
// function buildpath(obj){
//     return path.join(obj.dir,obj.name + obj.ext);
// }
// console.log(buildpath({
//     dir:"/folder",
//     name:"app",
//     ext:".js"
// }));

// Q4
// const path = require ("node:path");
// function getextention(filepath){
//     return path.extname(filepath);

// }
// console.log(getextention("/docs/readme.md"));


//Q5
// const path = require ("node:path"); 
// function parsePath(filePath) {
//     const result = path.parse(filePath);
//     return {
//         Name: result.name,
//         Ext: result.ext
//     };
// }
// console.log(parsePath("/home/app/main.js"));




 //Q6
//  const path = require ("node:path"); 
//  function checkpath(filepath){
//     let result=
//     path.isAbsolute(filepath);

//     return result;
//  }
//  console.log(checkpath("/home/user/fileURLToPath.txt"));
 
//Q6
// const path = require ("node:path"); 
// console.log(path.isAbsolute("c:/home/user/file.txt"));

// Q7
// const path = require ("node:path"); 
// function joinsegments(a, b, c){
//     return path.join (a, b, c);
// }
// console.log(joinsegments("src","component","apps.js"));

// const path = require ("node:path");
//  console.log(path.join("src","component","apps.js"));


// Q8
// const path = require ("node:path"); 
// function resolvepath (filepath){
//     return process.cwd()+"/"+ filepath;
// }
// console.log(resolvepath("./index.js"));

// // const path = require ("node:path"); 
// console.log(path.resolve("./index.js"));




//Q9
//  const path = require ("node:path"); 
// function joinTwoPaths(path1, path2) {
//     return` ${path1}/${path2}`;
// }

// console.log(joinTwoPaths("/folder1", "folder2/file.txt"));



//Q10
// const fs = require("fs");
// function deletefile (filepath){
//     fs.unlink (filepath,(err)=>{
//         if(err){
//             console.log(err.message);
//             return
            
//         }
//         console.log("the file is deleted.");
        
//     });
// }
// deletefile("./file.txt")



//Q11
// const fs = require("fs");
// function createFolder() {
//     fs.mkdirSync("./newFolder");
//     console.log("Success");
// }

// createFolder();



//Q12
// const EventEmitter = require("events");
// const myEmitter = new EventEmitter();
// myEmitter.once("start", function () {
//     console.log("Welcome!");
// });
// myEmitter.emit("start");


//Q13
// const EventEmitter = require("events");
// const myEmitter = new EventEmitter();
// myEmitter.on("login", (username) => {
//     console.log("User logged in: " + username);
// });
// myEmitter.emit("login", "Ahmed");

//Q14
// const fs = require("fs");
// const data = fs.readFileSync("./notes.text")


//Q15
// const fs = require("fs");
// function writeFile() {
//     fs.writeFile("./async.txt", "Async save", (err) => {
//         if (err) {
//             console.log(err);
            
//         }else{
//         console.log("done");
//         }
//     });
// }
// writeFile();




//Q16
// const fs = require("fs");
// console.log(fs.existsSync("./note.txt"));

//Q17
// const os = require ("node:os")
// function getsysteminfo(){
//     return{
//         platform: os.platform(),
//         Arch: os.arch()
//     };
// }
// console.log(getsysteminfo());


//Q18
// const fs = require("node:fs")
// const readable = fs.createReadStream("./big.txt")
// readable.on("data",(chunk)=>{
//     console.log(chunk.toString());
    
// })



//Q19
// const fs = require("node:fs");
// const readable = fs.createReadStream("./source.txt");
// const writeable = fs.createWriteStream("./dest,txt");
// readable.on ("data",(chunk)=>{
//     writeable.write(chunk);
// });
// readable.on("end",()=>{
//     writeable.end();
//     console.log("file copied using stream");
    
// });



//Q20
// const fs = require ("node:fs");
// const zlip = require("node:zlipe");
// const {pipeline} = require("stream");
// pipeline(
//     fs.createReadStream("./data.txt"),
//     zlip.createGzip(),
//     fs.createWriteStream("./data.txt.gz"),
//     (err)=>{
//         if (err){
//             console.log(err);
            
//         }else{
//             console.log("file compressed successfully");
            
//         }
//     }
    
// );

