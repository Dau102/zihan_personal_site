const filterControls = document.querySelector(".filter-controls");
const filterButtons = filterControls.querySelectorAll(".filter-button");

const noteCards = document.querySelectorAll(".note-card");
const filterStatus = document.querySelector("#filter-status");


function showNotes(selectedCategory){
    let visibleCount = 0;

    noteCards.forEach((card)=>{
        const matches = selectedCategory === "all" || card.dataset.category === selectedCategory;
        
        card.hidden = !matches;

        if (matches){
            visibleCount+=1;
        }
    });

    filterButtons.forEach((button)=>{
        button.setAttribute("aria-pressed", String(button.dataset.filter === selectedCategory));
    });

    filterStatus.textContent = `Showing ${visibleCount} of ${noteCards.length} notes.`;

}

filterButtons.forEach((button)=>{
    button.addEventListener("click", ()=>{
        showNotes(button.dataset.filter);
    });
});


