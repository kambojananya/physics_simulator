# Object-Oriented Unit Testing

## 1. Introduction

Object-Oriented Unit Testing verifies individual
classes, member functions, object state and
object-oriented relationships.

Unlike purely procedural unit testing, OOP testing
also considers object invariants, encapsulation,
composition, inheritance, abstraction, polymorphism
and object lifetime.

The selected classes are tested through their
public interfaces and relevant type relationships.

## 2. Objectives

The objectives are to:

- Verify correct object initialization.
- Verify access to encapsulated object properties.
- Verify protection of object invariants.
- Verify composition relationships.
- Verify independent object state.
- Verify inheritance relationships.
- Verify abstract interface implementations.
- Verify runtime polymorphic behaviour.
- Verify numerical integration algorithms.
- Verify invalid integration input handling.
- Verify polymorphic ownership and replacement.

## 3. Classes Under Test

| Class | Responsibility |
|---|---|
| Cannonball | Encapsulates physical properties |
| Simulator | Contains a Cannonball and provides physics operations |
| Integrator | Defines an abstract numerical integration interface |
| MidpointIntegrator | Implements midpoint integration |
| TrapezoidIntegrator | Implements trapezoidal integration |
| SimpsonIntegrator | Implements Simpson's integration rule |

### Source Code

- [Simulator.hpp](../../../Simulator.hpp)
- [Simulator.cpp](../../../Simulator.cpp)
- [Integrator.hpp](../../../Integrator.hpp)
- [Integrator.cpp](../../../Integrator.cpp)

## 4. Assumptions and Constraints

| ID | Assumption or Constraint |
|---|---|
| A01 | Cannonball mass and radius are encapsulated. |
| A02 | Mass must be finite and within [5, 50] kg. |
| A03 | Radius must be finite and within [0.05, 0.50] metres. |
| A04 | Invalid cannonball construction throws std::invalid_argument. |
| A05 | Each Simulator contains its own Cannonball object. |
| A06 | getCannonball provides a constant reference. |
| A07 | Integrator is an abstract base class. |
| A08 | Concrete integrators publicly inherit from Integrator. |
| A09 | Each concrete integrator overrides integrate. |
| A10 | The base class has a virtual destructor. |
| A11 | The integration callable must not be empty. |
| A12 | Both integration limits must be finite. |
| A13 | Numerical integration uses a single interval. |
| A14 | Algorithm-specific approximations are expected. |
| A15 | Invalid integration arguments throw std::invalid_argument. |
| A16 | Numerical comparisons use an absolute tolerance of 1e-9. |
| A17 | Tests use real production classes. |

The numerical cannonball ranges are simulator
design constraints.

The Integrator interface does not require the
upper limit to be greater than the lower limit.
The implementation validates finiteness and
callable availability.

## 5. Object-Oriented Class Diagram

![Object-oriented class relationships](../../../docs/images/oop_unit_uml.png)

- [Graphviz source](../../../docs/images/oop_unit_uml.dot)

The diagram illustrates composition between
Simulator and Cannonball, and inheritance
between Integrator and its concrete subclasses.

Simulator also uses the abstract Integrator
interface for numerical displacement calculations.

The diagram presents selected relationships
and operations relevant to OOP testing.

## 6. Encapsulation Testing

Encapsulation protects object state by restricting
direct access to internal attributes.

The Cannonball class encapsulates its physical
properties and provides public accessor methods.

### 6.1 Object Invariants

A class invariant is a condition that must remain
satisfied for every successfully constructed object.

| Attribute | Invariant |
|---|---|
| Mass | Finite and within [5, 50] kg |
| Radius | Finite and within [0.05, 0.50] metres |

The constructor rejects values that violate
the permitted numerical intervals.

### 6.2 Selected Tests

| ID | Input | Expected |
|---|---|---|
| OU01 | Mass 10, radius 0.1 | getMass returns 10 |
| OU02 | Mass 10, radius 0.2 | getRadius returns 0.2 |
| OU03 | Mass 0, radius 0.1 | Invalid argument exception |
| OU04 | Mass 10, radius -0.1 | Invalid argument exception |

OU01 and OU02 verify correct initialization
and access through public member functions.

OU03 and OU04 verify rejection of selected
invalid object states.

The privacy of attributes is established
through source-code inspection.

The runtime tests verify observable behaviour
associated with encapsulation rather than
directly testing C++ access-control syntax.

## 7. Composition Testing

