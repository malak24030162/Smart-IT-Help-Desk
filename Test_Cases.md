# Smart IT Help Desk - Test Cases

## Test Case 1: LMS Login Problem

**Input:**
- Student Name: Test Student
- Issue Type: LMS Login Problem
- Description: Cannot log in to the university LMS.

**Expected Result:**
- Ticket submitted successfully.
- A ticket number is generated.
- The reasoner identifies the LMS support team.
- Initial ticket status is Open.

**Actual Result:** Passed.

## Test Case 2: Wi-Fi Connection Problem

**Input:**
- Student Name: Test Student
- Issue Type: Wi-Fi Connection Problem
- Description: Cannot connect to university Wi-Fi.

**Expected Result:**
- Ticket submitted successfully.
- A ticket number is generated.
- The reasoner identifies the Wi-Fi support team.
- Initial ticket status is Open.

**Actual Result:** Passed.

## Test Case 3: University Email Problem

**Input:**
- Student Name: Test Student
- Issue Type: University Email Problem
- Description: Cannot access university email.

**Expected Result:**
- Ticket submitted successfully.
- A ticket number is generated.
- The reasoner identifies the Email support team.
- Initial ticket status is Open.

**Actual Result:** Passed.

## Test Case 4: Empty Student Name

**Input:**
- Student Name: Empty
- Issue Type: LMS Login Problem
- Description: Cannot log in.

**Expected Result:**
- The application displays a validation message asking for the student name.

## Test Case 5: Empty Problem Description

**Input:**
- Student Name: Test Student
- Issue Type: Wi-Fi Connection Problem
- Description: Empty

**Expected Result:**
- The application displays a validation message asking for the problem description.

## Test Case 6: Update Ticket Status

**Input:**
- Select an existing ticket.
- Change its status from Open to In Progress.

**Expected Result:**
- The application confirms the status update.
- The ticket list displays In Progress.

**Actual Result:** Tested successfully.

## Test Case 7: Resolve Ticket

**Input:**
- Select an existing ticket.
- Change its status to Resolved.

**Expected Result:**
- The application confirms the status update.
- The ticket list displays Resolved.

**Actual Result:** Tested successfully.

## Test Summary

The three main issue submission scenarios were tested successfully.

The Admin Dashboard was also tested for ticket status updates.

The application includes basic validation for missing student names, missing issue selections, and empty problem descriptions.
