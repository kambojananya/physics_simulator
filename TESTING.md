

## Black-Box Testing

### Function Under Test

Simulator::calculateAcceleration(mass, force, drag)

### Requirements

The acceleration function calculates:

a = (force + drag) / mass - 9.81

| Input | Minimum | Maximum |
|---|---:|---:|
| Mass (kg) | 5 | 50 |
| Force (N) | 0 | 1000 |
| Drag (N) | -100 | 100 |

All inputs must be finite.

Invalid inputs must throw std::invalid_argument.

### Selected Testing Techniques

| Technique | Valid | Invalid | Total |
|---|---:|---:|---:|
| Robust BVT | 13 | 6 | 19 |
| Strong Robust ECT | 1 | 26 | 27 |
| Reduced Decision Table | 1 | 3 | 4 |
| Special Case Testing | 1 | 11 | 12 |
| Total | 16 | 46 | 62 |

### Justification

Robust Boundary Value Testing was selected to
verify valid and invalid boundary values under
the single-fault assumption.

Strong Robust Equivalence Class Testing was
selected to verify combinations of valid and
invalid equivalence classes under the
multiple-fault assumption.

Reduced Decision Table Testing verifies all
four reduced input-validation rules.

Special Case Testing verifies non-finite and
fractional numerical inputs.

These techniques complement one another while
avoiding unnecessary exhaustive combinations.

### Detailed Test Plans

- [Boundary Value Testing](testing/black_box/boundary_value.md)
- [Equivalence Class Testing](testing/black_box/equivalence_class.md)
- [Decision Table Testing](testing/black_box/decision_table.md)
- [Special Case Testing](testing/black_box/special_cases.md)

### Test Environment

- C++17
- Google Test
- CMake
- Docker
- Ubuntu 24.04

### Test Execution

Inside the Docker development environment:

    cmake -S . -B build
    cmake --build build -j
    ctest --test-dir build --output-on-failure

### Execution Results

- [Robust BVT results](testing/black_box/bvt_results.txt)
- [Strong Robust ECT results](testing/black_box/ect_results.txt)
- [Decision Table results](testing/black_box/decision_table_results.txt)
- [Special Case results](testing/black_box/special_results.txt)
- [Consolidated results](testing/black_box/test_results.txt)

## White-Box Testing

### Function Under Test

Simulator::simulateLanding(height, velocity)

The landing simulation was selected because
it contains input validation, conditional
statements, iterative computations, variable
redefinitions and multiple return paths.

### Testing Techniques

| Technique | Selected Approach | Cases |
|---|---|---:|
| Path Testing | Basis Path Testing | 8 |
| Dataflow Testing | All-uses objective | 8 |
| Slice Testing | Static Backward Slicing | 9 |
| Total | | 25 |

### Path Testing

The function-level cyclomatic complexity is 6.

Six basis paths and two supplementary
scenarios are tested.

### Dataflow Testing

Definition-use associations, computational
uses, predicate uses and loop-carried
definitions are analyzed and tested.

### Slice Testing

Static backward slices are identified for
landing time, final velocity and step count.

### Detailed Test Plans

- [Path Testing](testing/white_box/path_testing.md)
- [Dataflow Testing](testing/white_box/dataflow_testing.md)
- [Slice Testing](testing/white_box/slice_testing.md)

### Test Execution

Inside Docker:

    ctest --test-dir build -L "^(path|dataflow|slice)$" --output-on-failure

### Test Results

- [Path results](testing/white_box/path_results.txt)
- [Dataflow results](testing/white_box/dataflow_results.txt)
- [Slice results](testing/white_box/slice_results.txt)
- [Consolidated results](testing/white_box/test_results.txt)

## Code Coverage

Code coverage is measured using GCC, GCOVR
and LCOV in the Docker development environment.

Coverage instrumentation is enabled through
the optional CMake ENABLE_COVERAGE setting.

The coverage analysis includes production
simulator, integration algorithm and
command-line interface source files.

### Coverage Metrics

- Line coverage.
- Function coverage.
- Branch coverage.

### Documentation

