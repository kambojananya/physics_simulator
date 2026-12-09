# Code Coverage Analysis

## 1. Introduction

Code coverage analysis measures which parts of
the production source code are exercised during
automated testing.

Coverage measurements help identify untested
statements, functions and recorded branch outcomes.

Coverage analysis complements functional testing
but does not independently establish correctness.

## 2. Objectives

- Measure production source-code coverage.
- Establish an initial coverage baseline.
- Identify meaningful uncovered behaviour.
- Design targeted coverage improvement tests.
- Execute the complete regression suite.
- Compare initial and improved coverage.
- Generate reproducible numerical and HTML reports.

## 3. Coverage Tools

| Tool | Responsibility |
|---|---|
| GCC | Compile instrumented production code |
| GCOV | Collect source-level execution information |
| GCOVR | Produce coverage summaries and HTML reports |
| LCOV | Collect and organize coverage information |
| GENHTML | Generate detailed HTML coverage reports |
| CMake | Configure and build the coverage environment |
| CTest | Execute registered automated tests |
| Docker | Provide a consistent execution environment |

## 4. Coverage Scope

The coverage analysis targets production files:

- Simulator.cpp
- Simulator.hpp
- Integrator.cpp
- Integrator.hpp
- main.cpp

Test implementations and third-party libraries
are excluded from the reported production scope.

A file without instrumented executable lines
may not appear in every coverage report.

## 5. Assumptions and Constraints

| ID | Assumption or Constraint |
|---|---|
| A01 | Coverage instrumentation uses the GCC toolchain. |
| A02 | Coverage is measured using a separate Debug build. |
| A03 | The production source files define the reporting scope. |
| A04 | Previous execution counters are reset before testing. |
| A05 | The complete registered regression suite is executed. |
| A06 | Expected application-error scenarios may pass their tests. |
| A07 | Different tools may count executable lines and functions differently. |
| A08 | Compiler-generated branches may influence branch coverage. |
| A09 | Adjusted metrics use additional documented exclusions. |
| A10 | High coverage does not establish exhaustive correctness. |
| A11 | Source formatting changes may affect executable line counts. |

## 6. Coverage Metrics

### 6.1 Line Coverage

Line coverage measures the proportion of executable
source-code lines exercised during testing.

    Line coverage =
        Executed lines / Total executable lines * 100

Line coverage is distinct from statement coverage
because a source line can contain multiple statements.

### 6.2 Function Coverage

Function coverage measures the proportion of
recorded functions invoked during testing.

    Function coverage =
        Executed functions / Total recorded functions * 100

Different tools may count generated functions,
inline functions and other compiler-associated
functions differently.

### 6.3 Branch Coverage

Branch coverage measures the proportion of recorded
branch outcomes exercised during testing.

    Branch coverage =
        Executed branches / Total recorded branches * 100

Recorded branches may include exception handling
and compiler-generated control flow.

### 6.4 Path Coverage

Path coverage examines complete execution paths.

Full line or branch coverage does not imply
exhaustive execution-path coverage.

Path Testing is documented separately.

## 7. Coverage Quality Targets

| Metric | Target |
|---|---:|
| Line coverage | At least 95 percent |
| Function coverage | 100 percent |
| Branch coverage | At least 85 percent |

These targets are project quality objectives.

Target achievement is evaluated separately for
each reporting configuration.

Adjusted coverage results are not presented
as unadjusted branch coverage.

## 8. Coverage Testing Architecture

![Coverage workflow](../../docs/images/coverage_workflow.png)

- [Graphviz source](../../docs/images/coverage_workflow.dot)

Coverage instrumentation is enabled through
the CMake ENABLE_COVERAGE option.

The coverage build is separated from the
ordinary development build.

## 9. Coverage Methodology

1. Configure a coverage-enabled Debug build.
2. Compile the production code and tests.
3. Remove previous GCDA execution counters.
4. Execute the complete regression suite.
5. Generate standard GCOVR reports.
6. Generate adjusted GCOVR reports.
7. Capture and filter LCOV coverage information.
8. Generate detailed HTML reports.
9. Examine meaningful uncovered behaviour.
10. Design targeted additional tests.
11. Repeat the measurement.

## 10. Initial Regression Baseline

Before the coverage improvement tests were added,
the regression suite contained 153 cases.

