const express = require('express');
const app = express();
const path = require('path');

app.use('/public/',express.static(path.join(__dirname,'public')));

const indexControl = (req,res) =>{
    console.log(res);
    res.sendFile(path.join(__dirname,'index.html'));
}

const loginControl = (req,res) =>{
    console.log(res);
    res.sendFile(path.join(__dirname,'login.html'));
}

app.get('/',indexControl);
app.get('/login',loginControl);

app.listen(8000);
//---------------------V2--------------------------

// app.get('/',(req,res)=>{
//     console.log(req);
//     require('fs').readFile('index.html',(err,data) =>{
//     res.write(data);
//     res.end('main runtime bitti');
//     });
// });

// app.get('/login',(req,res)=>{
//     console.log(req);
//     require('fs').readFile('login.html',(err,data) =>{
//     res.write(data);
//     res.end('main runtime bitti');
//     });
// });

// app.listen(8000);

//---------------------V3--------------------------

// const mainControl = (req,res) =>{
//     require('fs').readFile('index.html',(err,data) =>{
//     res.write(data);
//     res.end('main runtime bitti');
//     });
// }

// const loginControl = (req,res) =>{
//     require('fs').readFile('login.html',(err,data) =>{
//     res.write(data);
//     res.end('login runtime bitti');
//     });
// }
// const router = new Object();
// router['/'] = mainControl;
// router['/login'] = loginControl;

// const server = require('http').createServer((req,res) =>{

// if(req.url in router){
//     router[req.url](req,res);
// }
// });

// server.listen(8000);