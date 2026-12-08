# Physics Simulator

## Overview

This project is a simple physics simulator designed to demonstrate
rigid body kinematics and dynamics by simulating a cannon launching
a ball across an empty field.

The simulator considers projectile mass, initial velocity,
applied force, aerodynamic drag, and gravity.

## Development Tools

- C++
- CMake
- Google Test
- Docker
- Doxygen
- GitLab CI/CD

## Installation

To be completed.

## Build

To be completed.

## Usage

To be completed.

## Testing

See [TESTING.md](TESTING.md) for the test plan and test cases.

## Documentation

Source code documentation will be generated using Doxygen.

## Author

Ananya Kamboj

SENG 4110 - Software Testing

Thompson Rivers University

### Numerical Integration

The simulator supports three interchangeable
numerical integration algorithms.

    ./build/simulator integrate midpoint 0 0 1 2
    ./build/simulator integrate trapezoid 0 0 1 2
    ./build/simulator integrate simpson 0 0 1 2

Arguments:

    integrate method velocity acceleration quadratic duration

The command calculates displacement by integrating
a prescribed time-dependent velocity function:

    v(t) = v0 + at + qt^2

Supported methods:

- midpoint
- trapezoid
- simpson

The integration duration must be within [0, 100]
seconds. Numerical methods use a single interval.

## Dependency Management

The project uses Docker and Ubuntu 24.04
to manage its development environment.

All required build, testing, coverage, linting
and documentation dependencies are installed
through the Dockerfile.

The dependency manifest, installed versions
and verification results are available under
testing/dependency/.

- [Dependency Management](testing/dependency/dependency_management.md)
- [Required Packages](testing/dependency/dependencies.txt)
- [Installed Versions](testing/dependency/dependency_versions.txt)

To verify the development environment:

    docker run --rm \
        --user "$(id -u):$(id -g)" \
        -v "$(pwd):/project" \
        seng4110:projectf \
        bash testing/dependency/check_dependencies.sh

## Software Architecture

The Physics Simulator uses object-oriented
composition and interchangeable numerical
integration algorithms.

### UML Class Diagram

![Class Diagram](docs/images/class_diagram.png)

The Simulator contains a Cannonball object
and uses the abstract Integrator interface.

MidpointIntegrator, TrapezoidIntegrator and
SimpsonIntegrator provide interchangeable
numerical integration implementations.

### Testing Architecture

![Testing Architecture](docs/images/testing_architecture.png)

The complete regression suite consists of
167 automated tests covering black-box,
white-box, integration, system, object-oriented
and coverage improvement testing.

## Generated Documentation

The project uses Doxygen and Graphviz to
generate source-code documentation and
architectural diagrams.

Generate the documentation using:

    docker run --rm \
        --user "$(id -u):$(id -g)" \
        -v "$(pwd):/project" \
        seng4110:projectf \
        bash docs/generate_docs.sh

Open the generated documentation website:

    docs/generated/html/index.html

The website contains class documentation,
source-code references, inheritance diagrams,
collaboration graphs and function call graphs.

## Functional Use Cases

The simulator provides six primary use cases
and four documented conditional extensions.

![Use Case Diagram](docs/images/use_case_diagram.png)

- [Extended Use Case Specifications](docs/use_cases.md)
- [Requirements Traceability Matrix](docs/traceability_matrix.md)

## Software Packaging and Installation

The Physics Simulator is distributed using
CPack in Debian and TAR.GZ package formats.

Generated packages are available in:

    packaging/dist/

On a compatible Ubuntu or Debian system:

    sudo apt install ./packaging/dist/physics-simulator_1.0.0_amd64.deb

Run the installed application:

    simulator help
    simulator acceleration 10 100 0
    simulator integrate simpson 0 0 1 2

For build and installation instructions, see:

- [Software Packaging](packaging/packaging.md)
- [Package Verification](packaging/reports/installation_results.txt)

## GitLab CI/CD

The project uses an automated GitLab CI/CD
pipeline for continuous integration and
continuous delivery.

Pipeline stages include:

1. Dependency verification and compilation.
2. Automated regression testing.
3. Code-quality verification.
4. Code coverage analysis.
5. Documentation generation.
6. Software packaging and installation testing.

Generated reports and software distributions
are available through GitLab job artifacts.

- [CI/CD Documentation](testing/ci_cd/ci_cd.md)
- [Pipeline Configuration](.gitlab-ci.yml)
