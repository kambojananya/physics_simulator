# Final Code Coverage Results

## Objective

Evaluate automated test effectiveness and improve
coverage through targeted additional test cases.

## Regression Testing

- Initial test cases: 153
- Additional coverage tests: 14
- Final test cases: 167
- Passed: 167
- Failed: 0

## LCOV Coverage Comparison

| Metric | Initial | Final |
|---|---:|---:|
| Line coverage | 96.0% | 100.0% |
| Function coverage | 96.0% | 96.0% |
| Branch coverage | 59.6% | 67.3% |
| Executed lines | 215/224 | 224/224 |
| Executed branches | 193/324 | 218/324 |

## Analysis

The additional coverage tests successfully
exercised all nine previously uncovered lines
and 25 additional recorded branch outcomes.

The additional tests targeted input validation,
exception handling, numerical overflow and
command-line interface behaviour.

No production implementation changes were
required to achieve full line coverage.

## Limitations

Full line coverage does not guarantee that all
possible execution paths or inputs have been tested.

Branch coverage includes compiler-generated
control flow and exception-related branches.

GCOVR and LCOV may count functions differently.
The original and adjusted coverage measurements
are retained separately for transparency.

The LCOV metadata mismatch workaround is
documented as a tooling limitation.

## Evidence

- [GCOVR metrics](coverage_metrics.txt)
- [Adjusted metrics](adjusted_coverage_metrics.txt)
- [LCOV summary](lcov_summary.txt)
- [Coverage improvement tests](coverage_testing.cpp)
- [Test execution results](test_results.txt)
- [Coverage improvement results](improvement_results.txt)
- [GCOVR HTML report](coverage.html)
- [LCOV HTML report](lcov_report/index.html)

## Final Adjusted GCOVR Metrics

```text
lines: 100.0% (224 out of 224)
functions: 100.0% (24 out of 24)
branches: 98.1% (209 out of 213)
```
