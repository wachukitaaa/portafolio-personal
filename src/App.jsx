import { useState, useEffect } from 'react';
import './index.css';

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Animación de las barras de habilidades
  useEffect(() => {
    const skillBars = document.querySelectorAll('.skill-level');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.width = entry.target.dataset.width;
        }
      });
    });
    skillBars.forEach(bar => observer.observe(bar));
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  const navItems = ['Inicio', 'Sobre mí', 'Proyectos', 'Habilidades', 'Contacto'];

  return (
    <>
      {/* Header */}
      <header className={scrolled ? 'scrolled' : ''}>
        <div className="container flex justify-between items-center py-5">
          <h1 className="text-2xl font-bold text-black">Lisbeth Cuenca</h1>

          {/* Navegación desktop */}
          <nav className="hidden md:block">
            {navItems.map(item => (
              <a
                key={item}
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(item.toLowerCase().replace(' ', '-'));
                }}
                className="text-black mx-4 hover:text-gray-700 transition font-medium"
              >
                {item}
              </a>
            ))}
          </nav>

          {/* Botón menú móvil */}
          <button
            className="text-3xl text-black md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? '✖' : '☰'}
          </button>
        </div>

        {/* Menú móvil */}
        {menuOpen && (
          <nav className="mobile-menu md:hidden">
            {navItems.map(item => (
              <a
                key={item}
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(item.toLowerCase().replace(' ', '-'));
                }}
                className="block py-4 px-8 text-black border-b border-gray-300 hover:bg-gray-100 transition"
              >
                {item}
              </a>
            ))}
          </nav>
        )}
      </header>

      {/* Hero */}
      <section id="inicio">
        <div className="container">
          <h2 className="text-5xl md:text-6xl font-bold mb-6">¡Hola! Soy Lisbeth Cuenca</h2>
          <p className="text-2xl mb-10">Desarrolladora Front-end | React | JavaScript</p>
          <div className="hero-buttons">
            <button className="btn-primary" onClick={() => scrollTo('proyectos')}>
              Ver mis proyectos
            </button>
            <button className="btn-secondary" onClick={() => scrollTo('contacto')}>
              Contáctame
            </button>
          </div>
        </div>
      </section>

      {/* Sobre mí */}
      <section id="sobre-mí" className="bg-gray-50">
        <div className="container">
          <h2>Sobre mí</h2>
          <div className="about-grid">
            <img
              src="/foto-perfil.jpg"
              alt="Lisbeth Cuenca"
              className="profile-img mx-auto"
              onError={(e) => (e.target.src = 'https://via.placeholder.com/300?text=Lisbeth+Cuenca')}
            />
            <div>
              <p className="text-lg leading-relaxed">
                Soy Lisbeth Cuenca, desarrolladora front-end apasionada por crear experiencias web elegantes, funcionales y accesibles. 
                Me especializo en React, JavaScript y diseño responsive. Disfruto transformar ideas en interfaces limpias y profesionales.
              </p>
              <p className="text-lg leading-relaxed mt-6">
                Actualmente estoy enfocada en perfeccionar mis habilidades en React, TypeScript y desarrollo full-stack, 
                siempre buscando nuevos desafíos que me permitan crecer profesionalmente y entregar soluciones de alta calidad.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Proyectos */}
      <section id="proyectos">
        <div className="container">
          <h2>Mis proyectos</h2>
          <div className="projects-grid">
            <div className="project-card">
              <div className="project-img" style={{backgroundImage: "url('https://via.placeholder.com/600x400/000000/ffffff?text=Tienda+Online')"}}></div>
              <div className="project-info">
                <h3 className="text-2xl font-bold mb-3">Tienda Online con React</h3>
                <p className="text-gray-700 mb-4">E-commerce completo con carrito, filtros y pago simulado usando React y Context API.</p>
                <div className="tech-tags">
                  <span className="tag">React</span>
                  <span className="tag">Context API</span>
                  <span className="tag">CSS</span>
                </div>
              </div>
            </div>

            <div className="project-card">
              <div className="project-img" style={{backgroundImage: "url('https://via.placeholder.com/600x400/000000/ffffff?text=Dashboard')"}}></div>
              <div className="project-info">
                <h3 className="text-2xl font-bold mb-3">Dashboard Administrativo</h3>
                <p className="text-gray-700 mb-4">Panel con gráficos interactivos y tablas usando Chart.js y autenticación.</p>
                <div className="tech-tags">
                  <span className="tag">React</span>
                  <span className="tag">Chart.js</span>
                  <span className="tag">Responsive</span>
                </div>
              </div>
            </div>

            <div className="project-card">
              <div className="project-img" style={{backgroundImage: "url('https://via.placeholder.com/600x400/000000/ffffff?text=App+Tareas')"}}></div>
              <div className="project-info">
                <h3 className="text-2xl font-bold mb-3">App de Tareas</h3>
                <p className="text-gray-700 mb-4">Gestor de tareas con drag & drop, categorías y persistencia en localStorage.</p>
                <div className="tech-tags">
                  <span className="tag">React</span>
                  <span className="tag">Drag & Drop</span>
                  <span className="tag">localStorage</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Habilidades */}
      <section id="habilidades" className="bg-gray-50">
        <div className="container">
          <h2>Habilidades</h2>
          <div className="skills-grid">
            <div><div className="flex justify-between mb-2"><span className="font-semibold">React</span><span>90%</span></div><div className="skill-bar"><div className="skill-level" data-width="90%" style={{width: 0}}></div></div></div>
            <div><div className="flex justify-between mb-2"><span className="font-semibold">JavaScript</span><span>85%</span></div><div className="skill-bar"><div className="skill-level" data-width="85%" style={{width: 0}}></div></div></div>
            <div><div className="flex justify-between mb-2"><span className="font-semibold">HTML/CSS</span><span>95%</span></div><div className="skill-bar"><div className="skill-level" data-width="95%" style={{width: 0}}></div></div></div>
            <div><div className="flex justify-between mb-2"><span className="font-semibold">Git & GitHub</span><span>80%</span></div><div className="skill-bar"><div className="skill-level" data-width="80%" style={{width: 0}}></div></div></div>
            <div><div className="flex justify-between mb-2"><span className="font-semibold">Responsive Design</span><span>90%</span></div><div className="skill-bar"><div className="skill-level" data-width="90%" style={{width: 0}}></div></div></div>
            <div><div className="flex justify-between mb-2"><span className="font-semibold">Figma</span><span>70%</span></div><div className="skill-bar"><div className="skill-level" data-width="70%" style={{width: 0}}></div></div></div>
          </div>
        </div>
      </section>

      {/* Contacto */}
      <section id="contacto">
        <div className="container">
          <h2>Contacto</h2>
          <form onSubmit={(e) => e.preventDefault()}>
            <input type="text" placeholder="Tu nombre" required />
            <input type="email" placeholder="tu@email.com" required />
            <textarea placeholder="Escribe tu mensaje aquí..." rows="6" required></textarea>
            <button type="submit">Enviar mensaje</button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <div className="container">
          <p className="text-lg">© 2025 Lisbeth Cuenca. Todos los derechos reservados.</p>
          <p className="mt-4">Hecho con ❤️ y React</p>
        </div>
      </footer>
    </>
  );
}

export default App;