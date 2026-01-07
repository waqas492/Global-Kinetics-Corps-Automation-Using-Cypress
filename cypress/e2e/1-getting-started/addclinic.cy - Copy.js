describe('Login Test', () => {
    it('should log in using environment variables', () => {
//Define Clinic name
     var clinic_name='Cyprestestthree';
     

        const email = Cypress.env('adminEmail');
        const password = Cypress.env('adminPassword');
        cy.login(email, password);
        cy.wait(300);
        cy.get('.menuBtn > .fas').click();
        cy.get(':nth-child(6) > app-nav-item > .ng-star-inserted > span').click();
        cy.wait(3000);
        cy.get('#regionDD > .gkc-filter > .ui-dropdown-label').click();
        cy.wait(300);
        cy.get(':nth-child(3) > .ui-dropdown-item > .ng-star-inserted').click();
        cy.wait(3000);
        cy.get('#countryDD > .gkc-filter > .ui-dropdown-label').click();
        cy.wait(3000);
        cy.get(':nth-child(4) > .ui-dropdown-item > .ng-star-inserted').click()
        cy.contains('Accept').click();
        cy.get('.listingAddButton > .gkc').click();
        cy.get('#ui-fieldset-0-content > .ui-fieldset-content > :nth-child(3) > .ui-grid-col-3 > .ng-untouched').type(clinic_name);

        cy.get(':nth-child(3) > :nth-child(2) > .ui-grid-col-6 > .ui-inputtext').type(' Melbourne Street');
        cy.get(':nth-child(5) > :nth-child(2) > .ui-grid-col-6 > .ui-inputtext').type('North Adelaide');
        cy.get(':nth-child(7) > :nth-child(2) > .ui-grid-col-6 > .ui-inputtext').type('South Australia');
        cy.get(':nth-child(11) > :nth-child(2) > .ui-grid-col-6 > .ui-inputtext').type('5006');
        cy.get('div.ng-star-inserted > .ui-inputwrapper-filled > .ui-dropdown > .ui-dropdown-label').click();
        cy.get('.ui-dropdown-filter').type('Melb');
        cy.get('.ui-dropdown-item > .ng-star-inserted').click();
        cy.get(':nth-child(8) > .ng-star-inserted > .ui-grid-col-3 > .ng-untouched > .ui-inputswitch > .ui-inputswitch-slider').click();

       //Select Routine Type
       cy.get(':nth-child(7) > :nth-child(1) > .ng-untouched > .ui-chkbox > .ui-chkbox-box').click();

       //Select RPM Type
    //    cy.get(':nth-child(8) > :nth-child(1) > .ng-untouched > .ui-chkbox > .ui-chkbox-box').click();

      //Select Fulfillemt
       cy.get(':nth-child(6) > .ng-star-inserted > .ui-grid-col-3 > .ng-untouched > .ui-inputswitch > .ui-inputswitch-slider').click();
     //Select Fulfillemt Date
       cy.get(':nth-child(1) > .ui-grid-col-2.ng-star-inserted > .ng-pristine > .ui-calendar > .ui-inputtext').click();
       cy.contains('19').click();
       cy.get('.ng-untouched > .ui-calendar > .ui-inputtext').click();
       cy.get('.ui-datepicker-next-icon').click();
       cy.contains('19').click();

       //Select Fulfilment type
       cy.get('app-fulfilment-type-dropdown > .ng-pristine > .gkc-filter > .ui-dropdown-label').click();

       //select clinic fulfilment
    //    cy.get(':nth-child(1) > .ui-dropdown-item > .ng-star-inserted').click();

       //Select CTS fulfillment
    //    cy.get(':nth-child(2) > .ui-dropdown-item').click();

       //select global kinetcs
       cy.get(':nth-child(3) > .ui-dropdown-item').click();


       //Select Report Type
cy.wait(200);
       cy.get('app-report-type-dropdown > .ui-inputwrapper-filled > .ui-dropdown > .ui-dropdown-label').click();

       var PKG3= cy.get(':nth-child(4) > .ui-dropdown-item');
       var PKG3plus = cy.get(':nth-child(5) > .ui-dropdown-item > .ng-star-inserted');
       var PKG4= cy.get(':nth-child(6) > .ui-dropdown-item > .ng-star-inserted');


// PKG3.click();
// PKG3plus.click();
PKG4.click();


 //it will use in function report function
    //    var ReportType=cy.get('.ui-dropdown-filter');

    //    if(ReportType==PKG3)
    // {
    //     PKG3.click();
    // }
    // else if (ReportType==PKG4) {
    //     PKG4.click();

    // }
        

       cy.get('#ui-fieldset-2-content > .ui-fieldset-content > :nth-child(1) > .ui-grid-col-3 > .ng-untouched').type('waqas');
       cy.get(':nth-child(3) > .ui-grid-col-3 > .ng-untouched').type('QA');

       cy.get('.ui-fieldset-content > :nth-child(1) > .ui-grid-row > .ng-star-inserted > .ui-grid-col-3 > .ng-untouched > .ui-inputswitch > .ui-inputswitch-slider').click();

       cy.get('.disabledBtn > .btn > .ui-button-text').click();

       cy.wait(3000);

       cy.get(':nth-child(2) > .ng-untouched').type(clinic_name);



       







    });
  });