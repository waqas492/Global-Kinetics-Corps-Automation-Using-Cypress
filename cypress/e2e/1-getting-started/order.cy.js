import { selectors } from './selectors';

function getRandomReferenceNumber() {
  return Math.floor(1000000 + Math.random() * 9000000).toString();
}

export function createOrder(firstName, lastName, country, clinic,patientType, orderType) {
  const clinicianName = Cypress.env('clinicianName');
  cy.get(selectors.menubtn).click();
  cy.wait(3000)
  cy.get(selectors.patientList).click();
  cy.wait(3000)
  cy.get(selectors.menuItem).click();
  cy.wait(3000)
  cy.get(selectors.firstName).type(firstName);
  cy.wait(3000)
  cy.get(selectors.lastName).type(lastName);
  cy.wait(7000)
  cy.get(selectors.clinicDropdown).click();
  cy.wait(3000)
  cy.get(selectors.clinicFilter).type(clinic);
  cy.wait(2000);
  cy.get(`li.ui-dropdown-item[aria-label='${clinic}']`).click();
  cy.wait(2000);

  cy.get(selectors.cliniciandropdown).click();
  cy.wait(3000)
  cy.get(selectors.clinicianFilter).type(clinicianName);
  cy.wait(2000);
  cy.get(`li.ui-dropdown-item[aria-label='${clinicianName}']`).click();
  cy.wait(2000);

  cy.get('body').then($body => {
    if ($body.find(selectors.patientTypeDropdown).length > 0) {
      cy.get(selectors.patientTypeDropdown).should('be.visible').then($dropdown => {
        if (!$dropdown.is(':disabled')) {
          cy.wrap($dropdown).click();
          cy.get(selectors.patientTypeItem(patientType)).click();
          cy.wait(2000);
        }
      });
    }
  });

  const randomReferenceNumber = getRandomReferenceNumber();
  cy.get(selectors.referenceNumber).type(randomReferenceNumber);
  cy.get(selectors.radioButton).click();
  cy.wait(2000);

  // cy.get(selectors.dropdown(0)).click();
  // cy.get(selectors.dropdownItem(3)).click();
  // cy.wait(2000);
  // cy.get(selectors.dropdown(1)).click();
  // cy.wait(2000);
  // cy.get(selectors.dropdownItem(2)).click();

  // cy.get(selectors.dateOfBirthDropdown).click();
  // cy.wait(2000);
  // cy.get(selectors.dateOfBirthItem).click();
  // cy.wait(2000);
  cy.get('.wm-hide.ng-tns-c8-29 > .ui-dropdown > .ui-dropdown-label').click();
  cy.wait(2000);
  cy.get(':nth-child(2) > .ui-dropdown-item').click();
  cy.wait(2000);
  cy.get('.wm-hide.ng-tns-c8-30 > .ui-dropdown > .ui-dropdown-label').click();
  cy.wait(2000);
  cy.get(':nth-child(2) > .ui-dropdown-item').click();
  cy.wait(2000);
  cy.get('app-date-of-birth > .horiztonalOrientation > .ng-pristine > .ui-dropdown > .ui-dropdown-label').click();
  cy.wait(2000);
  cy.get(':nth-child(2) > .ui-dropdown-item').click();
  cy.wait(2000);
  if (country === 'Australia') {
    cy.get(selectors.addressField(3)).type('Sydney Road');
    cy.wait(2000);
    cy.get(selectors.addressField(7)).type('Campbellfield');
    cy.wait(2000);
    cy.get(selectors.addressField(9)).type('Victoria');
    cy.get(selectors.countryDropdown).click();
    cy.wait(2000);
    cy.get(selectors.countryItem(country)).click();
    cy.get(selectors.postalCodeField).type('3061');
    cy.wait(2000);
    cy.get(selectors.phoneNumberField).type('645342355');
  } else if (country === 'United Kingdom') {
    cy.get(selectors.addressField(3)).type('Baker Street');
    cy.wait(2000);
    cy.get(selectors.addressField(7)).type('London');
    cy.wait(2000);
    cy.get(selectors.addressField(9)).type('Greater London');
    cy.get(selectors.countryDropdown).click();
    cy.wait(2000);
    cy.get(selectors.countryItem(country)).click();
    cy.get(selectors.postalCodeField).type('NW1 6XE');
    cy.wait(2000);
    cy.get(selectors.phoneNumberField).type('123456789');
  } else if (country === 'United States of America') {
    cy.get(selectors.addressField(3)).type('5th Avenue');
    cy.wait(2000);
    cy.get(selectors.addressField(7)).type('New York');
    cy.wait(2000);
    cy.get(selectors.addressField(9)).type('NY');
    cy.get(selectors.countryDropdown).click();
    cy.wait(2000);
    cy.get(selectors.countryItem(country)).click();
    cy.get(selectors.postalCodeField).type('10001');
    cy.wait(2000);
    cy.get(selectors.phoneNumberField).type('987654321');
  }

  //cy.get(selectors.inputSwitch).click();
  cy.get(selectors.radioIcon).click();
  cy.wait(4000);
  
  cy.get('.drag-drop-container').as('uploadContainer');
  cy.wait(4000);
// Trigger the file upload
cy.get('@uploadContainer')
  .attachFile('wsd.pdf', { subjectType: 'drag-n-drop', force: true })
  .trigger('drop', { force: true });
  cy.wait(4000);
// Wait for the file upload request to complete
//cy.wait('@fileUpload').its('response.statusCode').should('eq', 200);
// Adjust the selector as needed
  
  cy.wait(7000);
  cy.get(selectors.tableCell(4, 5)).click();
  cy.wait(2000);
  cy.get(selectors.tableCell(3, 12)).click();
  cy.wait(2000);
  cy.get(selectors.tableCell(5, 13)).click();
  cy.wait(2000)

  // cy.get(selectors.ordertypedropdownpatient).click();
  // cy.wait(3000)
  // cy.get(selectors.ordertypedropdownpatient).type(orderType); 
  // cy.wait(2000);
  // cy.get(selectors.dropdownpatientcontinues).click();
  // cy.wait(3000)

  if (patientType === 'Routine') {
    cy.get(selectors.orderTypeDropdown).click();
    cy.wait(2000);
    cy.get(selectors.orderTypeItem(orderType)).click();
    cy.wait(2000);
  }

  cy.scrollTo('bottom');
  if (orderType === 'Episodic') {
    cy.get('.ui-calendar > .ng-trigger')
    cy.get(selectors.datePickerNextIcon).click();
    cy.wait(2000);
    cy.get(selectors.datePickerNextIcon).click();
    cy.get(selectors.datePickerDay).click();
    cy.wait(2000);
  }
  // Proceed to scroll and continue flow
  cy.scrollTo('bottom');

  cy.get(selectors.authorizedCheckbox).click();
  cy.wait(2000);
  cy.get(selectors.submitButton).click();
  cy.wait(2000);
  // cy.get(selectors.submitButton).click();
  cy.wait(4000);
  //cy.get(selectors.submitButton).click();
  cy.wait(5000);
  cy.get(':nth-child(1) > .ui-g-1 > .ng-untouched > .ui-chkbox > .ui-chkbox-box').click();
  cy.wait(2000);
  cy.get(':nth-child(2) > .ui-g-1 > .ng-untouched > .ui-chkbox > .ui-chkbox-box').click();
  cy.wait(2000);
  cy.get('[style="float:right;"] > .ui-button-text-icon-left > .ui-button-text').click();
  cy.wait(2000);
 // cy.get(selectors.confirmButton).click();
  cy.wait(9000);
  cy.get(selectors.confirmationMessage).invoke('text').then((text) => {
    const orderNumber = text.match(/\d+/)[0];
    cy.wrap(orderNumber).as('orderNumber'); // Store the order number for later use
  });
  cy.get('.btn > .ui-button-text').click()
  cy.wait(10000);
}
