const express = require('express');
const app = express();
const path = require('path');
const mainPage = require('./mainPage');

app.use('/public/',express.static(path.join(__dirname,'public')));

app.get('/page1',mainPage.page1);
app.get('/page1/page2',mainPage.page2);

app.listen(8000);