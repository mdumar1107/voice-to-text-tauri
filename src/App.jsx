import { useEffect, useRef, useState } from "react";
import "./App.css";

function App() {
  const [listening, setListening] = useState(false);
  const [text, setText] = useState("");

  const mediaRecorderRef = useRef(null);
  const socketRef = useRef(null);

  const startListening = async () => {
    setText("");
    setListening(true);

    // 1️⃣ Get microphone access
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

    // 2️⃣ Create WebSocket to Deepgram
    const socket = new WebSocket(
      "wss://api.deepgram.com/v1/listen?punctuate=true&language=en",
      ["token", import.meta.env.VITE_DEEPGRAM_API_KEY]
    );

    socket.onopen = () => {
      console.log("Deepgram connected");

      // 3️⃣ Create MediaRecorder
      const mediaRecorder = new MediaRecorder(stream, {
        mimeType: "audio/webm",
      });

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0 && socket.readyState === 1) {
          socket.send(event.data);
        }
      };

      mediaRecorder.start(250); // send audio every 250ms
      mediaRecorderRef.current = mediaRecorder;
    };

    socket.onmessage = (message) => {
      const data = JSON.parse(message.data);
      const transcript =
        data.channel?.alternatives?.[0]?.transcript;

      if (transcript) {
        setText((prev) => prev + transcript + " ");
      }
    };

    socket.onerror = (err) => {
      console.error("WebSocket error:", err);
    };

    socketRef.current = socket;
  };

  const stopListening = () => {
    setListening(false);

    mediaRecorderRef.current?.stop();
    socketRef.current?.close();
  };

  return (
  <div style={{ padding: "2rem", textAlign: "center" }}>
    <h1>🎙️ Voice-to-Text App (Deepgram)</h1>

    {!listening ? (
      <button onClick={startListening}>Start Listening</button>
    ) : (
      <button onClick={stopListening}>Stop Listening</button>
    )}

    <br /><br />

    <textarea
      rows={8}
      value={text}
      onChange={(e) => setText(e.target.value)}
      readOnly={listening} // editable only when not listening
      placeholder={
        listening
          ? "Listening..."
          : "You can edit the text here after stopping"
      }
      style={{
        width: "80%",
        padding: "10px",
        backgroundColor: listening ? "#2a2a2a" : "#1e1e1e",
        cursor: listening ? "not-allowed" : "text",
      }}
    />
  </div>
);
}

export default App;
