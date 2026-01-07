import { selectors } from './selectors.js';
import { addclinic } from './addclinic.cy.js'
import { addclinician } from './addclinician.cy.js';
import { createOrder } from './order.cy.js';
import { createCTSOrder } from './ctsorder.cy.js';
import { orderpair } from './orderpair.cy.js';
import { faker } from '@faker-js/faker';
import {storeInitialValue, checkAndClickIfValueChanged} from './watchpairingcheck.cy.js'
import {userclinicaccess} from './userclinicaccess.cy.js'
describe('Regression Test Suite', () => {
  it('GKCSOFT-7431-[E2E_TEST] Clinic Portal - Episodic - PKG4 Report', () => {
    
    // Admin login
    const firstName = faker.person.firstName(); // Generates a random first name
    const lastName = faker.person.lastName();
    //const clinicianName = `${firstName} ${lastName}`;
    const adminEmail = Cypress.env('adminEmail');
    const adminPassword = Cypress.env('adminPassword');
    cy.login(adminEmail, adminPassword);
    cy.wait(7000);
    //Add clinic
    addclinic('Australia', 'Australia', 'farwabkhclinic', 'RPM', 'globalKinetics', 'PKG4');
    cy.wait(5000);
    //Add clinician
    addclinician('Australia', 'Australia', 'farwabkhclinic', firstName, lastName);
    cy.wait(700);
     //User assignment
    userclinicaccess('wiki_clinician', 'farwabkhclinic');
    cy.wait(5000);
    cy.logout();
    //Clinician login
    const clinicianEmail = Cypress.env('clinicianUser');
    const clinicianPassword = Cypress.env('clinicianPassword');
    cy.login(clinicianEmail, clinicianPassword);
    cy.wait(5000);
    // Create order
      // Generates a random last name
    cy.log(`Creating order with firstName: ${firstName} and lastName: ${lastName}`);
    createOrder('WA', 'wtwntyto', "Australia", 'farwabkhclinic' ,'Routine', 'Episodic');
    //createCTSOrder('WikiCTs', 'RPM', 'Continuous');
    cy.wait(5000);
    cy.logout();
    // Fulfillment login
    const fulfillmentEmail = Cypress.env('FullfilmentUser');
    const fulfillmentPassword = Cypress.env('FullfilmentPassword');
    cy.login(fulfillmentEmail, fulfillmentPassword);
    cy.wait(5000);
    // Pair order
    orderpair('PKG2_218101100510');
   
  });
});
