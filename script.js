// Welcome Message
console.log("Welcome to Cyber AI 2077");

// Button Click
const button = document.querySelector("button");

button.addEventListener("click", function () {
    alert("Welcome to the Future of AI!");
});

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();

        document.querySelector(this.getAttribute("href")).scrollIntoView({
            behavior: "smooth"
        });
    });
});