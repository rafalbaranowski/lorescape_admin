# Specification - Rewrite Admin Panel as React Application

## Track ID: react_rewrite_20251223

## Overview
The goal of this track is to modernize the Lorescape Map Admin Panel by migrating it from a legacy single-file HTML/JS structure to a robust, type-safe React application built with TypeScript and the Bun runtime.

## User Stories
- **Secure Access**: As an administrator, I want to authenticate with a secret token so that I can access sensitive map management tools.
- **System Monitoring**: As an administrator, I want to see real-time statistics (total maps, total tiles, storage usage) to monitor the health of the map repository.
- **Map Discovery**: As an administrator, I want to search and browse through all maps in the system to find specific content.
- **Content Management**: As an administrator, I want to rename maps, download them for backup, share links, or delete them to maintain the repository.
- **Theme Preference**: As an administrator, I want to toggle between light and dark modes to work comfortably in different lighting conditions.

## Technical Requirements
- **Framework**: React (using Bun for development and bundling)
- **Language**: TypeScript (enforcing strict type safety)
- **Styling**: Maintain the original visual identity using the established CSS variables and Font Awesome icons.
- **API**: Integrate with the existing Heroku backend API (`https://lorescape-backend-api-rkbar-b3ee0646cdb7.herokuapp.com/api/admin`).
- **State Management**: React Hooks (useState, useEffect, useMemo) for local and global state (e.g., authentication token).
- **Responsiveness**: Ensure the application remains functional and visually appealing on screens up to 1400px wide and down to tablet resolutions.

## Functional Requirements
1. **Authentication Flow**:
    - Login screen with a secure token input (including visibility toggle).
    - Session-based storage of the admin token (localStorage/sessionStorage).
    - Automatic redirection or access gating based on token presence.
2. **Dashboard**:
    - Header with theme toggle and a link back to the Map Builder.
    - Stats bar displaying Total Maps, Total Tiles, and Storage Used (formated in KB/MB/GB).
    - Search bar to filter maps by name or ID.
    - Refresh button to manually trigger a data re-fetch.
3. **Map Table**:
    - Columns for Map Name, ID, Tile Count, Size, Creation Date, and Access Count.
    - Action buttons for each row: Edit (Rename), Download, Link (Share), and Delete (with confirmation).
4. **Modals & Toasts**:
    - Rename modal for updating map names.
    - Feedback system (toasts) for success/error/warning messages.
    - Confirmation dialog for deletions.

## Non-Functional Requirements
- **Test-Driven Development**: All core logic and components must have unit tests.
- **Code Coverage**: Minimum 80% coverage for new modules.
- **Accessibility**: Use semantic HTML and ensure contrast ratios meet basic standards.
- **Performance**: Minimize re-renders and optimize data processing for large map lists.
