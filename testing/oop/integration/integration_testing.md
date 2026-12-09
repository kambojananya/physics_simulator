# Object-Oriented Integration Testing

## 1. Introduction

Object-Oriented Integration Testing verifies
interactions between objects, classes and
abstract interfaces after individual components
have been tested.

The technique examines whether objects exchange
correct information, invoke appropriate operations
and preserve expected behaviour across their
interfaces.

This suite focuses on the interaction between
Simulator, Cannonball and the numerical
integration class hierarchy.

## 2. Objectives

- Verify integration with concrete numerical algorithms.
- Verify invocation through an abstract interface.
- Verify propagation of physical parameters.
- Verify runtime algorithm replacement.
- Verify composition and physics calculations.
- Verify consistent results for constant velocity.
- Verify invalid integration input handling.
- Verify virtual method invocation using a test double.

## 3. Selected Classes

| Class | Integration Responsibility |
|---|---|
| Cannonball | Provides encapsulated physical properties |
| Simulator | Coordinates physical calculations and numerical integration |
| Integrator | Defines the common numerical integration interface |
| MidpointIntegrator | Implements midpoint integration |
| TrapezoidIntegrator | Implements trapezoidal integration |
| SimpsonIntegrator | Implements Simpson integration |
| RecordingIntegrator | Test double that records virtual method invocation |

RecordingIntegrator exists in the test
implementation rather than the production
class hierarchy.

### Source Code

- [Simulator.hpp](../../../Simulator.hpp)
- [Simulator.cpp](../../../Simulator.cpp)
- [Integrator.hpp](../../../Integrator.hpp)
- [Integrator.cpp](../../../Integrator.cpp)

## 4. Assumptions and Constraints

| ID | Assumption or Constraint |
|---|---|
| A01 | The selected production classes are available. |
| A02 | Simulator contains a Cannonball object. |
| A03 | Integrator defines a pure virtual integration interface. |
| A04 | Concrete algorithms implement the common interface. |
| A05 | Simulator accepts a constant Integrator reference. |
| A06 | Velocity-model parameters must be finite. |
| A07 | Integration duration must be finite and within [0, 100] seconds. |
| A08 | The integration interval begins at zero. |
| A09 | Numerical methods operate over one interval. |
| A10 | Returned displacement must be finite. |
| A11 | Invalid inputs throw std::invalid_argument. |
| A12 | Non-finite displacement throws std::overflow_error. |
| A13 | Numerical comparison tolerance is 1e-8. |
| A14 | Real integration algorithms are used in OI01-OI07. |
| A15 | OI08 uses a test double to verify delegation. |
| A16 | The supplied Integrator reference remains valid during the call. |

The numerical integration function operates
on a prescribed velocity model.

It is not a complete continuously coupled
aerodynamic trajectory solver.

## 5. Integration Testing Strategy

A bottom-up-oriented integration test design
is selected.

Lower-level classes and numerical integration
algorithms are examined through the OOP unit
testing suite.

The integration suite then combines these
components through the Simulator interface.

### Integration Levels

| Level | Components |
|---|---|
| 1 | Cannonball properties and concrete integration algorithms |
| 2 | Abstract Integrator interface and concrete implementations |
| 3 | Simulator and selected Integrator implementation |
| 4 | Combined motion calculations and numerical displacement |
| 5 | Runtime replacement and test-double verification |

These levels describe the conceptual test
design hierarchy rather than an independently
recorded historical development sequence.

Google Test provides the test drivers.

## 6. Class Relationships

### Composition

Simulator contains a Cannonball object.

The contained object's physical properties
are used during motion calculations.

### Encapsulation

Cannonball properties are accessed through
public member functions.

OI05 verifies the stored mass through the
contained object's public interface.

### Abstraction

Integrator exposes a common integrate method
without prescribing one numerical algorithm.

### Inheritance

MidpointIntegrator, TrapezoidIntegrator
and SimpsonIntegrator derive from Integrator.

### Polymorphism

Simulator invokes the selected implementation
through a constant Integrator reference.

### Dependency Injection

The integration algorithm is supplied by
the caller rather than constructed internally
by Simulator::integrateVelocity.

This allows production algorithms and test
implementations to use the same interface.

The replaceable numerical algorithms resemble
the Strategy design pattern.

## 7. Integration Architecture

![OOP integration architecture](../../../docs/images/oop_integration_graph.png)

