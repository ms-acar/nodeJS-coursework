// const http = require('http');
// const fs = require('fs');

const server = require('http').createServer((req,res) =>{

if(req.url == '/'){
        require('fs').readFile('index.html',(err,data) =>{
        res.write(data);
            res.end('runtime bitti');
    });
}
if(req.url == '/login'){
        require('fs').readFile('login.html',(err,data) =>{
        res.write(data);
            res.end('runtime bitti');
    });
}
});

server.listen(8000);//kullanıcının hangi porta istekte bulunacağı belirtilir.