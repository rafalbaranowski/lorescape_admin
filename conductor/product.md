# Product Guide - Lorescape Map Admin

## Initial Concept
I want use typescript, bun to rewrite @admin.html and make small react app

## Target Users
- **Internal Lorescape Administrators**: Personnel responsible for managing the Lorescape ecosystem, ensuring data integrity, and providing support for map-related issues.

## Product Goals
- **Administrative Map Control**: Provide a robust interface for administrators to perform critical actions on user-generated maps, such as renaming for clarity or deleting inappropriate content.
- **Modernized Architecture**: Transition from a single-file legacy HTML structure to a modern React and TypeScript application to ensure better scalability and easier maintenance.

## Key Features
- **Secure Authentication**: Implementation of a token-based authentication system to ensure only authorized administrators can access sensitive map data and controls.
- **Map Management Suite**:
    - **Renaming**: Update map metadata directly from the dashboard.
    - **Deletion**: Remove maps from the system with confirmation safeguards.
    - **Bulk Deletion**: Select multiple maps via checkboxes (including Shift+Click range selection) and delete them in a single operation.
    - **Paginated Discovery**: Efficiently browse large map collections with server-side pagination and customizable items-per-page (20, 50, 100).
    - **Download**: Export map data (LSM format) for inspection or backup.
    - **Sharing**: Generate shareable links for maps to facilitate collaboration or troubleshooting.
