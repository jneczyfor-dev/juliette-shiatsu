(async function () {
  const slots = [...document.querySelectorAll("[data-include]")];

  await Promise.all(
    slots.map(async (el) => {
      try {
        const res = await fetch(el.dataset.include);
        if (!res.ok) throw new Error(res.status);
        el.outerHTML = await res.text();
      } catch (e) {
        console.error("Include impossible :", el.dataset.include, e);
      }
    }),
  );

  // Les scripts doivent être initialisés après l'injection
  if (window.AOS) AOS.init();
})();
