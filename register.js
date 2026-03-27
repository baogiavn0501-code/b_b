const form = document.querySelector("form");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const username = document.getElementById("username").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  const lower = /[a-z]/;
  const upper = /[A-Z]/;
  const number = /[0-9]/;

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  
  if (!emailPattern.test(email)) {
    alert("Invalid email format");
    return;
  } 
  if (username.length < 6) {
    alert("Username must be at least 6 characters");
    return;
  }

  if (password.length < 8) {
    alert("Password must be at least 8 characters");
    return;
  }

  if (!lower.test(password)) {
    alert("Password must contain lowercase letter");
    return;
  }

  if (!upper.test(password)) {
    alert("Password must contain uppercase letter");
    return;
  }

  if (!number.test(password)) {
    alert("Password must contain number");
    return;
  }

  const users = JSON.parse(localStorage.getItem("users")) || [];

  if (users.some((u) => u.email === email)) {
    alert("Email already exists");
    return;
  }

  users.push({ username, email, password });

  localStorage.setItem("users", JSON.stringify(users));

  alert("Register success! Please login");
  window.location.href = "login.html";
});
