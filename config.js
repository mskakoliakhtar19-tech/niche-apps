// NICHE APPS Configuration

export const APP_CONFIG = {

  // App Information
  appName: "NICHE APPS",
  appVersion: "1.0.0",
  appLanguage: "bn",
  defaultCurrency: "BDT",
  currencySymbol: "৳",

  // Admin Information
  adminUsername: "MD.Najmul",

  // Application Settings
  maintenanceMode: false,
  registrationEnabled: true,
  guestAccessEnabled: true,

  // Services
  services: {
    food: true,
    grocery: true,
    fashion: true,
    electronics: true,
    pharmacy: true,
    busBooking: true,
    trainBooking: true,
    flightBooking: true,
    hotelBooking: true
  },

  // Payment Methods
  paymentMethods: {
    bkash: true,
    nagad: true,
    rocket: true,
    cashOnDelivery: true
  },

  // Contact Information
  support: {
    email: "",
    phone: "",
    website: ""
  }

};

// Maintenance Check
export function isMaintenanceMode() {
  return APP_CONFIG.maintenanceMode;
}

// Registration Check
export function isRegistrationEnabled() {
  return APP_CONFIG.registrationEnabled;
}

// Currency Formatter
export function formatPrice(amount) {

  return new Intl.NumberFormat("bn-BD", {
    style: "currency",
    currency: "BDT"
  }).format(amount);

}
