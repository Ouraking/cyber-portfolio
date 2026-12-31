# Spec Delta

## Purpose

Defines the punctuation rules for text the portfolio shows to visitors, publishes to search engines and social networks, or sends by email.

## ADDED Requirements

### Requirement: Page text has no em dashes
Text shown on any page, on screen or in print, SHALL NOT contain an em dash.

#### Scenario: Visitor reads any page
- **WHEN** the home page, a case study, `/resume` or the not-found page is rendered
- **THEN** its visible text contains no em dash

#### Scenario: Placeholder warning is shown
- **WHEN** an education entry holds a placeholder and the warning note appears
- **THEN** the warning text contains no em dash

### Requirement: Published metadata has no em dashes
Page titles, descriptions, social preview text, image alternative text and structured data SHALL NOT contain an em dash.

#### Scenario: Link is shared
- **WHEN** a social network reads the metadata of the home page, a case study or `/resume`
- **THEN** no title, description, site name or image alternative text contains an em dash

#### Scenario: Preview image is rendered
- **WHEN** the social preview image is generated
- **THEN** its text contains no em dash

#### Scenario: Search engine reads structured data
- **WHEN** the JSON-LD on any page is parsed
- **THEN** no value contains an em dash

### Requirement: Contact email subject has no em dash
The subject of a contact form email SHALL identify the topic and the sender's name without adding an em dash.

#### Scenario: Visitor sends a message
- **WHEN** a visitor submits the form with the topic "Security role" and the name "Ada Lovelace"
- **THEN** the subject reads "Portfolio contact (Security role): Ada Lovelace"

### Requirement: No lookalike substitutes
Text covered by these requirements SHALL NOT use an en dash, a double hyphen or a hyphen with spaces around it as a stand-in for an em dash.

#### Scenario: Reworded sentence
- **WHEN** a sentence that used an em dash is read
- **THEN** it uses standard punctuation or different wording, and hyphenated words such as "self-hosted" are unchanged
