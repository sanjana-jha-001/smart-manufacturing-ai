// LOGIN SYSTEM
let isLogin = true;

// Toggle Login / Signup
function toggleForm() {
  isLogin = !isLogin;

  document.getElementById("formTitle").innerText = isLogin ? "Sign In" : "Sign Up";
  document.getElementById("toggleText").innerHTML = isLogin
    ? `Don't have an account? <span onclick="toggleForm()">Sign Up</span>`
    : `Already have an account? <span onclick="toggleForm()">Sign In</span>`;
}

// Handle Auth
function handleAuth() {
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;
  const error = document.getElementById("loginError");

  if (!user || !pass) {
    error.innerText = "❌ Fill all fields";
    return;
  }

  let users = JSON.parse(localStorage.getItem("users")) || {};

  if (isLogin) {
    // LOGIN
    if (users[user] && users[user] === pass) {
      localStorage.setItem("auth", "true");
      window.location.href = "dashboard.html";
    } else {
      error.innerText = "❌ Invalid credentials";
    }
  } else {
    // SIGNUP
    if (users[user]) {
      error.innerText = "❌ User already exists";
    } else {
      users[user] = pass;
      localStorage.setItem("users", JSON.stringify(users));
      error.innerText = "✅ Account created! Now Sign In";
      toggleForm();
    }
  }
}

// Protect Dashboard
if (window.location.pathname.includes("dashboard.html")) {
  if (localStorage.getItem("auth") !== "true") {
    window.location.href = "login.html";
  }
}

// CHATBOT
function sendMessage() {
  const input = document.getElementById("chatInput");
  const chatBox = document.getElementById("chatBox");

  const userMsg = document.createElement("div");
  userMsg.className = "chat-msg user";
  userMsg.innerText = input.value;
  chatBox.appendChild(userMsg);

  const botMsg = document.createElement("div");
  botMsg.className = "chat-msg bot";

  setTimeout(() => {
    botMsg.innerText = "AI: Defect caused due to pressure imbalance.";
    chatBox.appendChild(botMsg);
  }, 1000);

  input.value = "";
}
