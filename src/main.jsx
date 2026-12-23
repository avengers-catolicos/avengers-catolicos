
import React from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

function App() {
  return (
    <div>
      <header className="header">
        <h2>⚔ AVENGERS CATÓLICOS</h2>
        <nav>
          <a href="#inicio">Início</a>
          <a href="#fe">Doutores da Fé</a>
          <a href="#geek">Universo Geek</a>
          <a href="#artigos">Artigos</a>
          <a href="#sobre">Sobre</a>
        </nav>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="hero-content">
            <span className="tag">DOUTORES DA FÉ</span>
            <h1>AVENGERS<br />CATÓLICOS</h1>
            <h3>Heróis da fé. Uma geração que não tem vergonha de acreditar.</h3>
            <p>
              A fé católica e o universo geek se encontram.
              Conheça os santos, descubra a Igreja e explore
              o mundo dos super-heróis com um olhar cristão.
            </p>
            <a className="btn" href="#fe">EXPLORAR UNIVERSO</a>
          </div>
        </section>

        <section className="section" id="fe">
          <span className="tag">CONHECIMENTO E SANTIDADE</span>
          <h2>DOUTORES DA FÉ</h2>
          <p>Conheça os grandes santos e pensadores da Igreja Católica.</p>

          <div className="cards">
            <article className="card">
              <h3>Santo Agostinho</h3>
              <p>Fé, filosofia e a busca pela verdade.</p>
            </article>

            <article className="card">
              <h3>São Tomás de Aquino</h3>
              <p>Razão, conhecimento e teologia.</p>
            </article>

            <article className="card">
              <h3>Santa Teresa de Ávila</h3>
              <p>O caminho da oração e da espiritualidade.</p>
            </article>
          </div>
        </section>

        <section className="section dark" id="geek">
          <span className="tag">FÉ E CULTURA POP</span>
          <h2>UNIVERSO GEEK</h2>
          <p>
            Marvel, DC, filmes, séries e super-heróis:
            uma nova maneira de refletir sobre virtudes,
            escolhas e valores cristãos.
          </p>
        </section>

        <section className="section" id="artigos">
          <span className="tag">CONTEÚDO E FORMAÇÃO</span>
          <h2>ARTIGOS E REFLEXÕES</h2>
          <p>Em breve, conteúdos sobre fé, Igreja e cultura geek.</p>
        </section>

        <section className="section dark" id="sobre">
          <h2>NOSSA MISSÃO</h2>
          <p>
            Mostrar que é possível amar a Igreja Católica
            e também gostar do universo geek.
            A fé não precisa ficar de fora da cultura.
          </p>
        </section>
      </main>

      <footer>
        <h3>AVENGERS CATÓLICOS</h3>
        <p>
          Heróis da fé. Uma geração que não tem vergonha de acreditar.
        </p>
        <p>© 2026 Avengers Católicos — Doutores da Fé</p>
      </footer>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
