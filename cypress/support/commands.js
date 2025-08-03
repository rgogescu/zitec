// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************

// Custom command to wait for page load
Cypress.Commands.add('waitForPageLoad', () => {
    cy.get('body').should('be.visible');
    cy.wait(1000); // Additional wait for dynamic content
});

// Custom command to clear cart
Cypress.Commands.add('clearCart', () => {
    cy.visit('/checkout/cart/');
    cy.get('body').then(($body) => {
        if ($body.find('.cart-empty').length === 0) {
            cy.get('.action.delete').each(($el) => {
                cy.wrap($el).click();
                cy.wait(500);
            });
        }
    });
});

// Custom command to add product to cart with size and color selection
Cypress.Commands.add('addProductToCart', (productName) => {
    cy.visit('/');
    cy.get('#search').type(productName);
    cy.get('.action.search').click();
    
    // Click on the first product to go to product page
    cy.get('.product-item').first().find('.product-item-link').click();
    
    // Wait for product page to load
    cy.waitForPageLoad();
    
    // Select size (M) - keep original working selector
    cy.get('#option-label-size-143-item-168').click();
    
    // Select first available color
    cy.get('.swatch-option.color').first().click();
    
    // Click Add to Cart button on product page
    cy.get('#product-addtocart-button').click();
    cy.wait(2000); // Wait for add to cart animation
});

// Custom command to verify success message
Cypress.Commands.add('verifySuccessMessage', (expectedMessage) => {
    cy.get('.message-success').should('contain', expectedMessage);
});

// Custom command to verify error message
Cypress.Commands.add('verifyErrorMessage', (expectedMessage) => {
    cy.get('.message-error').should('contain', expectedMessage);
});

// Custom command to wait for element to be visible
Cypress.Commands.add('waitForElement', (selector, timeout = 10000) => {
    cy.get(selector, { timeout }).should('be.visible');
});
