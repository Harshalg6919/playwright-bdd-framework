Feature: Login functionality
  As a customer of the SauceDemo store
  I want to be able to log in with valid credentials
  So that I can access the product catalog

  Background:
    Given I am on the login page

  @smoke @positive
  Scenario: Successful login with standard user
    When I log in as "standard_user"
    Then I should see the products page
    And the page title should be "Products"

  @smoke @negative
  Scenario: Login blocked for a locked-out user
    When I log in as "locked_out_user"
    Then I should see an error message containing "locked out"

  @negative
  Scenario Outline: Login fails with invalid credentials
    When I enter username "<username>" and password "<password>"
    And I click the login button
    Then I should see an error message containing "<message>"

    Examples:
      | username       | password      | message                              |
      | invalid_user   | secret_sauce  | Username and password do not match   |
      | standard_user  | wrong_pass    | Username and password do not match   |
      |                | secret_sauce  | Username is required                 |
      | standard_user  |               | Password is required                 |
