import React, {useState, useEffect} from 'react';
import './App.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars } from '@fortawesome/free-solid-svg-icons';
import { faStar } from '@fortawesome/free-solid-svg-icons'; // Asegúrate de importar el ícono que vas a usar
import { faPlayCircle } from '@fortawesome/free-solid-svg-icons';

import { faRocket } from '@fortawesome/free-solid-svg-icons'; // Cambia esto por el ícono que desees


const App = () => {











  const [detallesVisibles, setDetallesVisibles] = useState([false, false, false]);

  const toggleDetalle = (index) => {
    const nuevos = [...detallesVisibles];
    nuevos[index] = !nuevos[index];
    setDetallesVisibles(nuevos);
  };
  
  const [mostrarModal, setMostrarModal] = useState(false);

  const [mostrarContacto, setMostrarContacto] = useState(false);
  const [mostrarPoliticas, setMostrarPoliticas] = useState(false);



  const cerrarMenu = () => {
    const checkbox = document.getElementById("menu-bar");
    if (checkbox) checkbox.checked = false;
  };
  
  return (
    <div>
      <header>
        <a href="#" className="logo">
          <span>Tus</span>Oficios.com
        </a>

        <input type="checkbox" id="menu-bar" />
        <label htmlFor="menu-bar">
          <FontAwesomeIcon icon={faBars}  /> {/* Ícono del menú */}
        </label>

        <nav className="navbar">
        <a href="#inicio" onClick={cerrarMenu}>Inicio</a>
  <a href="#detalles" onClick={cerrarMenu}>Objetivo</a>
  <a href="#acerca_de" onClick={cerrarMenu}>Quienes somos</a>
  <a href="#precios" onClick={cerrarMenu}>Formar parte</a>
  <a
  href="#"
  onClick={(e) => {
    e.preventDefault();
    setMostrarPoliticas(true);
    cerrarMenu();
  }}
>
  Políticas
</a>

  <a
    href="#"
    className="btn-descargar"
    onClick={() => {
      setMostrarModal(true);
      cerrarMenu();
    }}
  >
    Descargar App
  </a>

        </nav>
      </header>
      <section className="inicio" id="inicio">
        <div className="content">
          <h3
          style={{
            marginBottom: "4rem",
    
          }}
          >
       ¡Hola y bienvenidos a <span>TusOficios Publicidad</span>!

          </h3>
          


         
          
        </div>
        <div className="image">
      <img 
   
      src="../sp.png ">
      </img>
        </div>
      </section>

      <section className="carrusel-loop sin-altura-extra">
  <div className="carrusel-fondo" />
  <div className="carrusel-track">
    {Array.from({ length: 16 }).map((_, i) => (
      <div className="ticket" key={i}>
        <img src={`../sp${(i % 4) + 1}.png`} alt={`ticket-${i}`} />
      </div>
    ))}
  </div>
</section>
{mostrarPoliticas && (
  <div
    style={{
      position: "fixed",
      top: 0,
      left: 0,
      width: "100vw",
      height: "100vh",
      backgroundColor: "rgba(0,0,0,0.6)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      zIndex: 9999,
      backdropFilter: "blur(4px)",
    }}
    onClick={() => setMostrarPoliticas(false)}
  >
    <div
      onClick={(e) => e.stopPropagation()}
      style={{
        background: "#ffffff",
        padding: "3rem 2rem",
        maxWidth: "500px",
        width: "90%",
        borderRadius: "1.5rem",
        position: "relative",
        boxShadow: "0 8px 30px rgba(0,0,0,0.25)",
        textAlign: "center",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "1.5rem",
        transition: "all 0.3s ease-in-out",
      }}
    >
      {/* Botón de cerrar */}
      <button
        onClick={() => setMostrarPoliticas(false)}
        style={{
          position: "absolute",
          top: "1.2rem",
          right: "1.2rem",
          background: "none",
          border: "none",
          fontSize: "1.8rem",
          color: "#444",
          cursor: "pointer",
        }}
      >
        ❌
      </button>

      {/* Título */}
      <h2 style={{ fontSize: "1.8rem", color: "#194990", margin: 0 }}>
        Términos y Políticas
      </h2>

      {/* Imagen centrada */}
      <img
        src="./plo.png"
        alt="Términos y políticas"
        style={{
          width: "130px",
          height: "auto",
          marginBottom: "1rem"
        }}
      />

      {/* Botón grande */}
      <a
        href="https://branched-romano-72b.notion.site/T-RMINOS-DE-USO-Y-PRIVACIDAD-1dab29845b59803194e1e93d7ebfc8ea"
        target="_blank"
        rel="noopener noreferrer"
        style={{
          display: "inline-block",
          background: "linear-gradient(135deg, #194990, #163d7a)",
          color: "#ffffff",
          padding: "18px 32px",
          fontSize: "1.2rem",
          borderRadius: "12px",
          fontWeight: "bold",
          letterSpacing: "0.5px",
          textDecoration: "none",
          boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
          transition: "transform 0.2s ease",
        }}
        onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
        onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
      >
        Ver Términos y Políticas
      </a>
    </div>
  </div>
)}



{mostrarModal && (
  <div className="modal-overlay">
    <div className="modal-contenido">
      <h3>Descarga la App</h3>
      <div className="botones-modal">
  <a
    href="https://play.google.com/store/apps/details?id=com.cris1012.X1"
    target="_blank"
    rel="noreferrer"
    className="btn-store"
  >
    <img src="../google-play.png" alt="Play Store" />
    Play Store
  </a>
  <a
    href="https://apps.apple.com/mx/app/tusoficios-encuentra-negocios/id6473470031"
    target="_blank"
    rel="noreferrer"
    className="btn-store"
  >
    <img src="../applenegro.png" alt="App Store" />
    App Store
  </a>
</div>

      <button onClick={() => setMostrarModal(false)} className="btn-cerrar-modal">
        Cerrar
      </button>
    </div>
  </div>
)}


<section className="detalles" id="detalles">
  <div className="caja-contenedor">
  {[
  {
    title: "Visibilidad",
    texto: "Hacemos visible el talento local",
    img: "../mapa.png",
    extra: "Damos luz al esfuerzo de quienes trabajan con dignidad, para que su labor ocupe el lugar que merece en nuestra comunidad.",
  },
  {
    title: "Conexión",
    texto: "Conectamos personas con oficios locales",
    img: "../cc.png",
    extra: "Creamos puentes entre manos que trabajan y personas que confían, fortaleciendo los lazos dentro de nuestra comunidad.",
  },
  {
    title: "Preservación",
    texto: "Preservamos el valor del trabajo tradicional",
    img: "../ppp.png",
    extra: "Protegemos el valor de los oficios y de quienes los ejercen, para que continúen formando parte de nuestra comunidad.",
  }
    ].map((item, i) => (
      <div key={i} className="caja-wrapper">
        <div className="caja futuristic-card fade-in" style={{ borderRadius: "2rem" }}>
          <img src={item.img} alt={item.title} />
          <h3>{item.title}</h3>
          <p>{item.texto}</p>
          <button className="btn" onClick={() => toggleDetalle(i)}>
            {detallesVisibles[i] ? "CERRAR" : "VER MÁS"}
          </button>
        </div>

        {detallesVisibles[i] && (
          <div className="mini-modal fade-in">
            <div className="mini-modal-content">
              <h4>Información</h4>
              <p>{item.extra}</p>
              <button className="btn btn-cerrar" onClick={() => toggleDetalle(i)}>Cerrar</button>
            </div>
          </div>
        )}
      </div>
    ))}
  </div>
</section>
<section className="caratula-video-pro" id="caratula">
  <div className="contenedor-caratula-video">
    <div className="caratula-texto-superior">
    <h2>¡Observa el video y sigue nuestro canal de Youtube!</h2>

    </div>

    <div
      className="miniatura-video"
      onClick={() => window.open("https://youtu.be/hDRStvgiRsI?si=gyKU1M0yB-uf-wye", "_blank")}
    >
      <img
        src="../sp.png"
        alt="Miniatura video TusOficios"
        className="miniatura-img"
      />
      <div className="overlay-play">
        <FontAwesomeIcon icon={faPlayCircle} className="play-yt" />
        <h3>¿Qué es TusOficios?</h3>
      </div>
    </div>
  </div>
</section>



      <section className="formar-parte" id="precios">
      <h2 className="titulo-seccion">¿Cómo formar parte de TusOficios?</h2>

      <div className="contenido-formar-parte">
        <div className="pasos-formar">
          {[
            {
              titulo: "Contáctanos",
              texto: "Contacta nuestro número oficial de WhatsApp",
            },
            {
              titulo: "Registro",
              texto: "Completa el formulario que te proporcionaremos",
            },
            {
              titulo: "Revisión",
              texto: "Nuestro equipo revisara si cumples con los requisitos",
            },
            {
              titulo: "Publicación",
              texto: "Tu oficio está visible en nuestra app.",
            },
          ].map((paso, i) => (
            <div
              className="tarjeta-paso"
              key={i}
              onClick={() => i === 0 && setMostrarContacto(!mostrarContacto)}
              style={{ cursor: i === 0 ? "pointer" : "default" }}
            >
            <div className="numero-paso">{i + 1}</div>
<h3 style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
  {paso.titulo}
  {i === 0 && (
    <span style={{ marginLeft: "0.5rem" }}>
      <img
        src={mostrarContacto ? "../mas.png" : "../www.png"} // usa otro ícono cuando está abierto
        alt="icono"
        style={{
          height: "28px",
          width: "28px",
          transform: mostrarContacto ? "rotate(45deg)" : "rotate(0deg)",
          transition: "transform 0.3s ease",
        }}
      />
    </span>
  )}
</h3>

            
              <p>{paso.texto}</p>

              {i === 0 && mostrarContacto && (
                <div className="contacto-desplegado">
                  <p style={{ marginBottom: "0.5rem" }}>Contactar vía WhatsApp:</p>
                  <a
                    href="https://wa.me/5216145507572"
                    target="_blank"
                    rel="noreferrer"
                    className="btn-whatsapp"
                  >
                    <img src="../u.png" alt="WhatsApp" />
                    614 550 7572
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>


<section className="acerca_de" id="acerca_de">
  <h1 className="heading">Quienes somos</h1>
  <div className="columna">
    <div className="image">
      <img src="../mejor-amiga.png" alt="Presentación TusOficios" />
    </div>

    <div className="content">
      <h3 style={{ textAlign: "center", marginBottom: 10 }}>
        Hola, somos jóvenes emprendedores de la ciudad de Chihuahua.
      </h3>

      <p style={{ textAlign: "justify", marginBottom: 15 }}>
        Creamos una app diseñada para dar visibilidad a los oficios que dan identidad y movimiento a nuestra ciudad. Sabemos que detrás de cada oficio hay personas, historias y esfuerzo que merecen ser reconocidos. A través de nuestra plataforma, tu trabajo se vuelve visible, cercano y presente en el día a día de la comunidad.
      </p>

      <p style={{ textAlign: "justify", marginBottom: 15 }}>
        ¡Únete a nosotros y hagamos visible el valor de tu oficio, para que esto suceda juntos!
      </p>

      <div className="bottons">
        <a
          href="https://play.google.com/store/apps/details?id=com.cris1012.X1&pcampaignid=web_share"
          className="btn google-play"
        >
          Descargar en Google Play
          <img src="../google-play.png" alt="Google Play" />
        </a>

        <a
          href="https://apps.apple.com/mx/app/tusoficios-encuentra-negocios/id6473470031"
          className="btn app-store"
        >
          Descargar en App Store
          <img src="../manzana.png" alt="App Store" />
        </a>
      </div>

      
    </div>
  </div>
</section>



<footer className="footer">
  <div className="caja-contenedor">
    <div className="caja">
      <h3> tusoficios.com</h3>
      <p style={{ textAlign: "justify" }}>
  Sitio web informativo sobre la app de TusOficios, disponible en todas las plataformas. Algunos iconos disponibles en esta web fueron extraídos de: 
  <p> </p>
  <span style={{ color: "green", fontWeight: "bold" }}>
     FLATICON CON LICENCIA PREMIUM.
  </span>
</p>

    </div>

    <div className="caja">
      <h3>Enlaces Rápidos</h3>
      <ul>
        <li><a href="#inicio">Inicio</a></li>
        <li><a href="#detalles">Preguntas</a></li>
        <li><a href="#acerca_de">Descargar</a></li>
        <li><a href="#precios">Formar parte</a></li>
      </ul>
    </div>

    <div className="caja">
      <h3>Contacto</h3>
      <p>Chihuahua, Chihuahua, México</p>

      {/* Teléfono */}
      <div className="info">
        <a href="https://wa.me/5216145507572" style={{ display: "flex", alignItems: "center", textDecoration: "none", color: "inherit" }}>
          <img src="../llamada-telefonica.png" style={{ width: 20, height: 20, marginRight: 8 }} />
          <span>+52 614 550 7572</span>
        </a>
      </div>

      {/* Correo */}
      <div className="info">
        <a href="mailto:tusoficioscuu@gmail.com" style={{ display: "flex", alignItems: "center", textDecoration: "none", color: "inherit" }}>
          <img src="../sobre.png" style={{ width: 20, height: 20, marginRight: 8 }} />
          <span>tusoficioscuu@gmail.com</span>
        </a>
      </div>

      {/* Instagram */}
      <div className="info">
        <a href="https://www.instagram.com/tusoficioscuu?igsh=MWZmYzZhbzQ2bHViYQ==" target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", textDecoration: "none", color: "inherit" }}>
          <img src="../instagram.png" style={{ width: 20, height: 20, marginRight: 8 }} />
          <span>@tusoficioscuu</span>
        </a>
      </div>

      {/* Facebook */}
      <div className="info">
        <a href="https://www.facebook.com/share/191U7JvnC8/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", textDecoration: "none", color: "inherit" }}>
          <img src="../facebook.png" style={{ width: 20, height: 20, marginRight: 8, }} />
          <span>tusoficioscuu</span>
        </a>
      </div>
    </div>
  </div>

  <div className="creditos">
    &copy; 2025 TusOficios.com. Todos los derechos reservados.
  </div>
</footer>

    </div>
  );
};

export default App;