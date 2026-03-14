cat << 'EOF' > /www/wwwroot/makevideo/test_models.js
const fetch = require('node-fetch');
const https = require('https');
const url = 'https://generativelanguage.googleapis.com/v1beta/models?key=AIzaSyASGOIuqym1l1o-nb5Q0UnB1lETtgrNIB4';
fetch(url, {agent: new https.Agent({family: 4})}).then(r => r.json()).then(data => {
    console.log(JSON.stringify(data.models.map(m => m.name), null, 2));
}).catch(console.error);
EOF

export PATH=/www/server/nvm/versions/node/v24.14.0/bin:$PATH
cd /www/wwwroot/makevideo
node test_models.js
