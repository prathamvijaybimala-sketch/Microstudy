const fs=require("node:fs"),run=require("node:child_process").execFileSync
const opts={stdio:'inherit'}
if(!fs.existsSync('android')) run('npx',['cap','add','android'],opts)
run('npx',['cap','sync','android'],opts)
fs.chmodSync('android/gradlew',0o755)
run('./gradlew',['assembleDebug','--no-daemon'],{...opts,cwd:'android'})
