const products = document.querySelectorAll(".pro");

const nextBtn = document.querySelector(".next-btn");
const prevBtn = document.querySelector(".prev-btn");

const modal = document.getElementById("recipeModal");
const closeBtn = document.querySelector(".close");

const foodTitle = document.getElementById("foodTitle");
const foodRecipe = document.getElementById("foodRecipe");
const foodCook = document.getElementById("foodCook");

let currentPage = 1;
const productsPerPage = 8;


/* =========================
   SHOW PRODUCTS PER PAGE
========================= */

function showProducts(page) {

    products.forEach((product, index) => {

        if (
            index >= (page - 1) * productsPerPage &&
            index < page * productsPerPage
        ) {

            product.style.display = "block";

        } else {

            product.style.display = "none";

        }

    });

}

showProducts(currentPage);


/* =========================
   NEXT BUTTON
========================= */

nextBtn.addEventListener("click", () => {

    const totalPages = Math.ceil(products.length / productsPerPage);

    if (currentPage < totalPages) {

        currentPage++;
        showProducts(currentPage);

    }

});


/* =========================
   PREVIOUS BUTTON
========================= */

prevBtn.addEventListener("click", () => {

    if (currentPage > 1) {

        currentPage--;
        showProducts(currentPage);

    }

});


/* =========================
   OPEN RECIPE MODAL
========================= */

products.forEach(product => {

    product.addEventListener("click", () => {

        const title = product.dataset.title;
        const recipe = product.dataset.recipe;
        const cook = product.dataset.cook;

        foodTitle.textContent = title;
        foodRecipe.textContent = recipe;
        foodCook.textContent = cook;

        modal.style.display = "block";

    });

});


/* =========================
   CLOSE BUTTON
========================= */

closeBtn.addEventListener("click", () => {

    modal.style.display = "none";

});


/* =========================
   CLOSE WHEN CLICK OUTSIDE
========================= */

window.addEventListener("click", (e) => {

    if (e.target == modal) {

        modal.style.display = "none";

    }

});