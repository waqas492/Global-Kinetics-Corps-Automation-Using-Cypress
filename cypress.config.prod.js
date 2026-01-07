const { defineConfig } = require("cypress");

module.exports = defineConfig({
  env: {
    adminEmail: 'Waqas_Admin', // Environment-specific variable
    adminPassword: '5434492wA@',    // You can set these via the CLI or here directly
    clinicianUser:'wiki_clinician',
    clinicianPassword:'5434492wA@'
  },
  e2e: {
    setupNodeEvents(on, config) {
      // Implement node event listeners here if needed.
      // You can also modify config values or handle plugins
    },
    baseUrl: "https://au.pkgonline.com/#/auth/", // Base URL for all tests
  },
});
