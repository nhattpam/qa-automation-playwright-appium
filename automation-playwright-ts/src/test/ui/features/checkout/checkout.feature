@checkout @e2e @authenticated
Feature: Checkout

  Background:
    Given I am logged in as a standard user
    When I add "Sauce Labs Backpack" to the cart
    And I add "Sauce Labs Bike Light" to the cart
    And I click the cart icon
    And I click the checkout button

  @smoke
  Scenario: Complete an order with two products
    When I enter checkout information "Nhat" "Pham" "700000"
    Then the order totals should add up
    When I finish the order
    Then the order should be complete

  Scenario Outline: Checkout information is required - <case>
    When I enter checkout information "<firstName>" "<lastName>" "<postalCode>"
    Then I should see the checkout error "<error>"

    Examples:
      | case               | firstName | lastName | postalCode | error                          |
      | missing first name |           | Pham     | 700000     | Error: First Name is required  |
      | missing last name  | Nhat      |          | 700000     | Error: Last Name is required   |
      | missing postcode   | Nhat      | Pham     |            | Error: Postal Code is required |
