// ===== PROYECTOS (IMÁGENES LOCALES) =====
const projects = [
  {
    title: "Proyecto VideoJuego Mario-Unity-2D",
    image: "./assets/img/Unity.png",
    link: "https://github.com/Reacxd579/Mario-Unity-2D",
  },
  {
    title: "Proyecto Clonación Twitter Laravel",
    image: "./assets/img/clontwiter.png",
    link: "https://github.com/Reacxd579/Twitter",
  },
  {
    title: "Aplicación de Tareas Angular",
    image: "./assets/img/tareas.png",
    link: "https://github.com/Reacxd579/Aplicaci-n-de-Tareas-Angular",
  },
  {
    title: "Aplicación de juego de dados",
    image: "./assets/img/dados.png",
    link: "https://github.com/Reacxd579/Aplicaci-n-de-Juego-de-Datos-Angular",
  },
];

// ===== RENDER PROYECTOS PRO =====
function renderProjects() {
  const container = document.getElementById("projectsContainer");
  container.innerHTML = "";

  projects.forEach((project) => {
    const card = `
<div class="group relative rounded-2xl overflow-hidden shadow-lg cursor-pointer">

    <!-- Imagen -->
    <img src="${project.image}" 
         class="w-full h-64 object-cover transform group-hover:scale-110 transition duration-500">

    <!-- Overlay -->
    <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent 
                opacity-0 group-hover:opacity-100 transition duration-500">

        <div class="absolute bottom-0 p-6">

            <h3 class="text-white text-xl font-bold">
                ${project.title}
            </h3>

            <p class="text-gray-300 text-sm mt-2">
                Ver proyecto Repositorio →
            </p>

        </div>
    </div>

    <!-- Link invisible -->
    <a href="${project.link}" target="_blank" class="absolute inset-0"></a>

</div>
`;

    container.innerHTML += card;
  });
}

// ===== ANIMACIÓN SCROLL =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
});

document.querySelectorAll(".hidden-section").forEach((section) => {
  observer.observe(section);
});

// ===== INIT =====
renderProjects();

// SECCIONES
const sections = document.querySelectorAll("section");
let currentSection = 0;

// BAJAR
document.getElementById("btnDown").addEventListener("click", () => {
  if (currentSection < sections.length - 1) {
    currentSection++;
    sections[currentSection].scrollIntoView({ behavior: "smooth" });
  }
});

// SUBIR
document.getElementById("btnUp").addEventListener("click", () => {
  if (currentSection > 0) {
    currentSection--;
    sections[currentSection].scrollIntoView({ behavior: "smooth" });
  }
});

window.addEventListener("scroll", () => {
  let scrollPos = window.scrollY;

  sections.forEach((section, index) => {
    if (
      scrollPos >= section.offsetTop - 100 &&
      scrollPos < section.offsetTop + section.offsetHeight
    ) {
      currentSection = index;
    }
  });
});
