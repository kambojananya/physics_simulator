# Integration Testing

## 1. Introduction

Integration Testing verifies interactions between
individual software units after they are combined
into larger functional components.

Although individual units may pass their unit tests,
defects can still occur when values are exchanged
between components.

Integration Testing examines:

- Component interfaces.
- Parameter passing.
- Intermediate result propagation.
- Dependencies between units.
- Exception propagation.
- Combined mathematical calculations.

## 2. Objectives

The objectives of this integration testing suite are to:

- Verify cannonball properties used in drag calculations.
- Verify the relationship between radius, area and drag.
- Verify propagation of drag into acceleration.
- Verify acceleration used in motion calculations.
- Verify correct drag direction.
- Verify propagation of invalid-input exceptions.
- Verify compatibility between component input domains.
- Verify consistency between motion and landing calculations.

## 3. Selected Integration Units

| ID | Unit | Responsibility |
|---|---|---|
| U01 | Cannonball constructor | Initialize and validate mass and radius |
| U02 | Cannonball::getMass | Return stored mass |
| U03 | Cannonball::getArea | Calculate cross-sectional area |
| U04 | Simulator::getCannonball | Provide access to contained cannonball |
| U05 | Simulator::calculateDrag | Calculate signed aerodynamic drag |
| U06 | Simulator::calculateAcceleration | Calculate vertical acceleration |
| U07 | Simulator::calculateMotionStep | Combine physics calculations |
| U08 | Simulator::simulateLanding | Calculate landing results |

The selected units form a subset of the simulator.

Numerical integrator polymorphism is examined
separately in Object-Oriented Testing.

### Source Code

- [Simulator.hpp](../../Simulator.hpp)
- [Simulator.cpp](../../Simulator.cpp)

## 4. Integration Testing Strategies

### 4.1 Top-Down Integration

Testing begins with higher-level components
and progressively integrates lower-level units.

Stubs may be required to represent lower-level
components that are not yet integrated.

### 4.2 Bottom-Up Integration

Testing begins with lower-level units and
progressively combines them into higher-level
functional components.

Test drivers may be used to invoke the
selected lower-level components.

### 4.3 Sandwich Integration

Combines top-down and bottom-up integration
strategies.

Higher-level and lower-level components are
integrated toward an intermediate layer.

### 4.4 Big-Bang Integration

All selected components are combined before
their interactions are tested.

This approach may make interface failures
more difficult to isolate.

### 4.5 Method Selection

| Strategy | Main Benefit | Main Limitation |
|---|---|---|
| Top-down | Early testing of high-level behaviour | May require stubs |
| Bottom-up | Lower-level failures can be isolated | May require drivers |
| Sandwich | Parallel integration opportunities | Greater coordination |
| Big-bang | Simple initial integration arrangement | Difficult fault isolation |

A bottom-up-oriented integration test design
was selected for the simulator.

The tests progress conceptually from cannonball
properties to drag, acceleration and integrated
motion calculations.

This hierarchy describes the test design.
It does not establish a historical execution
or development order for the tests.

## 5. Assumptions and Constraints

| ID | Assumption or Constraint |
|---|---|
| A01 | Motion occurs in one vertical dimension. |
| A02 | Gravity is constant at -9.81 m/s^2. |
| A03 | Positive velocity represents upward motion. |
| A04 | Negative velocity represents downward motion. |
| A05 | Cannonball mass must be finite and within [5, 50] kg. |
| A06 | Radius must be finite and within [0.05, 0.50] metres. |
| A07 | Drag coefficient must be finite and within [0, 1]. |
| A08 | Fluid density must be finite and positive. |
| A09 | Drag calculation velocity must be within [-100, 100] m/s. |
| A10 | External force must be within [0, 1000] N. |
| A11 | Acceleration accepts signed drag within [-100, 100] N. |
| A12 | Motion position must be finite. |
| A13 | Motion time step must be finite and within (0, 1] seconds. |
| A14 | Acceleration is treated as constant during one motion step. |
| A15 | Invalid inputs throw std::invalid_argument. |
| A16 | Real production components are used. |
| A17 | Google Test provides the test drivers. |
| A18 | Numerical comparisons use an absolute tolerance of 1e-8. |
| A19 | Landing simulation excludes aerodynamic drag. |
| A20 | Landing and motion comparisons use equivalent gravity-only conditions. |

