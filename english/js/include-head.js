(function () {
  // Cache la page tant que le CSS n'est pas chargé (évite le flash sans style)
  const root = document.documentElement;
  root.style.visibility = "hidden";
  const reveal = () => {
    root.style.visibility = "";
  };
  setTimeout(reveal, 3000); // sécurité si un fichier est lent ou absent

  fetch("../layouts/head.html")
    .then((r) => {
      if (!r.ok) throw new Error(r.status);
      return r.text();
    })
    .then((html) => {
      const tpl = document.createElement("template");
      tpl.innerHTML = html;
      const waits = [];

      [...tpl.content.children].forEach((node) => {
        let el = node;

        // Un <script> inséré via innerHTML ne s'exécute pas : on le recrée
        if (node.tagName === "SCRIPT") {
          el = document.createElement("script");
          [...node.attributes].forEach((a) => el.setAttribute(a.name, a.value));
          el.text = node.text;
        }

        if (node.tagName === "LINK" && node.rel === "stylesheet") {
          waits.push(
            new Promise((ok) => {
              el.onload = el.onerror = ok;
            }),
          );
        }
        document.head.appendChild(el);
      });

      return Promise.all(waits);
    })
    .catch((e) => console.error("Include head impossible :", e))
    .finally(reveal);
})();
