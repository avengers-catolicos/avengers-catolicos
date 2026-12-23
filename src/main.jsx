
import React from 'react';
import { createRoot } from 'react-dom/client';

function App() {
  return (
    <>
      <style>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body { background: #090909; color: white; font-family: Arial, sans-serif; }
        header { background: #111; padding: 22px 7%; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 20px; border-bottom: 2px solid #b51f27; }
        header h2 { color: #e52b35; }
        nav { display: flex; gap: 20px; flex-wrap: wrap; }
        nav a { color: white; text-decoration: none; }
        nav a:hover { color: #e52b35; }
        .hero { min-height: 570px; padding: 90px 9%; display: flex; align-items: center; background: radial-gradient(circle at 80% 50%, #64151b, #171010 50%, #090909 85%); }
        .hero-content { max-width: 700px; }
        .tag { color: #e8c36a; letter-spacing: 4px; font-size: 12px; font-weight: bold; }
        h1 { font-size: clamp(45px, 8vw, 85px); margin: 25px 0; line-height: 1; }
        .hero h3 { color: #e8c36a; margin-bottom: 20px; }
        p { color: #bbb; line-height: 1.8; }
        .btn { display: inline-block; margin-top: 25px; padding: 15px 25px; background: #b51f27; color: white; text-decoration: none; font-weight: bold; }
        section { padding: 85px 9%; }
        section h2 { font-size: 35px; margin: 20px 0; }
        .dark { background: #101010; }
        .cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 20px; margin-top: 35px; }
        .card { background: #1b1b1b; padding: 30px; border: 1px solid #333; border-bottom: 3px solid #b51f27; }
        .card h3 { color: #e8c36a; margin-bottom: 15px; }
        footer { text-align: center; padding: 40px 20px; background: #050505; border-top: 1px solid #b51f27; }
        footer h3 { color: #e52b35; margin-bottom: 15px; }
        @media(max-width: 600px) {
          header { justify-content: center; text-align: center; }
          nav { justify-content: center; }
          .hero { padding: 70px 7%; }
          section { padding: 65px 7%; }
        }
      `}</style>

      <header>
        <h2>⚔ AVENGERS CATÓLICOS</h2>
        <nav>
          <a href="#inicio">Início</a>
          <a href="#santos">Santos</a>
          <a href="#geek">Universo Geek</a>
          <a href="#artigos">Artigos</a>
          <a href="#sobre">Sobre</a>
        </nav>
      </header>

      <main>
        <div className="hero" id="inicio">
          <div className="hero-content">
            <span className="tag">DOUTORES DA FÉ</span>
            <h1>AVENGERS<br />CATÓLICOS</h1>
            <h3>Heróis da fé. Uma geração que não tem vergonha de acreditar.</h3>
            <p>A fé católica e o universo geek se encontram. Conheça os santos, descubra a Igreja e explore filmes, séries e super-heróis com um olhar cristão.</p>
            <a className="btn" href="#santos">EXPLORAR UNIVERSO</a>
          </div>
        </div>

        <section id="santos">
          <span className="tag">CONHECIMENTO E SANTIDADE</span>
          <h2>DOUTORES DA FÉ</h2>
          <p>Conheça grandes santos e pensadores da Igreja Católica.</p>
          <div className="cards">
            <article className="card">
              <h3>Santo Agostinho</h3>
              <p>Fé, filosofia e busca pela verdade.</p>
            </article>
            <article className="card">
              <h3>São Tomás de Aquino</h3>
              <p>Razão, conhecimento e teologia.</p>
            </article>
            <article className="card">
              <h3>Santa Teresa de Ávila</h3>
              <p>O caminho da oração e espiritualidade.</p>
            </article>
          </div>
        </section>

        <section className="dark" id="geek">
          <span className="tag">FÉ E CULTURA POP</span>
          <h2>UNIVERSO GEEK</h2>
          <p>Marvel, DC, animes, filmes e séries: uma nova maneira de refletir sobre virtudes, escolhas e valores cristãos.</p>
        </section>

        <section id="artigos">
          <span className="tag">CONTEÚDO E FORMAÇÃO</span>
          <h2>ARTIGOS E REFLEXÕES</h2>
          <p>Conteúdos sobre fé, Igreja e cultura geek.</p>
        </section>

        <section className="dark" id="sobre">
          <span className="tag">NOSSA MISSÃO</span>
          <h2>FÉ SEM VERGONHA DE ACREDITAR</h2>
          <p>Mostrar que é possível amar a Igreja Católica e também gostar do universo geek.</p>
        </section>
      </main>

      <footer>
        <h3>AVENGERS CATÓLICOS</h3>
        <p>Heróis da fé. Uma geração que não tem vergonha de acreditar.</p>
        <p>© 2026 Avengers Católicos — Doutores da Fé</p>
      </footer>
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
