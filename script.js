const btn = document.getElementById("btn-menu");
const nav = document.getElementById("nav-links");

btn.addEventListener("click",()=>{
  nav.classList.toggle("active");
});

const eventDate = new Date("July 6, 2026 00:00:00").getTime();

setInterval(()=>{
  const now = new Date().getTime();
  const d = eventDate - now;

  document.getElementById("days").innerHTML = Math.floor(d/(1000*60*60*24));
  document.getElementById("hours").innerHTML = Math.floor((d%(1000*60*60*24))/(1000*60*60));
  document.getElementById("minutes").innerHTML = Math.floor((d%(1000*60*60))/(1000*60));
  document.getElementById("seconds").innerHTML = Math.floor((d%(1000*60))/1000);

},1000);