The numerical restrictions are simulator
design constraints rather than universal
physical limits.

All stated numerical input intervals require
finite values.

## 6. Component Interfaces

| Component | Inputs | Output |
|---|---|---|
| Cannonball constructor | Mass, radius | Initialized object |
| getMass | Stored cannonball properties | Mass |
| getArea | Stored radius | Cross-sectional area |
| getCannonball | Simulator object | Constant cannonball reference |
| calculateDrag | Coefficient, density, velocity | Signed drag force |
| calculateAcceleration | Mass, external force, drag | Vertical acceleration |
| calculateMotionStep | Position, velocity, force, coefficient, density, dt | MotionStepResult |
| simulateLanding | Initial height, initial velocity | LandingResult |

### 6.1 MotionStepResult

| Field | Description |
|---|---|
| position | Updated vertical position |
| velocity | Updated vertical velocity |
| acceleration | Calculated acceleration |
| drag | Calculated signed drag force |

### 6.2 LandingResult

| Field | Description |
|---|---|
| time | Total landing time |
| velocity | Final landing velocity |
| position | Final ground position |
| steps | Number of simulation iterations |

## 7. Integration Hierarchy

### Level 1: Cannonball Properties

Foundation components:

    Cannonball constructor
    getMass()
    getArea()
    getCannonball()

These components provide the physical
properties required by higher-level operations.

### Level 2: Physics Calculations

    calculateDrag()
    calculateAcceleration()

These components transform physical properties
and force inputs into intermediate results.

### Level 3: Integrated Motion

    calculateMotionStep()

This function combines drag, stored mass,
acceleration and kinematic equations.

### Level 4: Cross-Function Consistency

    calculateMotionStep()
    simulateLanding()

These independently implemented functions
are compared under equivalent gravity-only
conditions.

The consistency test does not imply that
calculateMotionStep calls simulateLanding.

## 8. Component Interaction Graph

![Integration interaction graph](../../docs/images/integration_graph.png)

- [Graphviz source](../../docs/images/integration_graph.dot)

Solid arrows represent function calls.

Dashed arrows represent data dependencies,
reference relationships or test comparisons.

## 9. Integration Interfaces Under Test

| Interface | Producer | Consumer | Transferred Information |
|---|---|---|---|
| I01 | Cannonball properties | getArea | Radius |
| I02 | getArea | calculateDrag | Cross-sectional area |
| I03 | Cannonball properties | getMass | Stored mass |
| I04 | calculateDrag | Acceleration calculation | Signed drag force |
| I05 | getMass | Acceleration calculation | Cannonball mass |
| I06 | calculateAcceleration | Motion equations | Vertical acceleration |
| I07 | Motion equations | MotionStepResult | Position and velocity |
| I08 | Validation and physics units | Caller | Invalid-input exceptions |
| I09 | Motion and landing functions | Test driver | Comparable physical results |

IT03 explicitly passes the drag and mass
results into calculateAcceleration.

IT04-IT08 exercise the production integration
of these components through calculateMotionStep,
subject to the path taken by each test.

## 10. Mathematical Specification

### 10.1 Cross-Sectional Area

For a spherical cannonball:

    A = pi * r^2

Where:

    A = Cross-sectional area in m^2
    r = Radius in metres

### 10.2 Signed Aerodynamic Drag

    Fd = -0.5 * C * rho * A * v * abs(v)

Where:

    Fd = Signed drag force in newtons
    C = Drag coefficient
    rho = Fluid density in kg/m^3
    A = Cross-sectional area in m^2
    v = Signed velocity in m/s

Drag opposes the direction of motion.

For upward motion:

    v > 0
    Fd <= 0

For downward motion:

    v < 0
    Fd >= 0

When the coefficient is zero,
the drag force is zero.

### 10.3 Acceleration

Newton's second law:

    ma = F + Fd + mg

Therefore:

    a = (F + Fd) / m - 9.81

### 10.4 Updated Velocity

    v_next = v + a * dt

### 10.5 Updated Position

    p_next = p + v * dt + 0.5 * a * dt^2

The acceleration is assumed constant during
the selected motion interval.

The motion function represents one integrated
physics step, rather than a complete continuously
coupled aerodynamic trajectory solver.

## 11. Integration Test Groups

