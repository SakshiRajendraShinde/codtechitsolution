 const text = "Full Stack Developer | AI Builder | Problem Solver";
let i = 0;

function typing() {
    if (i < text.length) {
        document.getElementById("typing").innerHTML += text.charAt(i);
        i++;
        setTimeout(typing, 50);
    }
}
typing();

 
const elements = document.querySelectorAll(".card");

window.addEventListener("scroll", () => {
    elements.forEach(el => {
        const pos = el.getBoundingClientRect().top;
        if (pos < window.innerHeight - 100) {
            el.classList.add("show");
        }
    });
});
 
const toggle = document.getElementById("modeToggle");

toggle.onclick = () => {
    document.body.classList.toggle("light-mode");
};