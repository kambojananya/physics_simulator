# Dependency Management

## Objective

Identify, manage and verify the external
dependencies required to build, test, document
and package the Physics Simulator.

## Development Environment

The project uses a Docker container based on
Ubuntu 24.04 to provide a consistent development
and testing environment.

## Dependency Classification

| Dependency | Purpose |
|---|---|
| GCC/G++ | C++ compilation |
| CMake | Build configuration |
| Make | Build automation |
| Google Test | Automated testing |
| CTest | Test orchestration |
| GCOV | Coverage analysis |
| GCOVR | Coverage reporting |
| LCOV | Coverage reporting |
| CPPLINT | Coding-standard verification |
| Clang-format | Source-code formatting |
| Clang-tidy | Static analysis |
| Doxygen | Documentation generation |
| Graphviz | Diagram generation |
| Git | Source-code management |
| Docker | Environment isolation |
| CPack | Software packaging |

## Dependency Management Strategy

Required Ubuntu packages are installed through
the project Dockerfile.

CMake manages compilation, target dependencies
and Google Test integration.

Google Test is resolved through find_package()
and linked to the appropriate test executables.

The dependency manifest identifies the
required development packages.

The installed package versions are recorded
to improve traceability.

## Dependency Verification

The automated verification script checks:

- Availability of required command-line tools.
- Installation status of required packages.
- Installed package versions.
- Availability of Google Test.

A separate build directory is used to verify
that the project builds without relying on
previously generated compilation artifacts.

## Reproducibility Limitations

The Dockerfile provides a consistent environment,
but package versions may change when the image
is rebuilt from Ubuntu repositories.

The recorded dependency versions describe the
verified environment and are not a fully pinned
dependency lockfile.

## Execution

From the project root:

    docker run --rm \
        --user "$(id -u):$(id -g)" \
        -v "$(pwd):/project" \
        seng4110:projectf \
        bash testing/dependency/check_dependencies.sh

## Evidence

- [Dependency manifest](dependencies.txt)
- [Installed versions](dependency_versions.txt)
- [Dependency verification](dependency_results.txt)
- [Regression results](regression_results.txt)
- [Verification script](check_dependencies.sh)
