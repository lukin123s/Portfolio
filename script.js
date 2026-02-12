function initLightbox() {
    let triggers = document.querySelectorAll('.lightbox-trigger');
    let lightbox = document.getElementById('lightbox');
    let lightboxImg = document.querySelector('.lightbox-img');
    let closeBtn = document.querySelector('.lightbox-close');

    // otevření
    triggers.forEach(function(img){
        img.addEventListener("click", function(){
            lightbox.classList.add("active");
            lightboxImg.src = img.src
        })
    });

    // zavření kliknutím na X
    closeBtn.addEventListener("click", function() {
        lightbox.classList.remove('active');
    });

    // zavření kliknutím mimo obrázek
    lightbox.addEventListener("click", function(event) {
        if (event.target === lightbox) {
            lightbox.classList.remove('active');
        }
    });

    // zavření klávesou ESC nebo zkratkou CTR + z || Z
    document.addEventListener("keydown", function (event){
        if (event.key === "Escape" || (event.ctrlKey && (event.key === "z" || event.key === "Z"))) {
            lightbox.classList.remove('active');
        }
    });
}

// spustí se po načtení stránky
document.addEventListener('DOMContentLoaded', initLightbox);
