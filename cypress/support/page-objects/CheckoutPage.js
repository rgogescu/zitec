class CheckoutPage {
    elements = {

        emailInput: '#customer-email',
        firstNameInput: 'input[name="firstname"]',
        lastNameInput: 'input[name="lastname"]',
        companyInput: 'input[name="company"]',
        streetAddressInput: 'input[name="street[0]"]',
        cityInput: 'input[name="city"]',
        stateSelect: 'select[name="region_id"]',
        zipCodeInput: 'input[name="postcode"]',
        countrySelect: 'select[name="country_id"]',
        phoneInput: 'input[name="telephone"]',
        
        shippingMethods: 'input[name="shipping_method"]',
        flatRateShipping: 'input[value="flatrate_flatrate"]',
        
        orderSummary: '.opc-block-summary',
        subtotal: '.subtotal',
        shippingCost: '.shipping',
        tax: '.tax',
        grandTotal: '.grand.totals',
        

        nextButton: '.action.continue.primary',
        placeOrderButton: '.action.primary.checkout',
        backButton: '.action.back'
    }



    //added some wait to make sure the fields are loaded
    fillShippingInformation(shippingData) {
        cy.get(this.elements.emailInput).type(shippingData.email);
        cy.wait(500);
        
        cy.get(this.elements.firstNameInput).type(shippingData.firstName);
        cy.wait(500);
        
        cy.get(this.elements.lastNameInput).type(shippingData.lastName);
        cy.wait(500);
        
        cy.get(this.elements.streetAddressInput).type(shippingData.streetAddress);
        cy.wait(500);
        
        cy.get(this.elements.cityInput).type(shippingData.city);
        cy.wait(500);
        
        cy.get(this.elements.stateSelect).select(shippingData.state);
        cy.wait(500);
        
        cy.get(this.elements.zipCodeInput).type(shippingData.zipCode);
        cy.wait(500);
        
        cy.get(this.elements.countrySelect).select(shippingData.country);
        cy.wait(500);
        
        cy.get(this.elements.phoneInput).type(shippingData.phone);
        cy.wait(500);
    }

    selectShippingMethod(method = 'flatrate_flatrate') {
        cy.get(`input[value="${method}"]`).check();
    }

    proceedToNextStep() {
        cy.get(this.elements.nextButton).click();
    }

    placeOrder() {
        cy.get(this.elements.placeOrderButton).click();
    }

    verifyOrderSummary() {
        cy.get(this.elements.orderSummary).should('be.visible');
    }
}

export default new CheckoutPage(); 