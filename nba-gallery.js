const galleryImage = document.querySelector("#gallery-image");
const galleryCaption = document.querySelector("#gallery-caption");

const galleryChoices = document.querySelector(".gallery-choices");
const galleryButtons = galleryChoices.querySelectorAll(".gallery-choice");

galleryChoices.hidden = false;

galleryButtons.forEach((button)=>{
    button.addEventListener("click", ()=>{
        galleryImage.src = button.dataset.src;
        galleryImage.alt = button.dataset.alt;

        galleryCaption.textContent = button.dataset.caption;

        galleryButtons.forEach((choice =>{
            choice.setAttribute("aria-pressed", String(choice == button));
        }));

    })
});



