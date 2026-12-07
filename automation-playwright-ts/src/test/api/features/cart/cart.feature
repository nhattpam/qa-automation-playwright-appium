@cart @api
Feature: Cart API

  @smoke
  Scenario: Add product to cart
    When I add product 1 to the cart
    Then the response status should be 201
    And the response header "content-type" should contain "application/json"
    And the response body should have property "id"
    And the response field "products.0.id" should be "1"

  Scenario: Cart totals are calculated from price and quantity
    When I add product 1 with quantity 3 to the cart
    Then the response status should be 201
    And the cart totals should be calculated correctly
    And the response field "totalQuantity" should be "3"

  # Observed behaviour, documented on purpose: an unknown product id is silently
  # dropped (201 with an empty cart) instead of being rejected with 4xx.
  Scenario: Unknown product id is ignored by the cart
    When I add product 99999 to the cart
    Then the response status should be 201
    And the response field "totalProducts" should be "0"
