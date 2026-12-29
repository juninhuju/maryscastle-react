import capitulos from "./capitulos.json";
import { ebookProduct } from "./bookStores";
import { galleryImages } from "./galleryImages";
import { reinos } from "./reinos";

const siteName = "O Castelo das Marias";
export const siteUrl = "https://livroocastelodasmarias.netlify.app";
const bookCoverUrl = `${siteUrl}/capa-uiclap.jpg`;
const socialProfiles = [
  "https://www.instagram.com/ocastelodasmarias/",
  "https://www.tiktok.com/@ocastelodasmariaslivro/",
  "https://www.youtube.com/@ocastelodasmarias",
  "https://www.facebook.com/ocastelodasmariaslivro/",
];

function sitemapImage(path, title, caption) {
  return {
    url: `${siteUrl}${path}`,
    title,
    caption,
  };
}

const kingdomSitemapImages = reinos.map((reino) =>
  sitemapImage(
    reino.imagemSrc,
    `Reino ${reino.titulo} — O Castelo das Marias`,
    reino.introducao,
  ),
);

const gallerySitemapImages = galleryImages.map((image) =>
  sitemapImage(
    image.src,
    `Imagem ${image.id} — Galeria de O Castelo das Marias`,
    image.description,
  ),
);

function getBookStructuredData(description) {
  return {
    "@type": "Book",
    "@id": `${siteUrl}/#book`,
    name: siteName,
    alternateName: "Castelo das Marias",
    description,
    url: `${siteUrl}/`,
    image: bookCoverUrl,
    genre: ["Fantasia gótica brasileira", "Romance sobrenatural"],
    author: {
      "@type": "Person",
      "@id": `${siteUrl}/autor/#person`,
      name: "Junior Cristovam",
      url: `${siteUrl}/autor/`,
      sameAs: socialProfiles,
    },
    inLanguage: "pt-BR",
  };
}

export const bookTrailerVideo = {
  name: "Clipe oficial — O Castelo das Marias",
  description:
    "Um vislumbre de 31 segundos pela travessia de Joaquim em O Castelo das Marias — onde sedução, magia e mistérios se entrelaçam a cada porta.",
  thumbnailUrl: `${siteUrl}/clipe-poster.webp`,
  uploadDate: "2026-12-06T00:00:00-03:00",
  durationIso: "PT31S",
  durationSeconds: 31,
  width: 1080,
  height: 1920,
  contentUrl: `${siteUrl}/clipe.mp4`,
  encodingFormat: "video/mp4",
  category: "Fantasia gótica brasileira",
  tags: [
    "O Castelo das Marias",
    "Clipe oficial",
    "Fantasia gótica brasileira",
    "Fantasia gótica",
    "Romance sobrenatural",
    "Joaquim",
  ],
  uploader: "Junior Cristovam",
  uploaderUrl: `${siteUrl}/autor/`,
};

function getBookTrailerVideoData(pageUrl) {
  return {
    "@type": "VideoObject",
    "@id": `${pageUrl}#book-trailer`,
    name: bookTrailerVideo.name,
    description: bookTrailerVideo.description,
    thumbnailUrl: [bookTrailerVideo.thumbnailUrl],
    uploadDate: bookTrailerVideo.uploadDate,
    duration: bookTrailerVideo.durationIso,
    width: bookTrailerVideo.width,
    height: bookTrailerVideo.height,
    contentUrl: bookTrailerVideo.contentUrl,
    encodingFormat: bookTrailerVideo.encodingFormat,
    keywords: bookTrailerVideo.tags,
    isFamilyFriendly: true,
    inLanguage: "pt-BR",
    publisher: {
      "@type": "Person",
      "@id": `${siteUrl}/autor/#person`,
      name: "Junior Cristovam",
      url: `${siteUrl}/autor/`,
    },
  };
}

function createBreadcrumbList(items) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, path], index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: `${siteUrl}${path}`,
    })),
  };
}

