// 1. SELECT HTML ELEMENTS FROM THE PAGE

const contactForm = document.getElementById("contactForm");

const messageBox = document.getElementById("formMessage");

const resetBtn = document.querySelector(".btn-reset");


// 2. FORM SUBMISSION VALIDATION

contactForm.addEventListener("submit", function (event) {

    // Prevent page from refreshing
    event.preventDefault();

    // Get input values
    const fullname = document.getElementById("fullname").value.trim();

    const email = document.getElementById("email").value.trim();

    const phone = document.getElementById("phone").value.trim();

    const purposeSelect = document.getElementById("purpose");

    const purposeText =
        purposeSelect.options[purposeSelect.selectedIndex].text;

    const message = document.getElementById("message").value.trim();


    // Clear previous message styling
    messageBox.className = "";


    // CHECK 1: EMPTY FIELDS

    if (fullname === "" || email === "" ||
        phone === "" || message === "") {

        messageBox.textContent =
            "Please fill in all required fields.";

        messageBox.className = "msg-error";

        return;
    }


    // CHECK 2: EMAIL VALIDATION

    if (!email.includes("@") || !email.includes(".")) {

        messageBox.textContent =
            "Please enter a valid email address (e.g., name@email.com).";

        messageBox.className = "msg-error";

        return;
    }


    // CHECK 3: PHONE NUMBER VALIDATION

    const phonePattern = /^[0-9-]+$/;

    const phoneDigits = phone.replace(/-/g, "");

    if (!phonePattern.test(phone) || phoneDigits.length < 9) {

        messageBox.textContent =
            "Please enter a valid phone number with at least 9 digits.";

        messageBox.className = "msg-error";

        return;
    }


    // CHECK 4: MESSAGE LENGTH

    if (message.length < 10) {

        messageBox.textContent =
            "Your message must be at least 10 characters long.";

        messageBox.className = "msg-error";

        return;
    }


    // SUCCESS MESSAGE

    messageBox.textContent =
        `Thank you, ${fullname}! Your "${purposeText}" message has been received.`;

    messageBox.className = "msg-success";


    // Reset form after successful submission
    contactForm.reset();

});


// 3. CLEAR FORM BUTTON

resetBtn.addEventListener("click", function () {

    messageBox.textContent = "";

    messageBox.className = "";

});