Composition represents a strong ownership
relationship between objects.

The Simulator contains a Cannonball object
as part of its internal state.

### 7.1 Composition Relationship

    Simulator
        |
        | contains
        v
    Cannonball

The simulator provides controlled read access
to the contained cannonball through getCannonball.

### 7.2 OU05: Contained Object

Input:

    Simulator mass = 15 kg
    Simulator radius = 0.2 m

Expected:

    Contained cannonball mass = 15
    Contained cannonball radius = 0.2

This test verifies that constructor parameters
are correctly propagated into the contained
Cannonball object.

### 7.3 OU06: Independent Objects

Two simulator objects are constructed:

    First simulator: mass 10, radius 0.1
    Second simulator: mass 20, radius 0.2

Expected:

    First stored mass = 10
    Second stored mass = 20

The addresses of the two contained Cannonball
objects must be different.

This verifies independent object identity
and selected stored properties.

The test does not independently verify every
aspect of object lifetime or copy semantics.

## 8. Abstraction Testing

Abstraction exposes essential operations through
a common interface while allowing implementations
to vary.

Integrator defines the following pure virtual
operation:

    integrate(function, a, b)

The base class also defines a virtual destructor.

The concrete integration classes implement
the common operation using different algorithms.

The abstract nature of Integrator is established
through inspection of its pure virtual method.

OU10-OU12 and OU15 verify behaviour through
the abstract interface.

## 9. Inheritance Testing

Inheritance allows concrete classes to implement
the operations defined by a base class.

The hierarchy is:

    Integrator
        |
        +-- MidpointIntegrator
        |
        +-- TrapezoidIntegrator
        |
        +-- SimpsonIntegrator

The tests use the C++ type trait is_base_of_v
to verify the expected inheritance relationships.

| ID | Derived Class | Base Class | Expected |
|---|---|---|---|
| OU07 | MidpointIntegrator | Integrator | True |
| OU08 | TrapezoidIntegrator | Integrator | True |
| OU09 | SimpsonIntegrator | Integrator | True |

The type-trait assertions verify the existence
of the base-class relationships.

Public inheritance is additionally established
by inspecting the declarations and successful
base-reference conversions in the polymorphism tests.

## 10. Runtime Polymorphism

Polymorphism allows the same interface operation
to execute different implementations according
to the concrete object type.

For example:

    MidpointIntegrator midpoint;
    const Integrator& integrator = midpoint;

Calling integrate through the base reference
must execute the MidpointIntegrator override.

Equivalent tests are performed with the
TrapezoidIntegrator and SimpsonIntegrator classes.

| Test | Concrete Object | Access Type |
|---|---|---|
| OU10 | MidpointIntegrator | const Integrator reference |
| OU11 | TrapezoidIntegrator | const Integrator reference |
| OU12 | SimpsonIntegrator | const Integrator reference |

All three tests use the same input function
and integration interval.

The expected outputs differ because the
algorithms use different approximation rules.

## 11. Numerical Integration Specification

The selected mathematical test function is:

    f(x) = x^2

The integration interval is:

    a = 0
    b = 2

The exact analytical integral is:

    integral of x^2 from 0 to 2
        = [x^3 / 3] from 0 to 2
        = 8 / 3

The concrete implementations use different
single-interval numerical integration rules.

## 12. Algorithm-Specific Test Oracles

### 12.1 OU10: Midpoint Integration

Mathematical specification:

    M = (b-a) * f((a+b)/2)

Substitute the selected values:

    M = (2-0) * f(1)
      = 2 * 1
      = 2

Expected result:

    2.0

The midpoint rule underestimates the exact
integral for this selected convex function.

### 12.2 OU11: Trapezoidal Integration

Mathematical specification:

    T = (b-a) * (f(a)+f(b)) / 2

Substitute the selected values:

    T = 2 * (0+4) / 2
      = 4

Expected result:

    4.0

The trapezoidal rule overestimates the exact
integral for this selected convex function.

### 12.3 OU12: Simpson Integration

Mathematical specification:

    S = (b-a) / 6
        * (f(a) + 4*f((a+b)/2) + f(b))

Substitute the selected values:

    S = 2 / 6 * (0 + 4*1 + 4)
      = 16 / 6
      = 8 / 3

Expected result:

    8.0 / 3.0

Simpson's rule integrates the selected
quadratic function exactly in mathematical
arithmetic, subject to floating-point rounding.