The initial coverage reports are retained in
the baseline directory.

The initial regression count consists of:

| Testing Category | Cases |
|---|---:|
| Initial unit testing | 11 |
| Black-box testing | 62 |
| White-box testing | 25 |
| Integration testing | 10 |
| System testing | 16 |
| Object-oriented testing | 29 |
| Total | 153 |

## 11. Initial Unit Tests

The root test.cpp file verifies fundamental
Cannonball and Simulator functionality.

| Local ID | Test | Expected Behaviour |
|---|---|---|
| UT01 | ValidMass | Mass equals 10 |
| UT02 | ValidRadius | Radius equals 0.10 |
| UT03 | CalculateArea | Area approximately 0.0314159265 |
| UT04 | InvalidMass | Invalid argument exception |
| UT05 | InvalidRadius | Invalid argument exception |
| UT06 | GravityOnly | Acceleration equals -9.81 |
| UT07 | AppliedForce | Acceleration approximately 0.19 |
| UT08 | AppliedForceAndDrag | Acceleration approximately -0.31 |
| UT09 | ZeroVelocity | Zero drag |
| UT10 | PositiveVelocity | Negative drag |
| UT11 | NegativeVelocity | Positive drag |

The UT identifiers are documentation identifiers,
not the registered Google Test names.

The initial tests provide fundamental regression
coverage before considering the more specialized
testing techniques.

- [Initial unit test implementation](../../test.cpp)

## 12. Coverage Improvement Strategy

Additional tests were selected to exercise
meaningful validation and exception-handling
behaviour that was not adequately exercised
by the initial suite.

The improvement suite contains:

- Eleven Google Test unit cases.
- Three command-line system cases.

Total additional cases: 14.

## 13. Coverage Improvement Test Cases

| ID | Target | Selected Input | Expected Behaviour |
|---|---|---|---|
| CV01 | Drag coefficient | 1.5 | Invalid argument |
| CV02 | Fluid density | 0 | Invalid argument |
| CV03 | Fluid density | Positive infinity | Invalid argument |
| CV04 | Drag velocity | 101 | Invalid argument |
| CV05 | Motion position | NaN | Invalid argument |
| CV06 | Motion time step | Positive infinity | Invalid argument |
| CV07 | Motion time step | 1.1 | Invalid argument |
| CV08 | Integration velocity | Positive infinity | Invalid argument |
| CV09 | Integration acceleration | Positive infinity | Invalid argument |
| CV10 | Integration quadratic coefficient | NaN | Invalid argument |
| CV11 | Numerical displacement | Maximum finite double velocity | Overflow exception |
| CV12 | CLI numeric parsing | acceleration 10abc 100 0 | Error and exit 1 |
| CV13 | CLI numeric parsing | acceleration nan 100 0 | Error and exit 1 |
| CV14 | CLI help behaviour | No arguments | Help text and exit 0 |

The precise CLI arguments are stored in the
external input files.

## 14. Coverage Improvement Traceability

| Component | Targeted Behaviour | Tests |
|---|---|---|
| calculateDrag | Invalid coefficient, density and velocity | CV01-CV04 |
| calculateMotionStep | Invalid position and time step | CV05-CV07 |
| integrateVelocity | Non-finite velocity parameters | CV08-CV10 |
| integrateVelocity | Non-finite displacement | CV11 |
| CLI numeric parser | Invalid numeric input | CV12-CV13 |
| CLI help processing | Successful help output | CV14 |

The mapping identifies the intended behaviour
of each targeted test.

It is not an independently measured per-test
branch coverage report.

## 15. Numerical Overflow Testing

CV11 provides a finite initial velocity equal
to the maximum representable double value.

The duration is 100 seconds.

The mathematical displacement for constant
velocity is:

    displacement = velocity * duration

The result exceeds the representable finite
double range.

Simulator::integrateVelocity checks whether
the calculated displacement is finite.

Expected exception:

    std::overflow_error

The test verifies controlled rejection of
the non-finite numerical result.

## 16. Test Oracle

The coverage improvement suite uses:

- Expected invalid argument exceptions.
- Expected numerical overflow exceptions.
- Expected command-line error messages.
- Expected help output.
- Expected process exit statuses.

The tests verify behaviour in addition
to exercising previously uncovered code.

## 17. Coverage Reporting Configurations

