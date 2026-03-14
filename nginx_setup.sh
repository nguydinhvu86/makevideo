echo "/P@ssw0rdVu" | sudo -S chattr -i /www/server/panel/vhost/nginx/ins.tsol.com.vn.conf 2>/dev/null

cat << 'EOF' > /tmp/ins.tsol.com.vn.conf
server {
    listen 81;
    server_name ins.tsol.com.vn;
    
    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
EOF

echo "/P@ssw0rdVu" | sudo -S cp /tmp/ins.tsol.com.vn.conf /www/server/panel/vhost/nginx/ins.tsol.com.vn.conf
echo "/P@ssw0rdVu" | sudo -S /www/server/nginx/sbin/nginx -s reload
echo "ĐÃ ĐỔI SANG PORT 81 BỎ QUA AAPANEL SSL INJECTION."
