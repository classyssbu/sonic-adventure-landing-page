const modal = document.getElementById("modal");
const openForm = document.getElementById("openForm");
const closeForm = document.getElementById("closeModal");
const signupForm = document.getElementById("signupForm");

// Open the registration popup
openForm.addEventListener("click", function() {
    modal.classList.add("active");
});

// Close the registration popup
closeForm.addEventListener("click", function() {
    modal.classList.remove("active");
});

// Close when clicking outside the form
modal.addEventListener("click", function(event) {
    if (event.target === modal) {
        modal.classList.remove("active");
    }
});

// Close with the Escape key
document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        modal.classList.remove("active");
    }
});


signupForm.addEventListener("submit", function(event) {
    event.preventDefault();
    sendEmail();
});

function sendEmail() {

    const templateParams = {
        email: document.querySelector("#email").value,
        subject: "Sonic Adventure 3 Early Access Signup",
        message: "A visitor signed up for Sonic Adventure 3 updates and early access."
    };

    emailjs
        .send("service_rohqcre", "template_nchaz0c", templateParams)

        .then(() => {
            alert("Thanks for joining the adventure! Your email has been submitted.");

            signupForm.reset();
            modal.classList.remove("active");
        })

        .catch((error) => {
            console.log("EmailJS error:", error);
            console.log("Error status:", error.status);
            console.log("Error message:", error.text);

            alert("Email failed: " + error.text);
        });
}
