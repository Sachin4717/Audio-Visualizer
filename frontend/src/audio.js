
export async function startAudio(onChunk) {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  const ctx = new AudioContext();
  const src = ctx.createMediaStreamSource(stream);
  const proc = ctx.createScriptProcessor(4096,1,1);
  src.connect(proc);
  proc.connect(ctx.destination);
  proc.onaudioprocess = e => onChunk(e.inputBuffer.getChannelData(0));
}
