const bannerInput = document.querySelector("#banner-text-input");
const bannerHeading = document.querySelector(".banner-heading");
const updateButton = document.querySelector("button");

updateButton.addEventListener("click", function () {
    // console.log(event.target.value);
    bannerHeading.innerText = bannerInput.value;
    bannerInput.value = "";
});

const gallerySlides = [
    "https://plus.unsplash.com/premium_photo-1792355346948-38904a1a63b6?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "https://images.unsplash.com/photo-1790599106983-560d46a8896d?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "https://images.unsplash.com/photo-1792851683437-e3ef9f4e369c?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "https://images.unsplash.com/photo-1791131823164-9a57948eda26?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
];

const slideshowImage = document.querySelector("img");
let slideIndex = 0;

setInterval(() => {
    console.log("hhehe");
    slideshowImage.setAttribute("src", gallerySlides[slideIndex]);
    slideIndex = (slideIndex + 1) % gallerySlides.length;
}, 1000);