### 12.4 Algorithm Comparison

| Algorithm | Expected Result | Absolute Approximation Error |
|---|---:|---:|
| Midpoint | 2 | 2/3 |
| Trapezoid | 4 | 4/3 |
| Simpson | 8/3 | 0 mathematically |

The approximation error is not a test failure.

Each algorithm must produce its own
mathematically specified result.

The test assertion tolerance is distinct
from the numerical approximation error.

## 13. Invalid Integration Input Testing

The integration implementations share
a validation helper.

The helper verifies:

- The supplied callable is not empty.
- The lower integration limit is finite.
- The upper integration limit is finite.

### 13.1 OU13: Invalid Integration Limits

Concrete implementation:

    SimpsonIntegrator

Inputs:

    Function = x^2
    Lower limit = 0
    Upper limit = positive infinity

Expected:

    std::invalid_argument

The upper limit violates the finite-number
requirement.

### 13.2 OU14: Empty Callable

Concrete implementation:

    MidpointIntegrator

Inputs:

    Function = empty std::function
    Lower limit = 0
    Upper limit = 2

Expected:

    std::invalid_argument

An empty callable cannot provide values
for the integration algorithm.

The helper must reject it before evaluation.

These cases verify selected validation
behaviours through the concrete interfaces.

## 14. Polymorphic Ownership and Object Lifetime

### OU15: Runtime Algorithm Replacement

The test creates an owning base-class pointer:

    std::unique_ptr<Integrator>

The pointer initially owns a MidpointIntegrator.

It is subsequently assigned a newly created
TrapezoidIntegrator and then a SimpsonIntegrator.

The expected sequence is:

| Stage | Concrete Object | Expected Result |
|---|---|---:|
| 1 | MidpointIntegrator | 2 |
| 2 | TrapezoidIntegrator | 4 |
| 3 | SimpsonIntegrator | 8/3 |

The same base-class pointer type is used
throughout the test.

The test also verifies:

    std::has_virtual_destructor_v<Integrator>

Expected result:

    True

The virtual destructor supports correct
destruction through the base-class pointer.

The unique_ptr manages ownership and destroys
the previously owned object when replaced.

The test verifies successful algorithm
replacement, expected polymorphic results
and the virtual-destructor type property.

It does not independently measure memory
leaks or record destructor invocations.

## 15. Complete Unit Test Cases

| ID | Concept | Input or Operation | Expected Result |
|---|---|---|---|
| OU01 | Encapsulation | Cannonball(10, 0.1), getMass | 10 |
| OU02 | Encapsulation | Cannonball(10, 0.2), getRadius | 0.2 |
| OU03 | Object invariant | Cannonball(0, 0.1) | Invalid argument |
| OU04 | Object invariant | Cannonball(10, -0.1) | Invalid argument |
| OU05 | Composition | Simulator(15, 0.2) | Stored mass 15 and radius 0.2 |
| OU06 | Independent state | Two simulator objects | Different masses and object addresses |
| OU07 | Inheritance | Midpoint base-class relationship | True |
| OU08 | Inheritance | Trapezoid base-class relationship | True |
| OU09 | Inheritance | Simpson base-class relationship | True |
| OU10 | Polymorphism | Midpoint through base reference | 2 |
| OU11 | Polymorphism | Trapezoid through base reference | 4 |
| OU12 | Polymorphism | Simpson through base reference | 8/3 |
| OU13 | Validation | Simpson with infinite upper limit | Invalid argument |
| OU14 | Validation | Midpoint with empty callable | Invalid argument |
| OU15 | Polymorphic ownership | Replace concrete integrator objects | Correct results and virtual destructor |

## 16. Test Case Derivation

The tests are derived from the responsibilities
and relationships of the selected classes.

| Group | Design Basis | Tests |
|---|---|---|
| G1 | Object attributes and invariants | OU01-OU04 |
| G2 | Composition and independent state | OU05-OU06 |
| G3 | Inheritance relationships | OU07-OU09 |
| G4 | Overridden numerical operations | OU10-OU12 |
| G5 | Invalid integration arguments | OU13-OU14 |
| G6 | Runtime replacement and ownership | OU15 |

Total:

    4 + 2 + 3 + 3 + 2 + 1
    = 15 test cases

This classification provides a non-overlapping
count of the registered tests.

Individual tests may support more than one
object-oriented concept.

## 17. Object-Oriented Traceability

