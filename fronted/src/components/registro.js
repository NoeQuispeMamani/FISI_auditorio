import React, { useState } from 'react';
import axios from 'axios';

const Registro = ({ onSuccess }) => {
    const [formData, setFormData] = useState({ email: '', contrasena: '', nombre: '', rol: 'estudiante' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        if (formData.contrasena.length < 8) {
            setError('Contraseña debe tener al menos 8 caracteres');
            setLoading(false);
            return;
        }

        try {
            const response = await axios.post('http://localhost:5000/api/registro', formData);
            alert(response.data.mensaje);
            onSuccess();  // Redirigir a login
        } catch (err) {
            setError(err.response?.data?.error || 'Error en registro');
        }
        setLoading(false);
    };

    return (
        <div>
            <h2>Registro de Usuario</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Email (institucional):</label>
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="ejemplo@fisi.unmsm.edu.pe"
                    />
                </div>
                <div>
                    <label>Contraseña:</label>
                    <input
                        type="password"
                        name="contrasena"
                        value={formData.contrasena}
                        onChange={handleChange}
                        required
                        minLength={8}
                    />
                </div>
                <div>
                    <label>Nombre:</label>
                    <input type="text" name="nombre" value={formData.nombre} onChange={handleChange} required />
                </div>
                <div>
                    <label>Rol:</label>
                    <select name="rol" value={formData.rol} onChange={handleChange}>
                        <option value="estudiante">Estudiante</option>
                        <option value="docente">Docente</option>
                        <option value="admin">Admin</option>
                    </select>
                </div>
                {error && <p style={{ color: 'red' }}>{error}</p>}
                <button type="submit" disabled={loading}>Registrarse</button>
            </form>
        </div>
    );
};

export default Registro;