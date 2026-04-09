Feature: Login functionality

  Scenario: Verify user can login and view dashboard
    Given the user navigates to the application
    When the user logs in with valid credentials
    And the user completes the initial setup
    Then the user should see the Dashboard
    
  Scenario: Verify User try login invalid credentials 
  Given the user navigates to the application
  When the user logs in with invalid credentials 
  Then the user should see error message" Invalid username or password".