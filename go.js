// Load existing users from LocalStorage or create empty object
let users = JSON.parse(localStorage.getItem("users")) || {};

function register() {
  const username = document.getElementById("regUser").value.trim();
  const password = document.getElementById("regPass").value.trim();

  if (username === "" || password === "") {
    alert("⚠ Please fill all fields!");
    return;
  }

  if (users[username]) {
    alert("❌ Username already exists. Please login instead.");
  } else {
    users[username] = password;
    localStorage.setItem("users", JSON.stringify(users));
    alert("✅ Registration successful! Please login.");
    showLogin();
  }
}

function login() {
  const username = document.getElementById("loginUser").value.trim();
  const password = document.getElementById("loginPass").value.trim();

  if (users[username] && users[username] === password) {
    document.getElementById("welcomeMsg").innerText = Hello, ${username}! You are logged in.;
    showWelcome();
  } else {
    alert("❌ Invalid username or password!");
  }
}

function logout() {
  showLogin();
}

function showRegister() {
  document.getElementById("loginBox").classList.add("hidden");
  document.getElementById("registerBox").classList.remove("hidden");
  document.getElementById("welcomeBox").classList.add("hidden");
}

function showLogin() {
  document.getElementById("loginBox").classList.remove("hidden");
  document.getElementById("registerBox").classList.add("hidden");
  document.getElementById("welcomeBox").classList.add("hidden");
}

function showWelcome() {
  document.getElementById("loginBox").classList.add("hidden");
  document.getElementById("registerBox").classList.add("hidden");
  document.getElementById("welcomeBox").classList.remove("hidden");
}