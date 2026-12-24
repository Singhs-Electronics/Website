
(() => {
  const team = [
    ["Sahil", "27620595687"],
    ["Shahid", "27658224618"],
    ["Robin", "27824693217"]
  ];
  const dialog = document.getElementById("pick");
  const links = document.getElementById("links");
  const serviceTitle = document.getElementById("svc");
  const closeButton = document.getElementById("close");

  document.querySelectorAll("button[data-s]").forEach(button => {
    button.addEventListener("click", () => {
      const service = button.dataset.s;
      serviceTitle.textContent = service;
      links.replaceChildren(...team.map(([name, number]) => {
        const link = document.createElement("a");
        link.href = "https://wa.me/" + number + "?text=" +
          encodeURIComponent("Hi " + name + ", I'd like to enquire about " + service + ".");
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = "Chat with " + name;
        return link;
      }));
      dialog?.showModal();
    });
  });

  closeButton?.addEventListener("click", () => dialog?.close());
  dialog?.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  });

  // Reveal sections smoothly as they enter the viewport.
  const revealTargets = document.querySelectorAll(
    "main section, main .panel, main .service, main .person, main .strip, main .gallery .poster"
  );
  revealTargets.forEach((element, index) => {
    element.classList.add("reveal");
    element.style.transitionDelay = `${Math.min(index % 4, 3) * 70}ms`;
  });

  if ("IntersectionObserver" in window &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
    revealTargets.forEach(element => observer.observe(element));
  } else {
    revealTargets.forEach(element => element.classList.add("is-visible"));
  }
})();
