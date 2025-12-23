# Specification - Pagination & Items Per Page

## Track ID: pagination_20251223

## Overview
This feature introduces server-side pagination to the map list dashboard. Users will be able to navigate through pages of maps and select their preferred number of items per page (20, 50, 100). This ensures better performance and usability as the number of maps grows.

## User Stories
- **Performance**: As an administrator, I want to load only a subset of maps at a time so that the dashboard remains fast and responsive.
- **Navigation**: As an administrator, I want to move between pages of results to browse the full collection of maps.
- **Customization**: As an administrator, I want to control how many maps are displayed at once (20, 50, or 100) to suit my workflow.

## Functional Requirements
1.  **API Integration**:
    - Update the `loadData` function in `Dashboard` to pass `page` and `limit` query parameters to the `GET /maps` endpoint.
    - Handle the paginated response structure (which now includes metadata like `totalCount`, `totalPages`, etc., alongside the `data` array).
2.  **Pagination Controls**:
    - Add a pagination control bar at **both the top and bottom** of the map table.
    - Controls should include:
        - "Previous" and "Next" buttons (disabled when at start/end).
        - Page number indicators (e.g., "Page 1 of 5").
3.  **Items Per Page Selector**:
    - A dropdown menu located near the pagination controls.
    - Options: 20, 50, 100.
    - Default value: 20.
    - Changing this value should reset the view to Page 1.
4.  **State Management**:
    - Track `currentPage` (default 1) and `itemsPerPage` (default 20) in the `Dashboard` component state.
    - Trigger a data fetch whenever these values change.

## Acceptance Criteria
- [ ] The dashboard loads only 20 maps by default on initial load.
- [ ] Pagination controls appear at both the top and bottom of the list.
- [ ] Clicking "Next" loads the next set of maps.
- [ ] Clicking "Previous" loads the previous set of maps.
- [ ] "Previous" is disabled on Page 1; "Next" is disabled on the last page.
- [ ] Changing "Items per page" to 50 or 100 immediately reloads the list with the new limit and resets to Page 1.
- [ ] The "Select All" checkbox selects only the currently visible maps on the current page (consistent with standard bulk action behavior).
