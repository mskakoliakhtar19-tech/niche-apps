// NICHE APPS - Basic Security Utilities

// Text validation
function isValidText(value) {
    return typeof value === "string" &&
           value.trim().length > 0;
}

// Email validation
function isValidEmail(email) {
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return pattern.test(String(email).trim());
}

// Phone validation (Bangladesh)
function isValidPhone(phone) {
    const pattern = /^01[3-9]\d{8}$/;
    return pattern.test(String(phone).trim());
}

// Password validation
function isStrongPassword(password) {
    return typeof password === "string" &&
           password.length >= 8;
}

// Safe text display
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function(char) {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[char];
    });
}

// Export functions
if (typeof module !== "undefined" && module.exports) {
    module.exports = {
        isValidText,
        isValidEmail,
        isValidPhone,
        isStrongPassword,
        escapeHTML
    };
}
