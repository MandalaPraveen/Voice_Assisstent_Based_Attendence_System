import React, { useState } from "react";
import { BrowserRouter as Router, Link } from "react-router-dom";
import "./App.css";

function App() {
    const [activeComponent, setActiveComponent] = useState(null);
    const [attendanceRecords, setAttendanceRecords] = useState([]);

    return (
        <Router>
            <div className="app-container">
                <div className="sidebar">
                    <h1 className="dashboard-title">Dashboard</h1>
                    <ul className="button-list">
                        <li>
                            <Link to="#" className="dashboard-button" onClick={() => setActiveComponent('attendance')}>
                                Voice Attendance
                            </Link>
                        </li>
                        <li>
                            <Link to="#" className="dashboard-button" onClick={() => setActiveComponent('list')}>
                                Attendance List
                            </Link>
                        </li>
                        <li>
                            <Link to="#" className="dashboard-button" onClick={() => setActiveComponent('tasks')}>
                                Task Manager
                            </Link>
                        </li>
                    </ul>
                </div>
                <main className="main-content">
                    {activeComponent && (
                        <div className="centered">
                            {activeComponent === 'attendance' && <VoiceAttendance setAttendanceRecords={setAttendanceRecords} />}
                            {activeComponent === 'list' && <AttendanceList attendanceRecords={attendanceRecords} />}
                            {activeComponent === 'tasks' && <TaskManager />}
                        </div>
                    )}
                </main>
            </div>
        </Router>
    );
}

function VoiceAttendance({ setAttendanceRecords }) {
    const [isRecording, setIsRecording] = useState(false);
    const [message, setMessage] = useState("");

    const startRecording = () => {
        setIsRecording(true);
        setMessage("");

        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRecognition) {
            alert("Speech recognition not supported.");
            return;
        }

        const recognition = new SpeechRecognition();
        recognition.lang = "en-US";

        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript.toLowerCase();
            const spokenMessage = `You said: "${transcript}". Marking attendance.`;
            
            setMessage(spokenMessage);
            setAttendanceRecords(prevRecords => [...prevRecords, transcript]);
            
            // Text-to-Speech Feature
            const synth = window.speechSynthesis;
            const utterance = new SpeechSynthesisUtterance(spokenMessage);
            synth.speak(utterance);
        };

        recognition.onerror = () => setMessage("Error in speech recognition.");
        recognition.onend = () => setIsRecording(false);

        recognition.start();
    };

    return (
        <div className="section">
            <h2>Voice Attendance</h2>
            <button onClick={startRecording} className="record-btn">
                {isRecording ? "Recording..." : "Start Recording"}
            </button>
            <p className="message">{message}</p>
        </div>
    );
}

function AttendanceList({ attendanceRecords }) {
    return (
        <div className="section">
            <h2>Attendance List</h2>
            {attendanceRecords.length === 0 ? (
                <p>No attendance records available.</p>
            ) : (
                <ul className="attendance-list">
                    {attendanceRecords.map((record, index) => (
                        <li key={index} className="attendance-item">{record}</li>
                    ))}
                </ul>
            )}
        </div>
    );
}

function TaskManager() {
    const [tasks, setTasks] = useState([]);
    const [taskInput, setTaskInput] = useState("");

    const addTask = () => {
        if (taskInput.trim() !== "") {
            setTasks([...tasks, taskInput]);
            setTaskInput("");
        }
    };

    return (
        <div className="section">
            <h2>Task Manager</h2>
            <input
                type="text"
                placeholder="Add new task..."
                value={taskInput}
                onChange={(e) => setTaskInput(e.target.value)}
            />
            <button onClick={addTask}>Add Task</button>
            <ul className="task-list">
                {tasks.map((task, index) => (
                    <li key={index} className="task-item">{task}</li>
                ))}
            </ul>
        </div>
    );
}

export default App;
