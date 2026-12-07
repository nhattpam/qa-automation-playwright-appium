@cart @api
Feature: Cart API
  Scenario: Add product to cart
    When I add product 1 to the cart
    Then the response status should be 201
    And the response body should have property "id"
    And the response header "content-type" should contain "application/json"
