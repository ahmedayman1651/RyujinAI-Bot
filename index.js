const { default: makeWASocket, useMultiFileAuthState } = require('@whiskeysockets/baileys');
const fs = require('fs');
const إعداد = require('./config');

const الأوامر = new Map();
const قاعدة_الجروبات = {};

fs.readdirSync('./commands').forEach(file=>{
  const cmd = require('./commands/' + file);
  الأوامر.set(cmd.اسم, cmd);
});

async function تشغيل(){
  const { state, saveCreds } = await useMultiFileAuthState("auth");
  const sock = makeWASocket({ auth: state });

  sock.ev.on("creds.update", saveCreds);

  sock.ev.on("group-participants.update", async (data)=>{
    const إعدادات = قاعدة_الجروبات[data.id];
    if(!إعدادات) return;

    for(let user of data.participants){
      if(data.action === "add" && إعدادات.ترحيب){
        await sock.sendMessage(data.id,{text:`👋 أهلاً @${user.split('@')[0]}\n${إعدادات.ترحيب}`, mentions:[user]});
      }
      if(data.action === "remove" && إعدادات.مغادرة){
        await sock.sendMessage(data.id,{text:`💔 وداعاً @${user.split('@')[0]}\n${إعدادات.مغادرة}`, mentions:[user]});
      }
    }
  });

  sock.ev.on("messages.upsert", async ({ messages })=>{
    const msg = messages[0];
    if(!msg.message) return;

    const النص = msg.message.conversation || msg.message.extendedTextMessage?.text;
    if(!النص || !النص.startsWith(إعداد.البادئة)) return;

    const args = النص.slice(1).split(" ");
    const اسم = args.shift().toLowerCase();

    const cmd = الأوامر.get(اسم);
    if(cmd){
      try{
        cmd.تنفيذ(sock, msg, args, { إعداد, قاعدة_الجروبات });
      }catch(e){
        console.log(e);
      }
    }
  });
}

تشغيل();