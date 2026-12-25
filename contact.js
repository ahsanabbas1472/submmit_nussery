
const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

menuBtn.addEventListener("click", () => {
    navMenu.classList.toggle("show");

    const icon = menuBtn.querySelector("i");

    icon.classList.toggle("fa-bars");
    icon.classList.toggle("fa-xmark");
});

// CONTACT FORM
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const service = document.getElementById("service").value;
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !phone || !service || !message) {
        alert("Please complete all fields.");
        return;
    }

    const status = document.getElementById("formStatus");

    status.style.color = "#416b4b";
    status.textContent = "Thank you! Your message is ready to send.";

    // Replace with your actual WhatsApp number.
    const whatsappNumber = "YOUR_WHATSAPP_NUMBER";

    const text = `Hello SUBMMIT NURSERY!

Name: ${name}
Email: ${email}
Phone: ${phone}
Service: ${service}

Message: ${message}`;

    const whatsappURL =
        `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;

    window.open(whatsappURL, "_blank");

    contactForm.reset();
});
