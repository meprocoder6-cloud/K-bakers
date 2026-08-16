const orderButtons = document.querySelectorAll(".order-btn");

orderButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const card = button.closest(".product-card");

        const productName = card.querySelector("h5").innerText;

        alert(
            "🍰 Thank you!\n\n" +
            productName +
            " has been selected for your order.\n\n" +
            "We will contact you shortly!"
        );

    });

});


const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();


    /* Empty validation */

    if (name === "") {

        alert("Please enter your name.");

        return;
    }


    if (email === "") {

        alert("Please enter your email.");

        return;
    }


    if (message === "") {

        alert("Please write a message.");

        return;
    }


    /* Email validation */

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    if (!emailPattern.test(email)) {

        alert("Please enter a valid email address.");

        return;
    }


    /* Success */

    alert(
        "Message Sent Successfully!\n\n" +
        "Thank you, " + name + "!\n" +
        "Sweet Crumbs Bakery will contact you soon."
    );


    /* Clear form */

    contactForm.reset();

});

const navLinks = document.querySelectorAll(".navbar-nav .nav-link");

const navbarCollapse =
    document.querySelector(".navbar-collapse");


navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        if (navbarCollapse.classList.contains("show")) {

            const bsCollapse =
                bootstrap.Collapse.getInstance(navbarCollapse);

            if (bsCollapse) {
                bsCollapse.hide();
            }

        }

    });

});
const yearElement =
    document.querySelector(".footer-section p:last-child");

if (yearElement) {

    yearElement.innerHTML =
        `© ${new Date().getFullYear()} 𝑲 𝑩𝒂𝒌𝒆𝒓𝒔 Bakery. All Rights Reserved.`;

}