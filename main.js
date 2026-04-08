let toggler = document.querySelector(".toggle");
let close = document.querySelector(".close");
let nav = document.querySelector("nav");
toggler.onclick = function () {
    nav.classList.toggle("open");
};
close.onclick = function () {
    this.parentElement.classList.remove("open");
};
document.onkeyup = function (e) {
  // console.log(e);
    if (e.key === "Escape") {
    nav.classList.remove("open");
}
};