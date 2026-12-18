// MOBILE MENU

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");

if (menuButton && navigation) {
    menuButton.addEventListener("click", function () {
        navigation.classList.toggle("show");
    });
}


// CLOSE MENU AFTER CLICKING A LINK

if (navigation) {
    const navLinks = navigation.querySelectorAll("a");

    navLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            navigation.classList.remove("show");
        });
    });
}


// CURRENT YEAR IN FOOTER

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


// APPLICATION FORM DEMO

const applicationForm = document.getElementById("applicationForm");
const formMessage = document.getElementById("formMessage");

if (applicationForm && formMessage) {

    applicationForm.addEventListener("submit", function (event) {

        event.preventDefault();

        if (!applicationForm.checkValidity()) {
            applicationForm.reportValidity();
            return;
        }

        const fullNameInput = document.getElementById("fullName");
        const serviceSelect = document.getElementById("service");

        const fullName = fullNameInput ? fullNameInput.value.trim() : "";
        const selectedService = serviceSelect ? serviceSelect.value : "";

        const serviceText = selectedService ? " for " + selectedService : "";

        formMessage.textContent =
            "Thank you, " + fullName +
            "! Your demo inquiry" + serviceText +
            " has been checked. No information has been sent or saved. Please contact the office to submit your actual inquiry.";

        formMessage.style.color = "#21845a";

        applicationForm.reset();

    });

}