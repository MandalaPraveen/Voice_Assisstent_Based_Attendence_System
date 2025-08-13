import React, { useState } from 'react';
import Login from './Login';
import AttendanceSystem from './AttendanceSystem';

function App() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    const handleLogin = () => {
        setIsLoggedIn(true);
    };

    return (
        <>
            {isLoggedIn ? <AttendanceSystem /> : <Login onLogin={handleLogin} />}
        </>
    );
}

export default App;
