// when the "submit-button" is clicked, the contents of the contact-page are replaced with a single <p> element that reads "Thank you for your message" in size 24 font.

// hint: you can change the style of an element by modifying the value of that element's .style.fontSize, or by updating its .classList.

const form = document.querySelector("form");
const main = document.getElementById("contact-page");


form.addEventListener("submit", function(event) {
    event.preventDefault();


    main.innerHTML = "";


    const thankYou = document.createElement("p");
    thankYou.textContent = "Thank you for your message!";
    thankYou.style.fontSize = "24px";
    thankYou.style.height = "420px";

    main.appendChild(thankYou);

});