- [Graphviz source](../../../docs/images/oop_integration_graph.dot)
- [OOP class diagram and unit testing](../unit/unit_testing.md)

The diagram shows the relationship between
the test driver, simulator operations,
abstract interface and concrete algorithms.

Dashed edges from the abstract interface
represent possible concrete virtual dispatch.

The motion-to-integration relationship in
OI05 represents information passed by the
test driver, not a direct production call.

## 8. Component Interfaces

### 8.1 Simulator Integration Interface

    static double integrateVelocity(
        const Integrator& integrator,
        double velocity,
        double acceleration,
        double quadratic,
        double duration);

| Parameter | Purpose | Unit |
|---|---|---|
| integrator | Selected integration implementation | N/A |
| velocity | Initial velocity | m/s |
| acceleration | Initial acceleration coefficient | m/s^2 |
| quadratic | Quadratic velocity coefficient | m/s^3 |
| duration | Integration duration | s |

The returned value is displacement in metres.

### 8.2 Abstract Integration Interface

    virtual double integrate(
        const std::function<double(double)>& function,
        double a,
        double b) const = 0;

The supplied callable represents the
velocity as a function of elapsed time.

The integration limits supplied by
Simulator are zero and duration.

## 9. Interaction Sequence

The following sequence describes a
successful integration call.

    Test driver
        |
        | Select concrete Integrator
        v
    Simulator::integrateVelocity
        |
        | Validate velocity parameters
        | Validate duration
        | Construct velocity callable
        v
    Integrator::integrate
        |
        | Runtime virtual dispatch
        v
    Concrete numerical algorithm
        |
        | Evaluate supplied callable
        | Calculate displacement
        v
    Simulator
        |
        | Verify finite displacement
        v
    Return displacement to test driver

The selected algorithm is not hardcoded
inside the Simulator integration function.

## 10. Integration Interfaces Under Test

| Interface | Producer | Consumer | Information |
|---|---|---|---|
| OI-I01 | Caller | Simulator | Algorithm reference and physical parameters |
| OI-I02 | Simulator | Integrator | Velocity callable and integration interval |
| OI-I03 | Integrator | Simulator | Numerical displacement |
| OI-I04 | Simulator | Caller | Validated displacement or exception |
| OI-I05 | Cannonball | Motion calculation | Stored physical properties |
| OI-I06 | Motion result | Test driver and integration call | Calculated acceleration |
| OI-I07 | Test double | Test driver | Method invocation evidence |

## 11. Mathematical Specification

Velocity is represented by:

    v(t) = v0 + a*t + q*t^2

Where:

    v0 = Initial velocity
    a = Initial acceleration coefficient
    q = Quadratic velocity coefficient
    t = Elapsed time

Displacement is the definite integral:

    d = integral of v(t) from 0 to T

The analytical solution is:

    d = v0*T + a*T^2/2 + q*T^3/3

The expected results of the numerical
methods depend on their specific algorithms.

Midpoint:

    M = T * v(T/2)

Trapezoid:

    R = T * (v(0) + v(T)) / 2

Simpson:

    S = T * (v(0) + 4*v(T/2) + v(T)) / 6

Simpson's rule is mathematically exact
for the selected quadratic velocity model,
subject to floating-point rounding.

## 12. Test Case Derivation

| Group | Integration Objective | Tests |
|---|---|---|
| G1 | Concrete algorithm integration | OI01-OI03 |
| G2 | Runtime algorithm replacement | OI04 |
| G3 | Composition and physics consistency | OI05 |
| G4 | Agreement for constant velocity | OI06 |
| G5 | Invalid interface input | OI07 |
| G6 | Virtual invocation verification | OI08 |

Total registered cases:

    3 + 1 + 1 + 1 + 1 + 1 = 8

## 13. Complete Test Cases

| ID | Algorithm | Initial Velocity | Acceleration | Quadratic | Duration | Expected |
|---|---|---:|---:|---:|---:|---|
| OI01 | Midpoint | 0 | 0 | 1 | 2 | 2 |
| OI02 | Trapezoid | 0 | 0 | 1 | 2 | 4 |
| OI03 | Simpson | 0 | 0 | 1 | 2 | 8/3 |
| OI04 | All three | 2 | 3 | 1 | 2 | 12, 14, 38/3 |
| OI05 | Simpson | 10 | Motion acceleration | 0 | 0.1 | 0.95095 |
| OI06 | All three | 5 | 0 | 0 | 4 | 20 each |
| OI07 | Simpson | 10 | 0 | 0 | -1 | Invalid argument |
| OI08 | RecordingIntegrator | 5 | 0 | 0 | 2 | 10 and called=true |

