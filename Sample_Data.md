# Smart IT Help Desk - Sample Data

This file contains sample individuals and relationships used in the ontology.

## 1. Support Teams

| Individual | Description |
|---|---|
| lms_team1 | LMS Support Team |
| wifi_team1 | Wi-Fi Support Team |
| email_team1 | Email Support Team |

## 2. Services

| Individual | Description |
|---|---|
| lms_service1 | University Learning Management System |
| wifi_service1 | University Wi-Fi Service |
| email_service1 | University Email Service |

## 3. IT Issues

| Individual | Description |
|---|---|
| login_problem1 | Student cannot log in to the LMS |
| wifi_problem1 | Student cannot connect to university Wi-Fi |
| email_problem1 | Student cannot access university email |

## 4. Service Support Relationships

| Service | support_edby | Support Team |
|---|---|---|
| lms_service1 | support_edby | lms_team1 |
| wifi_service1 | support_edby | wifi_team1 |
| email_service1 | support_edby | email_team1 |

## 5. Issue Relationships

| Issue | affects | Service |
|---|---|---|
| login_problem1 | affects | lms_service1 |
| wifi_problem1 | affects | wifi_service1 |
| email_problem1 | affects | email_service1 |

## 6. Expected Inference

| IT Issue | Expected Assigned Team |
|---|---|
| login_problem1 | lms_team1 |
| wifi_problem1 | wifi_team1 |
| email_problem1 | email_team1 |

The HermiT reasoner uses the relationships between issues, services, and support teams to infer the responsible team.
