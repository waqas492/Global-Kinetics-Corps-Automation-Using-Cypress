import { selectors } from './selectors.js';
import { faker } from '@faker-js/faker';

export function addclinician(region, country, clinic_name, firstname, lastname) {
    // Accept
    // cy.contains('Accept').click();
    cy.wait(8000);
    cy.get('.menuBtn').click();

    // Select clinician
    cy.contains('span', 'Manage Clinicians').click();
    cy.wait(600);
    cy.scrollTo('top');
    cy.wait(8000);

    // Select region
    cy.get(selectors.regionDropdownLabel).click();
    cy.wait(3000);
    cy.get(selectors.dropdownFilter).type(region);
    cy.wait(3000);
    cy.get(selectors.dropdownItems).click();
    cy.wait(10000);

    // Select country
    cy.get(selectors.countryDropdownLabel).click();
    cy.wait(900);
    cy.get(selectors.dropdownFilter).type(country);
    cy.wait(3000);
    cy.get(selectors.dropdownItems).click();
    cy.wait(40000);

    // Select clinic
    cy.get('[formControlName="clinics"]').click();
    //cy.get(selectors.clinicDropdown).click();
    cy.wait(4000);
    cy.get(selectors.clinicFilter).type(clinic_name);
    cy.wait(700);
    cy.get(selectors.dropdownItems).click();
    cy.wait(700);

    // Add Clinician button
    cy.get(selectors.addClinicianButton).click();

    // Fill in clinician details
   // cy.get(selectors.clinicianIDInput).type(clinician_id);
    cy.get(selectors.clinicianFirstNameInput).type(firstname);
    cy.wait(3000);
    cy.get(selectors.clinicianLastNameInput).type(lastname);
    //cy.get(selectors.clinicianEmailInput).type(emails);

    const clinicianName = `${firstname} ${lastname}`; //added by farwa
    cy.log('Clinician name is: ' + clinicianName);
    Cypress.env('clinicianName', clinicianName);  // ✅ Must be set BEFORE createOrder()

    
    


    // Save clinician
    cy.get(selectors.addClinicianSaveButton).click();
    cy.get(selectors.saveButton).click();
    cy.wait(3000);
}

// describe('Address, Timezone, Patient Type, and Report Selection Test', () => {
//     it('should type address, select timezone, handle patient type, clinic type, and report type based on the input', () => {
//         // Call the function to select the report type
//          const firstName = faker.person.firstName(); // Generates a random first name
//             const lastName = faker.person.lastName();
//             const adminEmail = Cypress.env('adminEmail');
//             const adminPassword = Cypress.env('adminPassword');
//             cy.login(adminEmail, adminPassword);
//             cy.wait(7000);
//         addclinician('Australia', 'Australia', 'Four PKG', 'saqxs', 'waqas', 'ahmeds', 'waqas.ahmed@gkv.com');
//     });
// });
