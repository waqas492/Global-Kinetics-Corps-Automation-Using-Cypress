const { defineConfig } = require("cypress");

module.exports = defineConfig({
  env: {
    adminEmail: 'Wiki_support', // Environment-specific variable
    adminPassword: '5434492wA@',
    clinicianUser:'wiki_clinician',
    clinicianPassword:'5434492wA@',
    FullfilmentUser:'wiki_fulfliment',
    FullfilmentPassword:'5434492wA@'
  },
  e2e: {
    setupNodeEvents(on, config) {
      // Implement node event listeners here if needed.
      // You can also modify config values or handle plugins
    },
    baseUrl: "http://staging.gkcweb.com/A/#/auth/", // Base URL for all tests
  },
});
