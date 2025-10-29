const API_KEY = "53000843-fe64c924bebc5f4f776b5f2a3"; // api anahtarı
const BASE_URL = "https://pixabay.com/api/";

const form = document.querySelector("#search-form");
const gallery = document.querySelector(".gallery");
const loader = document.querySelector(".loader");

const lightbox = new SimpleLightbox(".gallery a", {
  captionsData: "alt",
  captionDelay: 250,
});

form.addEventListener("submit", handleSearch);

function handleSearch(e) {
  e.preventDefault();
  const query = e.target.elements.searchQuery.value.trim();

  if (!query) {
    iziToast.warning({
      message: "Please enter a search term!",
      position: "topRight",
    });
    return;
  }

  gallery.innerHTML = "";
  loader.style.display = "block";

  fetchImages(query)
    .then(data => {
      loader.style.display = "none";

      if (!data.hits.length) {
        iziToast.info({
          message:
            "Sorry, there are no images matching your search query. Please try again!",
          position: "topRight",
        });
        return;
      }

      const markup = renderGallery(data.hits);
      gallery.insertAdjacentHTML("beforeend", markup);
      lightbox.refresh();
    })
    .catch(() => {
      loader.style.display = "none";
      iziToast.error({
        message: "Something went wrong. Please try again!",
        position: "topRight",
      });
    });
}

function fetchImages(query) {
  const params = new URLSearchParams({
    key: API_KEY,
    q: query,
    image_type: "photo",
    orientation: "horizontal",
    safesearch: "true",
  });

  return fetch(`${BASE_URL}?${params}`).then(response => {
    if (!response.ok) {
      throw new Error("HTTP error: " + response.status);
    }
    return response.json();
  });
}

function renderGallery(images) {
  return images
    .map(
      img => `
    <li class="gallery-item">
      <a href="${img.largeImageURL}">
        <img src="${img.webformatURL}" alt="${img.tags}" loading="lazy" />
      </a>
      <div class="info">
        <p><b>Likes</b> ${img.likes}</p>
        <p><b>Views</b> ${img.views}</p>
        <p><b>Comments</b> ${img.comments}</p>
        <p><b>Downloads</b> ${img.downloads}</p>
      </div>
    </li>`
    )
    .join("");
}
