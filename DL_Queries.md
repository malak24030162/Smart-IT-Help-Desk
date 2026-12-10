# Smart IT Help Desk - Competency Queries

These queries are used to inspect and retrieve information from the Smart IT Help Desk ontology.

## Query 1: List All Ontology Classes
Retrieve all classes defined in the ontology.

```sparql
SELECT ?class
WHERE {
    ?class a owl:Class .
}
```

## Query 2: List All Individuals
Retrieve all individuals in the ontology.

```sparql
SELECT ?individual
WHERE {
    ?individual a owl:NamedIndividual .
}
```

## Query 3: Find Services and Their Support Teams
Retrieve each service and its supporting team.

```sparql
SELECT ?service ?team
WHERE {
    ?service :support_edby ?team .
}
```

## Query 4: Find Issues and Affected Services
Retrieve each IT issue and the service it affects.

```sparql
SELECT ?issue ?service
WHERE {
    ?issue :affects ?service .
}
```

## Query 5: Find Assigned Support Teams
Retrieve issues and their inferred assigned support teams.

```sparql
SELECT ?issue ?team
WHERE {
    ?issue :assigned_To ?team .
}
```

## Query 6: Find Services Provided by Each Team
Retrieve support teams and their services.

```sparql
SELECT ?team ?service
WHERE {
    ?team :has_services ?service .
}
```

## Expected Knowledge
- Login problems are related to the LMS service.
- Wi-Fi problems are related to the Wi-Fi service.
- Email problems are related to the University Email service.
- Each service is connected to its responsible support team.
- The reasoner can infer the appropriate support team through these relationships.

Note:
The queries are written in SPARQL-style syntax for documenting the ontology questions. The Python application uses Owlready2 and HermiT for reasoning.
