import { Link } from "react-router-dom";
import Sinopse from "../components/Sinopse";
import CardReino from "../components/CardReino";
import Comentario from "../components/Comentario";
import BookPurchaseOptions from "../components/BookPurchaseOptions";
import { VideoTrailerPlayer } from "../components/VideoTrailerSection";
import { ebookProduct } from "../data/bookStores";
import { reinos } from "../data/reinos";

function HomePage() {
  return (
    <main className="container-fluid page-home">
      <section className="home-hero" aria-labelledby="home-title">
        <div className="home-hero-copy">
          <p className="section-kicker">
            Fantasia gótica brasileira · romance sobrenatural
          </p>
          <h1 id="home-title">O Castelo das Marias</h1>
          <p className="lead home-lead">
            Consumido pela dor da traição da esposa e por uma sede implacável de
            vingança, Joaquim é tragado para além dos limites da razão. Em um
            universo paralelo regido por quatro reinos misteriosos, ele descobre
            que o amor traído, o rancor e os desejos ocultos cobram um preço onde
            a própria alma é a moeda de troca.
          </p>
          <p className="home-signature">
            Quem entra encontra o que carrega consigo.
          </p>

          <div className="home-quick-actions" aria-label="Comece por aqui">
            <Link to="/livro/" className="quick-action quick-action-primary">
              <span className="quick-action-kicker">Leitura gratuita</span>
              <strong>Ler os quatro primeiros capítulos</strong>
              <span>Conheça o início da jornada de Joaquim</span>
            </Link>
            <Link to="/quiz/" className="quick-action quick-action-secondary">
              <span className="quick-action-kicker">Descubra seu destino</span>
              <strong>Fazer o quiz</strong>
              <span>Veja qual reino chama por você</span>
            </Link>
          </div>
          <Link className="home-launch-promo purchase-button" to="/comprar/">
            <span>
              Promoção de lançamento até{" "}
              {ebookProduct.formattedPromotionValidThrough}
            </span>
            <strong>Comprar e-book por {ebookProduct.formattedPrice}</strong>
          </Link>
        </div>

        <div className="home-cover-frame">
          <VideoTrailerPlayer />
          <span className="home-cover-caption">
            Uma travessia por reinos sobrenaturais e horrores ocultos
          </span>
        </div>
      </section>

      <section
        className="home-commerce"
        id="compra-livro"
        aria-label="Opções para comprar a edição impressa"
      >
        <BookPurchaseOptions compact />
      </section>

      <Sinopse />

      <section
        className="editorial-presentation"
        aria-labelledby="editorial-title"
      >
        <h2 id="editorial-title">Apresentação editorial</h2>
        <blockquote>
          <p>
            Há histórias que nos convidam a atravessar uma porta.{" "}
            <em>O Castelo das Marias</em> exige mais: que observemos o que
            carregamos ao passar por ela. Joaquim chega a esse universo movido
            pela dor e pelo desejo de vingança, mas encontra forças que não
            cabem nas certezas com que interpretava a própria vida.
          </p>
          <p>
            Junior Cristovam constrói uma fantasia de reinos, rituais e
            presenças inquietantes sem perder de vista o conflito humano que
            sustenta a jornada. O fantástico amplia cada escolha do
            protagonista; o horror também nasce do orgulho, dos impulsos e das
            verdades que ele resiste a reconhecer.
          </p>
          <p>
            É um romance de atmosfera intensa, em que sedução e ameaça dividem
            o mesmo espaço. Convido você a entrar no <em>Castelo</em> com
            atenção aos seus mistérios e, sobretudo, às perguntas que eles
            deixam do lado de fora.
          </p>
        </blockquote>
        <p className="editorial-attribution">
          <strong>Saymon César</strong>
          <span>Editor-chefe da Editora Fantásticos</span>
        </p>
      </section>

      <section className="cards-section" aria-labelledby="kingdoms-title">
        <p className="section-kicker">Quatro reinos. Um destino incerto.</p>
        <h2 id="kingdoms-title">Os reinos</h2>
        <div className="cards-grid">
          {reinos.map((reino) => (
            <CardReino key={reino.slug} reino={reino} />
          ))}
        </div>
      </section>

      <section className="chapter-preview" aria-labelledby="chapter-preview-title">
        <p className="section-kicker">Leia a prévia do livro</p>
        <h2 id="chapter-preview-title">Os quatro primeiros capítulos</h2>
        <div className="chapter-preview-layout">
          <blockquote className="chapter-banner">
            “As figuras que antes simulavam humanidade agora se retorciam em
            formas grotescas. Joaquim sentiu o calafrio: aquilo não era uma
            sala, era um covil.”
          </blockquote>
          <Link
            to="/livro/"
            className="chapter-cover-link"
            aria-label="Ler os quatro primeiros capítulos de O Castelo das Marias"
          >
            <img
              src="/Adaga.webp"
              alt="Capa do primeiro capítulo do livro O Castelo das Marias"
              className="chapter-cover"
              loading="lazy"
              width="3038"
              height="1376"
            />
            <span className="chapter-cover-caption">
              Começar a leitura <span aria-hidden="true">→</span>
            </span>
          </Link>
          <blockquote className="chapter-banner">
            “Entre o sangue e a seda, a vingança de Joaquim e o renascimento de
            Maria colidem. Não espere redenção ou respostas fáceis; aqui, o
            destino só conhece caminhos tortuosos.”
          </blockquote>
        </div>
      </section>

      <Comentario />
    </main>
  );
}

export default HomePage;
