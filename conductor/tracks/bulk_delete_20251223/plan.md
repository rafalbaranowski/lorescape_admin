# Plan - Bulk Map Deletion

## Track ID: bulk_delete_20251223

This plan outlines the implementation of bulk map deletion, including multi-selection UI, range selection logic, and a confirmation workflow.

---

## Phase 1: Multi-Selection Foundation [checkpoint: c142d53]
*Goal: Implement the UI and state management for selecting multiple maps.*

- [x] Task: Write Tests for selection state logic in Dashboard (1b2e606)
- [x] Task: Add checkbox column and "Select All" functionality to MapTable (3d5f0c8)
- [x] Task: Implement basic selection state in Dashboard (toggle individual, toggle all) (eb1e64b)
- [x] Task: Conductor - User Manual Verification 'Phase 1: Multi-Selection Foundation' (Protocol in workflow.md)

## Phase 2: Advanced Selection (Shift+Click) [checkpoint: 2a2d869]
*Goal: Enable range selection for better user experience.*

- [x] Task: Write Tests for range selection logic (6032b33)
- [x] Task: Implement Shift+Click handler in MapTable to select ranges of maps (2cace9e)
- [x] Task: Conductor - User Manual Verification 'Phase 2: Advanced Selection (Shift+Click)' (Protocol in workflow.md)

## Phase 3: Action Bar & Selection UI Refinements [checkpoint: 717ad9f]
*Goal: Provide visual feedback and controls for the current selection.*

- [x] Task: Write Tests for FloatingActionBar component (ec8e2b4)
- [x] Task: Implement FloatingActionBar with "Delete Selected" and "Clear" buttons (61c38db)
- [x] Task: Integrate FloatingActionBar into Dashboard layout (4c8e499)
- [x] Task: Conductor - User Manual Verification 'Phase 3: Action Bar & Selection UI Refinements' (Protocol in workflow.md)

## Phase 4: Bulk Deletion Workflow [checkpoint: 73a4b8d]
*Goal: Implement the confirmation modal and the final deletion logic.*

- [x] Task: Write Tests for BulkDeleteModal (457c66c)
- [x] Task: Implement BulkDeleteModal listing selected maps (b4ca827)
- [x] Task: Implement bulk deletion API logic (iterative calls) and refresh handling (59207e8)
- [x] Task: Integrate BulkDeleteModal and final logic into Dashboard (bd2e346)
- [ ] Task: Conductor - User Manual Verification 'Phase 4: Bulk Deletion Workflow' (Protocol in workflow.md)
