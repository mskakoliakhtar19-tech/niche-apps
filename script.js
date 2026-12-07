// NICHE APPS
// Main JavaScript File

// Search Services
function searchServices() {

    const input = document
        .getElementById("searchInput")
        .value.toLowerCase();

    const cards = document
        .querySelectorAll(".service-card");

    let found = 0;

    cards.forEach(function(card) {

        const text = card.innerText.toLowerCase();

        if (text.includes(input)) {
            card.style.display = "block";
            found++;
        } else {
            card.style.display = "none";
        }

    });

    let message = document.getElementById("searchMessage");

    if (input !== "" && found === 0) {
        message.innerText = "কোনো সেবা পাওয়া যায়নি।";
    } else {
        message.innerText = "";
    }
}


// Language System
let currentLanguage = "bn";

function changeLanguage() {

    const button = document.querySelector(".language-btn");

    if (currentLanguage === "bn") {

        currentLanguage = "en";

        button.innerText = "English";

        document.documentElement.lang = "en";

        alert("English language selected.");

    } else {

        currentLanguage = "bn";

        button.innerText = "বাংলা";

        document.documentElement.lang = "bn";

        alert("বাংলা ভাষা নির্বাচন করা হয়েছে।");

    }
}


// App Start
document.addEventListener("DOMContentLoaded", function() {

    console.log("NICHE APPS successfully loaded!");

});
