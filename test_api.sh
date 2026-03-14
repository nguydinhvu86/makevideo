cat << 'EOF' > /www/wwwroot/makevideo/test_gemini_fetch.js
const fetch = require('node-fetch');
const https = require('https');

const apiKey = "AIzaSyASGOIuqym1l1o-nb5Q0UnB1lETtgrNIB4";
const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=${apiKey}`;

console.log("SENDING NATIVE FETCH TO GEMINI...");

const agent = new https.Agent({ family: 4 });

fetch(url, {
    method: 'POST',
    agent: agent,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ contents: [{ parts: [{ text: "viết 1 đoạn giới thiệu laptop" }] }] })
})
.then(async response => {
    console.log("HTTP STATUS:", response.status);
    const data = await response.text();
    console.log("RESPONSE DATA:", data);
})
.catch(error => {
    console.error("FETCH EXCEPTION:", error);
});
EOF

export PATH=/www/server/nvm/versions/node/v24.14.0/bin:$PATH
cd /www/wwwroot/makevideo
node test_gemini_fetch.js