function getImageObject(imageUrl, metadata) {
  return {
    "@type": "ImageObject",
    "@id": `${imageUrl}#image`,
    url: imageUrl,
    contentUrl: imageUrl,
    name: metadata.imageTitle || metadata.title,
    caption: metadata.imageTitle || metadata.title,
    description: metadata.description,
    encodingFormat: imageUrl.endsWith(".webp") ? "image/webp" : "image/jpeg",
    inLanguage: "pt-BR",
  };
}

const routeMetadata = {
  "/": {
    title: "O Castelo das Marias | Livro PDF e físico",
    description: `Promoção de lançamento: e-book PDF por ${ebookProduct.formattedPrice} até ${ebookProduct.formattedPromotionValidThrough}. Edição impressa também disponível.`,
    image: "/og-castelo-das-marias.jpg",
    breadcrumbName: "Início",
    priority: "1.0",
    changefreq: "weekly",
    imageTitle:
      "Arte de divulgação de O Castelo das Marias, fantasia gótica brasileira de Junior Cristovam",
    sitemapImages: [
      sitemapImage(
        "/capa-uiclap.jpg",
        "Capa oficial de O Castelo das Marias",
        "Capa do livro O Castelo das Marias, fantasia gótica brasileira e romance sobrenatural de Junior Cristovam.",
      ),
      sitemapImage(
        "/Adaga.webp",
        "Capa da prévia dos quatro primeiros capítulos",
        "Imagem de apresentação da leitura gratuita de O Castelo das Marias.",
      ),
      ...kingdomSitemapImages,
    ],
  },
  "/comprar": {
    title: `Comprar O Castelo das Marias em PDF | ${ebookProduct.formattedPrice}`,
    description: `E-book PDF de O Castelo das Marias por ${ebookProduct.formattedPrice} na promoção de lançamento até ${ebookProduct.formattedPromotionValidThrough}. Pagamento à vista e envio por e-mail.`,
    image: "/og-castelo-das-marias.jpg",
    breadcrumbName: "Comprar",
    priority: "0.9",
    changefreq: "monthly",
    imageTitle:
      "O Castelo das Marias em e-book PDF e edição impressa",
    sitemapImages: [
      sitemapImage(
        "/capa-uiclap.jpg",
        "Capa do e-book O Castelo das Marias",
        "Capa da edição digital em PDF de O Castelo das Marias.",
      ),
    ],
  },
  "/quiz": {
    title: "Quiz dos Reinos: descubra sua afinidade | Castelo das Marias",
    description:
      "Faça o quiz e descubra com qual dos quatro reinos de O Castelo das Marias sua alma ressoa: Lira, Natural, Cemitério ou Encruzilhada.",
    image: "/Adaga.webp",
    breadcrumbName: "Quiz dos Reinos",
    priority: "0.8",
    changefreq: "monthly",
    imageTitle: "Quiz dos Reinos de O Castelo das Marias",
  },
  "/reinos": {
    title: "Os Quatro Reinos de O Castelo das Marias",
    description:
      "Conheça os reinos da Lira, Natural, Cemitério e Encruzilhada: mundos regidos por forças ancestrais no universo de O Castelo das Marias.",
    image: "/lira.webp",
    breadcrumbName: "Os Quatro Reinos",
    priority: "0.8",
    changefreq: "monthly",
    imageTitle: "Os Quatro Reinos de O Castelo das Marias",
    sitemapImages: kingdomSitemapImages,
  },
  "/galeria": {
    title: "Galeria de Imagens e Clipe | O Castelo das Marias",
    description:
      "Explore a galeria de O Castelo das Marias: clipe oficial, personagens, os quatro reinos e cenários que compõem o universo visual do romance.",
    image: "/carrossel/1.webp",
    breadcrumbName: "Galeria",
    priority: "0.7",
    changefreq: "monthly",
    imageTitle: "Galeria de imagens de O Castelo das Marias",
    sitemapImages: gallerySitemapImages,
  },
  "/autor": {
    title: "Sobre o Autor: Junior Cristovam | O Castelo das Marias",
    description:
      "Conheça Junior Cristovam, escritor brasileiro de fantasia gótica e autor de O Castelo das Marias, romance que une sobrenatural, suspense e drama psicológico.",
    image: "/autor.webp",
    breadcrumbName: "Sobre o Autor",
    priority: "0.8",
    changefreq: "monthly",
    imageTitle: "Junior Cristovam — Autor de O Castelo das Marias",
  },
};

