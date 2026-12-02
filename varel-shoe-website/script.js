// Update this number in the format country code + number, without +, spaces, or dashes.
// Example for Indonesia: 6281234567890
const WHATSAPP_NUMBER = "628XXXXXXXXXX";
const ORDER_MESSAGE = "Hello VAREL, I am interested in the Gathered Penny Loafer (Style 001). Could you share the price, available sizes, and ordering details?";

document.querySelectorAll(".whatsapp-order").forEach(link => {
  link.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(ORDER_MESSAGE)}`;
  link.addEventListener("click", event => {
    if (WHATSAPP_NUMBER.includes("X")) {
      event.preventDefault();
      alert("Please add your WhatsApp number in script.js first. Use the format 628xxxxxxxxxx.");
    }
  });
});

const mainImage = document.getElementById("main-product-image");
document.querySelectorAll(".thumb").forEach(thumb => {
  thumb.addEventListener("click", () => {
    mainImage.src = thumb.dataset.image;
    document.querySelectorAll(".thumb").forEach(item => item.classList.remove("active"));
    thumb.classList.add("active");
  });
});

const lightbox = document.querySelector(".lightbox");
document.querySelector(".gallery-main").addEventListener("click", () => {
  lightbox.querySelector("img").src = mainImage.src;
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
});
document.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
lightbox.addEventListener("click", event => { if (event.target === lightbox) closeLightbox(); });
function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
}
document.getElementById("year").textContent = new Date().getFullYear();

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".site-header nav");
menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => nav.classList.remove("open")));
