cat << 'EOF' > /www/wwwroot/makevideo/test_25.js
const fetch = require('node-fetch');
const https = require('https');
const url = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=AIzaSyASGOIuqym1l1o-nb5Q0UnB1lETtgrNIB4';
console.log("SENDING NATIVE FETCH...");
fetch(url, {
    method: 'POST',
    agent: new https.Agent({ family: 4 }),
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ contents: [{ parts: [{ text: "hi" }] }] })
})
.then(r => r.json())
.then(data => {
    console.log("REPLY:", JSON.stringify(data, null, 2));
})
.catch(console.error);
EOF

export PATH=/www/server/nvm/versions/node/v24.14.0/bin:$PATH
cd /www/wwwroot/makevideo
node test_25.js
