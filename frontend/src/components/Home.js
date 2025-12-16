import React from 'react';
import { Typography } from '@mui/material';
import Projects from './Projects';

const Home = () => {
    return (
        <div>
            <Typography variant="h4">Welcome to the Public Infrastructure Management System</Typography>
            <Projects />
        </div>
    );
};

export default Home;
