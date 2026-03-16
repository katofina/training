# Tasks: Drag and Drop Exercises

**Input**: Design documents from `/specs/drag-drop/`
**Prerequisites**: plan.md, spec.md, research.md (optional), data-model.md (none), contracts/ (none)

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [ ] T001 Initialize React app via Vite (or verify existing setup)
- [ ] T002 Install drag-and-drop library and testing tools (`react-beautiful-dnd` or `@dnd-kit/core`, jest, RTL, cypress)
- [ ] T003 [P] Configure TypeScript or JavaScript settings, linting, and formatting
- [ ] T004 [P] Create basic folder structure under `src/components/DragList` and `src/tests`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [ ] T005 Setup global state or context for drag operations (`src/hooks/useDragState.ts`)
- [ ] T006 [P] Add utility functions for generating sample lists and containers
- [ ] T007 Configure jest and RTL with basic test environment
- [ ] T008 Configure Cypress with initial spec file for drag tests

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Basic item reordering (Priority: P1) 🎯 MVP

**Goal**: Reorder items within a list using drag & drop

**Independent Test**: Simple list component updates order on drag

### Tests for User Story 1 (OPTIONAL - only if tests requested) ⚠️

- [ ] T009 [P] [US1] Unit test for `DragList` component reordering logic in `src/tests/unit/DragList.test.tsx`
- [ ] T010 [P] [US1] Integration test with RTL verifying DOM updates
- [ ] T011 [P] [US1] Cypress e2e test dragging an item within a list

### Implementation for User Story 1

- [ ] T012 [P] [US1] Create `DragList` component skeleton in `src/components/DragList/index.tsx`
- [ ] T013 [P] [US1] Implement `DragItem` subcomponent in `src/components/DragList/DragItem.tsx`
- [ ] T014 [US1] Add state handling using `useDragState` hook
- [ ] T015 [US1] Apply visual feedback styles in `src/components/DragList/styles.css`
- [ ] T016 [US1] Wire drag library callbacks for start/update/end

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently

---

## Phase 4: User Story 2 - Drag between containers (Priority: P2)

**Goal**: Move items across two lists

**Independent Test**: Cross-container moves update both lists

### Tests for User Story 2 (OPTIONAL - only if tests requested) ⚠️

- [ ] T017 [P] [US2] Unit test verifying `moveItemBetweenContainers` utility
- [ ] T018 [P] [US2] RTL integration test with two lists
- [ ] T019 [P] [US2] Cypress e2e test dragging item from one list to another

### Implementation for User Story 2

- [ ] T020 [P] [US2] Extend `DragList` or create `Container` component to host multiple lists
- [ ] T021 [US2] Implement logic for removing from source and inserting to target
- [ ] T022 [US2] Add disabled container support and rejection handling

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently

---

## Phase 5: User Story 3 - Touch and keyboard accessibility (Priority: P3)

**Goal**: Ensure drag works with touch and keyboard

**Independent Test**: Touch gestures and keyboard controls function

### Tests for User Story 3 (OPTIONAL - only if tests requested) ⚠️

- [ ] T023 [P] [US3] Unit test for keyboard APIs (move via arrow keys)
- [ ] T024 [P] [US3] RTL test simulating key events and touch events
- [ ] T025 [P] [US3] Cypress e2e test on mobile viewport and keyboard

### Implementation for User Story 3

- [ ] T026 [P] [US3] Add keyboard handlers to `DragList` and `DragItem`
- [ ] T027 [US3] Add touch gesture support (long press) using library utilities
- [ ] T028 [US3] Ensure focus styles and ARIA attributes for accessibility

**Checkpoint**: All user stories should now be independently functional

---

## Phase N: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [ ] T029 [P] Documentation updates in docs/ or README
- [ ] T030 Code cleanup and refactoring
- [ ] T031 Performance optimization across all stories
- [ ] T032 [P] Additional unit tests for edge cases
- [ ] T033 Security hardening (e.g., sanitize item content)
- [ ] T034 Run quickstart.md validation

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3+)**: All depend on Foundational phase completion
  - User stories can then proceed in parallel (if staffed)
  - Or sequentially in priority order (P1 → P2 → P3)
- **Polish (Final Phase)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 2 (P2)**: Can start after Foundational (Phase 2) - May integrate with US1 but should be independently testable
- **User Story 3 (P3)**: Can start after Foundational (Phase 2) - May integrate with US1/US2 but should be independently testable

### Within Each User Story

- Tests (if included) MUST be written and FAIL before implementation
- Models before services
- Services before endpoints
- Core implementation before integration
- Story complete before moving to next priority

### Parallel Opportunities

- All Setup tasks marked [P] can run in parallel
- All Foundational tasks marked [P] can run in parallel (within Phase 2)
- Once Foundational phase completes, all user stories can start in parallel (if team capacity allows)
- All tests for a user story marked [P] can run in parallel
- Models within a story marked [P] can run in parallel
- Different user stories can be worked on in parallel by different team members

---

## Parallel Example: User Story 1

```bash
