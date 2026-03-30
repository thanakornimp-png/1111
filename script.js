document.addEventListener("DOMContentLoaded", () => {
  const input = document.querySelector(".search-box input");
  const cards = document.querySelectorAll(".pro-movie-card");
  const categoryButtons = document.querySelectorAll(".category-btn");

  let currentCategory = "all";
  let currentSearch = "";

  function matchCategory(genreText, category) {
    const text = genreText.toLowerCase();

    if (category === "all") return true;
    if (category === "action") return text.includes("แอ็กชัน");
    if (category === "scifi") return text.includes("ไซไฟ") || text.includes("แฟนตาซี");
    if (category === "drama") return text.includes("ดราม่า");
    if (category === "hero") return text.includes("ซูเปอร์ฮีโร่");
    return true;
  }

  function filterMovies() {
    cards.forEach(card => {
      const title = card.querySelector("h5")?.textContent.toLowerCase().trim() || "";
      const genre = card.querySelector(".card-body-custom p")?.textContent || "";
      const col = card.closest(".col-sm-6") || card.parentElement;

      const matchSearch = title.includes(currentSearch);
      const matchGenre = matchCategory(genre, currentCategory);

      if (col) {
        col.style.display = matchSearch && matchGenre ? "" : "none";
      }
    });
  }

  if (input) {
    input.addEventListener("input", () => {
      currentSearch = input.value.toLowerCase().trim();
      filterMovies();
    });
  }

  categoryButtons.forEach(button => {
    button.addEventListener("click", () => {
      categoryButtons.forEach(btn => btn.classList.remove("active"));
      button.classList.add("active");
      currentCategory = button.dataset.category || "all";
      filterMovies();
    });
  });

  const trailerButtons = document.querySelectorAll(".trailer-btn");
  const trailerModal = document.getElementById("trailerModal");
  const trailerFrame = document.getElementById("trailerFrame");
  const closeTrailer = document.getElementById("closeTrailer");

  trailerButtons.forEach(button => {
    button.addEventListener("click", (e) => {
      e.preventDefault();
      const videoUrl = button.dataset.video;
      if (trailerFrame && trailerModal && videoUrl) {
        trailerFrame.src = videoUrl + "?autoplay=1";
        trailerModal.classList.add("show");
      }
    });
  });

  function closeModal() {
    if (trailerModal && trailerFrame) {
      trailerModal.classList.remove("show");
      trailerFrame.src = "";
    }
  }

  if (closeTrailer) {
    closeTrailer.addEventListener("click", closeModal);
  }

  if (trailerModal) {
    trailerModal.addEventListener("click", (e) => {
      if (e.target === trailerModal) {
        closeModal();
      }
    });
  }

  filterMovies();
});
const currentPage = window.location.pathname.split("/").pop() || "index.html";

const links = document.querySelectorAll(".nav-link");

links.forEach(link => {
    const linkPage = link.getAttribute("href");

    if (linkPage === currentPage) {
        link.classList.add("active");
    } else {
        link.classList.remove("active");
    }
});