| Group | Integrated Components | Tests |
|---|---|---|
| G1 | Radius, area and drag | IT01, IT02 |
| G2 | Mass, drag and acceleration | IT03 |
| G3 | Drag, acceleration and motion | IT04, IT05, IT06 |
| G4 | Validation and exception propagation | IT07, IT08, IT09 |
| G5 | Motion and landing consistency | IT10 |

The groups establish increasing functional
scope within the selected test design.

## 12. Complete Test Cases

| ID | Test Scenario | Expected Behaviour |
|---|---|---|
| IT01 | Radius and area used in drag | Correct area and drag |
| IT02 | Radius doubled | Drag magnitude increases by factor of four |
| IT03 | Drag and mass passed into acceleration | Correct acceleration |
| IT04 | Gravity-only motion | Correct acceleration, velocity and position |
| IT05 | Upward motion with drag | Correct signed drag and integrated motion |
| IT06 | Downward motion with drag | Positive drag opposing downward motion |
| IT07 | Invalid external force | Exception propagates through motion function |
| IT08 | Calculated drag outside acceleration domain | Exception propagates from acceleration validation |
| IT09 | Invalid time step | Motion interface rejects the input |
| IT10 | Gravity-only motion and landing comparison | Consistent final position and velocity |

## 13. Detailed Test Case Derivation

### 13.1 IT01: Area and Drag

Inputs:

    Mass = 10 kg
    Radius = 0.10 m
    Coefficient = 0.47
    Density = 1.225 kg/m^3
    Velocity = 20 m/s

Expected area:

    A = pi * 0.10^2
      = 0.01 * pi

Expected drag:

    Fd = -0.5 * 0.47 * 1.225
         * 0.01 * pi * 400

The test verifies the area calculation and
its use in the aerodynamic drag calculation.

### 13.2 IT02: Radius and Drag Scaling

Inputs:

    Small radius = 0.10 m
    Large radius = 0.20 m

All other physical inputs remain unchanged.

Since area is proportional to the square
of the radius:

    A_large / A_small
        = (0.20 / 0.10)^2
        = 4

Since drag is proportional to area:

    Fd_large = 4 * Fd_small

The test also verifies that the drag
for upward motion is negative.

This is a metamorphic relationship used
within the integration test design.

### 13.3 IT03: Drag and Acceleration

Inputs:

    Mass = 10 kg
    Radius = 0.10 m
    External force = 100 N
    Coefficient = 0.47
    Density = 1.225 kg/m^3
    Velocity = 20 m/s

Expected drag:

    Fd = -0.5 * 0.47 * 1.225
         * pi * 0.01 * 400

Expected acceleration:

    a = (100 + Fd) / 10 - 9.81

The test driver obtains the actual drag
and stored mass before invoking the
acceleration function.

An independent mathematical expression
provides the expected acceleration.

### 13.4 IT04: Gravity-Only Motion

Inputs:

    Mass = 10 kg
    Radius = 0.10 m
    Position = 10 m
    Velocity = 0 m/s
    External force = 0 N
    Coefficient = 0
    Density = 1.225 kg/m^3
    dt = 0.1 seconds

Expected drag:

    Fd = 0 N

Expected acceleration:

    a = -9.81 m/s^2

Expected velocity:

    v_next = 0 - 9.81 * 0.1
           = -0.981 m/s

Expected position:

    p_next = 10 + 0 - 0.5 * 9.81 * 0.1^2
           = 9.95095 m

All four returned motion fields are checked.

### 13.5 IT05: Upward Motion with Drag

Inputs:

    Mass = 10 kg
    Radius = 0.10 m
    Position = 10 m
    Velocity = 20 m/s
    External force = 100 N
    Coefficient = 0.47
    Density = 1.225 kg/m^3
    dt = 0.1 seconds

Expected drag:

    Fd = -0.5 * 0.47 * 1.225
         * pi * 0.01 * 400

Expected acceleration:

    a = (100 + Fd) / 10 - 9.81

Expected velocity:

    v_next = 20 + a * 0.1

Expected position:

    p_next = 12 + 0.005 * a

The test verifies all four returned
MotionStepResult fields against the
mathematical specification.

### 13.6 IT06: Downward Motion with Drag

Inputs:

    Mass = 10 kg
    Radius = 0.10 m
    Position = 10 m
    Velocity = -20 m/s
    External force = 0 N
    Coefficient = 0.47
    Density = 1.225 kg/m^3
    dt = 0.1 seconds

