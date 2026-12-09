# Software Testing Plan

## 1. Project Information

| Item | Description |
|---|---|
| Project | Physics Simulator |
| Course | SENG 4110 - Software Testing |
| Author | Ananya Kamboj |
| Institution | Thompson Rivers University |
| Version | 1.0.0 |

## 2. Testing Objectives

The objective is to apply systematic software
testing techniques to selected nontrivial
functions, classes, component interfaces
and application use cases.

The testing activities examine:

- Functional correctness.
- Input validation.
- Boundary conditions.
- Internal control flow.
- Variable definitions and uses.
- Program slices.
- Component interactions.
- Complete application behaviour.
- Object-oriented properties.
- Source-code coverage.
- Software quality and distribution.

## 3. Testing Architecture

![Testing Architecture](docs/images/testing_architecture.png)

The project uses Google Test for unit and
integration testing.

CTest registers the individual tests and
orchestrates regression execution.

System testing uses external command-line
inputs and automated CMake process drivers.

## 4. Test Environment

| Component | Technology |
|---|---|
| Language | C++17 |
| Operating system | Ubuntu 24.04 |
| Compiler | GCC/G++ |
| Build configuration | CMake |
| Unit and integration testing | Google Test |
| Test orchestration | CTest |
| Environment isolation | Docker |
| Coverage analysis | GCOVR and LCOV |
| Static analysis | Clang-tidy |
| Coding standards | CPPLINT |
| Formatting | Clang-format |
| Documentation | Doxygen and Graphviz |
| Continuous integration | GitLab CI/CD |
| Packaging | CPack |

## 5. Test Scope

The testing scope includes:

- Cannonball.
- Simulator.
- Integrator.
- MidpointIntegrator.
- TrapezoidIntegrator.
- SimpsonIntegrator.
- Command-line interface.

The selected functions and use cases form
a representative subset of the application.

Exhaustive testing of every possible input
and execution sequence is outside the scope.

## 6. Regression Test Summary

| Testing Technique | Registered Cases | Recorded Passed |
|---|---:|---:|
| Initial unit testing | 11 | 11 |
| Boundary Value Testing | 19 | 19 |
| Equivalence Class Testing | 27 | 27 |
| Decision Table Testing | 4 | 4 |
| Special Case Testing | 12 | 12 |
| Path Testing | 8 | 8 |
| Dataflow Testing | 8 | 8 |
| Slice Testing | 9 | 9 |
| Integration Testing | 10 | 10 |
| System Testing | 16 | 16 |
| OOP Unit Testing | 15 | 15 |
| OOP Integration Testing | 8 | 8 |
| OOP System Testing | 6 | 6 |
| Coverage improvement unit testing | 11 | 11 |
| Coverage improvement system testing | 3 | 3 |
| Total | 167 | 167 |

Recorded regression pass rate: 100%.

The 10 package verification checks are
separate from the 167 CTest cases.

## 7. Initial Unit Testing

The initial unit tests verify basic object
initialization, acceleration calculations
and aerodynamic drag behaviour.

- [Initial unit tests](test.cpp)

## 8. Black-Box Testing

Selected function:

    Simulator::calculateAcceleration(mass, force, drag)

Mathematical specification:

    a = (force + drag) / mass - 9.81

| Input | Minimum | Maximum |
|---|---:|---:|
| Mass | 5 | 50 |
| Force | 0 | 1000 |
| Drag | -100 | 100 |

All inputs must be finite.

Invalid inputs throw std::invalid_argument.

| Technique | Selected Approach | Cases |
|---|---|---:|
| Boundary Value Testing | Robust BVT | 19 |
| Equivalence Class Testing | Strong Robust ECT | 27 |
| Decision Table Testing | Reduced limited-entry table | 4 |
| Special Case Testing | Non-finite and fractional values | 12 |
| Total | | 62 |

Robust BVT examines boundary values under
the single-fault assumption.

Strong Robust ECT examines combinations
of valid and invalid equivalence classes.

Reduced Decision Table Testing exercises
all four reduced validation rules.

### Detailed Testing Documents

- [Boundary Value Testing](testing/black_box/boundary_value.md)
- [Equivalence Class Testing](testing/black_box/equivalence_class.md)
- [Decision Table Testing](testing/black_box/decision_table.md)
- [Special Case Testing](testing/black_box/special_cases.md)

### Execution Evidence

- [Boundary Value results](testing/black_box/bvt_results.txt)
- [Equivalence Class results](testing/black_box/ect_results.txt)
- [Decision Table results](testing/black_box/decision_table_results.txt)
- [Special Case results](testing/black_box/special_results.txt)

## 9. White-Box Testing

Selected function:

    Simulator::simulateLanding(height, velocity)

This function contains conditional decisions,
multiple return paths, iterative calculations
and variable redefinitions.

