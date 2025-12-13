
export function floatTo16BitPCM(f32){
  const buf=new ArrayBuffer(f32.length*2);
  const v=new DataView(buf);
  let o=0;
  for(let i=0;i<f32.length;i++,o+=2){
    let s=Math.max(-1,Math.min(1,f32[i]));
    v.setInt16(o,s<0?s*0x8000:s*0x7fff,true);
  }
  return buf;
}
