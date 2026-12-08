# Requirements Traceability Matrix

## Objective

Establish traceability between implemented functional
requirements, use cases and automated testing techniques.

| Requirement | Use Case | Testing Technique | Test Implementation |
|---|---|---|---|
| FR01 - Calculate acceleration | UC01 | BVT, ECT, decision table, special cases | testing/black_box/ |
| FR02 - Calculate aerodynamic drag | UC02 | Integration, system, coverage | testing/integration/, testing/system/, testing/coverage/ |
| FR03 - Simulate landing | UC03 | Path, dataflow, slice, system | testing/white_box/, testing/system/ |
| FR04 - Calculate motion step | UC04 | Integration, system, OOP integration | testing/integration/, testing/system/, testing/oop/integration/ |
| FR05 - Display help | UC05 | System and coverage | testing/system/, testing/coverage/ |
| FR06 - Perform numerical integration | UC06 | OOP unit, integration and system | testing/oop/ |
| FR07 - Reject invalid input | EUC01 | Black-box, system and coverage | testing/black_box/, testing/system/, testing/coverage/ |
| FR08 - Handle immediate landing | EUC02 | Path and slice testing | testing/white_box/ |
| FR09 - Reject unsupported integration methods | EUC03 | OOP system testing | OS04 |
| FR10 - Detect numerical overflow | EUC04 | Coverage improvement testing | CV11 |

## Additional Quality Verification

| Quality Requirement | Verification Method |
|---|---|
| Functional correctness | 167 automated regression tests |
| Source-code coverage | GCOVR and LCOV |
| Coding standards | CPPLINT |
| Consistent formatting | Clang-format |
| Static analysis | Clang-tidy |
| Reproducible environment | Docker and dependency verification |
| Maintainable documentation | Doxygen and Graphviz |

## Evidence

- [Extended Use Cases](use_cases.md)
- [Testing Plan](../TESTING.md)
- [Coverage Results](../testing/coverage/final_results.md)
- [Linting Results](../testing/lint/lint_testing.md)

## Scope

Traceability is established at the functional requirement
and testing-suite level, with individual test identifiers
included where explicitly established.

Coverage and successful execution of selected tests do
not establish correctness for every possible input.
