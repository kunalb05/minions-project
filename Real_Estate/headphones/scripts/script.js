const frameCount=240;

const currentFrame = (index) => (
  `media/ezgif-155f87b62a12eb84-jpg/ezgif-frame-${String(index).padStart(3,'0')}.jpg`
);

const canvas=
document.getElementById("canvas");

const context=
canvas.getContext("2d");

canvas.width=
window.innerWidth;

canvas.height=
window.innerHeight;

const images=[];

let loaded=0;

const loading=
document.querySelector(".loading");

for(let i=1;i<=frameCount;i++){

let img=new Image();

img.src=currentFrame(i);

img.onload=()=>{

loaded++;

loading.innerText=
`Loading ${loaded}/${frameCount}`;

if(loaded===frameCount){

loading.style.display="none";

drawImage(0);

}

}

images.push(img);

}

function drawImage(index){

const img=images[index];

context.clearRect(
0,
0,
canvas.width,
canvas.height
);

let scale=Math.min(
canvas.width/img.width,
canvas.height/img.height
);

let width=
img.width*scale;

let height=
img.height*scale;

let x=
(canvas.width-width)/2;

let y=
(canvas.height-height)/2;

context.drawImage(
img,
x,
y,
width,
height
);

}

window.addEventListener(
"scroll",
()=>{

const scrollTop=
window.scrollY;

const maxScroll=
document.body.scrollHeight-
window.innerHeight;

const progress=
scrollTop/maxScroll;

const frameIndex=
Math.min(
frameCount-1,
Math.floor(
progress*frameCount
)
);

requestAnimationFrame(
()=>{

drawImage(frameIndex);

}
)

}
);

window.addEventListener(
"resize",
()=>{

canvas.width=
window.innerWidth;

canvas.height=
window.innerHeight;

drawImage(0);

}
);
