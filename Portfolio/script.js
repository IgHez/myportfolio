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


// Before/After slider initialization
document.querySelectorAll(".ba").forEach((wrap) => {
  const beforeUrl = wrap.getAttribute("data-before");
  const afterUrl = wrap.getAttribute("data-after");

  const beforeLayer = wrap.querySelector(".ba-before");
  const afterLayer = wrap.querySelector(".ba-after");
  const range = wrap.querySelector(".ba-range");
  const handle = wrap.querySelector(".ba-handle");

  // Set image backgrounds
  afterLayer.style.backgroundImage = `url('${afterUrl}')`;
  beforeLayer.style.backgroundImage = `url('${beforeUrl}')`;

  const update = (value) => {
    beforeLayer.style.width = `${value}%`;
    handle.style.left = `${value}%`;
  };

  update(range.value);

  range.addEventListener("input", (e) => update(e.target.value));
});


(function(){
  const slider = document.getElementById("ba-slider");
  if(!slider) return;

  const beforeUrl = slider.dataset.before;
  const afterUrl  = slider.dataset.after;

  const afterLayer = slider.querySelector(".ba-after");
  const beforeWrap = slider.querySelector(".ba-before");
  const beforeImg  = slider.querySelector(".ba-before-img");
  const range      = document.getElementById("ba-range");
  const handle     = slider.querySelector(".ba-handle");

  // Inject images
  afterLayer.style.backgroundImage = `url('${afterUrl}')`;
  beforeImg.style.backgroundImage  = `url('${beforeUrl}')`;

  const update = (val) => {
    beforeWrap.style.width = val + "%";
    handle.style.left = val + "%";
  };

  update(range.value);

  range.addEventListener("input", (e)=> update(e.target.value));
})();
