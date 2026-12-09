# Physics Simulator

**Version:** 1.0.0

**Author:** Ananya Kamboj

**Course:** SENG 4110 - Software Testing

**Institution:** Thompson Rivers University

## 1. Overview

The Physics Simulator is a C++ command-line
application that demonstrates selected principles
of rigid body kinematics and dynamics.

The application models vertical motion, gravitational
acceleration, applied forces, aerodynamic drag
and numerical integration.

The simulator provides a practical software system
for applying systematic software testing techniques.

## 2. Features

- Acceleration calculations.
- Signed aerodynamic drag calculations.
- Cannonball landing simulation.
- Integrated motion calculations.
- Numerical displacement integration.
- Input validation and exception handling.
- Command-line help.
- Interchangeable numerical integration algorithms.

## 3. Software Architecture

![Class Diagram](docs/images/class_diagram.png)

The Simulator contains a Cannonball object and
uses the abstract Integrator interface.

Three concrete integration classes implement
different numerical algorithms:

- MidpointIntegrator.
- TrapezoidIntegrator.
- SimpsonIntegrator.

The architecture demonstrates encapsulation,
composition, abstraction, inheritance and
runtime polymorphism.

## 4. Development Environment

| Component | Technology |
|---|---|
| Programming language | C++17 |
| Operating system | Ubuntu 24.04 |
| Build system | CMake |
| Compiler | GCC/G++ |
| Testing framework | Google Test and CTest |
| Development environment | Docker |
| Documentation | Doxygen and Graphviz |
| Source control | Git and GitLab |
| Distribution | CPack |

## 5. Installation

### 5.1 Clone the Repository

    git clone ssh://git@gitlab.eng.tru.ca:5000/seng4110-akamboj/projectf.git

    cd projectf

Repository access and GitLab authentication
are required.

### 5.2 Docker Development Environment

Build the development image:

    docker build -t seng4110:projectf .

Start the development container:

    docker run --rm -it \
        --user "$(id -u):$(id -g)" \
        -v "$(pwd):/project" \
        seng4110:projectf bash

All subsequent source-build commands can be
executed inside this container.

### 5.3 Verify Dependencies

    bash testing/dependency/check_dependencies.sh

See [Dependency Management](testing/dependency/dependency_management.md)
for the required packages and recorded versions.

## 6. Build the Application

From the repository root:

    cmake -S . -B build
    cmake --build build -j2

The executable is generated at:

    build/simulator

Display the available commands:

    ./build/simulator help

## 7. Usage

### 7.1 Calculate Acceleration

Syntax:

    simulator acceleration mass force drag

Example:

    ./build/simulator acceleration 10 100 0

Expected output:

    Acceleration: 0.190000

Formula:

    a = (force + drag) / mass - 9.81

### 7.2 Calculate Aerodynamic Drag

Syntax:

    simulator drag mass radius coefficient density velocity

Example:

    ./build/simulator drag 10 0.1 1 1 10

Expected output:

    Drag: -1.570796

Drag opposes the direction of motion.

### 7.3 Simulate Landing

Syntax:

    simulator landing height velocity

Example:

    ./build/simulator landing 10 0

Expected output:

    Time: 1.427843
    Velocity: -14.007141
    Position: 0.000000
    Steps: 143

### 7.4 Calculate Motion Step

Syntax:

    simulator motion mass radius position velocity force coefficient density dt

Example:

    ./build/simulator motion 10 0.1 10 0 0 0 1.225 0.1

Expected output:

    Position: 9.950950
    Velocity: -0.981000
    Acceleration: -9.810000
    Drag: 0.000000

### 7.5 Numerical Integration

Syntax:

    simulator integrate method velocity acceleration quadratic duration

Examples:

    ./build/simulator integrate midpoint 0 0 1 2

    ./build/simulator integrate trapezoid 0 0 1 2

    ./build/simulator integrate simpson 0 0 1 2

Expected displacement results:

| Algorithm | Displacement |
|---|---:|
| Midpoint | 2.000000 |
| Trapezoid | 4.000000 |
| Simpson | 2.666667 |

The prescribed velocity function is:

    v(t) = v0 + a*t + q*t^2

The algorithms calculate displacement by
integrating velocity over the specified duration.

### 7.6 Display Help

    ./build/simulator help

Running the executable without arguments
also displays help.

## 8. Input Constraints

| Parameter | Permitted Values |
|---|---|
| Cannonball mass | [5, 50] kg |
| Cannonball radius | [0.05, 0.50] m |
| External force | [0, 1000] N |
| Acceleration drag input | [-100, 100] N |
| Drag coefficient | [0, 1] |
| Fluid density | Positive finite value |
| Aerodynamic velocity | [-100, 100] m/s |
| Initial landing height | [0, 100] m |
| Initial landing velocity | [-20, 20] m/s |
| Motion position | Finite value |
| Motion time step | (0, 1] seconds |
| Integration duration | [0, 100] seconds |

Numerical inputs must be finite.

These ranges are implementation-specific
constraints rather than universal physical limits.

## 9. Error Handling

Invalid commands and inputs are rejected.

Example:

    ./build/simulator acceleration 1 100 0

Expected standard error:

    Error: Invalid mass

Successful execution returns exit status 0.

Invalid requests return exit status 1.

## 10. Software Installation Packages

The simulator is distributed in DEB and TAR.GZ
formats using CPack.

Packages are located in:

    packaging/dist/

On a compatible Ubuntu x86-64 environment:

    sudo apt install ./packaging/dist/physics-simulator_1.0.0_amd64.deb

Run the installed application:

    simulator help

Uninstall:

    sudo apt remove physics-simulator

The compressed archive can be extracted
and executed without Debian package installation,
provided compatible runtime libraries are available.

See [Software Packaging](packaging/packaging.md)
for additional details.

## 11. Testing

The project contains 167 registered automated
regression tests and 10 separate package
verification checks.

Execute the regression suite:

    ctest --test-dir build --no-tests=error --output-on-failure

Detailed methodologies, test cases and results
are available in [TESTING.md](TESTING.md).

## 12. Functional Use Cases

![Use Case Diagram](docs/images/use_case_diagram.png)

- [Extended Use Cases](docs/use_cases.md)
- [Requirements Traceability](docs/traceability_matrix.md)

## 13. Generated Documentation

Generate the documentation inside the Docker
development environment:

    bash docs/generate_docs.sh

Open the following file using a web browser:

    docs/generated/html/index.html

The generated website provides class documentation,
source references, inheritance diagrams and
applicable function dependency graphs.

See [Documentation Guide](docs/documentation.md).

## 14. Continuous Integration and Delivery

GitLab CI/CD automates compilation, testing,
quality analysis, coverage, documentation
and software packaging.

- [CI/CD Documentation](testing/ci_cd/ci_cd.md)
- [Pipeline Configuration](.gitlab-ci.yml)

## 15. Limitations

- The simulator models one-dimensional vertical motion.
- Landing simulation excludes aerodynamic drag.
- Motion calculations assume constant acceleration
  during an individual time step.
- Numerical integration uses a single interval.
- Valid aerodynamic inputs may produce drag outside
  the permitted acceleration input domain.
- The application uses a command-line interface.
- Generated binaries require a compatible Linux
  architecture and runtime environment.

The application is intended primarily as a
software testing project rather than a complete
physical trajectory simulation system.

## 16. AI Assistance

See [AI.md](AI.md) for the AI assistance disclosure.
