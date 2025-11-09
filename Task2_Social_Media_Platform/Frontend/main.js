// 🌍 Base API URL (Change this to your Render backend URL after deployment)
const API = "http://localhost:5000/api";

/* =====================================
   🔐 AUTHENTICATION HELPERS
===================================== */

// Check if user is logged in (used on protected pages like feed.html)
function checkAuth() {
  const token = localStorage.getItem("token");
  if (!token) {
    alert("Please log in first!");
    window.location.href = "login.html";
  }
}

// Logout function — clears saved data and redirects
function logout() {
  localStorage.clear();
  alert("You have been logged out!");
  window.location.href = "login.html";
}

/* =====================================
   🧠 COMMON UTILITIES
===================================== */

// Show alert messages nicely
function showAlert(message, type = "info") {
  const alertBox = document.createElement("div");
  alertBox.className = `alert alert-${type} position-fixed top-0 start-50 translate-middle-x mt-3`;
  alertBox.style.zIndex = "9999";
  alertBox.textContent = message;
  document.body.appendChild(alertBox);
  setTimeout(() => alertBox.remove(), 2500);
}

// Fetch user profile (optional helper)
async function getUserProfile(userId) {
  const res = await fetch(`${API}/users/profile/${userId}`);
  return await res.json();
}

/* =====================================
   🧾 REUSABLE FETCH HELPERS
===================================== */

// POST helper (with token)
async function postData(url, data, tokenRequired = false) {
  const headers = { "Content-Type": "application/json" };
  if (tokenRequired) {
    headers["Authorization"] = `Bearer ${localStorage.getItem("token")}`;
  }

  const res = await fetch(url, {
    method: "POST",
    headers,
    body: JSON.stringify(data)
  });

  const result = await res.json();
  if (!res.ok) {
    showAlert(result.message || "Request failed", "danger");
    throw new Error(result.message);
  }
  return result;
}

// GET helper
async function getData(url, tokenRequired = false) {
  const headers = {};
  if (tokenRequired) {
    headers["Authorization"] = `Bearer ${localStorage.getItem("token")}`;
  }

  const res = await fetch(url, { headers });
  const result = await res.json();

  if (!res.ok) {
    showAlert(result.message || "Request failed", "danger");
    throw new Error(result.message);
  }

  return result;
}
