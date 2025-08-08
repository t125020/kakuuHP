const images=[
  "img/フリー人物写真.jpg",
  "img/フリー人物写真２.jpg"
];
let currentIndex=0;
document.getElementById("changeimg").addEventListener("click", function() {
  currentIndex++;
  if (currentIndex >= images.length) {
    currentIndex = 0; 
  }
  document.getElementById("mainImage").src = images[currentIndex];
});

