import { createOrder } from './order.cy';
import { selectors } from './selectors';
import {storeInitialValue, checkAndClickIfValueChanged} from './watchpairingcheck.cy.js'
export function orderpair(watchserial) {

// createOrder('auto', 'hjf', "Australia", 'A Waqas', 'Routine', 'Episodic');

  // Use the stored order number in another test
  cy.get('@orderNumber').then((orderNumber) => {
    cy.log('The extracted order number is: ' + orderNumber);
   // cy.get(selectors.logoutButton).click();
    //cy.logout();

    // const email = Cypress.env('FullfilmentUser');
    // const password = Cypress.env('FullfilmentPassword');
    // cy.login(email, password);
    cy.wait(5000);
    cy.get(selectors.resetfilter).click();
    cy.get(selectors.orderstatusdropdown).click();
    cy.get("li[aria-label='New'] .ui-chkbox-box").click();
    cy.get(selectors.fulfillmentDropdown).click();
    cy.get(selectors.fulfillmentDropdownItem).click();
    cy.get(selectors.fullfillmenttype).click();
    cy.get(selectors.fullfillmentpkg).first().click();
    cy.wait(3000);
    cy.get(selectors.searchField).type(orderNumber);
    cy.wait(5000);
    cy.get(selectors.menuIcon).click();
    cy.wait(3000);
    cy.get(selectors.orderStatusMenuItem).click();
    cy.wait(7000);
    cy.get(selectors.menuIcon).click();
    cy.wait(3000);
    cy.get(selectors.dispatchMenuItem).click();
    cy.wait(7000);
    cy.get(selectors.watchSerialInput).type(watchserial)
    cy.wait(9000);
    cy.contains('span', watchserial).click();
    // cy.get('li.ui-autocomplete-list-item.ui-corner-all span.ng-star-inserted').click();
    cy.wait(5000);
    cy.get(selectors.configureWatchButton).click()
    cy.wait(3000)
    cy.get('.ui-dialog-footer > :nth-child(1) > .ui-button-text').click()
    cy.showCustomMessage('Please pick up the watch and activate it to record the session');
    cy.wait(25000)
    cy.get('[label="Refresh"] > .ui-button-text').click()
    cy.wait(5000);
    cy.get('[label="Refresh"] > .ui-button-text').click()
    cy.wait(5000);
    cy.get('[label="Refresh"] > .ui-button-text').click()
    cy.wait(5000);
    cy.get('[label="Refresh"] > .ui-button-text').click()
    cy.wait(5000);
    storeInitialValue();
    cy.wait(20000)
    cy.showCustomMessage('Operation is being performed, please wait until it completes. Click the button to continue.');
    cy.wait(3000)
    cy.get('.ui-fieldset-content > :nth-child(2)')
  .invoke('val')
  .then((sessionKeyValue) => {
    // Do something with sessionKeyValue
    cy.log(sessionKeyValue);
  });
    cy.get(selectors.sessionstab).click();
    cy.wait(3000);
    cy.get(selectors.viewbtn).click();
    cy.wait(3000);
    cy.get(selectors.viewpkg).click();
    cy.wait(10000);
    cy.screenshot('menu-item-10-after-click');
    // Log the current URL again
    cy.url().then((url) => {
      cy.log('Current URL:', url);
    });
    cy.get(selectors.backbtn).click();
    cy.wait(6000);
    cy.get(selectors.tabPanelLabel).click();
    cy.wait(3000);
    checkAndClickIfValueChanged();
  });

  //   cy.get(selectors.menuIcon).click();
  //   cy.wait(3000);
  //   cy.get(selectors.menuItem7).click();
  //   cy.wait(5000);
  //   cy.get(selectors.menuIcon).click();
  //   cy.wait(3000);
  //   cy.get(selectors.menuItem8).click();
  //   cy.wait(3000);
  //   cy.get(selectors.menuIcon).click();
  //   cy.wait(3000);
  //   cy.get(selectors.menuItem10).click();
  //   cy.wait(8000);
  //   cy.get('input[type="file"]').as('uploadContainer');
  //   cy.wait(4000);
  //   cy.get('@uploadContainer')
  // .attachFile('wsd.pdf', { subjectType: 'drag-n-drop', force: true })
  // .trigger('drop', { force: true });
  // cy.wait(4000);
}
// describe('pair', () => {
//   it('orderpair', () => {
//     const clinicianEmail = Cypress.env('clinicianUser');
//     const clinicianPassword = Cypress.env('clinicianPassword');
//     cy.login(clinicianEmail, clinicianPassword);
//     cy.wait(5000);
//     cy.contains('Accept').click();
//     createOrder('auto', 'vcpx', "Australia", 'A Waqas', 'Routine', 'Episodic');
//     cy.logout();
//     const fulfillmentEmail = Cypress.env('FullfilmentUser');
//     const fulfillmentPassword = Cypress.env('FullfilmentPassword');
//     cy.login(fulfillmentEmail, fulfillmentPassword);
//     cy.wait(5000);
//     orderpair('PKG2_121021100010');
//   })})
