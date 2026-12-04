document.addEventListener("DOMContentLoaded", function() {

    const form = document.getElementById("contactForm");

    if (form) {
        form.addEventListener("submit", function(event) {
            event.preventDefault();

            const gender = document.getElementById("gender").value;
            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const phone = document.getElementById("phone").value.trim();
            const skills = document.getElementById("skills").value;
            const subject = document.getElementById("subject").value.trim();
            const message = document.getElementById("message").value.trim();

            const myEmail = "YOUR_EMAIL@example.com";

            const body = encodeURIComponent(
                "Gender: " + gender +
                "\nName: " + name +
                "\nEmail: " + email +
                "\nPhone: " + phone +
                "\nSkills: " + skills +
                "\nMessage: " + message
            );

            window.location.href =
                "mailto:" + myEmail +
                "?subject=" + encodeURIComponent(subject) +
                "&body=" + body;
        });
    }

});