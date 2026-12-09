# Object-Oriented System Testing

## 1. Introduction

Object-Oriented System Testing evaluates the
observable behaviour of the complete application
when object-oriented components collaborate
to perform user-requested operations.

This suite examines numerical integration through
the complete Physics Simulator command-line
application.

Unlike OOP unit and integration testing,
the system tests do not directly construct
the production integrator objects.

The application selects and constructs the
appropriate concrete object at runtime.

## 2. Objectives

- Verify user selection of numerical algorithms.
- Verify observable runtime algorithm selection.
- Verify algorithm-specific displacement results.
- Verify unsupported integration method handling.
- Verify invalid integration duration handling.
- Verify incorrect argument count handling.
- Verify application output and exit status.
- Establish traceability to extended use cases.

## 3. System Under Test

The complete simulator executable is tested.

The relevant production components include:

| Component | Responsibility |
|---|---|
| main.cpp | CLI processing and error handling |
| createIntegrator | Runtime construction of a concrete integrator |
| Simulator | Velocity-model validation and numerical integration |
| Integrator | Abstract integration interface |
| MidpointIntegrator | Midpoint integration |
| TrapezoidIntegrator | Trapezoidal integration |
| SimpsonIntegrator | Simpson integration |

### Source Code

- [CLI implementation](../../../main.cpp)
- [Simulator implementation](../../../Simulator.cpp)
- [Integrator header](../../../Integrator.hpp)
- [Integrator implementation](../../../Integrator.cpp)

## 4. Assumptions and Constraints

| ID | Assumption or Constraint |
|---|---|
| A01 | The simulator executable has been built. |
| A02 | Each test executes an independent application process. |
| A03 | Integration requests use the integrate command. |
| A04 | Supported algorithms are midpoint, trapezoid and simpson. |
| A05 | Algorithm names must match the supported names. |
| A06 | Velocity-model parameters must be finite. |
| A07 | Integration duration must be finite and within [0, 100] seconds. |
| A08 | Numerical integration begins at time zero. |
| A09 | The algorithms operate over one interval. |
| A10 | The computed displacement must be finite. |
| A11 | Successful calculations return exit status 0. |
| A12 | Invalid requests return exit status 1. |
| A13 | Successful output is written to standard output. |
| A14 | Error messages are written to standard error. |
| A15 | Numerical output uses six decimal places. |
| A16 | Leading and trailing output whitespace is ignored. |
| A17 | Remaining output text is compared exactly. |
| A18 | The shared system driver applies a five-second process timeout. |
| A19 | CTest applies a ten-second test timeout. |

The numerical model represents prescribed
velocity as a function of time.

It is not a complete continuously coupled
aerodynamic trajectory solver.

## 5. Selected Testing Approach

A black-box, use-case-based system testing
approach is selected.

The actual executable is launched using
external command-line test inputs.

The shared system testing driver verifies
the complete observable application result.

No mocked application outputs or simulated
production integration classes are used.

Internal object creation and virtual dispatch
are established through source inspection
and supported by algorithm-specific output.

These system tests do not independently
instrument internal object creation or calls.

## 6. Object-Oriented System Architecture

![OOP system testing architecture](../../../docs/images/oop_system_graph.png)

- [Graphviz source](../../../docs/images/oop_system_graph.dot)
- [OOP class architecture](../unit/unit_testing.md)

The application creates the selected concrete
Integrator using an owning base-class pointer.

Simulator::integrateVelocity accepts the
abstract Integrator reference and delegates
the numerical calculation through its
virtual integration interface.

## 7. Command-Line Interface

The integration command has the following format:

    simulator integrate method velocity acceleration quadratic duration

| Parameter | Description | Unit |
|---|---|---|
| method | Numerical integration algorithm | N/A |
| velocity | Initial velocity | m/s |
| acceleration | Initial acceleration coefficient | m/s^2 |
| quadratic | Quadratic velocity coefficient | m/s^3 |
| duration | Integration duration | s |

