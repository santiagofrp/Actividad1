/* =========================================================
   COMPONENTE: SkillCard
   Función que recibe los datos de una habilidad y devuelve
   el HTML (como string) de la tarjeta correspondiente.
   ========================================================= */
function SkillCard({ title, description, progress }) {
  return `
    <article class="skill-card">
      <h3>${title}</h3>
      <p>${description}</p>
      <div class="skill-bar">
        <div class="skill-progress" style="--progress: ${progress};"></div>
      </div>
      <span class="skill-percent">${progress}</span>
    </article>
  `;
}

/* =========================================================
   DATOS: habilidades de Santiago
   Cada objeto representa una habilidad con su título,
   descripción y nivel de progreso.
   ========================================================= */
const skillsData = [
  {
    title: "Contabilidad Financiera y Tributaria",
    description: "Manejo de estados financieros, conciliaciones y contabilidad para empresas de Estados Unidos.",
    progress: "90%",
  },
  {
    title: "Excel Avanzado",
    description: "Automatización de reportes contables y financieros con fórmulas, tablas dinámicas y macros.",
    progress: "85%",
  },
  {
    title: "Análisis y Desarrollo de Software",
    description: "Formación en SENA: lógica de programación, bases de datos y desarrollo de aplicaciones.",
    progress: "60%",
  },
  {
    title: "HTML, CSS y JavaScript",
    description: "Construcción de páginas web y componentes front-end, como este mismo portafolio.",
    progress: "55%",
  },
  {
    title: "Bases de Datos y SQL",
    description: "Diseño de modelos entidad-relación y consultas SQL para el manejo de información.",
    progress: "50%",
  },
];

/* =========================================================
   RENDERIZADO: pintar las tarjetas dentro de .skills-grid
   ========================================================= */
const skillsGrid = document.querySelector(".skills-grid");

if (skillsGrid) {
  skillsGrid.innerHTML = skillsData.map(SkillCard).join("");
}

/* =========================================================
   MENÚ DE NAVEGACIÓN (versión móvil)
   ========================================================= */
const navToggleBtn = document.querySelector("#navToggle");
const navLinksList = document.querySelector("#navLinks");

if (navToggleBtn && navLinksList) {
  navToggleBtn.addEventListener("click", () => {
    navLinksList.classList.toggle("open");
  });

  // cerrar el menú al hacer clic en un enlace (en móvil)
  Array.from(navLinksList.querySelectorAll("a")).forEach((link) => {
    link.addEventListener("click", () => {
      navLinksList.classList.remove("open");
    });
  });
}

/* =========================================================
   BOTÓN "VOLVER ARRIBA"
   ========================================================= */
const backToTopBtn = document.querySelector("#backToTop");

if (backToTopBtn) {
  window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
      backToTopBtn.classList.add("visible");
    } else {
      backToTopBtn.classList.remove("visible");
    }
  });

  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* =========================================================
   AÑO ACTUAL EN EL FOOTER
   ========================================================= */
const yearSpan = document.querySelector("#year");

if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}
