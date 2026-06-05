Feature: User Login on Demo Web Shop

  Scenario: Successful login with valid credentials
    Given User navigates to the login page
    When User fills the login form with valid credentials
    And User submits the login form
    Then User should be redirected to the account page