Supported method names:

    midpoint
    trapezoid
    simpson

The application returns numerical
displacement in metres.

## 8. Use Case Traceability

The authoritative use-case identifiers are
defined in the extended use-case specification.

- [Extended use cases](../../../docs/use_cases.md)
- [Requirements traceability matrix](../../../docs/traceability_matrix.md)

The OUC identifiers below are local
scenario groups within the OOP system suite.

| Scenario | Primary Use Case | Extension | Test |
|---|---|---|---|
| OUC01: Midpoint | UC06 | None | OS01 |
| OUC02: Trapezoid | UC06 | None | OS02 |
| OUC03: Simpson | UC06 | None | OS03 |
| OUC04: Unsupported method | UC06 | EUC03 | OS04 |
| OUC04: Invalid duration | UC06 | EUC01 | OS05 |
| OUC04: Missing arguments | UC06 | EUC01 | OS06 |

Numerical overflow is described by EUC04
and is examined separately through coverage
improvement testing.

## 9. UC06: Perform Numerical Integration

### 9.1 Actor

User.

The automated system test driver acts
as a surrogate user.

### 9.2 Trigger

The user invokes the integrate command.

### 9.3 Preconditions

- The application executable is available.
- The required integration components are available.
- The user can supply command-line arguments.

### 9.4 Main Success Scenario

1. User selects the integrate command.
2. User supplies an algorithm and velocity parameters.
3. Application verifies the argument count.
4. Application creates the selected integrator.
5. Application parses numerical parameters.
6. Simulator validates the velocity model and duration.
7. Simulator creates the velocity callable.
8. The selected integration method calculates displacement.
9. Simulator verifies that displacement is finite.
10. Application displays the formatted displacement.
11. Application terminates successfully.

### 9.5 Alternative Successful Flows

| Flow | Algorithm | Test |
|---|---|---|
| A | Midpoint integration | OS01 |
| B | Trapezoidal integration | OS02 |
| C | Simpson integration | OS03 |

### 9.6 Exceptional Flows

| Condition | Expected Behaviour | Test |
|---|---|---|
| Unsupported algorithm | Reject method selection | OS04 |
| Invalid duration | Reject integration parameters | OS05 |
| Missing argument | Reject incorrect argument count | OS06 |
| Invalid numeric input | Reject parsing or validation | Outside this suite |
| Non-finite displacement | Report invalid displacement | Outside this suite |

### 9.7 Success Postconditions

- The selected algorithm produces displacement.
- The formatted result is written to standard output.
- Standard error is empty.
- The process returns exit status 0.

### 9.8 Failure Postconditions

- The invalid request is rejected.
- An error message is written to standard error.
- Standard output is empty.
- The process returns exit status 1.

## 10. Mathematical Specification

The velocity function is:

    v(t) = v0 + a*t + q*t^2

The analytical displacement is:

    d = v0*T + a*T^2/2 + q*T^3/3

The numerical algorithms approximate
the definite integral of velocity over
the interval from zero to duration.

For the three successful scenarios:

    v0 = 0
    a = 0
    q = 1
    T = 2

Therefore:

    v(t) = t^2

The exact mathematical displacement is:

    d = 8 / 3 metres

The three algorithms intentionally produce
different single-interval approximations.

## 11. OS01: Midpoint Integration

### Input

    integrate midpoint 0 0 1 2

### Expected Object Selection

    MidpointIntegrator

### Mathematical Oracle

    M = T * v(T/2)

    M = 2 * v(1)
      = 2 * 1
      = 2

### Expected Standard Output

    Displacement: 2.000000

Expected standard error: empty.

Expected exit status: 0.

### Justification

Verifies successful CLI algorithm selection
and the midpoint-specific numerical result.

## 12. OS02: Trapezoidal Integration

