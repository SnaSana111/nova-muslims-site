function resetScreen() {
    // Get values from the form
    let name = document.getElementById("name").value || "Guest";
    let phone = document.getElementById("phone").value || "Not provided";
    let email = document.getElementById("email").value || "Not provided";
    let message = document.getElementById("message").value || "No message entered.";

    // Get the output div
    let outputDiv = document.getElementById("outputMessage");
    let contactHeader = document.getElementById("ContactForm");

    // Update the header and show the message
    if (outputDiv && contactHeader) {
        contactHeader.innerHTML = `Thank you, ${name}!`;
        outputDiv.style.display = "block";
        outputDiv.innerHTML = `<strong>We received your message:</strong><br>"${message}"<br><br><em>We will contact you at ${email} or ${phone}.</em>`;
        
        // Clear the form fields
        document.getElementById("name").value = "";
        document.getElementById("phone").value = "";
        document.getElementById("email").value = "";
        document.getElementById("message").value = "";
    }
}

function processSponsorship() {
    // 1. Get user data from the form
    let companyName = document.getElementById("companyName").value || "Valued Partner";
    let contactName = document.getElementById("contactName").value || "Sponsor";
    let tier = document.getElementById("sponsorTier").value;

    
    let formContainer = document.getElementById("sponsorFormContainer");
    let paymentContainer = document.getElementById("sponsorPaymentContainer");
    let thanksMessage = document.getElementById("sponsorThanksMessage");

    
    if (formContainer && paymentContainer) {
        formContainer.style.display = "none";
        paymentContainer.style.display = "block";
        
        
        thanksMessage.innerHTML = `Thank you, <strong>${contactName}</strong> from <strong>${companyName}</strong>.`;

        
        document.getElementById("stripe-sponsor-bronze").style.display = "none";
        document.getElementById("stripe-sponsor-silver").style.display = "none";
        document.getElementById("stripe-sponsor-gold").style.display = "none";

        if (tier === "bronze") {
            document.getElementById("stripe-sponsor-bronze").style.display = "block";
        } else if (tier === "silver") {
            document.getElementById("stripe-sponsor-silver").style.display = "block";
        } else if (tier === "gold") {
            document.getElementById("stripe-sponsor-gold").style.display = "block";
        }
    }
}



document.addEventListener("DOMContentLoaded", function() {
    let eventNameEl = document.getElementById("checkoutEventName");
    let eventPriceEl = document.getElementById("checkoutEventPrice");
    
    let btnBonfire = document.getElementById("stripe-btn-bonfire");
    let btnCookies = document.getElementById("stripe-btn-cookies");

    if (eventNameEl && eventPriceEl) {
        const events = {
            "bonfire": { name: "COED Bonfire 2026", price: "25.00" },
            "cookies": { name: "Cookie Decorating Event", price: "35.00" }
        };

        const urlParams = new URLSearchParams(window.location.search);
        const selectedEventId = urlParams.get('event');

        if (selectedEventId && events[selectedEventId]) {
           
            eventNameEl.textContent = events[selectedEventId].name;
            eventPriceEl.textContent = `$${events[selectedEventId].price}`;
            
            
            if (selectedEventId === "bonfire" && btnBonfire) {
                btnBonfire.style.display = "block";
            } else if (selectedEventId === "cookies" && btnCookies) {
                btnCookies.style.display = "block";
            }
        } else {
            eventNameEl.textContent = "No Event Selected";
            eventPriceEl.textContent = "Please return to the Events page.";
        }
    }
});