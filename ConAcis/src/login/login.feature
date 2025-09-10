@login
Feature: login

  Scenario: Successful login
    Given I'm a user with tags "login" [framework]
    Given the user is on the login page
    When the user logs with valid credentials
    Then the user should see the success message