OI05 also checks composition and
cross-function consistency.

## 14. Detailed Test Oracle

### 14.1 OI01: Midpoint Integration

Inputs:

    v0 = 0
    a = 0
    q = 1
    T = 2

Velocity function:

    v(t) = t^2

Midpoint result:

    M = 2 * v(1)
      = 2 * 1
      = 2

Expected displacement: 2 metres.

### 14.2 OI02: Trapezoid Integration

Using the same quadratic velocity model:

    R = 2 * (v(0) + v(2)) / 2
      = 2 * (0 + 4) / 2
      = 4

Expected displacement: 4 metres.

### 14.3 OI03: Simpson Integration

    S = 2 * (v(0) + 4*v(1) + v(2)) / 6

      = 2 * (0 + 4 + 4) / 6

      = 8 / 3

Expected displacement: 8/3 metres.

### 14.4 OI04: Runtime Algorithm Replacement

Inputs:

    v0 = 2
    a = 3
    q = 1
    T = 2

Velocity model:

    v(t) = 2 + 3*t + t^2

Required function values:

    v(0) = 2
    v(1) = 6
    v(2) = 12

Midpoint:

    M = 2 * 6
      = 12

Trapezoid:

    R = 2 * (2 + 12) / 2
      = 14

Simpson:

    S = 2 * (2 + 4*6 + 12) / 6
      = 38 / 3

Expected sequence:

    12, 14, 38/3

The owning base-class pointer is assigned
different concrete Integrator objects.

The same Simulator interface is used
for all three calculations.

### 14.5 OI05: Composition and Physics Integration

A Simulator object is constructed with:

    Mass = 10 kg
    Radius = 0.1 m

Motion inputs:

    Position = 10 m
    Velocity = 10 m/s
    Force = 0 N
    Drag coefficient = 0
    Density = 1.225 kg/m^3
    dt = 0.1 seconds

Since external force and drag are zero:

    a = -9.81 m/s^2

The motion calculation provides this
acceleration to the test driver.

The driver passes the returned acceleration
into Simulator::integrateVelocity.

The prescribed velocity function is:

    v(t) = 10 - 9.81*t

Analytical displacement:

    d = 10*0.1 - 9.81*0.1^2/2
      = 1 - 0.04905
      = 0.95095 m

Expected updated position:

    p = 10 + 0.95095
      = 10.95095 m

The test asserts:

- The contained Cannonball mass is 10 kg.
- Numerical displacement is 0.95095 metres.
- Initial position plus displacement agrees
  with the calculated motion position.

The integration test connects composition,
physics calculations and polymorphic
numerical integration.

It does not imply that calculateMotionStep
directly calls integrateVelocity.

### 14.6 OI06: Constant Velocity

Inputs:

    v0 = 5 m/s
    a = 0
    q = 0
    T = 4 seconds

Velocity is constant:

    v(t) = 5

Expected displacement:

    d = 5 * 4
      = 20 m

All three numerical algorithms must
produce the same result.

The test invokes the algorithms through
a collection of base-class pointers.

### 14.7 OI07: Invalid Duration

Input:

    T = -1 second

The permitted interval is:

    [0, 100] seconds

Expected:

    std::invalid_argument

The Simulator validation rejects the
duration before invoking the integration
algorithm according to the source logic.

The test verifies the exception type.

It does not independently record whether
the concrete algorithm was invoked.

### 14.8 OI08: Virtual Method Dispatch

Inputs:

    v0 = 5 m/s
    a = 0
    q = 0
    T = 2 seconds

The RecordingIntegrator performs a
midpoint calculation.

Expected displacement:

    d = 2 * 5
      = 10 m

Expected invocation evidence:

    called = true

This verifies that the supplied test
implementation is invoked through the
abstract interface.

## 15. Test Double Design

A test double substitutes for a
production dependency during testing.

RecordingIntegrator derives from Integrator
and overrides the integrate method.

It performs a simple numerical calculation
and records whether the method was called.

Its internal Boolean flag begins as false.

During integrate invocation:

    called = true

The flag is mutable because the overridden
interface operation is const.

The test double provides spy-style
interaction verification.

### Verification

| Property | Assertion |
|---|---|
| Expected displacement | EXPECT_NEAR(result, 10, 1e-8) |
| Method invocation | EXPECT_TRUE(method.called) |

