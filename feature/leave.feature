Feature: Apply Leave in Zoho Leave Management

  Background:
    Given the user navigates to the application
    When the user logs in with valid credentials
    And the user completes the initial setup
    And User is on dashboard page

    # Scenario 1: Verify navigation to Leave page
  Scenario: Verify user navigates to leave page
    When User clicks on Quick Actions
    And User clicks on Leave menu
    Then User should be navigated to Leave application page

  # Scenario 2: Apply Leave with valid dates (Same Month)
  Scenario: Apply leave with valid start and end date in same month
    When User clicks on Quick Actions
    And User selects Leave option
    And User selects leave type as "Earned Leave"
    And User selects start date as "10-04-2026"
    And User selects end date as "12-04-2026"
    Then Start date should be displayed correctly
    And End date should be displayed correctly
    And Leave request should be ready for submission

  # Scenario 3: Apply Leave across different months
  Scenario: Apply leave across different months
    When User clicks on Quick Actions
    And User selects Leave option
    And User selects leave type as "Earned Leave"
    And User selects start date as "28-04-2026"
    And User selects end date as "03-05-2026"
    Then System should navigate to next month in calendar
    And Start date should be displayed correctly
    And End date should be displayed correctly


  # Scenario 4: Apply leave with description
  Scenario: Apply leave with description
    When User clicks on Quick Actions
    And User selects Leave option
    And User selects leave type as "Earned Leave"
    And User selects start date as "20-04-2026"
    And User selects end date as "22-04-2026"
    And User enters description as "Personal Leave"
    Then Leave details should be filled successfully

    # scenario 5 : verify the mandatory fields in leave page 
    Scenario: Verify mandatory fields in Leave page
      When User clicks on Quick Actions
      And User selects Leave option
      Then User clicks on submit button
      And System should display the mandatory field error messages 

  
