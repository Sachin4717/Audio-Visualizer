
import WebSocket from "ws";
import dotenv from "dotenv";
dotenv.config();

export function connectDeepgram(cb){
  const dg=new WebSocket("wss://api.deepgram.com/v1/listen",{
    headers:{Authorization:`Token ${process.env.DEEPGRAM_API_KEY}`}
  });
  dg.on("message",m=>{
    const d=JSON.parse(m);
    const t=d.channel?.alternatives[0]?.transcript;
    if(t) cb(t);
  });
  return dg;
}
