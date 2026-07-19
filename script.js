const images=[
"images/nature1.jpg",
"images/nature2.jpg",
"images/city1.jpg",
"images/city2.jpg",
"images/animal1.jpg",
"images/animal2.jpg"
];

let current=0;

function openLightbox(index){
current=index;
document.getElementById("lightbox").style.display="flex";
document.getElementById("lightbox-img").src=images[current];
}

function closeLightbox(){
document.getElementById("lightbox").style.display="none";
}

function changeSlide(step){
current=(current+step+images.length)%images.length;
document.getElementById("lightbox-img").src=images[current];
}

function filterSelection(category){

let items=document.getElementsByClassName("image");

for(let item of items){

if(category==="all")
item.style.display="block";

else if(item.classList.contains(category))
item.style.display="block";

else
item.style.display="none";

}
}