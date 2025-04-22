import React, { useState } from 'react';
import './App.css';
import logodef from './assets/logodef.png'; // Logo principal
import icon1 from './assets/icon1.png';
import icon2 from './assets/icon2.png';
import icon3 from './assets/icon3.png';
import icon4 from './assets/icon4.png';
import icon5 from './assets/icon5.png';
import icon6 from './assets/icon6.png';



const App = () => {
  const [icons, setIcons] = useState([
    { id: 1, name: "Jornadas de Vacunación", description: "Visualiza las jornadas realizadas", link: "#jornadas", image: icon1 },
    { id: 2, name: "Casos de Malaria", description: "Reporte de malaria", link: "#malaria", image: icon2 },
    { id: 3, name: "Indicadores de Mortalidad", description: "Datos de mortalidad", link: "#mortalidad", image: icon3 },
    { id: 4, name: "Estatus de Habilitación", description: "Establecimientos de salud", link: "#habilitacion", image: icon4 },
    { id: 5, name: "DIV-Vacunaciones", description: "PAI-Vacunaciones", link: "#vacunaciones", image: icon5 },
    { id: 6, name: "SNS - Reporte", description: "Datos de salud", link: "#sns", image: icon6 },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [newIcon, setNewIcon] = useState({ name: '', description: '', link: '', image: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewIcon(prev => ({ ...prev, [name]: value }));
  };

  const handleAddIcon = () => {
    const defaultIcon = "https://via.placeholder.com/100";
    const iconEntry = {
      ...newIcon,
      id: Date.now(),
      image: newIcon.image || defaultIcon,
    };
    setIcons(prev => [...prev, iconEntry]);
    setShowModal(false);
    setNewIcon({ name: '', description: '', link: '', image: '' });
  };

  return (
    <div className="app">
      <header className="header">
        <div className="logos">
          <img src={logodef} alt="Logo Principal" className="logo" />
        </div>
        <h1 className="title">
          Bienvenido al Portal de Datos de la Oficina de Coordinación<br />
          de la Gestión Desconcentrada de la Rectoría (OCGDR) <span className="salud-highlight">Salud</span>
        </h1>
        <button className="add-icon-btn" onClick={() => setShowModal(true)}>+ Agregar Ícono</button>
      </header>

      <main className="icons-grid">
        {icons.map(icon => (
          <a key={icon.id} href={icon.link} className="icon-card">
            <div className="icon-circle">
              <img src={icon.image} alt={icon.name} className="icon-image" />
            </div>
            <h3>{icon.name}</h3>
            <p>{icon.description}</p>
          </a>
        ))}
      </main>

      {showModal && (
        <div className="modal-container">
          <div className="modal-overlay" onClick={() => setShowModal(false)}></div>
          <div className="modal">
            <h2>Agregar Ícono</h2>
            <input type="text" name="name" placeholder="Nombre" value={newIcon.name} onChange={handleChange} />
            <input type="text" name="description" placeholder="Descripción" value={newIcon.description} onChange={handleChange} />
            <input type="text" name="link" placeholder="URL" value={newIcon.link} onChange={handleChange} />
            <input type="text" name="image" placeholder="URL de la imagen" value={newIcon.image} onChange={handleChange} />
            <div className="modal-actions">
              <button onClick={handleAddIcon}>Guardar</button>
              <button className="close-btn" onClick={() => setShowModal(false)}>Cerrar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
