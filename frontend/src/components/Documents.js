import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Button, Table, TableBody, TableCell, TableHead, TableRow, Paper, Typography, TextField } from '@mui/material';

const Documents = ({ projectId }) => {
    const [documents, setDocuments] = useState([]);
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [file, setFile] = useState(null);

    useEffect(() => {
        const fetchDocuments = async () => {
            const response = await axios.get(`/api/documents?projectId=${projectId}`, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
            });
            setDocuments(response.data);
        };
        fetchDocuments();
    }, [projectId]);

    const handleFileChange = (e) => {
        setFile(e.target.files[0]);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        const document = { name, description, project: { id: projectId } };
        formData.append('document', new Blob([JSON.stringify(document)], { type: 'application/json' }));
        formData.append('file', file);

        await axios.post('/api/documents', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
                Authorization: `Bearer ${localStorage.getItem('token')}`
            }
        });
    };

    return (
        <Paper>
            <Typography variant="h5">Documents</Typography>
            <form onSubmit={handleSubmit}>
                <TextField label="Name" value={name} onChange={(e) => setName(e.target.value)} />
                <TextField label="Description" value={description} onChange={(e) => setDescription(e.target.value)} />
                <input type="file" onChange={handleFileChange} />
                <Button type="submit" variant="contained">Add Document</Button>
            </form>
            <Table>
                <TableHead>
                    <TableRow>
                        <TableCell>Name</TableCell>
                        <TableCell>Description</TableCell>
                        <TableCell>Download</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {documents.map((document) => (
                        <TableRow key={document.id}>
                            <TableCell>{document.name}</TableCell>
                            <TableCell>{document.description}</TableCell>
                            <TableCell>
                                <a href={`/documents/${document.contentId}`} download={document.name}>Download</a>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </Paper>
    );
};

export default Documents;
