class HomePage {
    elements = {
        searchInput: '#search',
        searchButton: '.action.search',
        cartIcon: '.action.showcart',
        cartCounter: '.counter.qty',
        navigationMenu: '.navigation',
        productGrid: '.products-grid',
        productCard: '.product-item',
        addToCartButton: '.action.tocart.primary',
        viewCartButton: '.action.viewcart',
        productPageAddToCart: '#product-addtocart-button',
        productLink: '.product-item-link'
    }

    searchProduct(productName) {
        cy.get(this.elements.searchInput).type(productName);
        cy.get(this.elements.searchButton).click();
    }

    openCart() {
        cy.get(this.elements.cartIcon).click();
    }

    getCartItemCount() {
        return cy.get(this.elements.cartCounter);
    }

    navigateToCategory(categoryName) {
        cy.get(this.elements.navigationMenu).contains(categoryName).click();
    }

    addProductToCart(productIndex = 0) {
        cy.get(this.elements.productCard).eq(productIndex).find(this.elements.addToCartButton).click({force: true});
    }
    
    addProductToCartFromSearch(productIndex = 0) {
        
        cy.get(this.elements.productCard).eq(productIndex).find(this.elements.productLink).click();
                
        cy.waitForPageLoad();
        
        //size -m
        cy.get('#option-label-size-143-item-168').click();        
        //first color
        cy.get('.swatch-option.color').first().click();                
        cy.get(this.elements.productPageAddToCart).click();
    }

    viewCart() {
        cy.get(this.elements.viewCartButton).click();
    }
}

export default new HomePage(); 