The test verifies at least one invocation.

It does not record invocation count,
individual argument values or call ordering.

## 16. Interface Traceability Matrix

| Test | Relevant Interfaces |
|---|---|
| OI01 | OI-I01, OI-I02, OI-I03, OI-I04 |
| OI02 | OI-I01, OI-I02, OI-I03, OI-I04 |
| OI03 | OI-I01, OI-I02, OI-I03, OI-I04 |
| OI04 | OI-I01, OI-I02, OI-I03, OI-I04 |
| OI05 | OI-I01-OI-I06 |
| OI06 | OI-I01, OI-I02, OI-I03, OI-I04 |
| OI07 | OI-I01, OI-I04 |
| OI08 | OI-I01, OI-I02, OI-I03, OI-I04, OI-I07 |

## 17. Object-Oriented Traceability

| Concept | Test Evidence |
|---|---|
| Composition | OI05 |
| Encapsulation | OI05 |
| Abstraction | OI01-OI06, OI08 |
| Inherited virtual implementations | OI01-OI06, OI08 |
| Runtime polymorphism | OI01-OI06, OI08 |
| Runtime algorithm replacement | OI04 |
| Dependency injection | OI01-OI08 |
| Interface validation | OI07 |
| Test-double verification | OI08 |

The matrix describes the object-oriented
behaviour targeted by the tests.

The underlying inheritance and privacy
properties are also examined through
source inspection and OOP unit testing.

## 18. Test Drivers and Test Doubles

Google Test provides the integration
test drivers.

The drivers construct objects, supply
physical parameters and invoke the
selected interfaces.

OI01-OI07 use production implementations.

OI08 supplies RecordingIntegrator as
a test double.

No additional simulated physics components
are required.

## 19. Test Assertions

| Assertion | Purpose |
|---|---|
| EXPECT_NEAR | Verify expected numerical displacement |
| EXPECT_DOUBLE_EQ | Verify stored cannonball mass |
| EXPECT_THROW | Verify invalid duration exception |
| EXPECT_TRUE | Verify recorded virtual invocation |

Absolute numerical tolerance:

    1e-8

Exception messages are not verified.

## 20. Test Implementation

The tests are implemented using Google Test.

The integration executable links against:

    PhysicsSimulatorCore
    GTest::gtest_main

CTest discovers the cases and assigns
the oop-integration label.

Each registered test has a ten-second timeout.

- [C++ integration tests](test.cpp)
- [CMake configuration](../CMakeLists.txt)

## 21. Test Execution

From the repository root:

    cmake -S . -B build
    cmake --build build -j

Execute the OOP integration suite:

    ctest --test-dir build -L "^oop-integration$" --output-on-failure

Alternatively:

    ./build/testing/oop/oop_integration_test

## 22. Test Results

| Metric | Result |
|---|---:|
| Registered cases | 8 |
| Executed cases | 8 |
| Passed | 8 |
| Failed | 0 |
| Successful calculation scenarios | 7 |
| Invalid-input scenarios | 1 |
| Pass rate | 100 percent |

- [Execution results](test_results.txt)

All eight cases passed according to the
recorded CTest execution report.

OI04 and OI06 each exercise three concrete
algorithms but remain individual registered
test cases.

## 23. Coverage and Limitations

The suite examines:

- Integration through an abstract interface.
- Three production numerical algorithms.
- Composition and encapsulated properties.
- Runtime algorithm replacement.
- Physical parameter propagation.
- Constant velocity consistency.
- Invalid integration duration.
- Virtual method delegation.

Limitations:

- Only selected numerical parameter combinations
  are examined.
- The test double records invocation but not
  exact invocation counts or argument values.
- The dedicated suite does not test every
  non-finite input parameter.
- Non-finite displacement handling is not
  directly tested by this integration suite.
- Zero and maximum integration durations
  are not explicitly tested here.
- Exception messages are not checked.
- Numerical algorithms use one interval.
- Memory usage and object lifetime are not
  independently instrumented.
- Interface coverage is based on analytical
  traceability rather than runtime call tracing.

## 24. Related Documentation

- [OOP Testing Overview](../oop_testing.md)
- [OOP Unit Testing](../unit/unit_testing.md)
- [OOP System Testing](../system/system_testing.md)

## 25. Reference

Paul C. Jorgensen, Software Testing: A Craftsman's
Approach, Fourth Edition, CRC Press, 2013.
Object-Oriented and Integration Testing.
