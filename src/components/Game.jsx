import React, { useState } from 'react';
import { Box, Typography } from '@mui/material';
import InputNumber from './InputNumber';
import Message from './Message';
import RestartButton from './RestartButton';

const Game = () => {
    const [targetNumber, setTargetNumber] = useState(generateRandomNumber());
    const [userNumber, setUserNumber] = useState('');
    const [message, setMessage] = useState('');
    const [attempts, setAttempts] = useState(0);

    function generateRandomNumber() {
        return Math.floor(Math.random() * 100) + 1;
    }

    const handleChange = (e) => setUserNumber(e.target.value);

    const handleSubmit = (e) => {
        e.preventDefault();
        const num = Number(userNumber);
        if (num < 1 || num > 100) {
            setMessage('El número debe estar entre 1 y 100');
            return;
        }

        setAttempts(prev => prev + 1);

        if (num === targetNumber) {
            setMessage(`¡Correcto! Lo lograste en ${attempts + 1} intento(s).`);
        } else if (num < targetNumber) {
            setMessage('El número es mayor');
        } else {
            setMessage('El número es menor');
        }
    };

    const handleRestart = () => {
        setTargetNumber(generateRandomNumber());
        setUserNumber('');
        setMessage('');
        setAttempts(0);
    };

    return (
        <Box sx={{ maxWidth: 400, mx: 'auto', mt: 5, textAlign: 'center' }}>
            <Typography variant="h4" gutterBottom>
                Juego: Adivina el número
            </Typography>
            <InputNumber value={userNumber} onChange={handleChange} onSubmit={handleSubmit} />
            <Message text={message} />
            <RestartButton onRestart={handleRestart} />
            <Typography variant="body1" sx={{ mt: 2 }}>
                Intentos: {attempts}
            </Typography>
        </Box>
    );
};

export default Game;