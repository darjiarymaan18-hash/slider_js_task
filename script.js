
let images =[
   "image/img1.jpg",
   "image/img2.jpg",
   "image/img3.jpg"
]

let index = 0;
let slide = document.getElementById("slideimage");

slide.src = images[index];

function nextImg() {
  index++;
  if (index >= images.length) {
    index = 0;
  }
  slide.src = images[index];
}

function prevImg() {
  index--;
  if (index < 0) {
    index = images.length - 1;
  }
  slide.src = images[index];
}