const kingdomMetadata = {
  "/lira": {
    title: "Reino da Lira | Guardiã Maria Padilha | O Castelo das Marias",
    description:
      "Governado por Maria Padilha, o Reino da Lira é a morada do desejo, da música e da soberania feminina no universo de O Castelo das Marias.",
    image: "/guardiao-padilha.webp",
    breadcrumbName: "Reino da Lira",
    priority: "0.8",
    changefreq: "monthly",
    imageTitle: "Maria Padilha — Guardiã do Reino da Lira",
  },
  "/natural": {
    title: "Reino Natural | Guardião Esdras | O Castelo das Marias",
    description:
      "Sob o olhar de Esdras, o Reino Natural pulsa entre árvores milenares e forças elementais, regido pelo princípio sagrado da troca.",
    image: "/guardiao-esdras.webp",
    breadcrumbName: "Reino Natural",
    priority: "0.8",
    changefreq: "monthly",
    imageTitle: "Esdras — Guardião do Reino Natural",
  },
  "/cemiterio": {
    title: "Reino do Cemitério | Senhor Caveira | Castelo das Marias",
    description:
      "Conheça o Reino do Cemitério em O Castelo das Marias: um domínio de névoa, justiça e consequências, sob o julgamento do Senhor Caveira.",
    image: "/guardiao-caveira.webp",
    breadcrumbName: "Reino do Cemitério",
    priority: "0.8",
    changefreq: "monthly",
    imageTitle: "Senhor Caveira — Guardião do Reino do Cemitério",
  },
  "/encruzilhada": {
    title: "Reino da Encruzilhada | Guardião Sete | Castelo das Marias",
    description:
      "Conheça o Reino da Encruzilhada de O Castelo das Marias, onde caminhos e escolhas se cruzam sob a guarda do Sete da Encruzilhada.",
    image: "/guardiao-sete.webp",
    breadcrumbName: "Reino da Encruzilhada",
    priority: "0.8",
    changefreq: "monthly",
    imageTitle: "Sete — Guardião do Reino da Encruzilhada",
  },
};

export const prerenderPaths = [
  ...new Set([
    "/",
    "/comprar/",
    ...capitulos.map((chapter) =>
      chapter.number === 1 ? "/livro/" : `/livro/${chapter.number}/`,
    ),
    "/quiz/",
    "/reinos/",
    ...Object.keys(kingdomMetadata).map((path) => `${path}/`),
    "/autor/",
    "/galeria/",
  ]),
];

