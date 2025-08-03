import HomePage from '../support/page-objects/HomePage';
import CartPage from '../support/page-objects/CartPage';
import CheckoutPage from '../support/page-objects/CheckoutPage';

describe('Checkout Process', () => {
    beforeEach(() => {
        cy.clearCart();
        cy.visit('/');
        cy.waitForPageLoad();
    });

    it('should complete checkout process with valid information', () => {
        const testData = require('../fixtures/testData.json');
        
        cy.addProductToCart(testData.products.validProduct);
        
        cy.visit('/checkout/cart/');
        CartPage.proceedToCheckout();
        
        CheckoutPage.fillShippingInformation(testData.shippingData.valid);        
        CheckoutPage.selectShippingMethod();
        
        CheckoutPage.proceedToNextStep();
                
        CheckoutPage.verifyOrderSummary();            
        CheckoutPage.placeOrder();

        cy.url().should('include', '/checkout/onepage/success');
        cy.get('.page-title').should('contain', 'Thank you for your purchase');
    });

    it('should display validation errors for invalid shipping information', () => {
        const testData = require('../fixtures/testData.json');
        
        cy.addProductToCart(testData.products.validProduct);
        
        cy.visit('/checkout/cart/');
        CartPage.proceedToCheckout();
        
        CheckoutPage.fillShippingInformation(testData.shippingData.invalid);
        
        CheckoutPage.proceedToNextStep();
        
        cy.get('.field-error').should('be.visible');
    });

}); 