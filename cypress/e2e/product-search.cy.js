import HomePage from '../support/page-objects/HomePage';

describe('Product Search Functionality', () => {
    beforeEach(() => {
        cy.visit('/');
        cy.waitForPageLoad();
    });

    it('should search for a valid product successfully', () => {
        const testData = require('../fixtures/testData.json');
        
        HomePage.searchProduct(testData.products.validProduct);
                
        cy.get('.products-grid').should('be.visible');
        cy.get('.product-item').should('have.length.greaterThan', 0);
        
        
        cy.get('.product-item').first().should('contain.text', testData.products.validProduct);
    });

    it('should display no results for invalid product search', () => {
        const testData = require('../fixtures/testData.json');
        
        HomePage.searchProduct(testData.products.invalidProduct);
                
        cy.get('.message.notice').should('contain', 'Your search returned no results');
    });

    it('should add product to cart from search results', () => {
        const testData = require('../fixtures/testData.json');
        
        HomePage.searchProduct(testData.products.validProduct);        
        
        HomePage.addProductToCartFromSearch(0);
                
        cy.verifySuccessMessage('You added');
        HomePage.getCartItemCount().should('be.visible');
    });
}); 