Expected drag:

    Fd = 0.5 * 0.47 * 1.225
         * pi * 0.01 * 400

Expected acceleration:

    a = Fd / 10 - 9.81

Expected velocity:

    v_next = -20 + a * 0.1

Expected position:

    p_next = 8 + 0.005 * a

Additional expected relationships:

    Fd > 0
    a > -9.81

Positive aerodynamic drag opposes
the downward velocity.

For the selected inputs, acceleration
remains downward but has a smaller
magnitude than gravity alone.

### 13.7 IT07: Invalid Force Propagation

Inputs:

    Mass = 10 kg
    Radius = 0.10 m
    Position = 10 m
    Velocity = 20 m/s
    External force = -1 N
    Coefficient = 0.47
    Density = 1.225 kg/m^3
    dt = 0.1 seconds

The external force violates its
permitted interval of [0, 1000] N.

The motion function calculates drag
and then invokes calculateAcceleration.

The acceleration function rejects
the invalid external force.

Expected result:

    std::invalid_argument

The test verifies the exception type
at the integrated motion interface.

### 13.8 IT08: Excessive Drag Propagation

Inputs:

    Mass = 10 kg
    Radius = 0.50 m
    Position = 10 m
    Velocity = 100 m/s
    External force = 0 N
    Coefficient = 1.0
    Density = 1.225 kg/m^3
    dt = 0.1 seconds

Expected area:

    A = pi * 0.50^2
      = 0.25 * pi

Calculated drag:

    Fd = -0.5 * 1.0 * 1.225
         * 0.25 * pi * 10000

The resulting drag is below -100 N.

Although the individual drag inputs
are valid, the calculated output falls
outside the permitted acceleration
input domain of [-100, 100] N.

The test first verifies that the
calculated drag is below -100 N.

It then verifies that the integrated
motion function rejects this value.

Expected result:

    std::invalid_argument

This case exposes an interface domain
restriction between two otherwise valid
physics operations.

It verifies the current rejection policy,
rather than claiming that all valid drag
inputs can be used in a motion calculation.

### 13.9 IT09: Invalid Time Step

Inputs:

    Mass = 10 kg
    Radius = 0.10 m
    Position = 10 m
    Velocity = 0 m/s
    External force = 0 N
    Coefficient = 0
    Density = 1.225 kg/m^3
    dt = 0 seconds

The time step must be strictly positive.

Expected result:

    std::invalid_argument

This test verifies validation at the
higher-level motion interface.

The invalid time step is rejected before
drag and acceleration calculations occur.

### 13.10 IT10: Motion and Landing Consistency

Inputs:

    Mass = 10 kg
    Radius = 0.10 m
    Initial height = 0.0001 m
    Initial velocity = 0 m/s
    External force = 0 N
    Coefficient = 0
    Density = 1.225 kg/m^3

Analytical landing time:

    t = sqrt(2 * height / 9.81)
      = sqrt(0.0002 / 9.81)

The expected landing time is less
than the standard landing time step
of 0.01 seconds.

The motion calculation uses the
analytical landing time as its dt.

Both functions operate under
equivalent gravity-only conditions.

Expected relationships:

    landing.time = analytical landing time
    motion.position = landing.position
    motion.velocity = landing.velocity
    landing.steps = 1

The test compares the two independent
implementations of gravity-only motion.

This is a cross-function consistency
test, not a direct function-call
integration between the two functions.

## 14. Interface Domain Compatibility

Integration can reveal failures that
individual unit tests do not expose.

The calculateDrag function accepts:

    Radius: [0.05, 0.50]
    Coefficient: [0, 1]
    Velocity: [-100, 100]
    Density: finite and positive

However, the calculateAcceleration
function accepts drag only within:

    [-100, 100] N

Therefore, valid calculateDrag inputs
can generate an output that is invalid
for calculateAcceleration.

IT08 specifically examines this interface
domain mismatch.

The current integrated behaviour is
to reject the calculation through
std::invalid_argument.

This is a documented design limitation.

## 15. Interface Traceability Matrix

