import { selectors } from './selectors.js';

export function addclinic(region, country, clinic_name, patientType, clinicType, reportType) {
  // const email = Cypress.env('adminEmail');
  // const password = Cypress.env('adminPassword');
  
  // cy.login(email, password);
  // cy.wait(300);
  
  // Navigation
  cy.wait(4000);
  cy.get('.menuBtn > .fas').click();
  cy.contains('span', 'Manage Clinics').click();
  cy.wait(8000);
  
  // Select Region
  cy.get(selectors.regionDropdownLabel).click();
  cy.wait(5000);
  cy.get(selectors.dropdownFilter).type(region);
  cy.wait(700);
  cy.get(selectors.dropdownItems).click();
  cy.wait(5000);
  
  // Select Country
  cy.get(selectors.countryDropdownLabel).click();
  cy.wait(5000);
  cy.get(selectors.dropdownFilter).type(country);
  cy.wait(700);
  cy.get(selectors.dropdownItems).click();
  cy.wait(3000);
  
  cy.contains('Accept').click();
  
  // Clinic Details
  cy.get('.listingAddButton > .gkc').click();
  cy.get(selectors.clinicNameInput).type(clinic_name);
  
  // Address and Timezone
  cy.get(selectors.countryDropdownLabel).invoke('text').then((country) => {
    cy.log('Selected country:', country);
  });
  
  if (country === 'Australia') {
    cy.get(selectors.streetInput).type('Melbourne Street');
    cy.wait(2000);
    cy.get(selectors.cityInput).type('North Adelaide');
    cy.wait(2000);
    cy.get(selectors.stateInput).type('South Australia');
    cy.wait(2000);
    cy.get(selectors.postalCodeInput).type('5006');
    cy.wait(2000);
    cy.get(selectors.timezoneDropdownLabel).click();
    cy.wait(2000);
    cy.get(selectors.timezoneFilterInput).type('Melbourne');
    cy.wait(2000);
    cy.get(selectors.timezoneItem).click();
    cy.wait(2000);
  } else if (country === 'United States') {
    cy.get(selectors.streetInput).type('5th Avenue');
    cy.wait(2000);
    cy.get(selectors.cityInput).type('New York');
    cy.wait(2000);
    cy.get(selectors.stateInput).type('NY');
    cy.wait(2000);
    cy.get(selectors.postalCodeInput).type('10001');
    cy.wait(2000);
    cy.get(selectors.timezoneDropdownLabel).click();
    cy.wait(2000);
    cy.get(selectors.timezoneFilterInput).type('New York');
    cy.wait(2000);
    cy.get(selectors.timezoneItem).click();
    cy.wait(2000);
  } else if (country === 'United Kingdom') {
    cy.get(selectors.streetInput).type('Baker Street');
    cy.wait(2000);
    cy.get(selectors.cityInput).type('London');
    cy.wait(2000);
    cy.get(selectors.stateInput).type('Greater London');
    cy.wait(2000);
    cy.get(selectors.postalCodeInput).type('NW1 6XE');
    cy.wait(2000);
    cy.get(selectors.timezoneDropdownLabel).click();
    cy.wait(2000);
    cy.get(selectors.timezoneFilterInput).type('London');
    cy.wait(2000);
    cy.get(selectors.timezoneItem).click();
  }
  
  cy.get(selectors.toggleSwitch).click();
  
  // Select Patient Type
  if (patientType === 'Routine') {
    cy.get(selectors.routineCheckbox).click();
    cy.wait(3000);
    cy.get(selectors.fullfilmentscheme).click();
    cy.wait(3000);
    cy.get(selectors.routineDateInput1).click();
    cy.wait(3000);
    cy.contains(selectors.dateSelector).click();
    cy.wait(3000);
    cy.get(selectors.routineDateInput2).click();
    cy.wait(3000);
    cy.get(selectors.nextMonthIcon).click();
    cy.wait(3000);
    cy.contains(selectors.dateSelector).click();
  } else if (patientType === 'RPM') {
    cy.get(selectors.rpmCheckbox).click();
  }
  
  // Select Fulfillment Type
  cy.get(selectors.fulfilmentTypeDropdown).click();
  cy.wait(3000);
  if (clinicType === 'clinicFulfilment') {
    cy.get(selectors.clinicFulfilment).click();
  } else if (clinicType === 'ctsFulfilment') {
    cy.get(selectors.ctsFulfilment).click();
  } else if (clinicType === 'globalKinetics') {
    cy.get(selectors.globalKinetics).click();
  }
  
  // Select Report Type
  cy.get(selectors.reportTypeDropdown).click();
  cy.wait(200);
  if (reportType === 'PKG3') {
    cy.get(selectors.PKG3).click();
  } else if (reportType === 'PKG3plus') {
    cy.get(selectors.PKG3plus).click();
  } else if (reportType === 'PKG4') {
    cy.get(selectors.PKG4).click();
  }
  
  // Additional Details
  cy.get(selectors.createdByInput).type('waqas');
  cy.get(selectors.createdRoleInput).type('QA');
  cy.get(selectors.toggleSwitch).click();
  cy.get(selectors.saveButton).click();
  cy.wait(3000);
}

       //cy.get(':nth-child(2) > .ng-untouched').type(clinic_name);



       







    
    // describe('Address, Timezone, Patient Type, and Report Selection Test', () => {
    //   it('should type address, select timezone, handle patient type, clinic type, and report type based on the input', () => {
    //    // Call the function to select the report type
    //    addclinic('Australia', 'Australia', 'hmnew', 'Routine', 'globalKinetics', 'PKG4')
    //     });
    //   });