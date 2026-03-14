cat << 'EOF' > /home/incall/test_gemini.js
const axios = require('axios');
const https = require('https');

const apiKey = "AIzaSyASGOIuqym1l1o-nb5Q0UnB1lETtgrNIB4";
const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;

console.log("SENDING REQUEST TO GEMINI...");

axios.post(
    url,
    {
        contents: [{ parts: [{ text: "hi" }] }],
    },
    {
        httpsAgent: new https.Agent({ family: 4 }),
        timeout: 10000,
        headers: { 'Content-Type': 'application/json' }
    }
)
.then(response => {
    console.log("SUCCESS:", response.status);
    console.log("DATA:", response.data);
})
.catch(error => {
    console.error("AXIOS ERROR!");
    if (error.response) {
        console.error("STATUS:", error.response.status);
        console.error("DATA:", error.response.data);
    } else {
        console.error("MESSAGE:", error.message);
    }
});
EOF

export PATH=/www/server/nvm/versions/node/v24.14.0/bin:$PATH
cd /www/wwwroot/makevideo
node /home/incall/test_gemini.js
