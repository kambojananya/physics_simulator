# Continuous Integration and Continuous Delivery

## Objective

Automate compilation, regression testing, code quality,
coverage analysis, documentation and software distribution.

## Development Environment

The pipeline uses a prebuilt Ubuntu 24.04 Docker image
published to the TRU GitLab Container Registry.

Image:

    registry.eng.tru.ca/seng4110-akamboj/projectf:v1

The image contains the required development dependencies,
avoiding repeated package installation during pipeline jobs.

## Pipeline Stages

| Stage | Job | Responsibility |
|---|---|---|
| Build | build_project | Dependency verification and compilation |
| Test | regression_tests | Execute 167 automated tests |
| Quality | code_quality | CPPLINT, clang-format and clang-tidy |
| Coverage | code_coverage | GCOVR and LCOV analysis |
| Documentation | generate_documentation | Doxygen and Graphviz |
| Package | software_package | Package generation and verification |

## Pipeline Workflow

    Git Push
        |
        v
    Build
        |
        v
    Regression Testing
        |
        v
    Code Quality
        |
        v
    Code Coverage
        |
        v
    Documentation
        |
        v
    Software Packaging

## Continuous Integration

Repository changes trigger automated compilation,
testing and code-quality verification.

Mandatory job failures prevent subsequent stages
from proceeding.

## Continuous Delivery

CPack generates Debian and TAR.GZ packages.

Ten package verification checks examine installation,
execution, documentation, removal and integrity.

Generated packages are retained as GitLab artifacts.

## Test Reporting

CTest generates JUnit XML reports for displaying
individual test results in GitLab.

## Infrastructure Challenges

The original Ubuntu-based pipeline encountered
repository signature verification failures.

Runner diagnostics identified 100 percent storage
utilization and zero available disk space.

A prebuilt Docker image was subsequently published
to the TRU Container Registry to avoid repeated
dependency installation.

LCOV compatibility issues were addressed using
targeted metadata and unused-pattern handling.

## Quality Gates

- Successful compilation.
- Successful regression testing.
- Configured coding-standard compliance.
- Static analysis verification.
- Coverage report generation.
- Doxygen documentation without warnings.
- Successful package verification.

## Limitations

Continuous delivery produces downloadable packages
rather than automatically deploying to production.

Pipeline execution depends on the availability
and resources of the GitLab runner.

## Evidence

- [Pipeline Configuration](../../.gitlab-ci.yml)
- [Regression Results](regression_results.txt)
- [JUnit Report](junit.xml)
