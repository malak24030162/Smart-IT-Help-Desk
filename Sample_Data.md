Smart IT Help Desk – Sample Data

1. Users

- Student
- Admin

2. IT Issues

- loginProblem1 (LoginIssue)
- wifiProblem1 (WiFiIssue)
- emailProblem1 (EmailIssue)

3. Services

- lmsService1 (LMS)
- wifiService1 (UniversityWiFi)
- emailService1 (UniversityEmail)

4. Support Teams

- lmsTeam1 (LMSSupportTeam)
- wifiTeam1 (NetworkSupportTeam)
- emailTeam1 (EmailSupportTeam)

5. Object Property Assertions

Affects

- loginProblem1 affects lmsService1
- wifiProblem1 affects wifiService1
- emailProblem1 affects emailService1

Supported By

- lmsService1 supportedBy wifiTeam1 (current test state)
- wifiService1 supportedBy wifiTeam1
- emailService1 supportedBy emailTeam1

6. Inferred Assignment

The ontology uses the property chain:

"affects o supportedBy → assignedTo"

The HermiT reasoner infers the assigned support team based on the affected service and its support team.
