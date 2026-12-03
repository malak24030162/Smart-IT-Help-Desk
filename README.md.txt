Smart IT Help Desk

Project Overview

Smart IT Help Desk is an ontology-based knowledge representation and reasoning system developed using Protégé.

The system helps university students identify the correct IT support team for common technical problems, such as LMS login issues, Wi-Fi connection failures, and university email access problems.

Project Objectives

- Identify the service affected by an IT issue.
- Identify the support team responsible for each service.
- Use logical reasoning to infer the appropriate support team.
- Reduce incorrect assignment of technical problems.

Main Ontology Classes

- User
  - Student
  - Admin
- ITIssue
  - LoginIssue
  - WiFiIssue
  - EmailIssue
- Service
  - LMS
  - UniversityWiFi
  - UniversityEmail
- SupportTeam
  - LMSSupportTeam
  - NetworkSupportTeam
  - EmailSupportTeam

Object Properties

- affects
- supportedBy
- assignedTo
- hasService

Reasoning

The ontology uses the HermiT reasoner in Protégé.

A property chain allows the system to infer the support team assigned to an issue based on the affected service and its responsible support team.

Testing

The project includes:

- Class instance queries using DL Query.
- Testing inferred support team assignments.
- Changing the support team of a service and checking the updated inference.

Tools

- Protégé
- OWL
- HermiT Reasoner
- DL Query

Main File

Smart IT Help Desk.owl