// Dark mode
document.getElementById("toggle").onclick = () => {
document.body.classList.toggle("dark");
};

// Mobile menu
const ham = document.getElementById("hamburger");
const menu = document.getElementById("menu");

ham.onclick = () => {
menu.classList.toggle("show");
};

// Scroll animation
const reveals = document.querySelectorAll(".reveal");

window.addEventListener("scroll", () => {
reveals.forEach(el=>{
let top = el.getBoundingClientRect().top;
let height = window.innerHeight;
if(top < height - 100){
el.classList.add("active");
}
});
});


// Contact form submit
const form = document.getElementById("contactForm");

form.addEventListener("submit", function(e){
  e.preventDefault();

  const formData = new FormData(form);

  fetch("send.php", {
    method: "POST",
    body: formData
  })
  .then(res => res.text())
  .then(data => {
    if(data === "success"){
      alert("Message sent successfully!");
      form.reset();
    } else {
      alert("Something went wrong. Try again.");
    }
  });
});

document.addEventListener("mousemove", e=>{
  document.querySelectorAll(".blob").forEach((b,i)=>{
    const x = (e.clientX / window.innerWidth - 0.5) * 40;
    const y = (e.clientY / window.innerHeight - 0.5) * 40;
    b.style.transform = `translate(${x*i}px, ${y*i}px)`;
  });
});
