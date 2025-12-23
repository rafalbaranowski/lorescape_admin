# Plan - Pagination & Items Per Page

## Track ID: pagination_20251223

This plan outlines the implementation of server-side pagination for the map dashboard, including UI controls at the top and bottom of the list and an items-per-page selector.

---

## Phase 1: API Integration & State Management [checkpoint: 1a1f4d8]
*Goal: Update data fetching logic to support paginated requests and manage pagination state.*

- [x] Task: Write Tests for pagination query parameter logic in `apiFetch` and `Dashboard` (281cb7d)
- [x] Task: Update `Dashboard` state to include `currentPage` and `itemsPerPage` (e7b0fbe)
- [x] Task: Modify `loadData` in `Dashboard` to pass `page` and `limit` to the API (b679a5d)
- [x] Task: Update `Dashboard` to handle paginated response structure (data + metadata) (b679a5d)
- [ ] Task: Conductor - User Manual Verification 'Phase 1: API Integration & State Management' (Protocol in workflow.md)

## Phase 2: Pagination UI Components [checkpoint: 7ce7e0c]
*Goal: Create the reusable pagination control component.*

- [x] Task: Write Tests for `PaginationControls` component (50cde56)
- [x] Task: Implement `PaginationControls` component (Prev/Next buttons, page indicator) (ddcf49e)
- [x] Task: Add styles for pagination controls to match project guidelines (ddcf49e)
- [ ] Task: Conductor - User Manual Verification 'Phase 2: Pagination UI Components' (Protocol in workflow.md)

## Phase 3: Items Per Page Selector [checkpoint: 889e8d0]
*Goal: Implement the dropdown to select maps per page.*

- [x] Task: Write Tests for `PageLimitSelector` component (1c3b933)
- [x] Task: Implement `PageLimitSelector` dropdown (options: 20, 50, 100) (c64d3e9)
- [ ] Task: Integrate `PageLimitSelector` into the dashboard layout
- [ ] Task: Conductor - User Manual Verification 'Phase 3: Items Per Page Selector' (Protocol in workflow.md)

## Phase 4: Integration & Layout Refinement [checkpoint: 36c1b39]
*Goal: Finalize the dashboard layout with controls at top and bottom.*

- [x] Task: Integrate `PaginationControls` above and below the `MapTable` (1a40f65)
- [x] Task: Ensure "Select All" logic remains scoped to the current visible page (1a40f65)
- [x] Task: Refine responsive layout for pagination controls on smaller screens (1a40f65)
- [ ] Task: Conductor - User Manual Verification 'Phase 4: Integration & Layout Refinement' (Protocol in workflow.md)
