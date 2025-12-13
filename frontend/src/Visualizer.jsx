import { useEffect, useRef } from "react";
import { startAudio } from "./audio";
import { sendAudio } from "./socket";

export default function Visualizer() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    startAudio(chunk => {
      sendAudio(chunk);

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.beginPath();
      ctx.arc(
        200,
        200,
        Math.max(10, Math.abs(chunk[0]) * 150),
        0,
        Math.PI * 2
      );
      ctx.strokeStyle = "#38bdf8";
      ctx.lineWidth = 3;
      ctx.stroke();
    });
  }, []);

  return <canvas ref={canvasRef} width="400" height="400" />;
}
