const film1 = document.getElementById("film1");
const film2 = document.querySelector(".film2");

function changeColors(element) {
    const firstColor = element.classList.toggle("color-one");
    element.classList.toggle("color-two", !firstColor);
}

film1.addEventListener("click", function () {
    changeColors(film1);
});

film2.addEventListener("click", function () {
    changeColors(film2);
});

const image = document.getElementById("city-image");
const imageLink = document.getElementById("image-link");
const container = document.getElementById("image-container");

document.getElementById("add").addEventListener("click", function () {
    container.append(imageLink);
});

document.getElementById("increase").addEventListener("click", function () {
    image.width += 100;
});

document.getElementById("decrease").addEventListener("click", function () {
    if (image.width > 100) {
        image.width -= 100;
    }
});

document.getElementById("remove").addEventListener("click", function () {
    imageLink.remove();
});