| Technique | Selected Approach | Cases |
|---|---|---:|
| Path Testing | Basis path testing | 8 |
| Dataflow Testing | Definition-use analysis with all-uses objective | 8 |
| Slice Testing | Static backward slicing | 9 |
| Total | | 25 |

The selected function-level control flow
graph has cyclomatic complexity 6.

Six basis paths and two supplementary
scenarios are tested.

Dataflow testing examines selected
definition-use associations, predicate uses,
computational uses and loop-carried definitions.

Slice testing examines backward slices
for landing time, final velocity and
simulation step count.

### Detailed Testing Documents

- [Path Testing](testing/white_box/path_testing.md)
- [Dataflow Testing](testing/white_box/dataflow_testing.md)
- [Slice Testing](testing/white_box/slice_testing.md)

### Execution Evidence

- [Path results](testing/white_box/path_results.txt)
- [Dataflow results](testing/white_box/dataflow_results.txt)
- [Slice results](testing/white_box/slice_results.txt)

## 10. Integration Testing

A bottom-up-oriented test design is applied
to selected interacting physics components.

The integration suite examines:

- Cannonball properties and cross-sectional area.
- Aerodynamic drag.
- Acceleration calculations.
- Integrated motion calculations.
- Interface validation and exception propagation.
- Cross-function consistency with landing simulation.

Google Test provides the integration drivers.

Registered cases: 10.

- [Integration Testing](testing/integration/integration_testing.md)
- [Execution Results](testing/integration/test_results.txt)

## 11. System Testing

The complete simulator executable is tested
using a black-box, use-case-based approach.

The automated driver verifies:

- External command-line inputs.
- Expected standard output.
- Expected standard error.
- Expected process exit status.

Registered cases: 16.

- [System Testing](testing/system/system_testing.md)
- [Execution Results](testing/system/test_results.txt)

## 12. Object-Oriented Testing

The object-oriented testing suites examine
class responsibilities, object relationships
and polymorphic behaviour.

| Testing Level | Main Objective | Cases |
|---|---|---:|
| Unit | Class invariants and object relationships | 15 |
| Integration | Component interactions and virtual dispatch | 8 |
| System | Runtime algorithm selection through the CLI | 6 |
| Total | | 29 |

| OOP Concept | Primary Test Evidence |
|---|---|
| Encapsulation | OU01-OU04, OI05 |
| Composition | OU05-OU06, OI05 |
| Inheritance | OU07-OU09 |
| Abstraction | OU10-OU12, OI01-OI06 |
| Polymorphism | OU10-OU12, OU15, OI01-OI06, OI08 |
| Runtime algorithm selection | OS01-OS03 |
| Polymorphic ownership | OU15, OI04 |

Source inspection establishes language-level
class properties.

Runtime tests verify the corresponding
observable behaviour.

### Detailed Testing Documents

- [OOP Overview](testing/oop/oop_testing.md)
- [OOP Unit Testing](testing/oop/unit/unit_testing.md)
- [OOP Integration Testing](testing/oop/integration/integration_testing.md)
- [OOP System Testing](testing/oop/system/system_testing.md)
- [Consolidated OOP Results](testing/oop/test_results.txt)

## 13. Use Cases and Traceability

| Use Case | Description | System-Level Evidence |
|---|---|---|
| UC01 | Calculate acceleration | ST01-ST02 |
| UC02 | Calculate aerodynamic drag | ST03-ST04 |
| UC03 | Simulate landing | ST05-ST07 |
| UC04 | Calculate motion step | ST08-ST09 |
| UC05 | Display help | ST16, CV14 |
| UC06 | Numerical integration | OS01-OS03 |
| EUC01 | Invalid input handling | ST10-ST15, OS05-OS06 |
| EUC02 | Immediate landing | ST05 |
| EUC03 | Unsupported integration method | OS04 |
| EUC04 | Numerical overflow | CV11, unit-level evidence |

The overflow extension is verified at
the function level by CV11 rather than
by a dedicated CLI overflow scenario.

- [Extended Use Cases](docs/use_cases.md)
- [Use Case Diagram](docs/images/use_case_diagram.svg)
- [Requirements Traceability Matrix](docs/traceability_matrix.md)

## 14. Test Oracles

The automated tests use:

- Independent mathematical equations.
- Expected numerical approximations.
- Floating-point comparison tolerances.
- Expected object properties.
- Expected exception types.
- Exact formatted CLI output.
- Expected application exit status.
- Metamorphic relationships.
- Cross-function consistency checks.
- Type traits and recorded virtual invocations.

The applicable oracle and expected results
are documented in each detailed test plan.

## 15. Code Coverage

Fourteen additional targeted tests were
introduced following baseline coverage analysis.

The final recorded local coverage execution
passed all 167 registered tests.

| Metric | Standard GCOVR | Adjusted GCOVR | LCOV |
|---|---:|---:|---:|
| Lines | 100% | 100% | 100% |
| Functions | 100% | 100% | 96.0% |
| Branches | 67.3% | 98.1% | 67.3% |

