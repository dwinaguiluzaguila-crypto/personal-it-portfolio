const learnBtn = document.getElementById("learnBtn");

const modal = document.getElementById("aboutModal");

const closeBtn = document.querySelector(".close");

learnBtn.addEventListener("click", () => {

    modal.style.display = "block";

});

closeBtn.addEventListener("click", () => {

    modal.style.display = "none";

});

window.addEventListener("click", (e) => {

    if(e.target == modal){

        modal.style.display = "none";

    }

});