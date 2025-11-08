document.getElementById("registerForm")?.addEventListener("submit", function(e) {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    alert("Invalid email format");
    e.preventDefault();
  }
  if (password.length < 6) {
    alert("Password must be at least 6 characters");
    e.preventDefault();
  }
});

document.getElementById("loginForm")?.addEventListener("submit", function(e) {
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;
  if (!email || !password) {
    alert("Please fill in all fields");
    e.preventDefault();
  }
});