cat << 'EOF' > /www/wwwroot/makevideo/curl_test.sh
#!/bin/bash
curl -s -X POST \
  -H "Content-Type: application/json" \
  -d '{"keyword":"test"}' \
  http://127.0.0.1:3000/api/generate-script
EOF
chmod +x /www/wwwroot/makevideo/curl_test.sh
/www/wwwroot/makevideo/curl_test.sh
