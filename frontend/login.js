
const loginForm = document.getElementById("login-form");
const message = document.getElementById("message");

loginForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    try {

        const response = await fetch(
            "http://localhost:5000/api/auth/login",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    email: email,
                    password: password
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Login failed");
        }

        // Save JWT token in browser
        localStorage.setItem("token", data.token);

        // Save student information
        localStorage.setItem(
            "student",
            JSON.stringify(data.student)
        );

        message.style.color = "green";
        message.textContent = "Login successful!";

        // Go to home page
        window.location.href = "index.html";

    } catch (error) {

        message.style.color = "red";
        message.textContent = error.message;

        console.error(error);
    }

});
