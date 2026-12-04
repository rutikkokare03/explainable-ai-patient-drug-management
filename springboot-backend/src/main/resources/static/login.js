
const loginForm = document.getElementById("loginForm");
const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");
const loginButton = document.getElementById("loginButton");
const buttonText = document.getElementById("buttonText");
const message = document.getElementById("message");

const dashboardRoutes = {
    PATIENT: "/pages/patient/dashboard.html",
    DOCTOR: "/pages/doctor/dashboard.html",
    RECEPTIONIST: "/pages/receptionist/dashboard.html",
    ADMIN: "/pages/admin/dashboard.html"
};

// Show or hide password
togglePassword.addEventListener("click", () => {
    const isPassword = passwordInput.type === "password";

    passwordInput.type = isPassword ? "text" : "password";
    togglePassword.textContent = isPassword ? "Hide" : "Show";
    togglePassword.setAttribute(
        "aria-label",
        isPassword ? "Hide password" : "Show password"
    );
});

function showMessage(text, success = false) {
    message.textContent = text;
    message.classList.toggle("success", success);
    message.hidden = false;
}

loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    message.hidden = true;
    loginButton.disabled = true;
    buttonText.textContent = "Signing in...";

    const email = document.getElementById("email").value.trim();
    const password = passwordInput.value;
    const selectedRole = document.getElementById("role").value;

    try {
        // Obtain the CSRF token from Spring Boot.
        const csrfResponse = await fetch("/api/auth/csrf", {
            method: "GET",
            credentials: "same-origin"
        });

        if (!csrfResponse.ok) {
            throw new Error("Authentication service is not ready yet.");
        }

        const csrfData = await csrfResponse.json();

        const response = await fetch("/api/auth/login", {
            method: "POST",
            credentials: "same-origin",
            headers: {
                "Content-Type": "application/json",
                [csrfData.headerName || "X-XSRF-TOKEN"]: csrfData.token
            },
            body: JSON.stringify({
                email: email,
                password: password,
                role: selectedRole
            })
        });

        const result = await response.json().catch(() => ({}));

        if (!response.ok) {
            throw new Error(
                result.message || "Invalid credentials or account role."
            );
        }

        // Use the role verified by the backend, not the selector alone.
        const actualRole = result.role;

        if (!dashboardRoutes[actualRole]) {
            throw new Error("Your account has an unsupported role.");
        }

        if (actualRole !== selectedRole) {
            throw new Error("Please select the role assigned to your account.");
        }

        window.location.replace(dashboardRoutes[actualRole]);

    } catch (error) {
        showMessage(
            error.message || "Unable to sign in. Please try again."
        );
    } finally {
        loginButton.disabled = false;
        buttonText.textContent = "Sign in securely";
    }
});
