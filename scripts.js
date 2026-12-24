// English lives in index.html. Spanish lives here, keyed by each element's data-i18n.

const ES = {
  "skip": "Saltar al contenido",
  "nav.focus": "Enfoque",
  "nav.results": "Resultados",
  "nav.stack": "Stack",
  "nav.contact": "Contacto",
  "hero.role": "Manager de BI y Analytics · Bogotá, Colombia",
  "hero.lead": "Me aseguro de que cada cifra de un reporte se pueda rastrear hasta su fuente, y convierto pedidos puntuales de clientes en productos de datos que los equipos reutilizan.",
  "hero.sub": "Más de 5 años en datos, en roles comerciales, de analítica y de ingeniería de datos. Hoy trabajo entre clientes de Estados Unidos y un equipo de analytics en Bogotá.",
  "hero.email": "Escríbeme un correo",
  "hero.linkedin": "Perfil de LinkedIn",
  "fig.title": "Muchas fuentes de datos se reducen a definiciones comunes y luego a una sola cifra. Un camino está resaltado, desde la cifra hasta su fuente.",
  "fig.sources": "Más de 10 fuentes",
  "fig.defs": "Definiciones",
  "fig.number": "Una sola cifra",
  "fig.trace": "rastreable hasta su fuente",
  "focus.title": "En qué me enfoco",
  "focus.1.t": "Calidad de datos",
  "focus.1.d": "Reportes sin errores. Cada tablero se concilia contra sus fuentes crudas antes de que lo vea un cliente.",
  "focus.2.t": "Gestión de datos",
  "focus.2.d": "Gobierno, taxonomía y definiciones de métricas que significan lo mismo en todos los reportes.",
  "focus.3.t": "Productos de datos",
  "focus.3.d": "Los pedidos puntuales de un cliente se vuelven soluciones reutilizables, en vez de otro desarrollo a la medida.",
  "focus.4.t": "Alineación con los equipos",
  "focus.4.d": "Alcance, prioridades y comunicación claros entre clientes y equipos técnicos.",
  "results.title": "Resultados destacados",
  "results.1": "Crecimiento en ventas de una categoría de marketplace, con una estrategia que propuse y ejecuté de punta a punta.",
  "results.2": "Menos costos por bajas de inventario, después de mejorar cómo se registraban las averías en centros de distribución.",
  "results.3": "Registros procesados por pipelines ETL que construí en Google Cloud y BigQuery, a partir de más de 10 fuentes.",
  "stack.title": "Herramientas con las que trabajo",
  "stack.bi": "BI y analítica",
  "stack.cloud": "Cloud y warehousing",
  "stack.de": "Ingeniería de datos",
  "stack.workflow": "Flujo de trabajo",
  "stack.note": "Profundizando ahora: la plataforma de datos de Azure, Spark y Databricks.",
  "bg.title": "Formación",
  "bg.edu": "Educación",
  "bg.edu.v": "Ingeniero Industrial, Universidad Nacional de Colombia",
  "bg.lang": "Idiomas",
  "bg.lang.v": "Español (nativo), inglés (avanzado)",
  "bg.certs": "Certificaciones",
  "bg.certs.v": "Cursos de datos, BI, cloud e IA",
  "contact.title": "Contacto",
  "contact.p": "El correo es la forma más rápida de contactarme. Estoy en Bogotá (GMT−5).",
  "contact.write": "Escribir un correo",
  "contact.copy": "Copiar correo",
};

const META_ES = {
  title: "Andrés Lizarazo · Manager de BI y Analytics",
  description: "Andrés Lizarazo, Manager de BI y Analytics en Bogotá. Calidad de datos, gestión de datos y productos de datos reutilizables.",
  langLabel: "Idioma",
};

const nodes = [...document.querySelectorAll("[data-i18n]")];
const description = document.querySelector('meta[name="description"]');
const langGroup = document.querySelector(".lang");
const langButtons = [...langGroup.querySelectorAll("button[data-lang]")];

// The English copy is read from the page itself, so it is never duplicated here.
const EN = Object.fromEntries(nodes.map((el) => [el.dataset.i18n, el.textContent]));
const META_EN = {
  title: document.title,
  description: description.content,
  langLabel: langGroup.getAttribute("aria-label"),
};

function setLang(lang) {
  const strings = lang === "es" ? ES : EN;
  const meta = lang === "es" ? META_ES : META_EN;
  for (const el of nodes) {
    const text = strings[el.dataset.i18n];
    if (text !== undefined) el.textContent = text;
  }
  document.documentElement.lang = lang;
  document.title = meta.title;
  description.content = meta.description;
  langGroup.setAttribute("aria-label", meta.langLabel);
  for (const button of langButtons) {
    button.setAttribute("aria-pressed", String(button.dataset.lang === lang));
  }
}

function savedLang() {
  try {
    return localStorage.getItem("lang");
  } catch {
    return null;
  }
}

function saveLang(lang) {
  try {
    localStorage.setItem("lang", lang);
  } catch {
    // Storage can be blocked; the choice then lasts only for this visit.
  }
}

const browserLang = (navigator.languages && navigator.languages[0]) || navigator.language || "en";
const saved = savedLang();
setLang(saved === "es" || saved === "en" ? saved : browserLang.toLowerCase().startsWith("es") ? "es" : "en");

for (const button of langButtons) {
  button.addEventListener("click", () => {
    setLang(button.dataset.lang);
    saveLang(button.dataset.lang);
  });
}

// The email links open a Gmail draft, because mailto does nothing on a computer
// with no mail app set up. Phones always have one, so there they use mailto.
if (window.matchMedia("(pointer: coarse)").matches) {
  for (const link of document.querySelectorAll('a[href^="https://mail.google.com/"]')) {
    link.href = "mailto:anlizarazope@gmail.com";
    link.removeAttribute("target");
  }
}

// Copying works for visitors who use neither Gmail nor a desktop mail app.
const copyButton = document.getElementById("copy-email");
const copied = document.getElementById("copied");
async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // The clipboard API can be blocked; the older selection copy often still works.
    const field = document.createElement("textarea");
    field.value = text;
    field.style.position = "fixed";
    field.style.opacity = "0";
    document.body.append(field);
    field.select();
    const ok = document.execCommand("copy");
    field.remove();
    copyButton.focus({ preventScroll: true });
    return ok;
  }
}

copyButton.addEventListener("click", async () => {
  const es = document.documentElement.lang === "es";
  if (await copyText("anlizarazope@gmail.com")) {
    copied.textContent = es ? "Correo copiado" : "Address copied";
  } else {
    copied.textContent = es ? "No se pudo copiar. Selecciona el correo de arriba." : "Couldn't copy. Select the address above.";
  }
  setTimeout(() => { copied.textContent = ""; }, 4000);
});

// Mark the nav link of the section currently in the middle of the viewport.
const navLinks = new Map(
  [...document.querySelectorAll(".nav a")].map((link) => [link.hash.slice(1), link]),
);

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        for (const link of navLinks.values()) link.removeAttribute("aria-current");
        navLinks.get(entry.target.id)?.setAttribute("aria-current", "true");
      }
    },
    { rootMargin: "-45% 0px -50% 0px" },
  );
  for (const section of document.querySelectorAll("main > section")) observer.observe(section);
}
