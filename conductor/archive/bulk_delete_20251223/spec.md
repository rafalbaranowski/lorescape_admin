# Specification - Bulk Map Deletion

## Track ID: bulk_delete_20251223

## Overview
This feature enables administrators to perform bulk deletion of maps from the Lorescape repository. Users will be able to select multiple maps via checkboxes, including range selection using the Shift key, and delete all selected items in a single operation after confirming via a summary modal.

## User Stories
- **Efficiency**: As an administrator, I want to select multiple maps at once so that I can clean up the repository faster.
- **Precision**: As an administrator, I want to see a summary of what I am about to delete so that I don't accidentally remove important maps.
- **Ease of Use**: As an administrator, I want to use the Shift key to select a range of maps to save time clicking individual checkboxes.

## Functional Requirements
1.  **Multi-Selection UI**:
    - Add a checkbox column to the far left of the `MapTable`.
    - Add a "Select All" checkbox in the table header.
    - Implement Shift+Click logic to allow range selection between two checkboxes.
2.  **Selection State Management**:
    - Track selected map IDs in the `Dashboard` state.
    - Clear selection when the list is refreshed or the user logs out.
3.  **Floating Action Bar**:
    - A sticky bar at the bottom of the screen that appears only when 1 or more maps are selected.
    - Displays the count of selected items (e.g., "12 items selected").
    - Contains a "Delete Selected" button (danger style) and a "Clear Selection" button.
4.  **Bulk Delete Confirmation Modal**:
    - Triggered by the "Delete Selected" button.
    - Displays a list of the names/IDs of the maps slated for deletion.
    - Requires a final click on a "Confirm Delete" button to execute the API calls.
5.  **API Execution**:
    - Iterate through the selected map IDs and call the `DELETE /maps/:id` endpoint for each.
    - Show a progress indicator or individual success/fail feedback if feasible.
    - Refresh the map list upon completion.

## Acceptance Criteria
- [ ] Users can select individual maps using checkboxes.
- [ ] Users can select a range of maps using Shift + Click.
- [ ] A floating bar appears at the bottom with the correct selection count.
- [ ] Clicking "Delete Selected" opens a modal listing all selected maps.
- [ ] Confirming deletion removes all selected maps from the backend and updates the UI.
- [ ] A success toast appears after the operation completes.
