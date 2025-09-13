describe('Testando cadastro', () => {
  beforeEach( () => {
    cy.visit('https://parabank.parasoft.com/parabank/register.htm')
  })

  it('Deve fazer um cadastro com sucesso',() =>{
    cy.get('input[name="customer.firstName"]').type('Nycole')
    cy.get('input[name="customer.lastName"]').type('Pereira')
    cy.get('input[name="customer.address.street"]').type('Rua A')
    cy.get('input[name="customer.address.city"]').type('Pernanbuco')
    cy.get('input[name="customer.address.state"]').type('PE')
    cy.get('input[name="customer.address.zipCode"]').type('01234567')
    cy.get('input[name="customer.phoneNumber"]').type('11999999999')
    cy.get('input[name="customer.ssn"]').type('123-45-6789')
    cy.get('input[name="customer.username"]').should('not.be.disabled').type('nycolep123')
    cy.get('input[name="customer.password"]').type('senhaSegura123')
    cy.get('input[name="repeatedPassword"]').type('senhaSegura123')
    cy.get('input[value="Register"]').click()
    cy.contains('Sua conta foi criada com sucessso. Bemvindo.').should('be.visible')
  })
})