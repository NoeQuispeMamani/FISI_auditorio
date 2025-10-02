import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './components/Login';
import Registro from './components/registro';
import Dashboard from './components/DashBoard';
import './App.css';  // Opcional, para estilos

function App() {
    return (
        <Router>
            <div className="App">
                <Routes>
                    <Route path="/login" element={<Login />} />
                    <Route path="/registro" element={<Registro onSuccess={() => window.location.href = '/login'} />} />
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/" element={<Login />} />  {/* Home = Login */}
                </Routes>
            </div>
        </Router>
    );
}

export default App;