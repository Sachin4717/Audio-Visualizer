
import { useEffect,useState } from "react";
import { connectSocket } from "./socket";

export default function Transcription(){
  const [t,setT]=useState("Listening...");
  useEffect(()=>connectSocket(setT),[]);
  return <p>{t}</p>;
}
