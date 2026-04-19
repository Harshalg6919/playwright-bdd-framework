Feature: Checkout flow
  As a customer with items in my cart
  I want to complete checkout
  So that I receive my order

  Background:
    Given I am logged in as "standard_user"
    And I have added "Sauce Labs Backpack" to the cart

  @smoke @e2e
  Scenario: Complete checkout with valid shipping info
    When I navigate to the cart
    And I proceed to checkout
    And I enter shipping information:
      | firstName | John  |
      | lastName  | Doe   |
      | zipCode   | 94103 |
    And I confirm the order
    Then I should see the order confirmation "Thank you for your order!"

  @negative
  Scenario: Checkout blocked with missing first name
    When I navigate to the cart
    And I proceed to checkout
    And I submit shipping information with an empty first name
    Then I should see a checkout error "First Name is required"
