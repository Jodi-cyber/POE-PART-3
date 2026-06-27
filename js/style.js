// ===============================
// ENQUIRY FORM VALIDATION
// ===============================

const enquiryForm = document.getElementById("enquiryForm");

if (enquiryForm) {

    enquiryForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();

        if (name.length < 2) {
            alert("Please enter your full name.");
            return;
        }

        const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

        if (!email.match(emailPattern)) {
            alert("Please enter a valid email address.");
            return;
        }

        if (phone.length < 10) {
            alert("Please enter a valid phone number.");
            return;
        }

        fetch(enquiryForm.action, {

            method: "POST",

            body: new FormData(enquiryForm),

            headers: {
                "Accept": "application/json"
            }

        })

        .then(() => {

            document.getElementById("formResponse").textContent =
                "Thank you! Your enquiry has been submitted successfully.";

            enquiryForm.reset();

        })

        .catch(() => {

            document.getElementById("formResponse").textContent =
                "Sorry, there was an error submitting your enquiry.";

        });

    });

}

// ===============================
// CONTACT FORM
// ===============================

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("contactName").value.trim();
        const email = document.getElementById("contactEmail").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("contactMessage").value.trim();

        if (name.length < 2) {
            alert("Please enter your full name.");
            return;
        }

        const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,}$/i;

        if (!email.match(emailPattern)) {
            alert("Please enter a valid email address.");
            return;
        }

        if (subject === "") {
            alert("Please enter a subject.");
            return;
        }

        if (message.length < 10) {
            alert("Please enter a message with at least 10 characters.");
            return;
        }

        fetch(contactForm.action, {

            method: "POST",

            body: new FormData(contactForm),

            headers: {
                "Accept": "application/json"
            }

        })

        .then(() => {

            document.getElementById("contactResponse").textContent =
                "Your message has been sent successfully!";

            contactForm.reset();

        })

        .catch(() => {

            document.getElementById("contactResponse").textContent =
                "Sorry, there was a problem sending your message.";

        });

    });

}