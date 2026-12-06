// Get Elements
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const searchMessage = document.getElementById("searchMessage");

const serviceCards = document.querySelectorAll(".service-card");
const categoryCards = document.querySelectorAll(".category-card");
const noResults = document.getElementById("noResults");


// Search Services
function searchServices() {

    const searchValue = searchInput.value.trim().toLowerCase();

    let resultsCount = 0;

    categoryCards.forEach(function(category) {
        category.classList.remove("active");
    });

    serviceCards.forEach(function(card) {

        const title = card.querySelector("h3").textContent.toLowerCase();
        const description = card.querySelector("p").textContent.toLowerCase();
        const category = card.dataset.category.toLowerCase();
        const categoryName =
            card.querySelector(".service-category").textContent.toLowerCase();

        const matches =
            searchValue === "" ||
            title.includes(searchValue) ||
            description.includes(searchValue) ||
            category.includes(searchValue) ||
            categoryName.includes(searchValue);

        if (matches) {
            card.style.display = "";
            resultsCount++;
        } else {
            card.style.display = "none";
        }

    });

    if (searchValue === "") {
        searchMessage.textContent = "";
    } else if (resultsCount > 0) {
        searchMessage.textContent =
            resultsCount + " service(s) found.";
    } else {
        searchMessage.textContent = "No matching services found.";
    }

    noResults.style.display =
        resultsCount === 0 ? "block" : "none";

}


// Search Button
searchBtn.addEventListener("click", searchServices);


// Search With Enter
searchInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        searchServices();
    }

});


// Search While Typing
searchInput.addEventListener("input", searchServices);


// Category Filter
categoryCards.forEach(function(categoryCard) {

    categoryCard.addEventListener("click", function() {

        const selectedCategory = categoryCard.dataset.category;

        searchInput.value = "";
        searchMessage.textContent = "";

        categoryCards.forEach(function(category) {
            category.classList.remove("active");
        });

        categoryCard.classList.add("active");

        let resultsCount = 0;

        serviceCards.forEach(function(card) {

            if (card.dataset.category === selectedCategory) {
                card.style.display = "";
                resultsCount++;
            } else {
                card.style.display = "none";
            }

        });

        noResults.style.display =
            resultsCount === 0 ? "block" : "none";

        document.getElementById("services").scrollIntoView({
            behavior: "smooth"
        });

    });

});


// View Details
document.querySelectorAll(".details-btn").forEach(function(button) {

    button.addEventListener("click", function() {

        const card = button.closest(".service-card");
        const serviceName = card.querySelector("h3").textContent;
        const serviceDescription = card.querySelector("p").textContent;

        alert(serviceName + "\n\n" + serviceDescription);

    });

});


// Contact Form
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("contactName").value.trim();

    document.getElementById("contactFeedback").textContent =
        "Thank you " + name + "! Your message has been received.";

    contactForm.reset();

});


// Console Message
console.log("ServicesMarket is working successfully!");
