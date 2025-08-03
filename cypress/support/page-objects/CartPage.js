class CartPage {
    
    elements = {
        cartItems: '.cart-item',
        itemQuantity: '.qty',
        itemPrice: '.price',
        itemTotal: '.subtotal',
        cartTotal: '.grand.totals',
        checkoutButton: '.action.primary.checkout',
        removeItemButton: '.action.delete',
        updateCartButton: '.action.update',
        emptyCartMessage: '.cart-empty',
        continueShoppingButton: '.action.continue'
    }

    updateItemQuantity(itemIndex, quantity) {
        cy.get(this.elements.cartItems).eq(itemIndex)
            .find(this.elements.itemQuantity)
            .clear()
            .type(quantity);
        cy.get(this.elements.updateCartButton).click();
    }

    removeItem(itemIndex) {
        cy.get(this.elements.cartItems).eq(itemIndex)
            .find(this.elements.removeItemButton)
            .click();
    }

    proceedToCheckout() {
        // Idk from some reason the webpage is preety slow
        cy.wait(2000);
        
        // had soem issues with the selectors. i try several different ones.
        cy.get('body').then(($body) => {
            const checkoutSelectors = [
                '.action.primary.checkout',
                '#top-cart-btn-checkout',
                'button[title*="Proceed to Checkout"]',
                '.checkout-methods-items .action.primary.checkout'
            ];
            
            for (let selector of checkoutSelectors) {
                if ($body.find(selector).length > 0) {
                    cy.get(selector).first().click({force: true});
                    break;
                }
            }
        });
    }

    getCartTotal() {
        return cy.get(this.elements.cartTotal);
    }

    getItemCount() {
        return cy.get(this.elements.cartItems);
    }

    continueShopping() {
        cy.get(this.elements.continueShoppingButton).click();
    }

    verifyCartIsEmpty() {
        cy.get(this.elements.emptyCartMessage).should('be.visible');
    }
}

export default new CartPage(); 