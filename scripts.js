function enterSite() {
  localStorage.setItem("introSeen", "yes");
  window.location.href = "home.html";
}

if (localStorage.getItem("introSeen")) {
  window.location.href = "home.html";
}
