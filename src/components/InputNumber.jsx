import React from 'react';
import { TextField, Button, Box } from '@mui/material';

const InputNumber = ({ value, onChange, onSubmit }) => {
    return (
        <Box component="form" onSubmit={onSubmit} sx={{ display: 'flex', gap: 2, mb: 2 }}>
            <TextField
                type="number"
                label="Ingresa un número"
                value={value}
                onChange={onChange}
                inputProps={{ min: 1, max: 100 }}
            />
            <Button type="submit" variant="contained" color="primary">
                Adivinar
            </Button>
        </Box>
    );
};

export default InputNumber;