| Test | Primary Interface or Behaviour |
|---|---|
| IT01 | I01, I02: Radius and area propagated into drag |
| IT02 | I01, I02: Radius-to-drag scaling relationship |
| IT03 | I02, I03, I04, I05: Area, mass and drag combined |
| IT04 | I01-I07: Gravity-only integrated motion |
| IT05 | I01-I07: Upward motion with aerodynamic drag |
| IT06 | I01-I07: Downward motion with aerodynamic drag |
| IT07 | I01-I05, I08: Invalid-force exception propagation |
| IT08 | I01-I05, I08: Drag-domain incompatibility |
| IT09 | I08: Higher-level time-step validation |
| IT10 | I01-I07, I09: Motion and landing consistency |

The matrix identifies interfaces and
behaviours exercised by the test design.

It is an analytical traceability
matrix rather than an instrumented
interface coverage measurement.

## 16. Test Drivers and Stubs

Google Test provides the test driver
for each integration scenario.

The driver:

- Constructs the simulator objects.
- Supplies selected physical inputs.
- Invokes the relevant production units.
- Calculates independent expected results.
- Verifies actual returned values.
- Verifies expected exceptions.

No artificial physics stubs or mocks
are used by this integration suite.

All selected components are real
production implementations.

## 17. Test Oracle

Expected values are calculated using
physical equations and analytical
relationships.

The following oracle types are used:

| Oracle Type | Tests |
|---|---|
| Independent mathematical calculations | IT01, IT03-IT06 |
| Metamorphic relationship | IT02 |
| Exception oracle | IT07-IT09 |
| Cross-function consistency and analytical time | IT10 |

Google Test assertions:

| Assertion | Purpose |
|---|---|
| EXPECT_NEAR | Compare numerical results |
| EXPECT_DOUBLE_EQ | Compare expected zero drag |
| EXPECT_LT | Verify negative drag |
| EXPECT_GT | Verify positive drag and acceleration relationship |
| ASSERT_LT | Confirm excessive calculated drag before integration |
| EXPECT_THROW | Verify invalid-input exceptions |
| EXPECT_EQ | Verify exact landing iteration count |

The absolute numerical tolerance
used by the suite is:

    1e-8

Exception messages are not verified.

## 18. Test Implementation

The tests are implemented using Google Test.

The integration executable links against:

    PhysicsSimulatorCore
    GTest::gtest_main

Compiler warnings are enabled using:

    -Wall
    -Wextra
    -Wpedantic

CTest discovers the individual Google Test
cases using the integration label.

Each registered test has a timeout
of 10 seconds.

### Implementation Files

- [Integration test implementation](integration_testing.cpp)
- [CMake configuration](CMakeLists.txt)

## 19. Test Execution

From the repository root, using the
documented development environment:

    cmake -S . -B build
    cmake --build build -j
    ctest --test-dir build -L "^integration$" --output-on-failure

Alternatively, run the Google Test binary:

    ./build/testing/integration/integration_testing_test

## 20. Test Results

| Metric | Result |
|---|---:|
| Planned test cases | 10 |
| Executed test cases | 10 |
| Passed | 10 |
| Failed | 0 |
| Successful calculation and consistency scenarios | 7 |
| Invalid-input and interface rejection scenarios | 3 |
| Pass rate | 100 percent |

- [Execution results](test_results.txt)

All ten integration tests passed according
to the recorded execution report.

## 21. Coverage and Limitations

The integration suite examines:

- Cannonball properties and drag.
- Radius and drag scaling.
- Drag and acceleration.
- Acceleration and motion equations.
- Upward and downward motion.
- Interface validation.
- Exception propagation.
- Cross-function consistency.

Limitations:

- Only a selected subset of units is tested.
- Interface input combinations are not exhaustive.
- Calculated drag may exceed the acceleration domain.
- Exception messages are not verified.
- Runtime call traces are not independently recorded.
- The motion function assumes constant acceleration
  during the selected interval.
- The landing function excludes aerodynamic drag.
- IT10 verifies only the selected gravity-only scenario.
- Multiple simultaneous interface failures are not
  exhaustively examined.
- Passing the suite does not prove that all possible
  component interactions are correct.

The suite complements the unit, system and
object-oriented testing activities.

## 22. References

- Paul C. Jorgensen, Software Testing: A Craftsman's
  Approach, Fourth Edition, CRC Press, 2013.
  Integration Testing.

- Newton's second law of motion and
  constant-acceleration kinematic equations.
