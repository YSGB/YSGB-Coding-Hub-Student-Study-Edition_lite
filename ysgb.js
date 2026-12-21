const form = document.getElementById("editProfileForm");

if (form) {
    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const password = document.getElementById("password").value;
        const confirmPassword = document.getElementById("confirmPassword").value;

        if (password !== confirmPassword) {
            alert("Password aur Confirm Password match nahi kar rahe hain.");
            return;
        }

        const profileData = {
            username: document.getElementById("username").value.trim(),
            firstName: document.getElementById("firstName").value.trim(),
            lastName: document.getElementById("lastName").value.trim(),
            mobile: document.getElementById("mobile").value.trim(),
            email: document.getElementById("email").value.trim(),
            hintPassword: document.getElementById("hintPassword").value.trim()
        };

        localStorage.setItem("ysgbProfile", JSON.stringify(profileData));
        window.location.href = "profile.html";
    });
}