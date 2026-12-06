import { useEffect, useState } from "react";
import { galleryImages } from "../data/galleryImages";

function ImageCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (
      isPaused ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      setActiveIndex(
        (currentIndex) => (currentIndex + 1) % galleryImages.length,
      );
    }, 5000);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  const goToSlide = (index) => setActiveIndex(index);
  const goToPrevious = () =>
    setActiveIndex((currentIndex) =>
      currentIndex === 0 ? galleryImages.length - 1 : currentIndex - 1,
    );
  const goToNext = () =>
    setActiveIndex(
      (currentIndex) => (currentIndex + 1) % galleryImages.length,
    );

  const handleKeyDown = (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goToPrevious();
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goToNext();
    }
  };

  const activeSlide = galleryImages[activeIndex];

  return (
    <section
      className="image-carousel"
      aria-label="Galeria de imagens"
      tabIndex="0"
      onKeyDown={handleKeyDown}
    >
      <div className="carousel-stage">
        <div className="carousel-live" aria-live="polite" aria-atomic="true">
          <figure className="carousel-figure">
            <img
              src={activeSlide.src}
              alt={activeSlide.description}
              className="carousel-image"
              loading="eager"
              decoding="async"
            />
          </figure>
          <span className="sr-only">
            Imagem {activeIndex + 1} de {galleryImages.length}
          </span>
        </div>
        <button
          type="button"
          className="carousel-control carousel-control-prev"
          onClick={goToPrevious}
          aria-label="Imagem anterior"
        >
          &#8249;
        </button>
        <button
          type="button"
          className="carousel-control carousel-control-next"
          onClick={goToNext}
          aria-label="Próxima imagem"
        >
          &#8250;
        </button>
        <a
          className="carousel-download"
          href={activeSlide.src}
          download={`O-Castelo-das-Marias-imagem-${activeSlide.id}.webp`}
          aria-label={`Baixar imagem ${activeSlide.id}`}
          title="Baixar esta imagem"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 3v12m0 0 4-4m-4 4-4-4M5 17v3h14v-3" />
          </svg>
        </a>
      </div>

      <button
        type="button"
        className="carousel-pause"
        onClick={() => setIsPaused((paused) => !paused)}
        aria-pressed={isPaused}
      >
        {isPaused
          ? "Reproduzir automaticamente"
          : "Pausar reprodução automática"}
      </button>

      <div className="carousel-indicators" aria-label="Selecionar imagem">
        {galleryImages.map((slide, index) => (
          <button
            key={slide.id}
            type="button"
            className={`carousel-indicator${index === activeIndex ? " active" : ""}`}
            onClick={() => goToSlide(index)}
            aria-label={`Ir para a imagem ${slide.id}`}
            aria-current={index === activeIndex ? "true" : undefined}
          />
        ))}
      </div>

      <p className="carousel-counter">
        {activeIndex + 1} / {galleryImages.length}
      </p>
    </section>
  );
}

export default ImageCarousel;