Final executable lines covered: 178/178.

Standard branches covered: 218/324.

Adjusted branches covered: 209/213.

Adjusted GCOVR additionally excludes
throw branches according to its configured
reporting option.

Adjusted coverage is not equivalent to
unfiltered branch coverage.

- [Coverage Methodology](testing/coverage/coverage_testing.md)
- [Final Coverage Results](testing/coverage/final_results.md)
- [Standard Metrics](testing/coverage/coverage_metrics.txt)
- [Adjusted Metrics](testing/coverage/adjusted_coverage_metrics.txt)
- [LCOV HTML Report](testing/coverage/lcov_report/index.html)
- [Regression Results](testing/coverage/test_results.txt)

## 16. Code Quality Verification

CPPLINT, Clang-format and Clang-tidy
provide automated source-code quality checks.

Regression testing follows quality improvements.

Project-specific warning suppressions and
their limitations are documented.

- [Linting Documentation](testing/lint/lint_testing.md)
- [CPPLINT Results](testing/lint/cpplint_final.txt)
- [Clang-format Results](testing/lint/clang_format_results.txt)
- [Clang-tidy Results](testing/lint/clang_tidy_final.txt)
- [Regression Results](testing/lint/regression_results.txt)

## 17. Dependency Management

The development environment is verified
using the dependency manifest and automated
verification script.

A separate clean build checks compilation
and regression testing without relying on
previous build artifacts.

- [Dependency Documentation](testing/dependency/dependency_management.md)
- [Dependency Verification](testing/dependency/dependency_results.txt)
- [Installed Versions](testing/dependency/dependency_versions.txt)
- [Regression Results](testing/dependency/regression_results.txt)

## 18. Software Documentation

Doxygen generates the project documentation
website from the source code and Markdown files.

Graphviz generates architectural diagrams
and selected testing graphs.

- [Documentation Guide](docs/documentation.md)
- [Generated Website](docs/generated/html/index.html)
- [UML Class Diagram](docs/images/class_diagram.svg)

## 19. Software Package Verification

The application is distributed using
Debian and compressed archive packages.

Ten separate package verification checks
examine installation, execution, error
handling, documentation, removal, archive
extraction and SHA256 integrity.

- [Packaging Documentation](packaging/packaging.md)
- [Package Verification Results](packaging/reports/installation_results.txt)

## 20. Continuous Integration and Delivery

The six-stage GitLab pipeline automates:

1. Dependency verification and compilation.
2. Regression testing.
3. Code quality verification.
4. Coverage analysis.
5. Documentation generation.
6. Software packaging.

JUnit XML reports provide individual
test results through GitLab.

- [CI/CD Documentation](testing/ci_cd/ci_cd.md)
- [Pipeline Configuration](.gitlab-ci.yml)

## 21. Test Execution

Start the Docker development environment
as described in README.md.

Configure and compile:

    cmake -S . -B build
    cmake --build build -j2

Execute all registered tests:

    ctest --test-dir build --no-tests=error --output-on-failure

Execute individual suites:

    ctest --test-dir build -L "^bvt$"
    ctest --test-dir build -L "^ect$"
    ctest --test-dir build -L "^decision-table$"
    ctest --test-dir build -L "^special$"
    ctest --test-dir build -L "^path$"
    ctest --test-dir build -L "^dataflow$"
    ctest --test-dir build -L "^slice$"
    ctest --test-dir build -L "^integration$"
    ctest --test-dir build -L "^system$"
    ctest --test-dir build -L "^oop-"
    ctest --test-dir build -L "^coverage$"

Generate quality and coverage reports:

    bash testing/lint/run_lint.sh
    bash testing/coverage/run_coverage.sh

Generate documentation:

    bash docs/generate_docs.sh

Build software distributions:

    bash packaging/build_package.sh

Package installation tests must be executed
inside an isolated disposable container
with the required installation privileges.

## 22. Completion Criteria

- All registered regression tests pass.
- Expected invalid-input behaviour is verified.
- Selected test methodologies are documented.
- Requirements are traceable to test evidence.
- Coverage measurements are retained.
- Configured code-quality checks pass.
- Dependencies and clean builds are verified.
- Doxygen documentation is generated.
- Software package verification passes.
- The final repository pipeline succeeds.

Coverage targets and unmet reporting-specific
targets are documented in the final coverage report.

## 23. Testing Limitations

- The selected tests do not exhaust every input
  combination or execution sequence.
- Dataflow and slice analysis use selected
  source-level associations and criteria.
- Coverage tools may include compiler-generated
  and exception-related branches.
- High code coverage does not prove correctness.
- Static analysis uses documented suppressions.
- Performance and load testing are outside scope.
- Package testing targets a compatible Linux environment.

## 24. Reference

Paul C. Jorgensen, Software Testing: A Craftsman's
Approach, Fourth Edition, CRC Press, 2013.
