// Smart IT Help Desk - student ticket prototype.
// The support team is NOT hardcoded here. It is read from reasoning_results.js,
// which (reasoning_results.js) holds the assignedTo results exported from Protégé after running HermiT.

let reasoning = null;

const typeSelect = document.getElementById("issueType");
const form = document.getElementById("ticketForm");
const formError = document.getElementById("formError");
const loadError = document.getElementById("loadError");

function loadReasoning() {
  reasoning = window.REASONING_RESULTS;
  if (!reasoning) {
    loadError.hidden = false;
    loadError.textContent = "Could not load reasoning_results.js. Keep it in the same folder as index.html.";
    typeSelect.disabled = true;
    return;
  }
  reasoning.results.forEach((r, i) => {
    const opt = document.createElement("option");
    opt.value = i;
    opt.textContent = r.issueType;
    typeSelect.appendChild(opt);
  });
}

function newTicketId() {
  const n = Math.floor(1000 + Math.random() * 9000);
  return "TKT-" + new Date().getFullYear() + "-" + n;
}

form.addEventListener("submit", (ev) => {
  ev.preventDefault();
  formError.hidden = true;

  const idx = typeSelect.value;
  const desc = document.getElementById("description").value.trim();

  if (!reasoning) return;
  if (idx === "") { showError("Choose an issue type."); return; }
  if (desc.length < 5) { showError("Describe the problem in a few words."); return; }

  const r = reasoning.results[Number(idx)];

  document.getElementById("teamName").textContent = r.teamLabel;
  document.getElementById("ticketId").textContent = newTicketId();
  document.getElementById("status").textContent = "Pending";
  document.getElementById("outType").textContent = r.issueType;
  document.getElementById("outDesc").textContent = desc;

  document.getElementById("rIssue").textContent = r.issue;
  document.getElementById("rIssue2").textContent = r.issue;
  document.getElementById("rService").textContent = r.service;
  document.getElementById("rService2").textContent = r.service;
  document.getElementById("rSupport").textContent = r.supportedBy;
  document.getElementById("rAssigned").textContent = r.assignedTo;
  document.getElementById("pAffects").textContent = reasoning.properties.affects;
  document.getElementById("pSupported").textContent = reasoning.properties.supportedBy;
  document.getElementById("pAssigned").textContent = reasoning.properties.assignedTo;
  document.getElementById("rSource").textContent =
    "Source: " + reasoning.source + " (" + reasoning.propertyChain + ").";

  document.getElementById("empty").hidden = true;
  document.getElementById("ticket").hidden = false;
});

function showError(msg) {
  formError.textContent = msg;
  formError.hidden = false;
}

loadReasoning();
