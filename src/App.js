import React, { useState } from 'react';
import './App.css';
import logodef from './assets/Logodef.webp'; // Logo principal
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
    setNewIcon({ ...newIcon, [e.target.name]: e.target.value });
  };

  const handleAddIcon = () => {
    const defaultIcon = "https://via.placeholder.com/100";
    const newEntry = { 
      ...newIcon, 
      id: icons.length + 1, 
      image: newIcon.image || defaultIcon 
    };
    setIcons([...icons, newEntry]);
    setShowModal(false);
    setNewIcon({ name: '', description: '', link: '', image: '' });
  };

  return (
    <div className="app">
      <div className="header">
        <div className="logos">
          <img src={logodef} alt="Logo Principal" className="logo" />
        </div>
        <h1 className="title">
          <span style={{ color: 'black' }}>Bienvenido a Portal de datos  oficina de coordinacion <br></br> de la gestion desconcentrada de la rectoria(OCGDR)</span> 
          <span style={{ color: 'rgb(58,127,236)' }}> Salud</span>
        </h1>
        <button className="add-icon-btn" onClick={() => setShowModal(true)}>+ Agregar Ícono</button>
      </div>

      <div className="icons-grid">
        {icons.map(icon => (
          <a key={icon.id} href={icon.link} className="icon-card">
            <div className="icon-circle">
              <img src={icon.image} alt={icon.name} className="icon-image" />
            </div>
            <h3>{icon.name}</h3>
            <p>{icon.description}</p>
          </a>
        ))}
      </div>

      {showModal && (
        <>
          <div className="modal-overlay" onClick={() => setShowModal(false)}></div>
          <div className="modal">
            <h2>Agregar Ícono</h2>
            <input type="text" name="name" placeholder="Nombre" onChange={handleChange} />
            <input type="text" name="description" placeholder="Descripción" onChange={handleChange} />
            <input type="text" name="link" placeholder="URL" onChange={handleChange} />
            <input type="text" name="image" placeholder="URL de la imagen" onChange={handleChange} />
            <button onClick={handleAddIcon}>Guardar</button>
            <button className="close-btn" onClick={() => setShowModal(false)}>Cerrar</button>
          </div>
        </>
      )}
    </div>
  );
};

export default App;
