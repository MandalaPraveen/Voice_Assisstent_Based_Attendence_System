import React, { useState } from 'react';

function Login({ onLogin }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleLogin = (e) => {
        e.preventDefault();
        if (!email || !password) {
            setError('Please enter email and password');
            return;
        }
        if (email === 'username123@gmail.com' && password === 'password123') {
            onLogin();
        } else {
            setError('Invalid email or password');
        }
    };

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            backgroundImage: 'url(/images/bg1.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            display: 'flex',
            justifyContent: 'flex-start', // Move content to the left
            alignItems: 'center',
            paddingLeft: '10%' // Adjust spacing from left side
        }}>
            <div style={{
                background: 'rgba(255, 255, 255, 0.9)',
                padding: '50px',
                borderRadius: '10px',
                textAlign: 'center',
                boxShadow: '0px 4px 10px rgba(0,0,0,0.3)',
                width: '500px' // Keep it compact
            }}>
                <h2>Login</h2>
                {error && <p style={{ color: 'red' }}>{error}</p>}
                <form onSubmit={handleLogin}>
                    <input 
                        type="email" 
                        placeholder="Email" 
                        value={email} 
                        onChange={(e) => setEmail(e.target.value)} 
                        required
                        style={{ width: '100%', padding: '15px', margin: '10px 0' }}
                    />
                    <input 
                        type="password" 
                        placeholder="Password" 
                        value={password} 
                        onChange={(e) => setPassword(e.target.value)} 
                        required
                        style={{ width: '100%', padding: '15px', margin: '10px 0' }}
                    />
                    <button type="submit" style={{
                        width: '100%',
                        padding: '10px',
                        backgroundColor: '#4CAF50',
                        color: 'white',
                        border: 'none',
                        borderRadius: '5px',
                        fontSize: '18px',
                        cursor: 'pointer'
                    }}>Login</button>
                </form>
            </div>
        </div>
    );
}

export default Login;