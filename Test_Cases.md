Smart IT Help Desk – Test Cases

Test Case 1: Login Issue Classification

- Input: loginProblem1
- Expected Result: The system recognizes it as a LoginIssue.
- Actual Result: loginProblem1 appeared in the DL Query results.
- Status: Passed

Test Case 2: Wi-Fi Issue Classification

- Input: wifiProblem1
- Expected Result: The system recognizes it as a WiFiIssue.
- Actual Result: wifiProblem1 appeared in the DL Query results.
- Status: Passed

Test Case 3: Email Issue Classification

- Input: emailProblem1
- Expected Result: The system recognizes it as an EmailIssue.
- Actual Result: emailProblem1 appeared in the DL Query results.
- Status: Passed

Test Case 4: Automatic Support Team Inference

- Input: loginProblem1 affects lmsService1, and lmsService1 is supportedBy lmsTeam1.
- Expected Result: The reasoner infers that loginProblem1 is assignedTo lmsTeam1.
- Actual Result: The inferred assignment appeared in Protégé.
- Status: Passed

Test Case 5: Changing the Support Team

- Input: The supportedBy relation of lmsService1 was changed from lmsTeam1 to wifiTeam1.
- Expected Result: The inferred assignedTo relation changes to wifiTeam1.
- Actual Result: loginProblem1 appeared as assignedTo wifiTeam1 after running HermiT.
- Status: Passed

Test Case 6: DL Query by Support Team

- Query: assignedTo value wifiTeam1
- Expected Result: Issues assigned to wifiTeam1 are returned.
- Actual Result: loginProblem1 and wifiProblem1 appeared.
- Status: Passed
