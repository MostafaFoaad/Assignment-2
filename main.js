const path=require("path");
const fs=require("fs");
const eventEmitter=require('events');
const os=require("os");
var emitter=new eventEmitter();
const dirname=(path.dirname(__filename));
const filename=(path.basename(__filename));
const thePath=path.join(dirname,filename);
//1
 function questionOne(){ 
console.log({File:path.join(dirname,filename),Dir:dirname});
}
questionOne(); 
//2
  function questionTwo(filePath){
    return path.basename(filePath);
} 
console.log(questionTwo(thePath)); 
//3
function questionThree(pathObject){
    console.log(path.format(pathObject));
}
questionThree({ dir: "/folder", name: "app", ext: ".js"})
//4
function questionFour(filePath){
    return path.extname(filePath);
}
console.log(questionFour(thePath));
//5
function questionFive(filePath){
    return {Name:path.parse(filePath).name,Ext:path.parse(filePath).ext}
}
console.log(questionFive(thePath));
//6
function questionSix(filePath){
    return path.isAbsolute(filePath)
}
console.log(questionSix(thePath))
//7
function questionSeven(...multipleSegments){
    return path.join(...multipleSegments)
}
console.log(questionSeven("src","components","App.js"));
//8
function questionEight(text){
    return path.resolve(text);
}
console.log(questionEight("index.js"));
//9
function questionNine(pathOne,pathTwo){
    return path.join(pathOne,pathTwo)
}
console.log(questionNine("folder1","folder2/file.txt"));
//10
function questionTen(){
    fs.unlink("./file.txt",function(err){
        if(err)
            console.log("There is an error")
        else
            console.log("The file.txt is deleted")
    })
}
questionTen();
//11
function questionEleven(){
    try{
        fs.mkdirSync("newfolder");
        console.log("Success");
    }

    catch(err){
        console.log("There is an error");
    }
}
questionEleven();
//12
emitter.on("start",()=>{
    console.log("welcome event triggered!");
})
emitter.emit("start")
//13
emitter.on("login",(username)=>{
    console.log(`user logged in ${username}`);
})
emitter.emit("login","Ahmed")
//14
const content=fs.readFileSync("./notes.txt","utf-8")
console.log(content);
//15
fs.writeFile("./async.txt","Asyncsave",function(err){
    if(err){
        console.log("There is an error ")
    }
})
//16
/* fs.readdir("./newfolder",(err)=>{
    if(err)
        console.log("false");
    else
        console.log("true");
}) */
if(fs.existsSync("newfolder"))
    console.log("true");
else
    console.log("false");
//17
function questionSeventeen(){
    return {Platform:os.platform(),Arch:os.arch()}
}
console.log(questionSeventeen());