### Input

    integrate trapezoid 0 0 1 2

### Expected Object Selection

    TrapezoidIntegrator

### Mathematical Oracle

    R = T * (v(0) + v(T)) / 2

    R = 2 * (0 + 4) / 2
      = 4

### Expected Standard Output

    Displacement: 4.000000

Expected standard error: empty.

Expected exit status: 0.

### Justification

Verifies that selecting trapezoid produces
the trapezoidal approximation rather than
the midpoint or Simpson result.

## 13. OS03: Simpson Integration

### Input

    integrate simpson 0 0 1 2

### Expected Object Selection

    SimpsonIntegrator

### Mathematical Oracle

    S = T * (v(0) + 4*v(T/2) + v(T)) / 6

    S = 2 * (0 + 4 + 4) / 6
      = 8 / 3

Expected displacement before formatting:

    2.666666666667 approximately

### Expected Standard Output

    Displacement: 2.666667

Expected standard error: empty.

Expected exit status: 0.

### Justification

Verifies Simpson integration and the
six-decimal-place output representation.

Simpson's rule is mathematically exact
for the selected quadratic function,
subject to floating-point rounding.

## 14. OS04: Unsupported Integration Method

### Input

    integrate unknown 0 0 1 2

### Expected Behaviour

The method name is not recognized.

The application rejects the request during
integration algorithm selection.

### Expected Standard Error

    Error: Unknown integration method

Expected standard output: empty.

Expected exit status: 1.

### Traceability

    UC06
    EUC03

## 15. OS05: Invalid Integration Duration

### Input

    integrate simpson 0 0 1 -1

### Expected Behaviour

The duration is negative and therefore
outside the permitted interval of [0, 100].

The application rejects the integration
parameters.

### Expected Standard Error

    Error: Invalid integration duration

Expected standard output: empty.

Expected exit status: 1.

### Traceability

    UC06
    EUC01

## 16. OS06: Missing Arguments

### Input

    integrate simpson 0 0 1

### Expected Behaviour

The required duration parameter is missing.

The application rejects the request
during argument-count validation.

### Expected Standard Error

    Error: Incorrect number of arguments

Expected standard output: empty.

Expected exit status: 1.

### Traceability

    UC06
    EUC01

## 17. Complete Test Case Summary

| ID | Scenario | Expected Result | Exit |
|---|---|---|---:|
| OS01 | Midpoint | Displacement: 2.000000 | 0 |
| OS02 | Trapezoid | Displacement: 4.000000 | 0 |
| OS03 | Simpson | Displacement: 2.666667 | 0 |
| OS04 | Unknown method | Error: Unknown integration method | 1 |
| OS05 | Invalid duration | Error: Invalid integration duration | 1 |
| OS06 | Missing arguments | Error: Incorrect number of arguments | 1 |

The suite contains three successful
calculation scenarios and three
expected application-error scenarios.

An expected application error is
not a failed automated test.

## 18. Object-Oriented Behaviour Traceability

| Concept | Relevant Behaviour | Tests |
|---|---|---|
| Abstraction | Common integration interface | OS01-OS03 |
| Inheritance | Concrete algorithm implementations | OS01-OS03 |
| Polymorphism | Algorithm-specific displacement results | OS01-OS03 |
| Runtime selection | CLI selects the concrete implementation | OS01-OS03 |
| Object creation validation | Unsupported algorithm rejection | OS04 |
| Interface validation | Invalid duration rejection | OS05 |
| CLI validation | Missing argument rejection | OS06 |

The object-oriented concepts are supported
indirectly through successful application
execution and source-code inspection.

The dedicated OOP unit and integration suites
provide more direct evidence of inheritance,
composition, encapsulation and virtual dispatch.

The integrate command does not construct a
Cannonball object and therefore does not
directly exercise Simulator-Cannonball
composition in these six cases.

## 19. Test Oracle

Successful scenarios are verified using
algorithm-specific numerical expectations.

