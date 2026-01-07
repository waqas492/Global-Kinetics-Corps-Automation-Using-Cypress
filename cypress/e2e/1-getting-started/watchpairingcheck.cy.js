// cy.get('a[role="tab"][id="ui-tabpanel-3-label"]').click();
// cy.wait(2000); // Wait for the tab to stabilize (if necessary)

// Declare a variable to store the initial value
// valueCheckUtils.js

// Declare a variable to store the initial value
// valueCheckUtils.js
export function storeInitialValue() {
    let initialValue = null;

    cy.get('a[role="tab"][id="ui-tabpanel-3-label"]').click();
    cy.wait(2000);
    const valueSelector = ':nth-child(2) > .ui-grid-col-9 > b'; // Selector for the value

    // Wait for the element to appear
    cy.get(valueSelector).should('be.visible').invoke('text').then((text) => {
        initialValue = text;
        cy.log(`Initial value: ${initialValue}`); // Log the value immediately after storing
    });
}

// Function to check if the value has changed and click if it has
export function checkAndClickIfValueChanged() {
    const valueSelector = ':nth-child(2) > .ui-grid-col-9 > b'; // Selector for the value
    const clickSelector = '.ng-star-inserted > .ui-button-text'; // Selector for the clickable element

    return cy.get(valueSelector).invoke('text').then((currentValue) => {
        cy.log(`Current value: ${currentValue}`);
        if (initialValue !== currentValue) {
            cy.log('Value has changed. Performing click...');
            return cy.get(clickSelector).click(); // Click the specified element
        } else {
            cy.log('Value has not changed. No action taken.');
        }
    });
}



// // Example Cypress Test
// describe('Check and Click if Value Changes', () => {
//     it('should store the value, wait, and click if it changes', () => {
//         // Step 1: Store the initial value
//         storeInitialValue();

//         // Step 2: Wait for a specific period (replace with cy.intercept() if applicable)
//         cy.wait(1200000); // 20 minutes

//         // Step 3: Check and click if the value has changed
//         checkAndClickIfValueChanged();
//     });
// });
