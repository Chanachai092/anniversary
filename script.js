const startDate = new Date("Jan 1, 2024 00:00:00").getTime();

setInterval(function(){

const now = new Date().getTime();
const distance = now - startDate;

const days = Math.floor(distance / (1000*60*60*24));
const hours = Math.floor((distance % (1000*60*60*24))/(1000*60*60));
const minutes = Math.floor((distance % (1000*60*60))/(1000*60));
const seconds = Math.floor((distance % (1000*60))/1000);

document.getElementById("timer").innerHTML =
days + " วัน " +
hours + " ชั่วโมง " +
minutes + " นาที " +
seconds + " วินาที";

},1000);


/* สไลด์รูปอัตโนมัติ */

let current = 0;

const photos = document.querySelectorAll(".photo");

function showPhoto(){

photos.forEach(p=>p.classList.remove("active"));

photos[current].classList.add("active");

}

setInterval(()=>{

current++;

if(current >= photos.length){
current = 0;
}

showPhoto();

},4000);


/* หัวใจลอย */

const hearts = document.querySelector(".hearts");

setInterval(()=>{

const heart = document.createElement("span");

heart.innerHTML="❤";

heart.style.left = Math.random()*100 + "vw";
heart.style.fontSize = (Math.random()*25+10)+"px";

hearts.appendChild(heart);

setTimeout(()=>{
heart.remove();
},10000);

},300);