# Tasks: 图表Y轴大于100高亮

**Branch**: `001-highlight-yaxis-red` | **Spec**: [specs/001-highlight-yaxis-red/spec.md](specs/001-highlight-yaxis-red/spec.md)
**Status**: Pending

## Phase 1: Setup
> **Goal**: Ensure environment is ready for development.

- [ ] T001 Verify project structure and dependencies in [apps/frontend/package.json](apps/frontend/package.json)

## Phase 2: Foundational
> **Goal**: Prepare utility functions and test structures.

- [ ] T002 [P] Create test file skeleton at [apps/frontend/tests/utils/chartOption.test.ts](apps/frontend/tests/utils/chartOption.test.ts)

## Phase 3: User Story 1 - Y轴高亮显示 (Priority: P1)
> **Goal**: Implement red highlighting for Y-axis labels > 100.
> **Independent Test**: Unit test `getChartOption` returns correct color callback; Manual verification with >100 data.

- [ ] T003 [US1] Implement test cases for Y-axis label color callback in [apps/frontend/tests/utils/chartOption.test.ts](apps/frontend/tests/utils/chartOption.test.ts)
- [ ] T004 [US1] Implement `getChartOption` function in [apps/frontend/src/utils/chartUtils.ts](apps/frontend/src/utils/chartUtils.ts) with Y-axis highlight logic
- [ ] T005 [US1] Update [apps/frontend/src/components/ChartDisplay.vue](apps/frontend/src/components/ChartDisplay.vue) to use `getChartOption` from utils

## Phase 4: Polish & Cross-Cutting
> **Goal**: Final verification and cleanup.

- [ ] T006 Run full test suite via [apps/frontend/package.json](apps/frontend/package.json)
- [ ] T007 Verify implementation with manual test using `test_data.csv`

## Dependencies
- US1 depends on T002 (Test Skeleton)

## Implementation Strategy
- Extract chart option generation logic to `chartUtils.ts` to enable unit testing (TDD).
- Use hardcoded threshold (100) and color (#F56C6C) as per spec.
- Verify using Vitest for logic and manual browser check for rendering.