export function getSeoMetadata(pathname) {
  const normalizedPath =
    pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
  const chapterMatch = normalizedPath.match(/^\/livro(?:\/(\d+))?$/);
  const chapterNumber = Number(chapterMatch?.[1] || 1);
  const chapterTitle = capitulos.find(
    (chapter) => chapter.number === chapterNumber,
  )?.title;
  const chapterSiteName =
    chapterNumber === 1 ? "Castelo das Marias" : siteName;
  const chapterMetadata =
    chapterMatch && chapterTitle
      ? {
          title: `Capítulo ${chapterNumber} — ${chapterTitle} | ${chapterSiteName}`,
          description: `Leia o capítulo ${chapterNumber}, “${chapterTitle}”, de O Castelo das Marias. Acompanhe Joaquim nesta fantasia gótica brasileira de Junior Cristovam.`,
          image: "/Adaga.webp",
          breadcrumbName: `Capítulo ${chapterNumber} — ${chapterTitle}`,
          priority: chapterNumber === 1 ? "0.9" : "0.8",
          changefreq: "monthly",
          imageTitle: `Capítulo ${chapterNumber} — ${chapterTitle} | O Castelo das Marias`,
        }
      : null;
  const metadata =
    chapterMetadata ||
    routeMetadata[normalizedPath] ||
    kingdomMetadata[normalizedPath] || {
      title: `Página não encontrada | ${siteName}`,
      description: `A página que você procura não foi encontrada em ${siteName}.`,
      image: "/Capalivro.jpeg",
    };
  const sitemapImages = metadata.sitemapImages || [
    sitemapImage(
      metadata.image,
      metadata.imageTitle || metadata.title,
      metadata.description,
    ),
  ];

  const isNotFound =
    !chapterMetadata &&
    !routeMetadata[normalizedPath] &&
    !kingdomMetadata[normalizedPath];
  const canonicalPath =
    chapterMetadata && chapterNumber === 1
      ? "/livro/"
      : normalizedPath === "/"
        ? "/"
        : `${normalizedPath}/`;
  const canonicalUrl = `${siteUrl}${canonicalPath}`;
  const imageUrl = `${siteUrl}${metadata.image}`;
  let imageWidth = 1024;
  let imageHeight = 1024;
  if (metadata.image === "/Capalivro.jpeg") {
    imageWidth = 720;
    imageHeight = 1276;
  } else if (metadata.image === "/og-castelo-das-marias.jpg") {
    imageWidth = 1200;
    imageHeight = 630;
  } else if (metadata.image === "/Adaga.webp") {
    imageWidth = 3038;
    imageHeight = 1376;
  } else if (metadata.image === "/autor.webp") {
    imageWidth = 1024;
    imageHeight = 1024;
  } else if (metadata.image.startsWith("/guardiao-")) {
    imageWidth = 1536;
    imageHeight = 1536;
  }

  let structuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: metadata.title,
    description: metadata.description,
    url: canonicalUrl,
    image: imageUrl,
    inLanguage: "pt-BR",
  };

  if (normalizedPath === "/") {
    const bookNode = {
      ...getBookStructuredData(metadata.description),
      bookFormat: "https://schema.org/EBook",
      numberOfPages: ebookProduct.pageCount,
      offers: {
        "@type": "Offer",
        price: ebookProduct.price,
        priceCurrency: "BRL",
        priceValidUntil: ebookProduct.promotionValidThrough,
        availability: "https://schema.org/InStock",
        url: `${siteUrl}/comprar/`,
        description: `Promoção de lançamento até ${ebookProduct.formattedPromotionValidThrough}: e-book em PDF por ${ebookProduct.formattedPrice} (preço regular ${ebookProduct.formattedRegularPrice}); pagamento à vista no cartão de crédito ou Pix.`,
      },
    };
    structuredData = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebSite",
          "@id": `${siteUrl}/#website`,
          name: siteName,
          url: `${siteUrl}/`,
          inLanguage: "pt-BR",
          sameAs: socialProfiles,
        },
        bookNode,
        getBookTrailerVideoData(`${siteUrl}/`),
      ],
    };
  } else if (normalizedPath === "/comprar") {
    const bookNode = {
      ...getBookStructuredData(
        `E-book de O Castelo das Marias em formato PDF por ${ebookProduct.formattedPrice} na promoção de lançamento até ${ebookProduct.formattedPromotionValidThrough}.`,
      ),
      bookFormat: "https://schema.org/EBook",
      numberOfPages: ebookProduct.pageCount,
      encodingFormat: "application/pdf",
      offers: {
        "@type": "Offer",
        price: ebookProduct.price,
        priceCurrency: "BRL",
        priceValidUntil: ebookProduct.promotionValidThrough,
        availability: "https://schema.org/InStock",
        url: ebookProduct.checkoutUrl,
        description: `Promoção de lançamento até ${ebookProduct.formattedPromotionValidThrough}. De ${ebookProduct.formattedRegularPrice} por ${ebookProduct.formattedPrice}; pagamento à vista no cartão de crédito ou Pix.`,
      },
    };
    structuredData = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebPage",
          name: metadata.title,
          description: metadata.description,
          url: canonicalUrl,
          primaryImageOfPage: imageUrl,
          inLanguage: "pt-BR",
          mainEntity: bookNode,
        },
        createBreadcrumbList([
          ["Início", "/"],
          ["Comprar", "/comprar/"],
        ]),
      ],
    };
  } else if (chapterMatch && chapterTitle) {
    const breadcrumbItems =
      chapterNumber === 1
        ? [
            ["Início", "/"],
            ["Ler grátis — Capítulo 1", "/livro/"],
          ]
        : [
            ["Início", "/"],
            ["Ler grátis", "/livro/"],
            [`Capítulo ${chapterNumber}`, canonicalPath],
          ];
    structuredData = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Chapter",
          name: `Capítulo ${chapterNumber} — ${chapterTitle}`,
          isPartOf: {
            "@type": "Book",
            "@id": `${siteUrl}/#book`,
            name: siteName,
            url: `${siteUrl}/`,
            author: {
              "@type": "Person",
              name: "Junior Cristovam",
              url: `${siteUrl}/autor/`,
            },
          },
          position: chapterNumber,
          url: canonicalUrl,
          image: imageUrl,
          inLanguage: "pt-BR",
          isAccessibleForFree: true,
        },
        createBreadcrumbList(breadcrumbItems),
      ],
    };
  } else if (normalizedPath === "/autor") {
    structuredData = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Person",
          "@id": `${siteUrl}/autor/#person`,
          name: "Junior Cristovam",
          jobTitle: "Escritor",
          description: metadata.description,
          url: canonicalUrl,
          image: imageUrl,
          sameAs: socialProfiles,
        },
        createBreadcrumbList([
          ["Início", "/"],
          ["Sobre o Autor", "/autor/"],
        ]),
      ],
    };
  } else if (normalizedPath === "/reinos") {
    structuredData = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "CollectionPage",
          name: metadata.title,
          description: metadata.description,
          url: canonicalUrl,
          image: imageUrl,
          inLanguage: "pt-BR",
          mainEntity: {
            "@type": "ItemList",
            itemListElement: reinos.map((reino, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: `Reino ${reino.titulo}`,
              url: `${siteUrl}${reino.rota}`,
            })),
          },
        },
        createBreadcrumbList([
          ["Início", "/"],
          ["Os Quatro Reinos", "/reinos/"],
        ]),
      ],
    };
  } else if (kingdomMetadata[normalizedPath]) {
    structuredData = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebPage",
          name: metadata.title,
          description: metadata.description,
          url: canonicalUrl,
          image: imageUrl,
          inLanguage: "pt-BR",
        },
        createBreadcrumbList([
          ["Início", "/"],
          ["Os Quatro Reinos", "/reinos/"],
          [metadata.breadcrumbName, canonicalPath],
        ]),
      ],
    };
  } else if (normalizedPath === "/galeria") {
    structuredData = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "ImageGallery",
          name: metadata.title,
          description: metadata.description,
          url: canonicalUrl,
          image: imageUrl,
          inLanguage: "pt-BR",
        },
        createBreadcrumbList([
          ["Início", "/"],
          ["Galeria", "/galeria/"],
        ]),
      ],
    };
  } else if (normalizedPath === "/quiz") {
    structuredData = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebPage",
          name: metadata.title,
          description: metadata.description,
          url: canonicalUrl,
          image: imageUrl,
          inLanguage: "pt-BR",
        },
        createBreadcrumbList([
          ["Início", "/"],
          ["Quiz dos Reinos", "/quiz/"],
        ]),
      ],
    };
  }

  if (structuredData["@graph"]) {
    structuredData = {
      ...structuredData,
      "@graph": [
        ...structuredData["@graph"],
        getImageObject(imageUrl, metadata),
      ],
    };
  }

  return {
    ...metadata,
    canonicalPath,
    canonicalUrl,
    imageUrl,
    sitemapImages,
    imageWidth,
    imageHeight,
    isNotFound,
    noIndex: isNotFound,
    structuredData,
  };
}
