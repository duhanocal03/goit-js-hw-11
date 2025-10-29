import"./assets/modulepreload-polyfill-B5Qt9EMX.js";/* empty css                      */const s="53000843-fe64c924bebc5f4f776b5f2a3",i="https://pixabay.com/api/",l=document.querySelector("#search-form"),o=document.querySelector(".gallery"),a=document.querySelector(".loader"),c=new SimpleLightbox(".gallery a",{captionsData:"alt",captionDelay:250});l.addEventListener("submit",h);function h(t){t.preventDefault();const e=t.target.elements.searchQuery.value.trim();if(!e){iziToast.warning({message:"Please enter a search term!",position:"topRight"});return}o.innerHTML="",a.style.display="block",p(e).then(r=>{if(a.style.display="none",!r.hits.length){iziToast.info({message:"Sorry, there are no images matching your search query. Please try again!",position:"topRight"});return}const n=m(r.hits);o.insertAdjacentHTML("beforeend",n),c.refresh()}).catch(()=>{a.style.display="none",iziToast.error({message:"Something went wrong. Please try again!",position:"topRight"})})}function p(t){const e=new URLSearchParams({key:s,q:t,image_type:"photo",orientation:"horizontal",safesearch:"true"});return fetch(`${i}?${e}`).then(r=>{if(!r.ok)throw new Error("HTTP error: "+r.status);return r.json()})}function m(t){return t.map(e=>`
    <li class="gallery-item">
      <a href="${e.largeImageURL}">
        <img src="${e.webformatURL}" alt="${e.tags}" loading="lazy" />
      </a>
      <div class="info">
        <p><b>Likes</b> ${e.likes}</p>
        <p><b>Views</b> ${e.views}</p>
        <p><b>Comments</b> ${e.comments}</p>
        <p><b>Downloads</b> ${e.downloads}</p>
      </div>
    </li>`).join("")}
//# sourceMappingURL=page-2.js.map
