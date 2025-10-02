import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Dashboard = () => {
    const [data, setData] = useState(null);
    const [error, setError] = useState('');

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (!token) {
            setError('No autorizado. Redirigiendo...');
            window.location.href = '/login';
            return;
        }

        axios.get('http://localhost:5000/api/dashboard', {
            headers: { Authorization: `Bearer ${token}` }
        })
        .then(response => setData(response.data))
        .catch(err => {
            setError('Sesión expirada. Redirigiendo...');
            localStorage.removeItem('token');
            localStorage.removeItem('usuario');
            window.location.href = '/login';
        });
    }, []);

    if (error) return <p style={{ color: 'red' }}>{error}</p>;
    if (!data) return <p>Cargando...</p>;

    return (
        <div>
            <h1>{data.mensaje}</h1>
            <p>¡Estás logueado! Aquí iría el dashboard de reservas del auditorio.</p>
            <button onClick={() => {
                localStorage.removeItem('token');
                localStorage.removeItem('usuario');
                window.location.href = '/login';
            }}>Logout</button>
        </div>
    );
};

export default Dashboard;