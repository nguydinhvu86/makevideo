const fetch = require('node-fetch');
const https = require('https');
const url = 'https://generativelanguage.googleapis.com/v1beta/models?key=AIzaSyASGOIuqym1l1o-nb5Q0UnB1lETtgrNIB4';
fetch(url, { agent: new https.Agent({ family: 4 }) }).then(r => r.json()).then(data => {
    const fs = require('fs');
    fs.writeFileSync('/www/wwwroot/makevideo/models.json', JSON.stringify(data.models.map(m => m.name), null, 2));
    console.log("DONE");
}).catch(console.error);
