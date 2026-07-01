// ── STORAGE HELPERS ──
function getUsers() {
  return JSON.parse(localStorage.getItem("tlUsers") || "[]");
}
function saveUsers(users) {
  localStorage.setItem("tlUsers", JSON.stringify(users));
}
function getListings() {
  return JSON.parse(localStorage.getItem("tlListings") || "[]");
}
function saveListings(listings) {
  localStorage.setItem("tlListings", JSON.stringify(listings));
}
function getSession() {
  return JSON.parse(localStorage.getItem("tlSession") || "null");
}
function saveSession(user) {
  localStorage.setItem("tlSession", JSON.stringify(user));
}
function clearSession() {
  localStorage.removeItem("tlSession");
}

// ── CATEGORY EMOJI ──
function getCategoryEmoji(category) {
  if (!category) return "📦";
  if (category.includes("Simu"))     return "📱";
  if (category.includes("Nguo"))     return "👗";
  if (category.includes("Magari"))   return "🚗";
  if (category.includes("Nyumba"))   return "🏠";
  if (category.includes("Huduma"))   return "🛠️";
  if (category.includes("Chakula"))  return "🍎";
  if (category.includes("Biashara")) return "💼";
  if (category.includes("Uzuri"))    return "💇";
  if (category.includes("Elimu"))    return "📚";
  if (category.includes("Matukio"))  return "🎉";
  if (category.includes("Mifugo"))   return "🐄";
  if (category.includes("Michezo"))  return "⚽";
  return "📦";
}

// ── FORMAT PRICE ──
function formatPrice(price) {
  return "TSh " + Number(price).toLocaleString();
}

// ── HAMBURGER MENU ──
function toggleMenu() {
  let nav = document.getElementById("navLinks");
  nav.classList.toggle("open");
}

// ── NAVBAR AUTH STATE ──
function updateNavAuth() {
  var session = getSession();
  var navBtns = document.getElementById("navBtns");
  if (!navBtns) return;

  if (session) {
    navBtns.innerHTML = '<a href="dashboard.html" class="topnav-btn"><span class="ti">👤</span><span class="tl">' + session.firstName + '</span></a>'
      + '<a href="post-listing.html" class="topnav-btn green"><span class="ti">➕</span><span class="tl">Weka</span></a>';
  } else {
    navBtns.innerHTML = '<a href="login.html" class="topnav-btn"><span class="ti">🔑</span><span class="tl">Ingia</span></a>'
      + '<a href="register.html" class="topnav-btn green"><span class="ti">👤</span><span class="tl">Jiandikishe</span></a>';
  }
}

// ── SHOW / HIDE ALERT ──
function showAlert(id, message, type) {
  let el = document.getElementById(id);
  if (!el) return;
  el.textContent = message;
  el.className = "alert alert-" + type;
  el.style.display = "block";
  el.scrollIntoView({ behavior: "smooth", block: "nearest" });
}
function hideAlert(id) {
  let el = document.getElementById(id);
  if (el) el.style.display = "none";
}

// Run on every page load
document.addEventListener("DOMContentLoaded", updateNavAuth);
