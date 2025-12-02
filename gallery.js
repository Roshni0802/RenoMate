const imagesWrapper = document.querySelector(".images");
const loadMoreBtn = document.querySelector(".btn-style");
const searchInput = document.querySelector(".search-input");
const lightBox = document.querySelector(".lightbox");
const closeBtn = document.querySelector(".fa-xmark");
const downloadImgBtn = document.querySelector(".fa-download");

//API key , paginations, searchTerm variables
const apiKey = "oowjMidKD1l90Qe2zzzLbCpk9xxuPrhKUGifGIZH6wzHiIDodNS9gWZ2";
const perPage = 20;
let currentPage = 1;
let searchTerm = null;

const downloadImg = (imgURL) => {
    //converting received img to blob, creating its download link, &downloading it
    fetch(imgURL).then(res => res.blob()).then(file => {
        const a =document.createElement("a");
        a.href = URL.createObjectURL(file);
        a.download = new Date().getTime();
        a.click();

    }).catch(() => alert("Failed to download image!"));
}

const showLightbox = (name, img) => {
    //Showing lightbox and setting img source , name
    lightBox.querySelector("img").src = img;
    lightBox.querySelector("span").innerText = name;
    downloadImgBtn.setAttribute("data-img" , img);
    lightBox.classList.add("show");
    document.body.style.overflow = "hidden";
}
const hideLightbox = () => {
    lightBox.classList.remove("show");
    document.body.style.overflow = "auto";

}


const generateHTML = (images) => {
    //Making li of all fetched images and adding them to the existing image wrapper
    imagesWrapper.innerHTML += images.map(img =>
        ` <li class="card" onclick="showLightbox('${img.photographer}' , '${img.src.large2x}')">
        <img src="${img.src.large2x}" alt="img" />
        <div class="details">
          <div class="photographer">
            <i class="fa-solid fa-camera"></i>
            <span>${img.photographer}</span>
          </div>
          <button onclick="downloadImg('${img.src.large2x}');event.stopPropagation();">
            <i class="fa-solid fa-download"></i>
          </button>
        </div>
      </li>`
    ).join("");
}

const getImages = (apiURL) => {
    //Fetching images by API with authorization header
    loadMoreBtn.innerText = "Loading...";
    loadMoreBtn.classList.add("disabled");
    fetch(apiURL, {
        headers: { Authorization: apiKey }
    }).then(res => res.json()).then(data => {
        generateHTML(data.photos);
        loadMoreBtn.innerText = "Load More";
        loadMoreBtn.classList.remove("disabled");
    }).catch(() => alert("Failed to load images!"));
}

const loadMoreImages = () => {
    currentPage++; //Increment currentPage by 1
    //if searchTerm has some value then call API with searchterm else call default API
    let apiURL = `https://api.pexels.com/v1/search?query=interior&page=${currentPage}&per_page=${perPage}`;
    getImages(apiURL);
}

const loadSearchImages = (e) => {
    if(e.key === "Enter") {
        currentPage = 1;
        searchTerm = e.target.value;
        imagesWrapper.innerHTML = "";
        getImages(`https://api.pexels.com/v1/search?query=${searchTerm}&page=${currentPage}&per_page=${perPage}`);
    }
  
}

getImages(`https://api.pexels.com/v1/search?query=interior&page=${currentPage}&per_page=${perPage}`);
loadMoreBtn.addEventListener("click", loadMoreImages);
searchInput.addEventListener("keyup", loadSearchImages);
closeBtn.addEventListener("click", hideLightbox);
downloadImgBtn.addEventListener("click", (e) => downloadImg(e.target.dataset.img));