[Code Coverage Analysis](testing/coverage/coverage_testing.md)

### Results

- [Coverage summary](testing/coverage/coverage_summary.txt)
- [Coverage metrics](testing/coverage/coverage_metrics.txt)
- [LCOV HTML report](testing/coverage/lcov_report/index.html)

## Final Coverage Improvement Results

An additional 14 targeted tests were implemented
after analyzing the initial coverage reports.

The complete regression suite contains 167
successfully executed automated tests.

| LCOV Metric | Final Result |
|---|---:|
| Line coverage | 100.0% |
| Function coverage | 96.0% |
| Branch coverage | 67.3% |

All previously uncovered production source-code
lines were exercised successfully.

### Coverage Evidence

- [Final Results](testing/coverage/final_results.md)
- [Coverage Summary](testing/coverage/coverage_summary.txt)
- [Adjusted Metrics](testing/coverage/adjusted_coverage_metrics.txt)
- [LCOV Report](testing/coverage/lcov_report/index.html)

## Linting and Static Analysis

Automated source-code quality verification
is performed using CPPLINT, clang-format
and clang-tidy.

Regression testing is performed following
source-code formatting and quality improvements.

The project-specific configuration exceptions
and static analysis limitations are documented.

### Evidence

- [Linting documentation](testing/lint/lint_testing.md)
- [CPPLINT results](testing/lint/cpplint_final.txt)
- [Clang-format results](testing/lint/clang_format_results.txt)
- [Clang-tidy results](testing/lint/clang_tidy_final.txt)
- [Regression results](testing/lint/regression_results.txt)

## Dependency Verification

The development environment is verified before
executing the automated test suites.

Dependency verification checks required tools,
package installation status and installed versions.

A separate clean build is used to validate
compilation and regression testing independently
of existing build artifacts.

### Evidence

- [Dependency Management](testing/dependency/dependency_management.md)
- [Dependency Verification](testing/dependency/dependency_results.txt)
- [Installed Versions](testing/dependency/dependency_versions.txt)
- [Regression Results](testing/dependency/regression_results.txt)

## Automated Documentation

Doxygen and Graphviz are used to generate
source-code documentation, UML diagrams
and applicable function dependency graphs.

Testing documentation includes test objectives,
test cases, expected results, implementation
references and actual execution evidence.

### Documentation Resources

- [Documentation Guide](docs/documentation.md)
- [UML Class Diagram](docs/images/class_diagram.svg)
- [Testing Architecture](docs/images/testing_architecture.svg)
- [Generated Website](docs/generated/html/index.html)

## Use Case-Based Testing and Traceability

Extended use case specifications describe
preconditions, postconditions, main success
scenarios, alternative flows and exception flows.

The requirements traceability matrix connects
functional requirements and use cases with
the implemented automated testing suites.

- [Extended Use Cases](docs/use_cases.md)
- [Use Case Diagram](docs/images/use_case_diagram.svg)
- [Requirements Traceability Matrix](docs/traceability_matrix.md)

## Software Package Verification

Software distribution is verified through
10 additional package-level test cases.

These tests examine installation, executable
behaviour, error handling, documentation,
uninstallation, archive extraction and
checksum integrity.

The package verification checks are separate
from the 167 automated CTest regression cases.

### Evidence

- [Packaging Documentation](packaging/packaging.md)
- [Package Inspection](packaging/reports/package_inspection.txt)
- [Installation Results](packaging/reports/installation_results.txt)
- [Regression Results](packaging/reports/regression_results.txt)

## Continuous Integration and Continuous Delivery

The GitLab CI/CD pipeline automatically verifies
compilation, regression testing, coding standards,
static analysis, coverage and documentation.

Successful builds proceed to software packaging
and distribution verification.

The regression suite contains 167 CTest cases,
with 10 additional package verification checks.

JUnit XML reports provide individual test results
through the GitLab pipeline interface.

- [CI/CD Documentation](testing/ci_cd/ci_cd.md)
- [Regression Results](testing/ci_cd/regression_results.txt)
- [JUnit Report](testing/ci_cd/junit.xml)
