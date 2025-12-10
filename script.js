document.addEventListener("DOMContentLoaded", () => {
  const elems = document.querySelector(".itens");
  const carrossel = document.querySelector(".carrossel");
  if (!elems) return console.error("Elemento .itens não encontrado");

  // largura total dos itens (antes da duplicação)
  const originalWidth = elems.scrollWidth;

  // Clonar os itens para criar o efeito infinito
  const filhos = Array.from(elems.children);
  filhos.forEach((item) => {
    const itemDuplicado = item.cloneNode(true);
    itemDuplicado.setAttribute("aria-hidden", "true");
    elems.appendChild(itemDuplicado);
  });

  // Performance hint
  elems.style.willChange = "transform";

  // Calcular duração proporcional à largura para manter velocidade consistente
  // (valor base: 15ms por px -> largura 1000px => 15000ms)
  const duration = Math.max(5000, Math.round(originalWidth * 15));

  // Usar Web Animations API para animar dinamicamente de 0 -> -originalWidth
  if (elems.animate) {
    const animation = elems.animate(
      [
        { transform: "translateX(0)" },
        { transform: `translateX(-${originalWidth}px)` },
      ],
      {
        duration: duration,
        iterations: Infinity,
        easing: "linear",
      }
    );

    // Pausar ao passar o mouse
    if (carrossel) {
      carrossel.addEventListener("mouseenter", () => animation.pause());
      carrossel.addEventListener("mouseleave", () => animation.play());
    }
  } else {
    // Fallback: injetar keyframes CSS dinâmicos
    const style = document.createElement("style");
    const name = "carrossel-dinamico";
    style.textContent = `@keyframes ${name} { to { transform: translateX(-${originalWidth}px); } } .itens { animation: ${name} ${duration}ms linear infinite; will-change: transform; }`;
    document.head.appendChild(style);
  }

  console.log(
    "Carrossel configurado — largura:",
    originalWidth,
    "duração(ms):",
    duration
  );
});
