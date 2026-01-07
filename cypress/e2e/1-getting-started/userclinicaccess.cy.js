import { selectors } from './selectors.js';
export function userclinicaccess(username, clinicname) {
cy.get(selectors.menubtn).click();
cy.wait(2000);
cy.contains('span', 'User Accounts').click();
cy.wait(3000);
cy.get(selectors.userNameSearch).clear();
cy.wait(2000);
cy.get(selectors.userNameSearch).type(username);
cy.wait(2000);
cy.get(selectors.editUser).click();
cy.wait(2000);
cy.get(selectors.editClinic).click();
cy.wait(35000);
cy.scrollTo(0,30);
cy.get(selectors.searchClinic).type(clinicname);
cy.wait(4000);
// cy.get(selectors.selectclinic).click();
// cy.wait(2000);
cy.get(selectors.selectclinic)
  .prev('input[type="checkbox"]') // get the checkbox input before the label
  .then(($checkbox) => {
    if (!$checkbox.prop('checked')) {
      cy.wrap($checkbox).check({ force: true });
    }
  });
cy.get(selectors.editcliniciansaveButton).click();
cy.wait(2000);
}

// describe('Regression Test Suite', () => {
//     it('GKCSOFT-7431-[E2E_TEST] Clinic Portal - Episodic - PKG4 Report', () => {
//       // Admin login
//       const adminEmail = Cypress.env('adminEmail');
//       const adminPassword = Cypress.env('adminPassword');
//       cy.login(adminEmail, adminPassword);
//       cy.wait(7000);
//       orderpair('wiki_clinician', 'Waqas Test')
      
//     })
//     });