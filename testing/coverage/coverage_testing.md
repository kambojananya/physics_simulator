# Code Coverage Analysis

## Objective

Measure the effectiveness of the automated
test suites by determining which production
source-code statements, functions and branches
are exercised during execution.

## Coverage Tools

| Tool | Purpose |
|---|---|
| GCC | Coverage instrumentation |
| GCOV | Collect source-code execution counts |
| GCOVR | Generate numerical and HTML reports |
| LCOV | Collect and organize coverage data |
| GENHTML | Generate interactive HTML reports |
| CTest | Execute automated test suites |
| Docker | Provide reproducible execution |

## Coverage Metrics

Line coverage measures the proportion of
executable source-code lines exercised.

Function coverage measures the proportion
of functions executed during testing.

Branch coverage measures the proportion
of recorded decision outcomes exercised.

## Coverage Scope

Production files:

- Simulator.cpp
- Simulator.hpp
- Integrator.cpp
- Integrator.hpp
- main.cpp

Test implementations and third-party
libraries are excluded from the reports.

## Proposed Coverage Targets

| Metric | Target |
|---|---:|
| Line coverage | 95% or higher |
| Function coverage | 100% |
| Branch coverage | 85% or higher |

These are project quality objectives.

## Methodology

1. Enable GCC coverage instrumentation.
2. Configure a separate coverage build.
3. Compile the simulator and test suites.
4. Reset previous execution counters.
5. Execute all automated tests.
6. Collect coverage data.
7. Generate numerical and HTML reports.
8. Identify meaningful untested behaviour.
9. Add targeted tests when necessary.
10. Repeat coverage analysis.

## Execution

From the project root:

    docker run --rm \
        --user "$(id -u):$(id -g)" \
        -v "$(pwd):/project" \
        seng4110:projectf \
        bash testing/coverage/run_coverage.sh

## Results

- [Coverage summary](coverage_summary.txt)
- [Coverage metrics](coverage_metrics.txt)
- [GCOVR HTML report](coverage.html)
- [LCOV summary](lcov_summary.txt)
- [LCOV HTML report](lcov_report/index.html)
- [Automated test results](test_results.txt)

## Limitations

High coverage does not prove that the software
is defect-free or that all possible inputs
have been tested.

Branch coverage can include compiler-generated
branches associated with exception handling
and other C++ implementation details.
