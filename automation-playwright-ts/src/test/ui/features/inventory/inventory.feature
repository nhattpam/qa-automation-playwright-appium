@inventory @e2e @authenticated
Feature: Inventory page functionality

  Background:
    Given I am logged in as a standard user

  Scenario: Inventory page loads successfully
    Then the inventory list should be visible

  Scenario: Add a product to cart
    When I add "Sauce Labs Backpack" to the cart
    Then the cart badge should show 1

  Scenario: Add two products and remove one
    When I add "Sauce Labs Backpack" to the cart
    And I add "Sauce Labs Bike Light" to the cart
    And I remove "Sauce Labs Backpack" from the cart
    Then the cart badge should show 1

  Scenario: Go to cart from inventory
    When I click the cart icon
    Then I should be redirected to the cart page

  Scenario Outline: Sort products by <option>
    When I sort products by "<option>"
    Then products should be sorted by <field> <direction>

    Examples:
      | option              | field | direction |
      | Name (A to Z)       | name  | asc       |
      | Name (Z to A)       | name  | desc      |
      | Price (low to high) | price | asc       |
      | Price (high to low) | price | desc      |
