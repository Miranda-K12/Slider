//სლაიდერის მონაცემები-data

let data = [
  {
    id: 1, 
    imageUrl: "./images/image-1.jpg",
    title:'Tropical Beach'
  },
  {
    id: 2, 
    imageUrl: "./images/image-2.jpg",
    title:'Enjoy your Trip'
  },
   {
    id: 3, 
    imageUrl: "./images/image-3.jpg",
    title:'Take a Breath'
  },
]

//DOM ელემენტები
let arrowLeft = document.getElementById('arrow-left');
let arrowRight = document.getElementById('arrow-right');
let sliderContent = document.getElementById('slider-content');

//რომელ სლაიდზეც ვართ
let sliderIndex = 0;

//ავტომატური სლიადი timer
let autoSlider;


//სურათის შექმნა
function createImgTag(item) {
  let tagImage = document.createElement('div');
  tagImage.style.backgroundImage = `url(${item.imageUrl})`;
  tagImage.classList.add('slide-bg'); //ვამატებთ კლასს
  return tagImage;
}

//სლიადერის ტექსტი
function createText(item) {
  let title = document.createElement('h1');
  title.textContent = item.title;
  title.classList.add('title-slider'); //ვამატებთ კლასს
  return title;
} 

function createDots() {
  let dots = document.createElement('div');
  dots.classList.add('dots-wraper');

  data.forEach((item, index) => { 
    let dot = document.createElement('div');
    dot.classList.add('dot');

    if (sliderIndex === index) {
      dot.classList.add('active');
    }

    dot.addEventListener('click', () => {
      sliderIndex = index;
      setSlide();
    });

    dots.appendChild(dot);
  });
  return dots;
}
//ფუნქცია აქტიური dot განახლება

function currentDotActive() {
  const dotItem = document.getElementsByClassName('dot');
  for (let i = 0; i < dotItem.length; i++){
    dotItem[i].classList.remove('active');

  }
  dotItem[sliderIndex].classList.add('active');
}

//სლიდის განახლება
function setSlide() {
  sliderContent.innerHTML = '';
  let imgTag = createImgTag(data[sliderIndex]);
  let title = createText(data[sliderIndex]);
  let dots = createDots();
  sliderContent.appendChild(imgTag);
  sliderContent.appendChild(title);
  sliderContent.appendChild(dots);
  currentDotActive();

}
  setSlide();

//Arrow Clicks
function arrowLeftClickSlider() {
  sliderIndex = (sliderIndex === 0) ? data.length - 1 : sliderIndex - 1; 
  setSlide();
}
//Left Arrow Clicks
function arrowRightClickSlider() {
  sliderIndex = (sliderIndex === data.length - 1) ? 0 : sliderIndex + 1;
  setSlide();
}
arrowLeft.addEventListener('click', arrowLeftClickSlider);
arrowRight.addEventListener('click', arrowRightClickSlider);

//Auto slider
function startAutoSlider() {
  autoSlider = setInterval(() => {
    arrowRightClickSlider();
  }, 4000);
}
//creal interval
function stopAutoSlider() {
  clearInterval(autoSlider);
 }

//hover effect
sliderContent.addEventListener('mouseenter', stopAutoSlider);
sliderContent.addEventListener('mouseleave', startAutoSlider);


setSlide();
startAutoSlider();

