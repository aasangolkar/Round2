describe('Tooljet login',()=>{
    Cypress.on("uncaught:exception", (err, runnable) => {
  return false;
});

    it('login ',()=>{
        const randomNumber = Math.floor(Math.random() * 100) + 1
        const AppName= 'tooljet'+randomNumber
        const filepath = 'Test.json'

        cy.visit('https://v3-lts-eetestsystem.tooljet.com/qa-automation')
        cy.get('#email').clear().type('test1@tooljet.com')
        cy.get('[data-cy="password-input"]').clear().type('password')
        cy.get('.tj-base-btn').click()
        //cy.get('[data-cy="create-new-app-button"]').click()
        //cy.get('[data-cy="app-name-input"]').type(AppName)
        //cy.log(AppName,randomNumber)
        //cy.get('[data-cy="+-create-app"]').click()
        cy.get('[data-cy="import-dropdown-menu"]').click()
        cy.get('[data-cy="import-option-input"]',{ timeout: 10000 }).attachFile(filepath)
        cy.get('[data-cy="app-name-input"]', { timeout: 10000 },{ force: true }).clear().type(AppName)
        cy.contains('button', 'Import app').should('be.visible').click();
        cy.get('.driver-close-btn').click()
        cy.get('[data-cy="page-logo"]').click()
        cy.get('[data-cy="back-to-app-option"]').click()
        cy.get(`[data-cy="${AppName}-card"]`, { timeout: 15000 })
        .should('be.visible')
        .within(() => {
          cy.get('.row > .col-12 > :nth-child(2)',{ timeout: 15000 }).should('exist').click();
          
            })
        
        cy.get('[data-cy="delete-app-card-option"]',{ timeout: 15000 }).click();
        cy.get('[data-cy="yes-button"]').click()
    
        
       
        
        

        

        



    })





})