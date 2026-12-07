@mocking @ui
Feature: API mocking with page.route()
  The page renders a list from GET /api/v1/fruits. Mocking that call lets us test
  states the real backend will not produce on demand: exact data, empty list, errors.

  Scenario: Fully mocked response - the server is never called
    Given the fruits API is mocked to return:
      | name         |
      | Mocked Mango |
      | Mocked Kiwi  |
    When I open the fruits page
    Then the page should list exactly:
      | Mocked Mango |
      | Mocked Kiwi  |

  Scenario: Real response modified in flight - route.fetch() then fulfill()
    Given the real fruits API response gets an extra fruit "Durian"
    When I open the fruits page
    Then the page should list "Durian" together with the real fruits

  Scenario: Empty list from the API
    Given the fruits API is mocked to return an empty list
    When I open the fruits page
    Then the page should list no fruits

  # Finding from mocking: the demo app has no error handling, so a 500 from the
  # API leaves the whole page blank instead of showing an error message.
  # This scenario pins the observed behaviour; flip it once error handling exists.
  Scenario: Server error leaves the page blank (no error handling)
    Given the fruits API is mocked to fail with status 500
    When I open the fruits page
    Then the whole page should be blank
