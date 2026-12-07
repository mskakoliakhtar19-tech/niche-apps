// NICHE APPS Error Handler

export function showError(message) {
  showNotification(message, "error");
}

export function showSuccess(message) {
  showNotification(message, "success");
}

export function showWarning(message) {
  showNotification(message, "warning");
}

export function showInfo(message) {
  showNotification(message, "info");
}

function showNotification(message, type) {

  let notification = document.getElementById(
    "niche-notification"
  );

  if (!notification) {

    notification = document.createElement("div");

    notification.id = "niche-notification";

    notification.style.position = "fixed";
    notification.style.top = "20px";
    notification.style.left = "50%";
    notification.style.transform = "translateX(-50%)";
    notification.style.zIndex = "99999";
    notification.style.padding = "14px 20px";
    notification.style.borderRadius = "8px";
    notification.style.fontSize = "15px";
    notification.style.maxWidth = "90%";
    notification.style.textAlign = "center";
    notification.style.boxShadow = "0 4px 15px #0003";

    document.body.appendChild(notification);
  }

  const colors = {
    error: "#dc2626",
    success: "#16a34a",
    warning: "#d97706",
    info: "#2563eb"
  };

  notification.style.background =
    colors[type] || colors.info;

  notification.style.color = "#ffffff";

  notification.textContent = String(message);

  notification.style.display = "block";

  clearTimeout(notification.hideTimer);

  notification.hideTimer = setTimeout(() => {
    notification.style.display = "none";
  }, 4000);
}

// JavaScript Error Monitoring
window.addEventListener("error", function(event) {

  console.error(
    "NICHE APPS Error:",
    event.message
  );

});

// Promise Error Monitoring
window.addEventListener(
  "unhandledrejection",
  function(event) {

    console.error(
      "NICHE APPS Promise Error:",
      event.reason
    );

  }
);

// Network Status
window.addEventListener("offline", function() {
  showWarning("ইন্টারনেট সংযোগ বিচ্ছিন্ন হয়েছে।");
});

window.addEventListener("online", function() {
  showSuccess("ইন্টারনেট সংযোগ ফিরে এসেছে।");
});
