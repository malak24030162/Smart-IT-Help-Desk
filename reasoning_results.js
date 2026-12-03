// Reasoning results exported from Protégé after running HermiT.
// Edit this file after changing the ontology and re-running the reasoner.
window.REASONING_RESULTS = {
  "source": "HermiT reasoner output from Protégé (Smart_IT_Help_Desk.owl)",
  "property": "assignedTo",
  "propertyChain": "affects o support_edby -> assigned_To",
  "exportedOn": "REPLACE_WITH_EXPORT_DATE",
  "results": [
    {
      "issueType": "LMS Login Problem",
      "issue": "login_problem1",
      "service": "lms_service1",
      "serviceLabel": "LMS",
      "supportedBy": "wifi_team1",
      "assignedTo": "wifi_team1",
      "teamLabel": "Network Support Team"
    },
    {
      "issueType": "University Wi-Fi Problem",
      "issue": "wifi_problem1",
      "service": "wifi_service1",
      "serviceLabel": "University Wi-Fi",
      "supportedBy": "wifi_team1",
      "assignedTo": "wifi_team1",
      "teamLabel": "Network Support Team"
    },
    {
      "issueType": "University Email Problem",
      "issue": "email_problem1",
      "service": "email_service1",
      "serviceLabel": "University Email",
      "supportedBy": "email_team1",
      "assignedTo": "email_team1",
      "teamLabel": "Email Support Team"
    }
  ],
  "properties": {
    "affects": "affects",
    "supportedBy": "support_edby",
    "assignedTo": "assigned_To"
  }
};
