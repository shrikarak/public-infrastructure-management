import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { Tabs, Tab, Box, Typography } from '@mui/material';
import Contracts from './Contracts';
import Documents from './Documents';

const Project = () => {
    const { id } = useParams();
    const [project, setProject] = useState(null);
    const [tab, setTab] = useState(0);

    useEffect(() => {
        const fetchProject = async () => {
            const response = await axios.get(`/api/projects/${id}`, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
            });
            setProject(response.data);
        };
        fetchProject();
    }, [id]);

    const handleTabChange = (event, newValue) => {
        setTab(newValue);
    };

    if (!project) {
        return <div>Loading...</div>;
    }

    return (
        <div>
            <Typography variant="h4">{project.name}</Typography>
            <Typography variant="body1">{project.description}</Typography>
            <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                <Tabs value={tab} onChange={handleTabChange}>
                    <Tab label="Contracts" />
                    <Tab label="Documents" />
                </Tabs>
            </Box>
            {tab === 0 && <Contracts projectId={id} />}
            {tab === 1 && <Documents projectId={id} />}
        </div>
    );
};

export default Project;
