# brand-color Specification

## Purpose

Defines the colour that identifies the portfolio's brand, where visitors see it, how readable it must be, and how it stays distinct from the colours that label security domains.

## Requirements

### Requirement: Brand colour matches the GRC blue
The site SHALL use the same blue as the "GRC and Compliance" domain, `#0073e6`, as its brand colour for decoration and solid fills in both light and dark mode.

#### Scenario: Solid fills are blue
- **WHEN** a visitor views a primary button, the logo tile, or the ribbon badge in light or dark mode
- **THEN** its resting background colour is `#0073e6`

#### Scenario: Brand and GRC colours are compared
- **WHEN** the logo tile is compared with the colour dot on the "GRC and Compliance" tab
- **THEN** both show the same colour value

### Requirement: Hero backdrop is blue
The hero backdrop SHALL render its glow, coloured light beams and pulses in the brand blue, with no orange.

#### Scenario: Animated backdrop
- **WHEN** the home page loads with motion allowed
- **THEN** the glow, coloured beams and moving pulses are blue, and the neutral grid and white beams are unchanged

#### Scenario: Reduced motion
- **WHEN** the visitor's system prefers reduced motion
- **THEN** the single still frame shows the same blue glow and beams

### Requirement: Accent text is readable
Links, eyebrow labels and other accent-coloured text SHALL be a shade of blue with a contrast ratio of at least 4.5:1 against every surface they appear on. Large text of 24px or more SHALL reach at least 3:1.

#### Scenario: Accent text in light mode
- **WHEN** accent text appears on a page, band or card surface in light mode
- **THEN** its contrast ratio against that surface is at least 4.5:1

#### Scenario: Accent text on dark surfaces
- **WHEN** accent text appears in dark mode or in an always-dark band
- **THEN** its contrast ratio against that surface is at least 4.5:1

#### Scenario: Text on a solid fill
- **WHEN** white text appears on a brand-filled button, tile or badge, at rest or on hover
- **THEN** its contrast ratio against the fill is at least 4.5:1

### Requirement: Interactive indicators are visible
Focus rings on links, tabs and form fields, selected-item borders, and active-link underlines SHALL use the brand or accent blue with a contrast ratio of at least 3:1 against the adjacent surface.

#### Scenario: Keyboard focus
- **WHEN** a keyboard user moves focus to a link, tab or form field in either mode
- **THEN** a blue focus indicator is visible at 3:1 or better against the surface around it

### Requirement: Domain colours stay distinct
Each security domain SHALL keep its own category colour. Orange SHALL appear only as the Offensive Security category colour.

#### Scenario: Offensive Security tab
- **WHEN** a visitor opens the Offensive Security tab
- **THEN** its dot, underline and skill bars are orange

#### Scenario: GRC case study card
- **WHEN** a visitor views the "Security Audit and Compliance" card in the work grid
- **THEN** its top edge is the GRC blue

### Requirement: Icons and previews use the brand colour
The browser tab icon, Apple touch icon and social preview image SHALL use the brand blue and SHALL contain no orange.

#### Scenario: Browser and home screen icons
- **WHEN** a browser or device requests any of the site's icons
- **THEN** it receives a white monogram on a `#0073e6` background

#### Scenario: Shared link preview
- **WHEN** the home page or a case study is shared on a social network
- **THEN** the preview card's accent bar and role line are blue

### Requirement: Printed resume stays neutral
Printed pages SHALL keep neutral accent text and SHALL NOT print links or labels in the brand blue.

#### Scenario: Printing the resume
- **WHEN** a visitor prints `/resume` from light or dark mode
- **THEN** links and labels print in near-black on white
