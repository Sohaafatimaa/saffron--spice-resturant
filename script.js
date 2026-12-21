// Select the contact form
const contactForm = document.getElementById("contactForm");

// Select the message area
const formMessage = document.getElementById("formMessage");

// Handle form submission
contactForm.addEventListener("submit", function(event) {

    // Prevent page refresh
    event.preventDefault();

    // Get user information
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const date = document.getElementById("date").value;
    const message = document.getElementById("message").value.trim();

    // Check empty fields
    if (name === "" || email === "" || date === "" || message === "") {

        formMessage.textContent = "Please fill in all fields.";

        formMessage.style.color = "red";

    } else {

        // Display success message
        formMessage.textContent =
            "Thank you, " + name + "! Your reservation request has been received.";

        formMessage.style.color = "green";

        // Clear form fields
        contactForm.reset();
    }

});