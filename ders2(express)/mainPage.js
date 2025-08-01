const path = require('path');

module.exports.page1 = (req,res) =>{
    res.sendFile(path.join(__dirname,'index.html'));
}
module.exports.page2 = (req,res) =>{
    res.sendFile(path.join(__dirname,'login.html'));
}