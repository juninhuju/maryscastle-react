import { Link } from "react-router-dom";

function CardReino({ reino }) {
  return (
    <article className="reino-card">
      <div className="card-image-frame">
        <img
          loading="lazy"
          decoding="async"
          width="1024"
          height="1024"
          alt={`Imagem do Reino ${reino.titulo} de O Castelo das Marias`}
          className="card-img-top"
          src={reino.imagemSrc}
        />
        <h2 className="card-image-title">{reino.titulo}</h2>
      </div>

      <div className="card-body">
        <p className="card-text">{reino.guardiao}</p>
        <p className="card-description">{reino.introducao}</p>
        <Link className="reino-action" to={reino.rota}>
          <span>Descobrir Reino</span>
          <span className="reino-action-arrow" aria-hidden="true">
            →
          </span>
        </Link>
      </div>
    </article>
  );
}

export default CardReino;
