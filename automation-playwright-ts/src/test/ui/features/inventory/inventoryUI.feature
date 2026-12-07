@inventory @ui @authenticated
Feature: Inventory page UI

  Background:
    Given I am logged in as a standard user

  Scenario: Verify product list is visible
    Then the inventory list should be visible

  Scenario: Verify product card elements
    Then each product card should show a name, description, price and Add to cart button

  Scenario: Verify shopping cart icon
    Then the shopping cart icon should be visible
