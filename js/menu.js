const darkModeToggle =
document.getElementById("darkModeToggle");

const body = document.body;

if (localStorage.getItem("theme") === "dark") {

    body.classList.add("dark-mode");

    darkModeToggle.innerHTML =
    '<i class="fa-solid fa-sun"></i>';
}

darkModeToggle.addEventListener("click", () => {

    body.classList.toggle("dark-mode");

    if (body.classList.contains("dark-mode")) {

        localStorage.setItem("theme", "dark");

        darkModeToggle.innerHTML =
        '<i class="fa-solid fa-sun"></i>';

    } else {

        localStorage.setItem("theme", "light");

        darkModeToggle.innerHTML =
        '<i class="fa-solid fa-moon"></i>';
    }
});


/* FILTER MENU */

const filterButtons =
document.querySelectorAll(".filter-btn");

const menuCards =
document.querySelectorAll(".menu-card");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn =>
            btn.classList.remove("active"));

        button.classList.add("active");

        const filter =
            button.dataset.filter;

        menuCards.forEach(card => {

            const category =
                card.dataset.category;

            if (
                filter === "all" ||
                category === filter
            ) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }

        });

    });

});