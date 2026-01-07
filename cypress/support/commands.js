// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
import 'cypress-file-upload';
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })
// Import Cypress after ensuring it's added to your project dependencies.


// More custom commands can be added here if necessary.
Cypress.Commands.add('login', (email, password) => {


    // Add checks if necessary to ensure the login was successful before proceeding
    //use include instead of match

    //simple password code
    cy.visit('/login');  // Navigate to the login page
    cy.wait(4000)
    // Enter login credentials and submit
    cy.get('#username').type(email);
    cy.get('#password').type(password);
    cy.get('.gkc').click();
    cy.wait(10000)
    cy.url().should('include', 'test.gkcweb.com/A/#/');  //use include instead of match
    //Add checks if necessary to ensure the login was successful before proceeding
    // cy.url().should('match', /\/(patients|orders|clinics)$/);
    // cy.url().should('match', "/test.gkcweb.com/A/#/patients");
    
  });

  Cypress.Commands.add('logout', () => {
    cy.get('.nav-button').click();
    cy.wait(4000)
    //cy.url().should('include', '/auth/login');
  });

  // cypress/support/commands.js

Cypress.Commands.add('showCustomMessage', (message) => {
  cy.document().then((doc) => {
    // Create a custom message container
    const messageContainer = doc.createElement('div');
    messageContainer.setAttribute('id', 'custom-message-container');
    messageContainer.setAttribute('style', 'position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%); background: white; padding: 20px; box-shadow: 0 0 10px rgba(0,0,0,0.5); z-index: 1000;');

    // Create a message element
    const messageElement = doc.createElement('p');
    messageElement.textContent = message;
    messageContainer.appendChild(messageElement);

    // Create a button element
    const buttonElement = doc.createElement('button');
    buttonElement.textContent = 'Operation Completed';
    buttonElement.setAttribute('id', 'custom-message-button');
    messageContainer.appendChild(buttonElement);

    // Append the message container to the body
    doc.body.appendChild(messageContainer);

    // Use Cypress' Promise and wrap it with cy.wrap, setting a specific timeout for this command
    return cy.wrap(
      new Cypress.Promise((resolve) => {
        buttonElement.addEventListener('click', () => {
          doc.body.removeChild(messageContainer);
          resolve();
        });
      }),
      { timeout: 1800000 } // 30 minutes in milliseconds
    );
  });
});
