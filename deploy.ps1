$HostName = "124.158.9.5"
$UserName = "incall"
$Password = "/P@ssw0rdVu"

$ScriptBlock = @"
    export PATH=/www/server/nodejs/v14.17.6/bin:/www/server/nvm/versions/node/v20.9.0/bin:`$PATH
    export APPPATH=/www/wwwroot/makevideo
    
    mkdir -p `$APPPATH && cd `$APPPATH
    if [ ! -d ".git" ]; then
        echo "Initialize Git repo..."
        git init
        git remote add origin https://github.com/nguydinhvu86/makevideo.git
    fi
    
    echo "Fetching Code from GitHub Master..."
    git fetch --all
    git reset --hard origin/master
    
    echo "Installing Packages..."
    npm install --production=false
    
    echo "Building Next.js Production Build..."
    npm run build
    
    echo "Restarting PM2 Service..."
    pm2 restart makevideo-ai || pm2 start npm --name "makevideo-ai" -- run start -- -p 3000
    pm2 save
"@

# Encode script to single line for SSH transmission
$EncodedCommand = $ScriptBlock -replace "`n", " ; " -replace "`r", ""

Write-Host "VBA SendKeys SSH Automator starting..."
$wshell = New-Object -ComObject wscript.shell;
$wshell.Run("ssh -t -o StrictHostKeyChecking=no $UserName@$HostName `"$EncodedCommand`"", 1, $false)
Start-Sleep -Seconds 2
$wshell.SendKeys("$Password~")

Write-Host "✅ Deployment command pushed successfully via SSH PTY tunnel."
