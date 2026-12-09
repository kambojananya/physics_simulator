# Requirements Traceability Matrix

## 1. Objective

Connect functional requirements and use cases
with systematic testing techniques and
implemented automated test cases.

## 2. Functional Requirements

| Requirement | Use Case | Testing Evidence |
|---|---|---|
| FR01 - Calculate acceleration | UC01 | B01-B19, E01-E27, D01-D04, S01-S12, IT03, ST01-ST02 |
| FR02 - Calculate aerodynamic drag | UC02 | IT01-IT02, ST03-ST04, CV01-CV04 |
| FR03 - Simulate landing | UC03 | P01-P08, DF01-DF08, Slice ST01-ST09, System ST05-ST07 |
| FR04 - Calculate motion step | UC04 | IT04-IT09, ST08-ST09, OI05, CV05-CV07 |
| FR05 - Display help | UC05 | ST16, CV14 |
| FR06 - Perform numerical integration | UC06 | OU10-OU12, OU15, OI01-OI06, OI08, OS01-OS03 |
| FR07 - Reject invalid input | EUC01 | Invalid black-box cases, ST10-ST15, OS05-OS06, CV12-CV13 |
| FR08 - Handle immediate landing | EUC02 | P03, P07, DF03, Slice ST01, ST04, ST07, System ST05 |
| FR09 - Reject unsupported integration methods | EUC03 | OS04 |
| FR10 - Detect numerical overflow | EUC04 | CV11 |

The overflow requirement is verified through
the function-level coverage improvement test.
A dedicated CLI overflow scenario is outside
the selected system test suite.

Slice and system testing use separate
ST identifiers. The suite name distinguishes
these test cases.

## 3. Implementation Traceability

| Technique | Implementation Location |
|---|---|
| Initial unit testing | test.cpp |
| Boundary value testing | testing/black_box/ |
| Equivalence class testing | testing/black_box/ |
| Decision table testing | testing/black_box/ |
| Special case testing | testing/black_box/ |
| Path testing | testing/white_box/ |
| Dataflow testing | testing/white_box/ |
| Slice testing | testing/white_box/ |
| Integration testing | testing/integration/ |
| System testing | testing/system/ |
| OOP unit testing | testing/oop/unit/ |
| OOP integration testing | testing/oop/integration/ |
| OOP system testing | testing/oop/system/ |
| Coverage improvement | testing/coverage/ |

## 4. Quality Requirements

| Quality Requirement | Verification |
|---|---|
| Functional correctness | 167 automated regression tests |
| Source-code coverage | Standard and adjusted GCOVR, LCOV |
| Coding standards | CPPLINT |
| Formatting consistency | Clang-format |
| Static analysis | Clang-tidy |
| Dependency availability | Automated dependency verification |
| Clean build reproducibility | Separate build and regression execution |
| Maintainable documentation | Doxygen and Graphviz |
| Software distribution | 10 package verification checks |
| Continuous integration | Six-stage GitLab pipeline |

## 5. Evidence

- [Extended Use Cases](use_cases.md)
- [Testing Plan](../TESTING.md)
- [Coverage Results](../testing/coverage/final_results.md)
- [Linting Documentation](../testing/lint/lint_testing.md)
- [Dependency Management](../testing/dependency/dependency_management.md)
- [Package Verification](../packaging/reports/installation_results.txt)
- [CI/CD Documentation](../testing/ci_cd/ci_cd.md)

## 6. Limitations

Traceability identifies selected requirements,
test techniques and representative test cases.

Some tests support multiple requirements.

The matrix does not establish exhaustive
coverage of every possible functional scenario.

Successful testing provides evidence for
the selected objectives rather than proof
of complete program correctness.
