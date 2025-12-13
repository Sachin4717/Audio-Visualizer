
let ws;
export function connectSocket(onMsg){
  ws=new WebSocket("ws://localhost:8080");
  ws.onmessage=e=>onMsg(e.data);
}
export function sendAudio(data){
  if(ws?.readyState===1) ws.send(data);
}
