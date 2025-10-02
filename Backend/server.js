require('dotenv').config();  // Carga .env
   const express = require('express');
   const { Pool } = require('pg');
   const app = express();
   app.use(express.json());  // Para parsear JSON en requests
   // Conexión a PostgreSQL (usa variables de .env)
   const pool = new Pool({
    user: process.env.DB_USER,      // 'postgres'
     host: process.env.DB_HOST,      // 'localhost'
     database: process.env.DB_NAME,  // 'fisi_auditorio'
     password: process.env.DB_PASSWORD,  // Tu contraseña real
     port: process.env.DB_PORT,      // 5432
   });
   // Ruta raíz de prueba
   app.get('/', (req, res) => {
     res.send('¡Backend FISI Auditorio funcionando!');
   });
   // Ruta para obtener usuarios (prueba BD)
   app.get('/usuarios', async (req, res) => {
     try {
       const result = await pool.query('SELECT * FROM usuarios');
       res.json(result.rows);  // Devuelve los datos como JSON
     } catch (err) {
       console.error(err);
       res.status(500).json({ error: 'Error al consultar BD: ' + err.message });
     }
   });
   // Ruta para registrar usuario
app.post('/api/registro', async (req, res) => {
  const { email, contrasena, nombre, rol } = req.body;
  if (!email || !contrasena || !nombre || !rol) {
    return res.status(400).json({ error: 'Todos los campos son obligatorios' });
  }
  try {
    // Verifica si el usuario ya existe
    const existe = await pool.query('SELECT * FROM usuarios WHERE email = $1', [email]);
    if (existe.rows.length > 0) {
      return res.status(400).json({ error: 'El usuario ya existe' });
    } 
    // Inserta el nuevo usuario
    await pool.query(
      'INSERT INTO usuarios (email, contrasena, nombre, rol) VALUES ($1, $2, $3, $4)',
      [email, contrasena, nombre, rol]
    );
    res.json({ mensaje: 'Usuario registrado exitosamente' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al registrar usuario: ' + err.message });
  }
});
   // Inicia el servidor
   const PORT = process.env.PORT || 3000;
   app.listen(PORT, () => {
     console.log(`Servidor corriendo en http://localhost:${PORT}`);
   });