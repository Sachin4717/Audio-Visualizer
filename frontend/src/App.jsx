import Visualizer from "./Visualizer";
import Transcription from "./Transcription";

export default function App() {
  return (
    <div style={{ background: "#020617", minHeight: "100vh", color: "white", padding: 20 }}>
      <h1>Live Audio Visualizer & Transcription</h1>

      <div style={{ marginTop: 20 }}>
        <Visualizer />
      </div>

      <div style={{ marginTop: 20 }}>
        <Transcription />
      </div>
    </div>
  );
}
