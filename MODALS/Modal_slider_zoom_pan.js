function ZoomPan(e) {
    const container = this.getBoundingClientRect();
    const mouseX = e.clientX - container.left;
    const mouseY = e.clientY - container.top;
    const originX = (mouseX / this.offsetWidth) * 100;
    const originY = (mouseY / this.offsetHeight) * 100;
    this.getElementsByClassName("tiles")[0].style.transformOrigin = `${originX}% ${originY}%`;}
    var allContainers = document.getElementsByClassName("tile");
    Array.from(allContainers).forEach(function(c) {
    c.addEventListener("mousemove", ZoomPan);});
    let slideIndex = [1, 1, 1, 1, 1, 1, 1, 1];
    function plusSlides(n, slideshowIndex) {
    let slides = document.querySelectorAll(`.slideshow${slideshowIndex} .splider2_3`);
    let currentSlide = slides[slideIndex[slideshowIndex - 1] - 1];
    currentSlide.classList.add('shrink-out');
    setTimeout(() => {
    currentSlide.style.display = 'none';
    currentSlide.classList.remove('shrink-out');
    slideIndex[slideshowIndex - 1] += n;
    showSlides(slideIndex[slideshowIndex - 1], slideshowIndex);
    }, 500);}
    function showSlides(n, slideshowIndex) {
    let slides = document.querySelectorAll(`.slideshow${slideshowIndex} .splider2_3`);
    let thumbs = document.querySelectorAll(`.slideshow${slideshowIndex}-thumbnails .thumbnail`);
    let thumbnumber = document.querySelectorAll(`.thumbnumber`);
    if (n > slides.length) { slideIndex[slideshowIndex - 1] = 1; }
    if (n < 1) { slideIndex[slideshowIndex - 1] = slides.length; }
    slides.forEach(slide => slide.style.display = 'none');
    thumbs.forEach(thumb => thumb.classList.remove('active'));
    thumbnumber.forEach(thumb => thumb.classList.remove('active2'));
    let targetSlide = slides[slideIndex[slideshowIndex - 1] - 1];
    targetSlide.style.display = 'block';
    void targetSlide.offsetWidth;
    targetSlide.classList.add('grow-in');
    setTimeout(() => targetSlide.classList.remove('grow-in'), 500);
    thumbs[slideIndex[slideshowIndex - 1] - 1].classList.add('active');
    thumbnumber[slideIndex[slideshowIndex - 1] - 1].classList.add('active2');
}
    for (let i = 1; i <= 7; i++) {
    showSlides(slideIndex[i - 1], i);}
    function currentSlide(n, slideshowIndex) {
    let slides = document.querySelectorAll(`.slideshow${slideshowIndex} .splider2_3`);
    let current = slides[slideIndex[slideshowIndex - 1] - 1];
    current.classList.add('shrink-out');
    setTimeout(() => {
    current.style.display = 'none';
    current.classList.remove('shrink-out');
    slideIndex[slideshowIndex - 1] = n;
    showSlides(slideIndex[slideshowIndex - 1], slideshowIndex);
    }, 500);}
    