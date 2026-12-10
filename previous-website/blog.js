const readButtons = document.querySelectorAll(".read-btn");

const modal = document.getElementById("blogModal");

const closeBtn = document.querySelector(".close");

const blogTitle = document.getElementById("blogTitle");

const blogText = document.getElementById("blogText");


const blogContents = [

{
    title: "Why Chicken Adobo is Every Filipino's Favorite",

    text: "Chicken Adobo is popular because of its sweet, salty, and sour flavor. It is easy to cook and loved by many Filipinos."
},

{
    title: "The Secret Behind Crispy Sisig",

    text: "Sisig is made crispy by frying pork properly and serving it on a sizzling plate."
},

{
    title: "Perfect Sinigang for Rainy Days",

    text: "Sinigang is best served hot during rainy days because of its warm sour soup."
}

];


readButtons.forEach((button, index) => {

    button.addEventListener("click", () => {

        blogTitle.textContent = blogContents[index].title;

        blogText.textContent = blogContents[index].text;

        modal.style.display = "block";

    });

});


closeBtn.addEventListener("click", () => {

    modal.style.display = "none";

});


window.addEventListener("click", (e) => {

    if(e.target == modal){

        modal.style.display = "none";

    }

});