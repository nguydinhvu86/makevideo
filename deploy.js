const { Client } = require('ssh2');

const HOST = '124.158.9.5';
const PORT = 22;
const USER = 'incall';
const PASS = '/P@ssw0rdVu';
const APP_PATH = '/www/wwwroot/makevideo';

console.log('Khởi tạo kết nối SSH tương tác (Shell Mode)...');

const conn = new Client();

conn.on('ready', () => {
    console.log('✅ Xác thực SSH thành công!');

    // Yêu cầu cấp Shell để giả lập 1 phiên Terminal như putty/mobaxterm
    conn.shell((err, stream) => {
        if (err) throw err;

        console.log('🚀 Đã mở Terminal. Đang truyền lệnh Deployment...');

        // Lắng nghe dữ liệu phản hồi
        stream.on('data', (data) => process.stdout.write(data.toString()));
        stream.stderr.on('data', (data) => process.stderr.write(data.toString()));
        stream.on('close', () => {
            console.log('\n=== Đóng kết nối ===');
            conn.end();
        });

        // Kịch bản lệnh đẩy tuần tự vào Shell thật
        const run = (cmd) => stream.write(cmd + '\n');

        run(`mkdir -p ${APP_PATH}`);
        run(`cd ${APP_PATH}`);

        run(`if [ ! -d ".git" ]; then git init && git remote add origin https://github.com/nguydinhvu86/makevideo.git; fi`);
        run(`git fetch --all`);
        run(`git reset --hard origin/master`);

        // Export NVM Path an toàn
        run(`export PATH=/www/server/nodejs/v14.17.6/bin:/www/server/nvm/versions/node/v20.9.0/bin:$PATH`);
        run(`npm install --production=false`);
        run(`npm run build`);

        // Cần đảm bảo quyền PM2
        run(`pm2 restart makevideo-ai || pm2 start npm --name "makevideo-ai" -- run start -- -p 3000`);
        run(`pm2 save`);

        run(`exit`); // Ra lệnh thoát shell để đóng script
    });

}).on('keyboard-interactive', (name, instr, instrLang, prompts, finish) => {
    // AAPanel/Ubuntu tự động ngắt Auth nếu không trả lời bằng Keyboard
    finish([PASS]);
}).on('error', (err) => {
    console.error('❌ Lỗi kết nối SSH:', err.message);
}).connect({
    host: HOST,
    port: PORT,
    username: USER,
    password: PASS,
    tryKeyboard: true,
    readyTimeout: 30000
});
