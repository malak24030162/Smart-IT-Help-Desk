SMART IT HELP DESK CF321 – Fundamentals of AI Knowledge Representation
and Reasoning

1.  Project Overview Smart IT Help Desk is an ontology-based university
    IT support system. It helps students submit common technical
    problems and identifies the responsible support team using an OWL
    ontology and the HermiT reasoner.

The supported problem types are: - LMS login problems - University Wi-Fi
connection problems - University email problems

2.  Project Objectives

-   Represent IT issues, services, and support teams in an OWL ontology.
-   Connect each issue to the service it affects.
-   Represent which support team supports each service.
-   Use reasoning to infer the responsible team for an issue.
-   Provide an application where students can submit tickets and view
    their status.

3.  Ontology The ontology is stored in: Smart IT Help Desk.owl

Main classes and subclasses include: - User: Student, Admin - ITIssue:
Login_Issue, Wifi_Issue, Email_Issue - Service: LMS, University_Wiifi,
University_Email - Support_Team: LMS_Support_Team, Network_Support_Team,
Email_Support_Team

Object properties used by the ontology: - affects: connects an IT issue
to the service it affects. - support_edby: connects a service to its
supporting team. - assigned_To: connects an IT issue to its inferred
support team. - has_Service: represents a service relationship in the
ontology.

Data property: - issue_Description: stores a textual description of an
IT issue.

Important: The property names above are written exactly as they appear
in the OWL file, including capitalization and spelling.

4.  Reasoning and Inference The ontology contains the property chain:

affects o support_edby -> assigned_To

This means that if an issue affects a service, and that service is
supported by a team, the reasoner can infer that the issue is assigned
to that team.

Example: - login_problem1 affects lms_service1. - lms_service1
support_edby lms_team1. - HermiT infers: login_problem1 assigned_To
lms_team1.

The project uses the HermiT reasoner in Protégé. The application
notebook also uses Owlready2 to run HermiT reasoning.

5.  How to Open and Run the Ontology

6.  Install and open Protégé.

7.  Open the file Smart IT Help Desk.owl.

8.  Select the HermiT reasoner from the Reasoner menu.

9.  Start the reasoner and wait for reasoning to finish.

10. Open the DL Query tab to run the queries listed in
    DL_Queries.md.txt.

11. To demonstrate a changed inference, change the support_edby
    relationship of a service, run HermiT again, and inspect the
    inferred assigned_To relationship.

12. Integrated Application The Google Colab notebook is:
    Smart_IT_Help_Desk_Colab_Final.ipynb

The application contains: - Student Portal: students enter their name,
choose a problem type, describe the problem, and submit a ticket. -
Reasoner Result: displays the team inferred by the ontology and
HermiT. - My Tickets: allows a student to view their submitted
tickets. - Admin Dashboard: displays all tickets and allows the ticket
status to be updated.

Ticket statuses: - Open - In Progress - Resolved

7.  How to Run the Application
8.  Upload Smart_IT_Help_Desk_Colab_Final.ipynb to Google Colab or open
    its saved copy from Google Drive.
9.  Connect the runtime.
10. Run the notebook cells from top to bottom.
11. When requested, connect Google Drive and upload Smart IT Help
    Desk.owl if it is not already available in the project folder.
12. Run the final application cell and open the Gradio link displayed by
    Colab.
13. Submit a test ticket from the Student Portal.
14. Check the inferred team, then use My Tickets and the Admin Dashboard
    to inspect and update the ticket.

The notebook stores ticket data in the Google Drive project folder so
that saved tickets can be loaded in a later session.

8.  Project Files

-   Smart IT Help Desk.owl: OWL ontology.
-   Smart_IT_Help_Desk_Colab_Final.ipynb: integrated Google Colab
    application and reasoning code.
-   Sample_Data.md.txt: sample individuals and relationships.
-   DL_Queries.md.txt: DL Query examples and their purpose.
-   Test_Cases.md.txt: test inputs, expected results, and actual
    results.

9.  Tools

-   Protégé
-   OWL
-   HermiT Reasoner
-   Owlready2
-   Python
-   Google Colab
-   Gradio
