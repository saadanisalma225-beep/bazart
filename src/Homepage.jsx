import React from 'react';

const Homepage = () => {
  return (
    <div className="bazart-home">
      {/* En-tête avec navigation */}
      <header className="header">
        <div className="logo">Bazart</div>
        <nav className="nav">
          <a href="#">Enchères</a>
          <a href="#">Catégories</a>
          <a href="#">Artisans</a>
          <a href="#" className="btn-outline">Connexion</a>
        </nav>
      </header>

      {/* Section héro principale */}
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">L'Artisanat marocain authentique</h1>
          <p className="hero-description">
            Découvrez des pièces uniques d'artisanat traditionnel marocain. Tapis herbiers, poteries, bijoux et objets d'art aux enchères.
          </p>
          <div className="hero-buttons">
            <a href="#" className="btn-primary">Explorer les enchères</a>
            <a href="#" className="btn-secondary">En savoir plus</a>
          </div>
        </div>
      </section>

      {/* Styles internes (auto-suffisant, pas besoin de CSS externe) */}
      <style jsx>{`
        .bazart-home {
          font-family: 'Inter', system-ui, -apple-system, sans-serif;
          min-height: 100vh;
          background: linear-gradient(135deg, #fef9e8 0%, #fff5e6 100%);
        }

        .header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1.5rem 2rem;
          max-width: 1280px;
          margin: 0 auto;
          flex-wrap: wrap;
        }

        .logo {
          font-size: 1.8rem;
          font-weight: 700;
          color: #b95a2c;
          letter-spacing: -0.5px;
          background: linear-gradient(135deg, #c76b3a, #a3441a);
          background-clip: text;
          -webkit-background-clip: text;
          color: transparent;
        }

        .nav {
          display: flex;
          gap: 2rem;
          align-items: center;
          flex-wrap: wrap;
        }

        .nav a {
          text-decoration: none;
          color: #4a2e1e;
          font-weight: 500;
          transition: color 0.2s;
        }

        .nav a:hover {
          color: #b95a2c;
        }

        .btn-outline {
          border: 1.5px solid #b95a2c;
          padding: 0.5rem 1.2rem;
          border-radius: 40px;
          background: transparent;
          color: #b95a2c !important;
        }

        .btn-outline:hover {
          background: #b95a2c;
          color: white !important;
        }

        .hero {
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 4rem 2rem 6rem;
          max-width: 900px;
          margin: 0 auto;
        }

        .hero-content {
          width: 100%;
        }

        .hero-title {
          font-size: 3.2rem;
          font-weight: 800;
          color: #2c1810;
          margin-bottom: 1.2rem;
          line-height: 1.2;
        }

        .hero-description {
          font-size: 1.2rem;
          color: #5a3e2e;
          line-height: 1.6;
          margin-bottom: 2rem;
          max-width: 650px;
          margin-left: auto;
          margin-right: auto;
        }

        .hero-buttons {
          display: flex;
          gap: 1.2rem;
          justify-content: center;
          flex-wrap: wrap;
        }

        .btn-primary, .btn-secondary {
          display: inline-block;
          padding: 0.9rem 2rem;
          border-radius: 48px;
          font-weight: 600;
          text-decoration: none;
          transition: all 0.25s ease;
          font-size: 1rem;
        }

        .btn-primary {
          background-color: #b95a2c;
          color: white;
          box-shadow: 0 4px 10px rgba(185, 90, 44, 0.3);
        }

        .btn-primary:hover {
          background-color: #9e441c;
          transform: translateY(-2px);
        }

        .btn-secondary {
          background-color: transparent;
          color: #b95a2c;
          border: 1.5px solid #b95a2c;
        }

        .btn-secondary:hover {
          background-color: rgba(185, 90, 44, 0.08);
          transform: translateY(-2px);
        }

        @media (max-width: 768px) {
          .header {
            flex-direction: column;
            gap: 1rem;
            padding: 1rem;
          }
          .hero-title {
            font-size: 2.2rem;
          }
          .hero-description {
            font-size: 1rem;
          }
          .nav {
            justify-content: center;
            gap: 1.2rem;
          }
        }
      `}</style>
    </div>
  );
};

export default Homepage;