| Concept | Source Evidence | Runtime Test Evidence |
|---|---|---|
| Encapsulation | Private attributes and public getters | OU01-OU04 |
| Object invariants | Constructor validation | OU03-OU04 |
| Composition | Contained Cannonball member | OU05-OU06 |
| Abstraction | Pure virtual integrate method | OU10-OU12, OU15 |
| Inheritance | Derived class declarations | OU07-OU09 |
| Polymorphism | Virtual methods and overrides | OU10-OU12, OU15 |
| Ownership | unique_ptr and virtual destructor | OU15 |
| Input validation | Shared validation helper | OU13-OU14 |

The traceability matrix combines source-level
evidence with automated behavioural tests.

It does not claim that every language-level
property is independently measured at runtime.

## 18. Test Oracle

The following oracle types are used:

| Oracle Type | Tests |
|---|---|
| Expected object properties | OU01, OU02, OU05, OU06 |
| Exception behaviour | OU03, OU04, OU13, OU14 |
| Type relationship | OU07-OU09 |
| Mathematical numerical results | OU10-OU12 |
| Polymorphic result sequence and type property | OU15 |

Google Test assertions include:

| Assertion | Purpose |
|---|---|
| EXPECT_DOUBLE_EQ | Verify stored floating-point properties |
| EXPECT_THROW | Verify invalid argument exceptions |
| EXPECT_NE | Verify different contained-object addresses |
| EXPECT_TRUE | Verify type relationships and properties |
| EXPECT_NEAR | Verify numerical integration results |

Numerical comparison tolerance:

    1e-9

Exception messages are not checked.

## 19. Test Implementation

The tests are implemented using Google Test.

The OOP unit executable links against:

    PhysicsSimulatorCore
    GTest::gtest_main

Compiler warnings are enabled:

    -Wall
    -Wextra
    -Wpedantic

CTest discovers the individual Google Test cases
and assigns the oop-unit label.

Each test has a ten-second timeout.

### Implementation Files

- [Unit test implementation](test.cpp)
- [OOP CMake configuration](../CMakeLists.txt)

## 20. Test Execution

From the repository root:

    cmake -S . -B build
    cmake --build build -j

Execute OOP unit tests:

    ctest --test-dir build -L "^oop-unit$" --output-on-failure

Alternatively, execute the Google Test binary:

    ./build/testing/oop/oop_unit_test

## 21. Test Results

| Test Group | Executed | Passed | Failed |
|---|---:|---:|---:|
| Encapsulation and invariants | 4 | 4 | 0 |
| Composition and independent state | 2 | 2 | 0 |
| Inheritance | 3 | 3 | 0 |
| Polymorphism | 3 | 3 | 0 |
| Integration argument validation | 2 | 2 | 0 |
| Runtime replacement and ownership | 1 | 1 | 0 |
| Total | 15 | 15 | 0 |

Overall pass rate: 100 percent.

- [Execution results](test_results.txt)

All 15 implemented unit tests passed according
to the recorded Google Test execution report.

## 22. Coverage and Limitations

The suite examines:

- Object initialization and accessors.
- Selected object invariant violations.
- Composition relationships.
- Independent contained objects.
- Abstract interface behaviour.
- Inheritance.
- Runtime virtual dispatch.
- Numerical algorithm correctness.
- Selected invalid integration inputs.
- Polymorphic object replacement.

Limitations:

- Not every possible constructor input is tested.
- Attribute privacy is verified through source inspection.
- Not every inherited operation is exhaustively tested.
- The dedicated numerical tests use one quadratic function.
- Reverse and zero-width intervals are not explicitly
  tested by this dedicated unit suite.
- Every validation branch is not tested independently
  through every concrete integrator.
- Exception messages are not verified.
- Copy and move semantics are not explicitly examined.
- Destructor invocation counts are not recorded.
- Memory leaks are not independently measured.
- Passing these tests does not prove correctness
  for every possible object state or callable.

Interactions between the numerical integration
hierarchy and Simulator are examined separately
through Object-Oriented Integration Testing.

Complete command-line scenarios are examined
through Object-Oriented System Testing.

## 23. Related Documentation

- [OOP testing overview](../oop_testing.md)
- [OOP integration testing](../integration/integration_testing.md)
- [OOP system testing](../system/system_testing.md)

## 24. Reference

Paul C. Jorgensen, Software Testing: A Craftsman's
Approach, Fourth Edition, CRC Press, 2013.
Object-Oriented Testing.
