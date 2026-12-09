# Final Code Coverage Results

## 1. Objective

Evaluate the effectiveness of the automated
regression suite and improve production code
coverage through targeted additional tests.

## 2. Regression Testing Results

| Metric | Result |
|---|---:|
| Initial regression tests | 153 |
| Additional coverage tests | 14 |
| Final registered tests | 167 |
| Passed | 167 |
| Failed | 0 |
| Pass rate | 100% |
| Recorded execution time | 0.92 seconds |

All 167 tests passed during the final local
coverage execution on December 8, 2026.

## 3. Standard GCOVR Coverage Comparison

| Metric | Baseline | Final | Change |
|---|---:|---:|---:|
| Line coverage | 96.0% | 100.0% | +4.0 pp |
| Function coverage | 100.0% | 100.0% | 0 pp |
| Branch coverage | 59.6% | 67.3% | +7.7 pp |
| Executed lines | 215/224 | 178/178 | Different source revision |
| Executed functions | 24/24 | 24/24 | Unchanged |
| Executed branches | 193/324 | 218/324 | +25 |

The standard GCOVR configuration excludes
branches identified as unreachable by the tool.

## 4. Adjusted GCOVR Coverage Comparison

| Metric | Baseline | Final | Change |
|---|---:|---:|---:|
| Line coverage | 96.0% | 100.0% | +4.0 pp |
| Function coverage | 100.0% | 100.0% | 0 pp |
| Adjusted branch coverage | 86.4% | 98.1% | +11.7 pp |
| Executed branches | 184/213 | 209/213 | +25 |

The adjusted configuration additionally uses:

    --exclude-throw-branches

Four recorded branch outcomes remain uncovered
under the adjusted reporting configuration.

Adjusted branch coverage must not be interpreted
as unfiltered branch coverage.

## 5. LCOV Coverage Comparison

| Metric | Baseline | Final |
|---|---:|---:|
| Line coverage | 96.0% | 100.0% |
| Function coverage | 96.0% | 96.0% |
| Branch coverage | 59.6% | 67.3% |
| Executed lines | 215/224 | 178/178 |
| Executed functions | 24/25 | 24/25 |
| Executed branches | 193/324 | 218/324 |

LCOV and GCOVR report different function counts.

Both measurements are retained for transparency.

## 6. Final Coverage by Source File

| File | Executed Lines | Line Coverage | Executed Branches |
|---|---:|---:|---:|
| Simulator.cpp | 81/81 | 100.0% | 75/92 |
| Integrator.cpp | 16/16 | 100.0% | 9/12 |
| Integrator.hpp | 1/1 | 100.0% | N/A |
| main.cpp | 80/80 | 100.0% | 134/220 |
| Total | 178/178 | 100.0% | 218/324 |

Simulator.hpp does not appear as a separate
executable coverage entry in the final reports.

## 7. Remaining Uncovered Branches

| File | Uncovered Recorded Branches |
|---|---:|
| Simulator.cpp | 17 |
| Integrator.cpp | 3 |
| main.cpp | 86 |
| Total | 106 |

The standard branch measurements include
compiler-generated and exception-related
control flow.

The adjusted configuration reports four
remaining uncovered branch outcomes.

Not every uncovered branch has been
individually classified as feasible,
infeasible or compiler-generated.

## 8. Coverage Target Evaluation

| Metric | Target | Standard GCOVR | Adjusted GCOVR | LCOV |
|---|---:|---:|---:|---:|
| Lines | 95% | 100% - Met | 100% - Met | 100% - Met |
| Functions | 100% | 100% - Met | 100% - Met | 96% - Not met |
| Branches | 85% | 67.3% - Not met | 98.1% - Met | 67.3% - Not met |

All targets are achieved under the adjusted
GCOVR reporting configuration.

The standard branch target and the LCOV
function target are not achieved.

## 9. Coverage Improvement Tests

Fourteen additional tests were introduced.

| Category | Tests |
|---|---|
| Drag validation | CV01-CV04 |
| Motion validation | CV05-CV07 |
| Integration parameter validation | CV08-CV10 |
| Numerical overflow | CV11 |
| CLI numeric parsing | CV12-CV13 |
| Default help behaviour | CV14 |

All fourteen targeted tests passed.

### CLI Improvement Scenarios

| ID | Input | Expected |
|---|---|---|
| CV12 | acceleration 10abc 100 0 | Invalid numeric input |
| CV13 | acceleration nan 100 0 | Invalid numeric input |
| CV14 | No arguments | Display application help |

CV14 uses an intentionally empty input file.

## 10. Analysis of Improvement

The additional tests exercise meaningful
validation, exception-handling, numerical
overflow and command-line behaviour.

The baseline and final reports were collected
at different source revisions.

The number of executable lines changed from
224 to 178 following source formatting and
documentation changes.

Therefore, the historical and current line
counts must not be directly subtracted to
measure newly covered statements.

The recorded branch denominators remain
unchanged in their respective configurations.

Both standard and adjusted branch reports
record 25 more covered branch outcomes
than their corresponding baseline reports.

## 11. Tooling Limitations

LCOV capture uses the compatibility option:

    --ignore-errors mismatch

LCOV extraction uses:

    --ignore-errors unused

The final execution reports an unused
extraction pattern for Simulator.hpp.

The coverage generation process nevertheless
completed successfully.

These compatibility options and warnings
are retained as documented tooling limitations.

## 12. Reproduction

From the repository root:

    docker run --rm \
        --user "$(id -u):$(id -g)" \
        -v "$(pwd):/project" \
        seng4110:projectf \
        bash testing/coverage/run_coverage.sh

The automated script generates standard GCOVR,
adjusted GCOVR and LCOV coverage reports.

## 13. Baseline Evidence

- [Baseline GCOVR](baseline/coverage_metrics.txt)
- [Baseline adjusted GCOVR](baseline/adjusted_coverage_metrics.txt)
- [Baseline LCOV](baseline/lcov_summary.txt)

## 14. Final Evidence

- [Standard GCOVR metrics](coverage_metrics.txt)
- [Adjusted GCOVR metrics](adjusted_coverage_metrics.txt)
- [LCOV summary](lcov_summary.txt)
- [GCOVR HTML report](coverage.html)
- [LCOV HTML report](lcov_report/index.html)
- [Coverage improvement implementation](coverage_testing.cpp)
- [Regression execution report](test_results.txt)
- [Coverage improvement report](improvement_results.txt)
- [Coverage automation](run_coverage.sh)

## 15. Conclusion

The final regression suite contains 167 tests,
all of which passed during the recorded run.

Production line coverage reached 100 percent.

Standard branch coverage reached 67.3 percent,
while adjusted branch coverage reached
98.1 percent.

The results demonstrate improved test coverage
and successful execution of the selected
functional and structural testing objectives.

High code coverage does not prove the absence
of defects or exhaustive testing of every
possible program execution.
