"use client";

import { useEffect } from "react";
import Image from "next/image";

const INSTAGRAM_URL = "https://www.instagram.com/gbeauty_studio_/";
const WHATSAPP_MESSAGE =
  "Olá! Vi o site da G Beauty Studio e gostaria de agendar um horário.";
const WHATSAPP_URL = `https://wa.me/5543996501867?text=${encodeURIComponent(
  WHATSAPP_MESSAGE,
)}`;

const services = [
  ["01", "Mechas & iluminação", "Luz, dimensão e movimento em harmonia com você."],
  ["02", "Tratamentos capilares", "Cuidado profundo para força, maciez e brilho."],
  ["03", "Noivas & penteados", "Beleza pensada para momentos que ficam na memória."],
  ["04", "Maquiagem", "Acabamentos elegantes que valorizam seus traços."],
  ["05", "Unhas", "Detalhes impecáveis, do clássico ao contemporâneo."],
  ["06", "Cauterização", "Reconstrução e cuidado técnico para fios saudáveis."],
] as const;

const gallery = [
  { src: "/brand/result-waves.webp", alt: "Cabelo longo com ondas e brilho natural" },
  { src: "/brand/result-honey.webp", alt: "Cabelo iluminado em tons de mel" },
  { src: "/brand/result-process.webp", alt: "Profissional finalizando ondas em cabelo longo" },
  { src: "/brand/bride-editorial.webp", alt: "Noiva produzida no G Beauty Studio" },
  { src: "/brand/result-brunette.webp", alt: "Cabelo castanho iluminado visto por trás" },
] as const;

function ArrowUpRight({ small = false }: { small?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      className={`arrow-icon${small ? " arrow-icon-small" : ""}`}
      fill="none"
      focusable="false"
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M5.25 12.75 12.75 5.25M7.25 5.25h5.5v5.5"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
    </svg>
  );
}

export default function Home() {
  useEffect(() => {
    const items = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.dataset.visible = "true";
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8%", threshold: 0.12 },
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#inicio" aria-label="G Beauty Studio — início">
          <span className="wordmark-g">G</span>
          <span>Beauty Studio</span>
        </a>
        <nav aria-label="Navegação principal">
          <a href="#experiencia">O studio</a>
          <a href="#servicos">Serviços</a>
          <a href="#resultados">Resultados</a>
        </nav>
        <a className="header-cta" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
          Agendar <ArrowUpRight />
        </a>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-copy" data-reveal>
          <p className="eyebrow">G Beauty Studio · Jacarezinho</p>
          <h1>
            Sua beleza,
            <em> elevada.</em>
          </h1>
          <p className="hero-intro">
            Técnica, cuidado e um olhar atento para revelar a sua melhor versão.
          </p>
          <div className="hero-actions">
            <a className="button button-dark" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
              Agendar horário <ArrowUpRight />
            </a>
            <a className="text-link" href="#resultados">
              Ver resultados
            </a>
          </div>
        </div>

        <figure className="hero-visual" data-reveal>
          <Image
            src="/brand/hero.webp"
            alt="Profissional do G Beauty Studio em ambiente claro e sofisticado"
            width={1134}
            height={2016}
            priority
            sizes="(max-width: 900px) 100vw, 57vw"
          />
          <figcaption>
            <span>Beleza com intenção</span>
            <span>Desde o primeiro detalhe</span>
          </figcaption>
        </figure>
        <span className="hero-index" aria-hidden="true">01</span>
      </section>

      <section className="experience section" id="experiencia">
        <div className="section-mark" data-reveal>
          <span>01</span>
          <p>A experiência</p>
        </div>
        <div className="experience-copy" data-reveal>
          <p className="display-copy">
            Mais do que transformar cabelos, criamos uma experiência de cuidado
            <em> feita para você.</em>
          </p>
          <div className="experience-note">
            <p>
              Cada atendimento começa pela escuta. Técnica, sensibilidade e atenção
              aos detalhes se encontram para valorizar o que você tem de mais bonito.
            </p>
            <span>Atendimento personalizado</span>
          </div>
        </div>
      </section>

      <section className="services section" id="servicos">
        <div className="services-heading" data-reveal>
          <div>
            <p className="eyebrow">Serviços</p>
            <h2>Seu momento de cuidado, do seu jeito.</h2>
          </div>
          <p>
            Uma curadoria de serviços para cuidar, transformar e produzir — sempre
            respeitando sua beleza e o seu estilo.
          </p>
        </div>

        <div className="services-layout">
          <figure className="services-image" data-reveal>
            <Image src="/brand/bride-studio.webp" alt="Noiva pronta no G Beauty Studio" width={1288} height={2294} sizes="(max-width: 900px) 82vw, 38vw" />
            <figcaption>Produção para noivas</figcaption>
          </figure>
          <div className="service-list">
            {services.map(([number, title, description]) => (
              <article className="service-row" key={title} data-reveal>
                <span>{number}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
                <ArrowUpRight small />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="results section" id="resultados">
        <div className="results-heading" data-reveal>
          <p className="eyebrow">Trabalhos reais</p>
          <h2>
            Resultados que
            <em> falam por si.</em>
          </h2>
          <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="text-link">
            Ver mais no Instagram <ArrowUpRight small />
          </a>
        </div>
        <div className="editorial-grid">
          {gallery.map((image, index) => (
            <figure className={`gallery-item item-${index + 1}`} key={image.src} data-reveal>
              <Image src={image.src} alt={image.alt} width={1200} height={1500} sizes="(max-width: 600px) 82vw, 33vw" />
            </figure>
          ))}
        </div>
      </section>

      <section className="trust section">
        <figure className="trust-image" data-reveal>
          <Image src="/brand/beauty-portrait.webp" alt="Cliente com cabelo e maquiagem finalizados" width={1284} height={1712} sizes="(max-width: 600px) 78vw, 36vw" />
        </figure>
        <div className="trust-copy" data-reveal>
          <p className="eyebrow">Cuidado que se sente</p>
          <blockquote>
            “Cada mulher é única. Cada atendimento também precisa ser.”
          </blockquote>
          <p>
            Há mais de 10 anos, o mesmo propósito guia cada transformação: valorizar
            a beleza feminina com cuidado, técnica e atenção em cada detalhe.
          </p>
          <div className="trust-signature">
            <Image src="/brand/logo.webp" alt="Logo G Beauty Studio" width={150} height={150} />
            <span>G Beauty Studio<br />Beleza com propósito</span>
          </div>
        </div>
      </section>

      <section className="final-cta">
        <div data-reveal>
          <p className="eyebrow">Seu próximo momento</p>
          <h2>
            Pronta para a sua
            <em> transformação?</em>
          </h2>
          <p>Vamos conversar sobre o resultado que você deseja.</p>
          <a className="button button-light" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
            Agendar pelo WhatsApp <ArrowUpRight />
          </a>
        </div>
      </section>

      <footer>
        <a className="wordmark wordmark-footer" href="#inicio" aria-label="G Beauty Studio — voltar ao início">
          <span className="wordmark-g">G</span>
          <span>Beauty Studio</span>
        </a>
        <div>
          <p>Jacarezinho · PR</p>
          <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">Instagram <ArrowUpRight small /></a>
          <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">WhatsApp <ArrowUpRight small /></a>
        </div>
        <p className="footer-note">Atendimento personalizado para celebrar a sua beleza.</p>
      </footer>

      <a className="mobile-booking" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
        Agendar pelo WhatsApp <ArrowUpRight />
      </a>
    </main>
  );
}
