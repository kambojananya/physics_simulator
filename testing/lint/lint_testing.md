# Linting and Static Analysis

## Objective

Improve source-code readability, maintainability,
consistency and reliability through automated
coding-standard checks and static analysis.

## Tools

| Tool | Purpose |
|---|---|
| CPPLINT | Google C++ coding-standard verification |
| Clang-format | Automated source-code formatting |
| Clang-tidy | Static analysis and defect detection |
| CTest | Regression testing |

## Coding Standards

The project uses Google C++ formatting with:

- Two-space indentation.
- Maximum line length of 80 characters.
- Consistent include ordering.
- No tab indentation.

## Findings

The initial production clang-tidy analysis
identified three easily swappable parameter
warnings.

Following formatting, CPPLINT identified
43 coding-standard violations.

These involved copyright notices, header include
paths, warning suppression compatibility and
redundant whitespace.

## Corrective Actions

- Added applicable copyright notices.
- Applied consistent source-code formatting.
- Removed redundant blank lines.
- Configured project-specific CPPLINT exclusions.
- Documented targeted clang-tidy suppressions.

## Configuration Exceptions

The build/include_subdir check is disabled
because local headers are resolved through
CMake include directories.

The readability/nolint check is disabled
because CPPLINT does not recognize the
clang-tidy-specific suppression category.

Three easily-swappable-parameters warnings
are locally suppressed to preserve existing
public function interfaces.

The underlying risk of accidentally swapping
same-type parameters remains a design limitation.

## Scope

CPPLINT and clang-format examine all tracked
C++ source and header files.

Clang-tidy analyzes the production translation
units and associated project headers.

## Regression Testing

The complete automated regression suite is
executed after code-quality improvements.

## Evidence

- [CPPLINT before corrections](cpplint_after_format.txt)
- [Final CPPLINT results](cpplint_final.txt)
- [Clang-format results](clang_format_results.txt)
- [Initial Clang-tidy results](clang_tidy_initial.txt)
- [Final Clang-tidy results](clang_tidy_final.txt)
- [Regression results](regression_results.txt)
- [Automated linting script](run_lint.sh)
