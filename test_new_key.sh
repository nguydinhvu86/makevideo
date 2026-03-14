cat << 'EOF' > /www/wwwroot/makevideo/test_new_key.js
const fetch = require('node-fetch');
const https = require('https');
const url = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=AIzaSyCIev8Y3AXueri5wxi8w9oznA8E_8IwmTA';
console.log('SENDING NATIVE FETCH...');
fetch(url, {
    method: 'POST',
    agent: new https.Agent({ family: 4 }),
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ contents: [{ parts: [{ text: 'viết 1 đoạn giới thiệu tivi' }] }] })
})
.then(r => r.json())
.then(data => {
    console.log('REPLY:', JSON.stringify(data, null, 2));
})
.catch(console.error);
EOF
export PATH=/www/server/nvm/versions/node/v24.14.0/bin:$PATH
cd /www/wwwroot/makevideo
node test_new_key.js
