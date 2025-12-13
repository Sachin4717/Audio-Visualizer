
import { WebSocketServer } from "ws";
import { floatTo16BitPCM } from "./audio.js";
import { connectDeepgram } from "./gemini.js";

const wss=new WebSocketServer({port:8080});
wss.on("connection",ws=>{
  const dg=connectDeepgram(t=>ws.send(t));
  ws.on("message",m=>dg.send(floatTo16BitPCM(new Float32Array(m))));
});
console.log("WS server running on 8080");
