// Login function: any username/password works
function login() {
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

    if (username === "" || password === "") {
        alert("Please enter both username and password!");
        return;
    }

    // Show portfolio page
    document.getElementById("login-box").classList.add("hidden");
    document.getElementById("portfolio-box").classList.remove("hidden");
    document.getElementById("user-display").textContent = username;
}

// Logout function
function logout() {
    document.getElementById("login-box").classList.remove("hidden");
    document.getElementById("portfolio-box").classList.add("hidden");
    document.getElementById("username").value = "";
    document.getElementById("password").value = "";
}