The system driver compares the formatted
output exactly after trimming leading
and trailing whitespace.

| Condition | Successful Scenario | Error Scenario |
|---|---|---|
| Exit status | 0 | 1 |
| Standard output | Expected displacement text | Empty |
| Standard error | Empty | Expected error text |

The system tests use exact output
comparison rather than EXPECT_NEAR.

The numerical approximation error of an
algorithm is distinct from the output
formatting requirement.

## 20. External Test Inputs

| Test | Input File |
|---|---|
| OS01 | inputs/OS01.txt |
| OS02 | inputs/OS02.txt |
| OS03 | inputs/OS03.txt |
| OS04 | inputs/OS04.txt |
| OS05 | inputs/OS05.txt |
| OS06 | inputs/OS06.txt |

Expected output and exit status are
registered in the OOP CMake configuration.

## 21. Automated Test Driver

The existing system test driver is reused.

It:

1. Reads the selected input file.
2. Parses the command-line arguments.
3. Executes the compiled simulator.
4. Captures standard output and standard error.
5. Captures the process exit status.
6. Verifies the expected exit status.
7. Verifies the correct output stream.
8. Compares the complete expected result.
9. Reports success or failure.

### Implementation Files

- [Shared test driver](../../system/system_test.cmake)
- [OOP CMake configuration](../CMakeLists.txt)

CTest registers the individual cases
using the oop-system label.

## 22. Test Execution

From the repository root:

    cmake -S . -B build
    cmake --build build -j

Execute the OOP system tests:

    ctest --test-dir build -L "^oop-system$" --output-on-failure

Generate verbose execution evidence:

    ctest --test-dir build -L "^oop-system$" -V

Execute all object-oriented tests:

    ctest --test-dir build -L "^oop-" --output-on-failure

## 23. Test Results

| Metric | Result |
|---|---:|
| Registered system cases | 6 |
| Executed cases | 6 |
| Passed | 6 |
| Failed | 0 |
| Successful calculation scenarios | 3 |
| Expected error scenarios | 3 |
| Supported integration algorithms tested | 3 |
| Pass rate | 100 percent |

- [System execution results](test_results.txt)

## 24. Consolidated OOP Testing Results

| Testing Level | Executed | Passed | Failed |
|---|---:|---:|---:|
| OOP unit | 15 | 15 | 0 |
| OOP integration | 8 | 8 | 0 |
| OOP system | 6 | 6 | 0 |
| Total | 29 | 29 | 0 |

- [Consolidated OOP results](../test_results.txt)

The recorded execution reports confirm
that all 29 registered OOP tests passed.

## 25. Coverage and Limitations

The suite examines:

- Three supported algorithm choices.
- Algorithm-specific output.
- Runtime integration selection.
- Unsupported method handling.
- Invalid integration duration.
- Incorrect argument count.
- Complete application output.
- Expected process exit status.

Limitations:

- Successful scenarios use one quadratic velocity model.
- Not every valid parameter combination is tested.
- Zero and maximum durations are not explicitly
  tested by this dedicated suite.
- Non-finite numerical inputs are not explicitly
  tested by these six cases.
- Numerical overflow is examined separately.
- Internal object creation and virtual calls
  are not independently instrumented.
- Object destruction and memory usage are not measured.
- Cannonball composition is not directly exercised
  by the integrate command.
- System testing provides behavioural rather
  than exhaustive structural coverage.

The suite complements OOP unit and
integration testing.

## 26. Related Documentation

- [OOP overview](../oop_testing.md)
- [OOP unit testing](../unit/unit_testing.md)
- [OOP integration testing](../integration/integration_testing.md)
- [General system testing](../../system/system_testing.md)

## 27. Reference

Paul C. Jorgensen, Software Testing: A Craftsman's
Approach, Fourth Edition, CRC Press, 2013.
Object-Oriented and System Testing.
