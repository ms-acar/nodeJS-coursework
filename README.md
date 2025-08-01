NODE JS NOTLARI

const express = require('express');
const fs = require('fs');
const path = require('path');

Node.js'te modüller, yeniden kullanılabilir kod parçalarıdır. require() fonksiyonu, başka dosyaları veya kütüphaneleri projenize dahil etmenizi sağlar.

const app = express();

Express, Node.js üzerinde çalışan popüler bir web framework'tür. express() fonksiyonu, bir web uygulaması nesnesi (uygulama örneği) oluşturur.

--STATİK DOSYA SUNUMU (Middleware kullanımı):

app.use('/public/', express.static(require('path').join(__dirname, 'public')));

/public yolu altındaki dosyaları (CSS, JS, resimler gibi) tarayıcıya doğrudan sunmak için kullanılır. Örneğin: /public/style.css gibi bir dosya tarayıcıdan çağrılabilir.

--Routing (Yönlendirme):

app.get('/', (req, res) => { ... });
app.get('/login', (req, res) => { ... });

Sunucuya gelen HTTP GET isteklerine karşılık verilen yollar tanımlanır. / ve /login gibi yollar tarayıcıdan 
çağrıldığında belirli HTML dosyaları sunulur.

--Dosya Okuma (File I/O):

require('fs').readFile('index.html', (err, data) => { ... });

Sunucu, istemciye yanıt olarak göndermek üzere dosya sisteminden bir HTML dosyası okur. Okunan dosya belirtilen ok fonksiyonunu çalıştırır.

--İstek ve Yanıt Nesneleri (Request - Response):

(req, res) => { ... }

req: Tarayıcıdan gelen isteği temsil eder (header, query, body gibi bilgiler içerir).

res: Sunucunun tarayıcıya göndereceği yanıtı temsil eder.

res.write(data);
res.end('main runtime bitti');

--Sunucu Oluşturma ve Dinleme:

app.listen(8000);
