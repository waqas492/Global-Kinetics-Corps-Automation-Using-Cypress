describe('Login Test', () => {
  it('should log in using environment variables', () => {
    const email = Cypress.env('adminEmail');
    const password = Cypress.env('adminPassword');
    cy.login(email, password);  // Using the custom login command
  });
});