### 17.1 Standard GCOVR Report

The standard GCOVR configuration filters the
selected production source files and excludes
branches identified as unreachable by the tool.

### 17.2 Adjusted GCOVR Report

The adjusted GCOVR configuration additionally
uses exclude-throw-branches.

The resulting branch denominator may differ
from the standard coverage configuration.

The adjusted report is retained separately.

### 17.3 LCOV Report

LCOV captures coverage information from the
production library and application targets.

Only the selected production source files
are extracted for the final report.

GENHTML generates the detailed HTML report.

The LCOV report uses its own recorded line,
function and branch counts.

## 18. Coverage Tooling Limitations

The LCOV capture command uses a documented
metadata mismatch workaround:

    --ignore-errors mismatch

The extraction command uses:

    --ignore-errors unused

The unused-pattern handling accommodates source
files that may not contain recorded executable
coverage data.

These options are tooling compatibility measures.

They do not establish that every reported
coverage record is independently verified.

GCOVR and LCOV measurements are retained
separately for comparison and transparency.

## 19. Final Regression Suite

| Testing Category | Registered Cases |
|---|---:|
| Initial unit testing | 11 |
| Boundary value testing | 19 |
| Equivalence class testing | 27 |
| Decision table testing | 4 |
| Special case testing | 12 |
| Path testing | 8 |
| Data-flow testing | 8 |
| Slice testing | 9 |
| Integration testing | 10 |
| System testing | 16 |
| OOP unit testing | 15 |
| OOP integration testing | 8 |
| OOP system testing | 6 |
| Coverage improvement unit testing | 11 |
| Coverage improvement system testing | 3 |
| Total | 167 |

The package verification checks are separate
from these 167 registered regression tests.

## 20. Test Implementation

- [Coverage improvement unit tests](coverage_testing.cpp)
- [CMake registration](CMakeLists.txt)
- [Coverage automation](run_coverage.sh)
- [Shared system driver](../system/system_test.cmake)

The coverage-specific cases use the coverage
CTest label.

## 21. Execution

Execute the targeted coverage improvement tests:

    ctest --test-dir build -L "^coverage$" --output-on-failure

Execute complete coverage analysis from the
repository root using Docker:

    docker run --rm \
        --user "$(id -u):$(id -g)" \
        -v "$(pwd):/project" \
        seng4110:projectf \
        bash testing/coverage/run_coverage.sh

## 22. Baseline Evidence

- [Baseline GCOVR metrics](baseline/coverage_metrics.txt)
- [Baseline adjusted metrics](baseline/adjusted_coverage_metrics.txt)
- [Baseline coverage summary](baseline/coverage_summary.txt)
- [Baseline LCOV summary](baseline/lcov_summary.txt)

## 23. Latest Coverage Evidence

- [Final results analysis](final_results.md)
- [Standard GCOVR metrics](coverage_metrics.txt)
- [Adjusted GCOVR metrics](adjusted_coverage_metrics.txt)
- [GCOVR coverage summary](coverage_summary.txt)
- [GCOVR HTML report](coverage.html)
- [LCOV summary](lcov_summary.txt)
- [LCOV HTML report](lcov_report/index.html)
- [Full regression results](test_results.txt)
- [Targeted improvement results](improvement_results.txt)

## 24. Coverage Interpretation

Coverage improvement is evaluated using
comparable reporting configurations.

A change in source formatting may alter the
number of recorded executable source lines.

Historical and current counts must therefore
be distinguished when source revisions differ.

Function-count differences between GCOVR and
LCOV are reported rather than concealed.

Adjusted branch results must be interpreted
according to their additional exclusions.

## 25. Limitations

- Full line coverage does not imply full branch coverage.
- Full branch coverage does not imply full path coverage.
- High coverage does not prove absence of defects.
- Compiler-generated branches influence measurements.
- Different tools may report different denominators.
- Adjusted coverage is not directly equivalent to raw coverage.
- Coverage percentages do not measure assertion quality.
- Individual test contributions are not independently traced.
- Uncovered behaviour may include defensive code and exceptions.

Coverage analysis is used together with systematic
functional and structural testing techniques.

## 26. Reference

Paul C. Jorgensen, Software Testing: A Craftsman's
Approach, Fourth Edition, CRC Press, 2013.
Structural Testing and Coverage Analysis.
