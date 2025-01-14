import React from 'react';
import './App.css';
import logodef from './assets/Logodef.webp'; // Logo principal
import icon1 from './assets/icon1.png'; // Íconos de la sección de información
import icon2 from './assets/icon2.png';
import icon3 from './assets/icon3.png';
import icon4 from './assets/icon4.png';
import icon5 from './assets/icon5.png';
import icon6 from './assets/icon6.png';


const App = () => {
  return (
    <div className="app">
      {/* Fondo */}
      <div className="background"></div>

      {/* Logo principal */}
      <div className="logos">
        <img src={logodef} alt="Logo Principal" className="logo" />
      </div>

      {/* Texto central */}
      <h1 className="title">
        Bienvenido a <br /> DataRD <span style={{ color: 'rgb(58,127,236)' }}>Salud</span>
      </h1>

      {/* Sección de información con íconos circulares */}
      <div className="icons-grid">
        <a href="#jornadas" className="icon-card">
          <div className="icon-circle">
            <img src={icon1} alt="Jornadas" className="icon-image" />
          </div>
          <h3>Jornadas de Vacunación Antirrábica 2024</h3>
          <p>Visualiza las jornadas realizadas por las DPS/DAS.</p>
        </a>
        <a href="#malaria" className="icon-card">
          <div className="icon-circle">
            <img src={icon2} alt="Malaria" className="icon-image" />
          </div>
          <h3>Reporte Casos de Malaria</h3>
          <p>Tablero con los casos de malaria.</p>
        </a>
        <a href="#mortalidad" className="icon-card">
          <div className="icon-circle">
            <img src={icon3} alt="Mortalidad" className="icon-image" />
          </div>
          <h3>Indicadores de Mortalidad</h3>
          <p>Indicadores en la República Dominicana.</p>
        </a>
        <a href="#habilitacion" className="icon-card">
          <div className="icon-circle">
            <img src={icon4} alt="Habilitación" className="icon-image" />
          </div>
          <h3>Estatus de Habilitación</h3>
          <p>Establecimientos de salud por provincia.</p>
        </a>
        <a href="#vacunaciones" className="icon-card">
          <div className="icon-circle">
            <img src={icon5} alt="Vacunaciones" className="icon-image" />
          </div>
          <h3>DIV-Vacunaciones</h3>
          <p>PAI-Vacunaciones.</p>
        </a>
        <a href="#sns" className="icon-card">
          <div className="icon-circle">
            <img src={icon6} alt="SNS" className="icon-image" />
          </div>
          <h3>SNS - Reporte de Establecimientos</h3>
          <p>Otras informaciones de salud.</p>
        </a>
      </div>
    </div>
  );
};

export default App;
