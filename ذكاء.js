const axios = require('axios');

module.exports = {
  اسم: "ذكاء",
  async تنفيذ(sock, msg, args, { إعداد }){
    const نص = args.join(" ");
    if(!نص) return sock.sendMessage(msg.key.remoteJid,{text:"اكتب سؤالك"});

    const رد = await axios.post("https://api.openai.com/v1/chat/completions",{
      model:"gpt-4o-mini",
      messages:[{role:"user", content:نص}]
    },{
      headers:{ Authorization:`Bearer ${إعداد.مفتاح_الذكاء}` }
    });

    await sock.sendMessage(msg.key.remoteJid,{
      text: رد.data.choices[0].message.content
    });
  }
};