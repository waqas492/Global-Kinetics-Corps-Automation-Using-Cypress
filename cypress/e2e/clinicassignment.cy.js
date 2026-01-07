import { selectors } from './selectors.js';

export function clinicassignment(clinic_name,clinicianEmail,fulfillmentEmail) {
    cy.wait(8000);
    cy.get(':nth-child(1) > app-nav-item > .ng-star-inserted > span').click();
    cy.wait(3000);
    cy.get(':nth-child(3) > .ng-valid').type(clinicianEmail);
    cy.get('#editRecord').click();
    cy.get('[aria-label="Edit my selection"] > .ui-button-text').click()
    cy.get('#clinicSearch').type(clinic_name);

}
