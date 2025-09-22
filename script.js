// script.js

// --- Año automático en footer ---
document.getElementById("year").textContent = new Date().getFullYear();

// --- Modal de imágenes ---
const modal = document.getElementById("modalBackdrop");
const modalImg = document.getElementById("modalBigImg");
const captionText = document.getElementById("caption");

function openModal(imgElement) {
  modal.style.display = "block";
  modalImg.src = imgElement.src;
  captionText.innerHTML = imgElement.alt;
}

function closeModal() {
  modal.style.display = "none";
}

// Cerrar modal si haces clic fuera de la imagen
modal.addEventListener("click", function (e) {
  if (e.target === modal) {
    closeModal();
  }
});

// --- Búsqueda de productos ---
const searchInput = document.getElementById("searchInput");
const productGrid = document.getElementById("productGrid");
const products = productGrid.getElementsByClassName("card");

searchInput.addEventListener("keyup", function () {
  const filter = searchInput.value.toLowerCase();
  let visibleCount = 0;

  Array.from(products).forEach((card) => {
    const title = card.getAttribute("data-title").toLowerCase();
    const desc = card.getAttribute("data-desc").toLowerCase();

    if (title.includes(filter) || desc.includes(filter)) {
      card.style.display = "";
      visibleCount++;
    } else {
      card.style.display = "none";
    }
  });

  console.log(`Mostrando ${visibleCount} productos`);
});

