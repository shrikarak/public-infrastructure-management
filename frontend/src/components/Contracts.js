import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Button, Table, TableBody, TableCell, TableHead, TableRow, Paper, Typography, TextField } from '@mui/material';

const Contracts = ({ projectId }) => {
    const [contracts, setContracts] = useState([]);
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [file, setFile] = useState(null);

    useEffect(() => {
        const fetchContracts = async () => {
            const response = await axios.get(`/api/contracts?projectId=${projectId}`, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
            });
            setContracts(response.data);
        };
        fetchContracts();
    }, [projectId]);

    const handleFileChange = (e) => {
        setFile(e.target.files[0]);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        const contract = { name, description, project: { id: projectId } };
        formData.append('contract', new Blob([JSON.stringify(contract)], { type: 'application/json' }));
        formData.append('file', file);

        await axios.post('/api/contracts', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
                Authorization: `Bearer ${localStorage.getItem('token')}`
            }
        });
    };

    return (
        <Paper>
            <Typography variant="h5">Contracts</Typography>
            <form onSubmit={handleSubmit}>
                <TextField label="Name" value={name} onChange={(e) => setName(e.target.value)} />
                <TextField label="Description" value={description} onChange={(e) => setDescription(e.target.value)} />
                <input type="file" onChange={handleFileChange} />
                <Button type="submit" variant="contained">Add Contract</Button>
            </form>
            <Table>
                <TableHead>
                    <TableRow>
                        <TableCell>Name</TableCell>
                        <TableCell>Description</TableCell>
                        <TableCell>Status</TableCell>
                        <TableCell>Download</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {contracts.map((contract) => (
                        <TableRow key={contract.id}>
                            <TableCell>{contract.name}</TableCell>
                            <TableCell>{contract.description}</TableCell>
                            <TableCell>{contract.status}</TableCell>
                            <TableCell>
                                <a href={`/contracts/${contract.contentId}`} download={contract.name}>Download</a>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </Paper>
    );
};

export default Contracts;
