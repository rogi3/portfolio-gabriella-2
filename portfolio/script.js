const $ = (s) => document.querySelector(s);
const make = (tag, props = {}) => Object.assign(document.createElement(tag), props);

SITE.servicos.forEach(([num, nome, descricao]) => {
  const item = make("article", { className: "servico" });
  item.append(
    make("span", { className: "servico-num", textContent: num }),
    make("h3", { textContent: nome }),
    make("p", { textContent: descricao })
  );
  $("#lista-servicos").append(item);
});

SITE.fotos.forEach(([arquivo, legenda]) => {
  const figura = make("figure");
  figura.append(
    make("img", {
      src: `fotos/${arquivo}.jpg`,
      alt: legenda,
      loading: "lazy",
      decoding: "async"
    }),
    make("figcaption", { textContent: legenda })
  );
  $("#galeria").append(figura);
});

SITE.videos.forEach(([arquivo, legenda]) => {
  const figura = make("figure");
  figura.append(
    make("video", {
      src: `videos/${arquivo}.mp4`,
      poster: `videos/${arquivo}.jpg`,
      controls: true,
      muted: true,
      playsInline: true,
      preload: "none"
    }),
    make("figcaption", { textContent: legenda })
  );
  $("#videos").append(figura);
});

const instagram = `https://instagram.com/${SITE.instagram}`;
const whatsapp = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent("Olá, Gabriella! Encontrei seu portfólio e gostaria de mais informações.")}`;
$("#insta").href = instagram;
$("#insta").textContent = `@${SITE.instagram}`;
$("#contato-link").href = whatsapp;
$("#ano").textContent = new Date().getFullYear();
