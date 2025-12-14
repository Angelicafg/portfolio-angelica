document.addEventListener("DOMContentLoaded", () => {

  /* =================================================
     1. SCROLL SUAVE – MENU DE NAVEGAÇÃO
  ================================================= */
  const menuLinks = document.querySelectorAll(".menu-link");

  menuLinks.forEach(link => {
    link.addEventListener("click", (event) => {
      event.preventDefault();

      const targetId = link.getAttribute("href");
      const targetSection = document.querySelector(targetId);

      if (targetSection) {
        targetSection.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    });
  });

  /* =================================================
     2. BOTÃO "ENTRE EM CONTATO"
  ================================================= */
  const btnContato = document.querySelector(".btn.glass");

  if (btnContato) {
    btnContato.addEventListener("click", () => {
      const contatoSection = document.getElementById("contatos");

      if (contatoSection) {
        contatoSection.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    });
  }

  /* =================================================
     3. FORMULÁRIO → WHATSAPP (MOBILE + DESKTOP)
  ================================================= */
  const form = document.getElementById("formulario");

  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const nome = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const mensagem = document.getElementById("Mensagem").value.trim();

      if (!nome || !email || !mensagem) {
        alert("Por favor, preencha todos os campos.");
        return;
      }

      const telefone = "5562982467398";

      const texto = `Olá! Meu nome é ${nome}

Mensagem:
${mensagem}

Email:
${email}`;

      // Detecta se é celular ou desktop
      const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

      const baseUrl = isMobile
        ? "https://api.whatsapp.com/send"
        : "https://web.whatsapp.com/send";

      const whatsappURL =
        `${baseUrl}?phone=${telefone}&text=${encodeURIComponent(texto)}`;

      window.open(whatsappURL, "_blank");
      form.reset();
    });
  }

});
