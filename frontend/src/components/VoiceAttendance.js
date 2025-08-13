import { useState, useRef } from "react";
import axios from "axios";

const VoiceAttendance = () => {
  const [isRecording, setIsRecording] = useState(false);
  const mediaRecorder = useRef(null);
  const audioChunks = useRef([]);

  const startRecording = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    mediaRecorder.current = new MediaRecorder(stream);

    mediaRecorder.current.ondataavailable = (event) => {
      audioChunks.current.push(event.data);
    };

    mediaRecorder.current.start();
    setIsRecording(true);
  };

  const stopRecording = async () => {
    mediaRecorder.current.stop();
    mediaRecorder.current.onstop = async () => {
      const audioBlob = new Blob(audioChunks.current, { type: "audio/wav" });
      const formData = new FormData();
      formData.append("audio", audioBlob, "attendance.wav");

      try {
        const response = await axios.post("http://127.0.0.1:8000/api/mark_attendance/", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        alert(response.data.message);
      } catch (error) {
        console.error("Upload error:", error);
      }
      setIsRecording(false);
    };
  };

  return (
    <div>
      <h2>Voice Attendance</h2>
      <button onClick={isRecording ? stopRecording : startRecording}>
        {isRecording ? "Stop Recording" : "Start Recording"}
      </button>
    </div>
  );
};

export default VoiceAttendance;
