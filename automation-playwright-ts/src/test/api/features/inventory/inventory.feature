@inventory @api
Feature: Inventory API

  @smoke
  Scenario: Get inventory list
    When I request the inventory list
    Then the response status should be 200
    And the response header "content-type" should contain "application/json"
    And the response should match the "productList" schema

  Scenario: Pagination returns the requested page size
    When I request the inventory list with limit 5 and skip 10
    Then the response status should be 200
    And the response should contain 5 products
    And the response field "skip" should be "10"
    And the response field "products.0.id" should be "11"

  Scenario: Get a single product
    When I request product "1"
    Then the response status should be 200
    And the response should match the "product" schema
    And the response field "id" should be "1"

  Scenario Outline: Unknown product returns 404 - <id>
    When I request product "<id>"
    Then the response status should be 404
    And the response field "message" should be "Product with id '<id>' not found"

    Examples:
      | id    |
      | 99999 |
      | abc   |

  Scenario: Filter products by category
    When I request products in category "smartphones"
    Then the response status should be 200
    And every product should have category "smartphones"
