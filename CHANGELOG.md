# Pogues

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [3.19.0](https://gitlab.insee.fr/filiere-enquete/concevoir-traiter/applications/concevoir/conception-questionnaires-ui/-/releases/3.19.0) - 2026-12-18

### Changed

- When creating a questionnaire or editing its detail page, the serie list now displays only the user series instead of all series.

## [3.18.0](https://gitlab.insee.fr/filiere-enquete/concevoir-traiter/applications/concevoir/conception-questionnaires-ui/-/releases/3.18.0) - 2026-12-16

### Added

- New homepage with stamp and serie selection, available with `VITE_ENABLE_HOME_PAGE`.

### Changed

- When `VITE_ENABLE_HOME_PAGE` is enabled, the questionnaires list by stamp is no longer the homepage. Pages for searching questionnaire by stamp or serie are now accessible from the homepage.

## [3.17.0](https://gitlab.insee.fr/filiere-enquete/concevoir-traiter/applications/concevoir/conception-questionnaires-ui/-/releases/3.17.0) - 2026-12-16

### Added

- Add a new page for searching questionnaires by serie, on the route `/questionnaires/serie`. Searching questionnaires by serie or by stamp are 2 separate pages.

### Changed

- The route for searching questionnaires by stamp is now `/questionnaires/stamp`. This route is now the root route of the app, and the previous route `/questionnaires` redirects to the new one.

## [3.16.0](https://gitlab.insee.fr/filiere-enquete/concevoir-traiter/applications/concevoir/conception-questionnaires-ui/-/releases/3.16.0) - 2026-12-09

### Added

- Add new accessibility declaration page
- Add footer component
- Add skiplinks at the top of the page (accessible through keyboard navigation)

## [3.15.1](https://gitlab.insee.fr/filiere-enquete/concevoir-traiter/applications/concevoir/conception-questionnaires-ui/-/releases/3.15.1) - 2026-12-08

### Fixed

- next: group all legacy pages under a shared pathless layout route (`_legacy-layout`) to avoid re-rendering the legacy component when navigating between them
  - routes now rendered by `_layout-q/_legacy-layout.tsx`:
    - `/questionnaire/:id`
    - `/questionnaire/:id/composition`
    - `/questionnaire/:id/tcm-composition`
    - `/questionnaire/:id/merge`
    - `/questionnaire/:id/duplicate-variables`

- Composition & TCM composition pages are not crashing anymore (appeared since 3.15.0), save questionnaire after merging it with reference

## [3.15.0](https://gitlab.insee.fr/filiere-enquete/concevoir-traiter/applications/concevoir/conception-questionnaires-ui/-/releases/3.15.0) - 2026-12-04

### Added

- Handle readonly mode for questionnaire when the user is not allowed to edit it

### Changed

- Now requires conception-questionnaire-api v5.12.0

## [3.14.0](https://gitlab.insee.fr/filiere-enquete/concevoir-traiter/applications/concevoir/conception-questionnaires-ui/-/releases/3.14.0) - 2026-12-03

### Changed

- new environnement variable `VITE_DEFAULT_TCM_ID` to set serieId of TCM (default: `pogues_TCM`)

### Fixed

- bump some deps to fix cves

## [3.13.1](https://gitlab.insee.fr/filiere-enquete/concevoir-traiter/applications/concevoir/conception-questionnaires-ui/-/releases/3.13.1) - 2026-11-27

### Fixed

- Error hint message is now different if the user is trying to release a questionnaire with a serie without short label

## [3.13.0](https://gitlab.insee.fr/filiere-enquete/concevoir-traiter/applications/concevoir/conception-questionnaires-ui/-/releases/3.13.0) - 2026-11-27

### Changed

- Update nginx/nginx-unprivileged version

### Added

- Allow users to mark suggester-based ucq as mandatory

## [3.12.0](https://gitlab.insee.fr/filiere-enquete/concevoir-traiter/applications/concevoir/conception-questionnaires-ui/-/releases/3.12.0) - 2026-11-17

### Added

- Added missing HTTP headers to improve security (CSP, X-Frame-Options, Cross-Origin-Resource-Policy, X-Content-Type-Options, Referrer-Policy, Strict-Transport-Security)

## [3.11.1](https://gitlab.insee.fr/filiere-enquete/concevoir-traiter/applications/concevoir/conception-questionnaires-ui/-/releases/3.11.1) - 2026-11-10

### Fixed

- restore TCM composition by using `serieId` instead of `owner`/`stamp`
- dependencies: Fix high/medium cves

## [3.11.0](https://gitlab.insee.fr/filiere-enquete/concevoir-traiter/applications/concevoir/conception-questionnaires-ui/-/releases/3.11.0) - 2026-11-04

### Added

- Added a new serie column in the questionnaires list page to display the serie of the questionnaire if present
- User can now select a serie and a stamp directly when creating a new questionnaire

### Changed

- Now requires conception-questionnaire-api v5.8.0

## [3.10.2](https://gitlab.insee.fr/filiere-enquete/concevoir-traiter/applications/concevoir/conception-questionnaires-ui/-/releases/3.10.2) - 2026-10-26

### Changed

- Base DockerFile `nginxinc/nginx-unprivileged` to `nginx/nginx-unprivileged`

### Fixed

- The questionnaire duplication modal were not closed when clicking on "Cancel" button
- dependencies: Fix high/critical cves
- Fix cves in Docker by upgrading nginx to `1.31.8-alpine`

## [3.10.1](https://gitlab.insee.fr/filiere-enquete/concevoir-traiter/applications/concevoir/conception-questionnaires-ui/-/releases/3.10.1) - 2026-10-20

### Changed

- change the CI due to migration on Gitlab.

## [3.10.0](https://github.com/InseeFr/Pogues/releases/tag/3.10.0) - 2026-10-20

### Changed

- Creating, editing and deleting loops is now done in a dedicated page (the legacy app redirects to it)

## [3.9.3](https://github.com/InseeFr/Pogues/releases/tag/3.9.3) - 2026-10-19

### Changed

- Change json viewer library (from _prismjs_ to _react-json-view_) in personalization panel

### Added

- Add a new shared banner component to display warning, informations or error messages to the user

## [3.9.2](https://github.com/InseeFr/Pogues/releases/tag/3.9.2) - 2026-10-16

### Changed

- Create hooks (submit, cancel, delete, toast handling) and create shared form components (controlled fields, VTL editor field, dirty state warning, delete and duplicate buttons) to avoid code duplication and increase maintenability

### Added

- Added captions & roles to tables
- Added more information to action buttons (open in new tab, send email, etc.) in aria attribute
  Added document title to pages (need to be reviewed by our business team)

### Fixed

- Dialogs can now be closed with the Esc key
- Render a proper link to the modal to edit a variable
- Sidebar not being displayed to screen readers
- Fixed some pages hierarchy (h1, h2, etc...)
- Cancel button in questionnaire details form now redirect the user to the questionnaire page

## [3.9.1](https://github.com/InseeFr/Pogues/releases/tag/3.9.1) - 2026-10-08

### Fixed

- Fix cves in Docker by upgrading nginx to `1.31.6-alpine`

## [3.9.0](https://github.com/InseeFr/Pogues/releases/tag/3.9.0) - 2026-10-08

### Changed

- legacy is now in React v19 !
- include a new version of the VTL editor

## [3.8.7](https://github.com/InseeFr/Pogues/releases/tag/3.8.7) - 2026-09-25

### Added

- Added stamp (owner) field in questionnaire details form
- Removed flow logic and formula fields in questionnaire details form

### Fixed

- Fix a bug in the detail form when the user quickly leaves and go back after form validation

## [3.8.6](https://github.com/InseeFr/Pogues/releases/tag/3.8.6) - 2026-09-23

### Fixed

- Small improvements in form accessibility (add some missing aria-labels and improve required field labels for screen readers)

### Changed

- Details form now display an error message directly if the short name is longer than 10 characters (when opening an existing questionnaire)
- Only display selected target modes are available in the release form

## [3.8.5](https://github.com/InseeFr/Pogues/releases/tag/3.8.5) - 2026-09-22

### Changed

- Prevent the user to create a release when there is already a request or a release for the same questionnaire version

## [3.8.4](https://github.com/InseeFr/Pogues/releases/tag/3.8.4) - 2026-09-21

### Changed

- Swap the “Personalization” and “Releases” items in the sidebar
- Release form no longer display when the serie is not defined in the questionnaire details

## [3.8.3](https://github.com/InseeFr/Pogues/releases/tag/3.8.3) - 2026-09-17

### Changed

- Release form no longer display when the serie is not defined in the questionnaire details

## [3.8.2](https://github.com/InseeFr/Pogues/releases/tag/3.8.2) - 2026-09-07

### Fixed

- Fix cves in Docker by upgrading nginx to `1.31.5-alpine`

## [3.8.0](https://github.com/InseeFr/Pogues/releases/tag/3.8.0) - 2026-09-04

### Added

- Page to overview released and pending releases of a questionnaire, available with `VITE_ENABLE_RELEASES_PAGE`
- Form to create a release of a questionnaire, available with `VITE_ENABLE_RELEASES_PAGE`

### Changed

- Download button for PDF data summary is now always enabled, removing `VITE_ENABLE_DOWNLOAD_PDF_PERSO`.

## [3.7.6](https://github.com/InseeFr/Pogues/releases/tag/3.7.6) - 2026-09-02

### Fixed

- Loops could not be based on children questionnaire scope (since 3.7.0)

## [3.7.5](https://github.com/InseeFr/Pogues/releases/tag/3.7.5) - 2026-08-24

### Added

- Open the new questionnaire in a new tab when duplicating a questionnaire

## [3.7.4](https://github.com/InseeFr/Pogues/releases/tag/3.7.4) - 2026-08-21

### Fixed

#### Dependencies

- fix cves

**_Next_ Client**

- update lots of dependencies & devDependencies (minor & patch)

### Added

- Add the read-only banner in details page when visualizing a previous version of a questionnaire

### Fixed

- Suggester is now more permissive in details page

## [3.7.3](https://github.com/InseeFr/Pogues/releases/tag/3.7.3) - 2026-08-20

### Added

- Contact us page

## [3.7.2](https://github.com/InseeFr/Pogues/releases/tag/3.7.2) - 2026-08-06

### Added

- Add short name field in questionnaire details form

### Fixed

- fix outline visibility on button when focused

## [3.7.1](https://github.com/InseeFr/Pogues/releases/tag/3.7.1) - 2026-08-04

### Changed

- Series are no longer mandatory in questionnaire details

## [3.7.0](https://github.com/InseeFr/Pogues/releases/tag/3.7.0) - 2026-07-27

### Added

- Page to edit questionnaire details
- Login is now required on **new** questionnaire page

### Changed

- change end-point to get units in legacy client (according to the API)

### Removed

- remove depreacted `dataCollection` reference in legacy client

## [3.6.1](https://github.com/InseeFr/Pogues/releases/tag/3.6.1) - 2026-07-15

### Added

- Derive user stamp from email when OIDC token has no 'timbre' (for external users)

## [3.6.0](https://github.com/InseeFr/Pogues/releases/tag/3.6.0) - 2026-07-15

### Added

- Hide nginx version from http header
- Display custom modal when questionnaire validation failed from API (400 http error)

## [3.5.1](https://github.com/InseeFr/Pogues/releases/tag/3.5.1) - 2026-07-07

## Fixed

- When saving questionnaire to API, now send new attributes of nomenclature (theme, referenceYear)
- Don't call api to get campaign if it's not defined

## [3.5.0](https://github.com/InseeFr/Pogues/releases/tag/3.5.0) - 2026-07-06

### Added

- Nomenclature page now displays the nomenclature theme, reference year and version.![alt text](image.png)

## [3.4.1](https://github.com/InseeFr/Pogues/releases/tag/3.4.1) - 2026-07-03

## Fixed

- Name of variable (based on codeList or nomenclature) can be customized now when it's in a fixed or dynamic table

## [3.4.0](https://github.com/InseeFr/Pogues/releases/tag/3.4.0) - 2026-06-16

### Added

- In a unique choice question with modalities computed from a variable, you can now add a VTL expression for filtering modalities.

### Fixed

- Name variable & code list selection is now mandatory for pairing question type

## [3.3.0](https://github.com/InseeFr/Pogues/releases/tag/3.3.0) - 2026-06-11

### Added

- Get list of variables scopes by calling the backend

### Fixed

- Variables page for questionnaire version when there are scopes

## [3.2.5](https://github.com/InseeFr/Pogues/releases/tag/3.2.4) - 2026-06-09

### Added

- Import codes list from a CSV file when creating or editing a codes list.

## [3.2.4](https://github.com/InseeFr/Pogues/releases/tag/3.2.4) - 2026-06-05

#### Added

- Display scope label in variables Page
- Default pending component (to replace by Skeleton)

### Changed

- Retrieve nomenclatures list from api instead of using a mock in front.

## [3.2.3](https://github.com/InseeFr/Pogues/releases/tag/3.2.3) - 2026-06-04

### Fixed

- Fix: generate max length 249 (instead of 1) for Unique choice question (even in table) & Multiple Choice Question

## [3.2.2](https://github.com/InseeFr/Pogues/releases/tag/3.2.2) - 2026-05-22

#### Added

- Default not found page

## [3.2.1](https://github.com/InseeFr/Pogues/releases/tag/3.2.1) - 2026-05-22

#### Added

- Added contact email for 403 error

## [3.2.0](https://github.com/InseeFr/Pogues/releases/tag/3.2.0) - 2026-05-21

#### Added

- Added error component to display user-friendy error messages

## [3.1.2](https://github.com/InseeFr/Pogues/releases/tag/3.1.2) - 2026-05-18

### Fixed

- fix regression cause in oidc (retrieve `roles`)

## [3.1.1](https://github.com/InseeFr/Pogues/releases/tag/3.1.1) - 2026-05-18

### Fixed

- oidc: remove `roles` from `idToken` shape validation, we can retrive roles from `accessToken` instead.

## [3.1.0](https://github.com/InseeFr/Pogues/releases/tag/3.1.0) - 2026-05-13

### Fixed

- Questionnaire loading no longer crash when a question uses a code list (or nomenclature) that does not exist anymore. It could happen when an existing question used a previous version of a nomenclature.
- nginx.conf: disable cache on remote-entry (to ensure keeping last legacy version)
- For unique choice questions (inside or outside a table) and multiple choice questions, the variable max length is now 249 instead of 1.

### Changed

- Updated nomenclatures:
  - `L_NATIONETR-1-1-0` -> `L_NATIONETR-1-1-1`
- the token was not retrieved correctly for duplicate, remove action & load metadata items (units, series & campaigns)

## [3.0.0](https://github.com/InseeFr/Pogues/releases/tag/3.0.0) - 2026-03-25

### Changed

- move code-source from root to `./legacy` folder
- Change build to have only one Docker image and version
- adapt configuration of loading _legacy_ scripts (mfe plugin)
