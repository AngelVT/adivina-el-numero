import React from 'react';
import { Alert } from '@mui/material';

const Message = ({ text }) => {
    if (!text) return null;

    let severity = 'info';
    if (text.includes('Correcto')) severity = 'success';
    else if (text.includes('mayor') || text.includes('menor')) severity = 'warning';

    return <Alert severity={severity} sx={{ mb: 2 }}>{text}</Alert>;
};

export default Message;