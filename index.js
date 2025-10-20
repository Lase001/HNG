function updateTime() {
  const timeSpan = document.getElementById("user-time");
  if (timeSpan) {
    const now = Date.now(); // current time in milliseconds
    timeSpan.textContent = now;
  }
}

// Update every 1 second
setInterval(updateTime, 1000);

// Run immediately when page loads
updateTime();
document.addEventListener("DOMContentLoaded", function() {
  updateTime();
});