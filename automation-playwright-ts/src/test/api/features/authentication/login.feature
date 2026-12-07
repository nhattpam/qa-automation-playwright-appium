@login @api
Feature: Authentication API

  @smoke
  Scenario: Login with valid credentials returns tokens
    When I log in via API with username "emilys" and password "emilyspass"
    Then the response status should be 200
    And the response header "content-type" should contain "application/json"
    And the response should match the "login" schema
    And the response field "username" should be "emilys"

  Scenario Outline: Login is rejected - <case>
    When I log in via API with username "<username>" and password "<password>"
    Then the response status should be 400
    And the response field "message" should be "<message>"

    Examples:
      | case             | username | password   | message                         |
      | wrong password   | emilys   | wrong_pass | Invalid credentials             |
      | missing username |          | emilyspass | Username and password required  |
      | missing password | emilys   |            | Username and password required  |

  Scenario: Access token gives access to the current user
    Given I am logged in via API as "emilys" with password "emilyspass"
    When I request the current user with a "valid" token
    Then the response status should be 200
    And the response field "username" should be "emilys"

  Scenario Outline: Current user requires a valid token - <case>
    When I request the current user with a "<token>" token
    Then the response status should be 401
    And the response field "message" should be "<message>"

    Examples:
      | case          | token        | message                  |
      | no token      | none         | Access Token is required |
      | invalid token | not-a-token  | Invalid/Expired Token!   |
