import React from 'react';
import { Button } from '@mui/material';
import ReplayIcon from '@mui/icons-material/Replay';

const RestartButton = ({ onRestart }) => {
    return (
        <Button
            variant="outlined"
            color="secondary"
            startIcon={<ReplayIcon />}
            onClick={onRestart}
            sx={{ mt: 2 }}
        >
            Reiniciar Juego
        </Button>
    );
};

export default RestartButton;