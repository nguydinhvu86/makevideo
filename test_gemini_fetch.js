const fetch = require('node-fetch');
const https = require('https');

const apiKey = "AIzaSyASGOIuqym1l1o-nb5Q0UnB1lETtgrNIB4";
const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;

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
