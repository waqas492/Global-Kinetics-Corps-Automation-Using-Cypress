import { orderpair } from './orderpair.cy.js';
import { selectors } from './selectors.js';

describe('Order Creation Test', () => {
  it('should create an order with specified parameters', () => {
    orderpair('PKG2_121021100064');
    cy.wait(25000)
    cy.showCustomMessage('Operation is being performed, please wait until it completes. Click the button to continue.');
    cy.wait(3000)
    cy.get(selectors.sessionstab).click();
    cy.wait(3000);
    cy.get(selectors.viewbtn).click();
    cy.wait(3000);
    cy.get(selectors.viewpkg).click();
    cy.wait(20000);
    cy.screenshot('menu-item-10-after-click');
    // Log the current URL again
    cy.url().then((url) => {
      cy.log('Current URL:', url);
    });
    cy.get(selectors.backbtn).click();
    cy.wait(6000);
    cy.get(selectors.tabPanelLabel).click();
    cy.wait(3000);
    cy.get(selectors.menuIcon).click();
    cy.wait(3000);
    cy.get(selectors.menuItem7).click();
    cy.wait(5000);
    cy.get(selectors.menuIcon).click();
    cy.wait(3000);
    cy.get(selectors.menuItem8).click();
    cy.wait(3000);
    cy.get(selectors.menuIcon).click();
    cy.wait(3000);
    cy.get(selectors.menuItem10).click();
    cy.wait(8000);
  });
});
