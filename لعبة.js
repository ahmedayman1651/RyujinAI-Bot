module.exports={اسم:"لعبة",تنفيذ(sock,msg){
const q=["مين أقوى؟","أفضل أنمي؟","تحدي: قول اسم أنمي"];
sock.sendMessage(msg.key.remoteJid,{text:"🎮 "+q[Math.floor(Math.random()*q.length)]});
}};