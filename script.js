
const gallerySection = document.querySelector('.cont2');
const galleryIntro = document.querySelector('.cont2 .wrap');
const gallerySticky = document.querySelector('.cont2 .sticky');
const galleryTrack = document.querySelector('.cont2 .track');
const galleryItems = document.querySelectorAll('.cont2 .Pixelation');

function updateGallery() {

    const maxMove = galleryTrack.scrollWidth - window.innerWidth;

    if (maxMove <= 0) return;

    gallerySection.style.height =
        `${galleryIntro.offsetHeight + gallerySticky.offsetHeight + maxMove}px`;

  
    const sectionTop =
        gallerySection.getBoundingClientRect().top + window.scrollY;

    const start =
        sectionTop + galleryIntro.offsetHeight - 25;

  
    const progress = Math.max(0, Math.min(
        1,
        (window.scrollY - start) / maxMove
    ));


    galleryTrack.style.transform =
        `translateX(${-maxMove * progress}px)`;


    const center = window.innerWidth / 2;

    let closestItem = null;
    let minDistance = Infinity;

    galleryItems.forEach(item => {

        const rect = item.getBoundingClientRect();
        const itemCenter = rect.left + rect.width / 2;
        const distance = Math.abs(center - itemCenter);

        if (distance < minDistance) {
            minDistance = distance;
            closestItem = item;
        }

    });


    galleryItems.forEach(item => {
        item.classList.remove('active');
    });

    if (closestItem) {
        closestItem.classList.add('active');
    }
}

window.addEventListener('scroll', updateGallery, { passive: true });
window.addEventListener('resize', updateGallery);
window.addEventListener('load', updateGallery);
