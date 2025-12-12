const parallaxContainers = document.querySelectorAll('.parallax-container');
document.addEventListener('mousemove', (event) => {
parallaxContainers.forEach(container => {
const rect = container.getBoundingClientRect();
const centerX = rect.left + rect.width / 2;
const centerY = rect.top + rect.height / 2;
const deltaX = event.clientX - centerX;
const deltaY = event.clientY - centerY;
container.style.transform = `
translateX(${deltaX * 0.01}px)
translateY(${deltaY * 0.01}px)
`;
});});
const pctwo = document.querySelectorAll('.pctwo');
document.addEventListener('mousemove', (event) => {
pctwo.forEach(container => {
const rect = container.getBoundingClientRect();
const centerX = rect.left + rect.width / 2;
const centerY = rect.top + rect.height / 2;
const deltaX = event.clientX - centerX;
const deltaY = event.clientY - centerY;
container.style.transform = `
translateX(${deltaX * 0.02}px)
translateY(${deltaY * 0.02}px)
`;});});
const container = document.querySelector('.container');
const tiltElement = document.querySelector('.tilt-element');
container.addEventListener('mousemove', (e) => {
const rect = container.getBoundingClientRect();
const centerX = rect.left + rect.width / 2;
const centerY = rect.top + rect.height / 2;
const mouseX = e.clientX - centerX;
const mouseY = e.clientY - centerY;
const rotateY = (mouseX / (rect.width / 2)) * 1;
const rotateX = (mouseY / (rect.height / 2)) * -0.5; 
tiltElement.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
});
container.addEventListener('mouseleave', () => {
tiltElement.style.transform = 'rotateX(0deg) rotateY(0deg)';
});
var cursors = document.querySelectorAll('.blob');
document.addEventListener('mousemove', function(e) {
cursors.forEach(function(cursor) {
cursor.style.transform = `translate3d(calc(${e.clientX}px - 50%), calc(${e.clientY}px - 50%), 0)`;
});
});
document.addEventListener('DOMContentLoaded', function() {
const toggleButtons = document.querySelectorAll('input.toggle2');
toggleButtons.forEach(button => {
button.addEventListener('click', function() {
const container = button.closest('.subad2_child');
if (!container) return;
const overlay = container.querySelector('.zoom_on_off');
if (!overlay) return;
const currentDisplay = window.getComputedStyle(overlay).display;
overlay.style.display = (currentDisplay === 'none') ? 'block' : 'none';
});});});
"use strict";
const leftArrow = document.querySelector(".left-arrow"),
rightArrow = document.querySelector(".right-arrow"),
slider = document.querySelector(".slider");
/**
 * @brief Scroll to the right
 */
function scrollRight() {
if (slider.scrollWidth - slider.clientWidth === slider.scrollLeft) {
slider.scrollTo({
left: 0,
behavior: "smooth"
});
} else {
slider.scrollBy({
left: window.innerWidth,
behavior: "smooth"
});}}
/**
 * @brief Scroll to the left
 */
function scrollLeft() {
slider.scrollBy({
left: -window.innerWidth,
behavior: "smooth"
});}
slider.addEventListener("click", function (ev) {
if (ev.target === leftArrow) {
scrollLeft();
}});
slider.addEventListener("click", function (ev) {
if (ev.target === rightArrow) {
scrollRight();}});
function ZoomPan(e) {
const container = this.getBoundingClientRect();
const mouseX = e.clientX - container.left;
const mouseY = e.clientY - container.top;
const originX = (mouseX / this.offsetWidth) * 100;
const originY = (mouseY / this.offsetHeight) * 100;
this.getElementsByClassName("tiles")[0].style.transformOrigin = `${originX}% ${originY}%`;}
Array.from(document.getElementsByClassName("tile")).forEach(c => {
c.addEventListener("mousemove", ZoomPan);});
const slideshowElements = document.querySelectorAll('[class^="slideshow"]');
const slideshowCount = slideshowElements.length;
let slideIndex = Array(slideshowCount).fill(1);
function plusSlides(n, slideshowIndex) {
let slides = document.querySelectorAll(`.slideshow${slideshowIndex} .splider2_3`);
if (slides.length === 0) return; 
let currentSlide = slides[slideIndex[slideshowIndex - 1] - 1];
if (!currentSlide) return;
currentSlide.classList.add('shrink-out');
setTimeout(() => {
currentSlide.style.display = 'none';
currentSlide.classList.remove('shrink-out');
slideIndex[slideshowIndex - 1] += n;
showSlides(slideIndex[slideshowIndex - 1], slideshowIndex);}, 500);}
function showSlides(n, slideshowIndex) {
let slides = document.querySelectorAll(`.slideshow${slideshowIndex} .splider2_3`);
let thumbs = document.querySelectorAll(`.slideshow${slideshowIndex}-thumbnails .thumbnail`);
let thumbnumber = document.querySelectorAll(`.thumbnumber`);
if (slides.length === 0) return; 
if (n > slides.length) { slideIndex[slideshowIndex - 1] = 1; }
if (n < 1) { slideIndex[slideshowIndex - 1] = slides.length; }
slides.forEach(slide => slide.style.display = 'none');
thumbs.forEach(thumb => thumb.classList.remove('active'));
thumbnumber.forEach(thumb => thumb.classList.remove('active2'));
let targetSlide = slides[slideIndex[slideshowIndex - 1] - 1];
if (!targetSlide) return;
targetSlide.style.display = 'block';
void targetSlide.offsetWidth;
targetSlide.classList.add('grow-in');
setTimeout(() => targetSlide.classList.remove('grow-in'), 500);
if (thumbs[slideIndex[slideshowIndex - 1] - 1]) {
thumbs[slideIndex[slideshowIndex - 1] - 1].classList.add('active');}
if (thumbnumber[slideIndex[slideshowIndex - 1] - 1]) {
thumbnumber[slideIndex[slideshowIndex - 1] - 1].classList.add('active2');}}
for (let i = 1; i <= slideshowCount; i++) {
showSlides(slideIndex[i - 1], i);}
function currentSlide(n, slideshowIndex) {
let slides = document.querySelectorAll(`.slideshow${slideshowIndex} .splider2_3`);
if (slides.length === 0) return;
let current = slides[slideIndex[slideshowIndex - 1] - 1];
if (!current) return;
current.classList.add('shrink-out');
setTimeout(() => {
current.style.display = 'none';
current.classList.remove('shrink-out');
slideIndex[slideshowIndex - 1] = n;
showSlides(slideIndex[slideshowIndex - 1], slideshowIndex);}, 500);}