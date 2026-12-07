@login @e2e
Feature: Login

  Background:
    Given I am on the SauceDemo login page

  @smoke
  Scenario: Successful login with standard user
    When I login with username "standard_user" and password "secret_sauce"
    Then I should be redirected to the inventory page

  Scenario Outline: Login is rejected - <case>
    When I login with username "<username>" and password "<password>"
    Then I should see an error message containing "<error>"

    Examples:
      | case                | username        | password       | error                                       |
      | locked out user     | locked_out_user | secret_sauce   | Sorry, this user has been locked out        |
      | wrong password      | standard_user   | wrong_password | Username and password do not match          |
      | unknown user        | invalid_user    | secret_sauce   | Username and password do not match          |
      | missing username    |                 | secret_sauce   | Username is required                        |
      | missing password    | standard_user   |                | Password is required                        |
