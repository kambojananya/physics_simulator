# Backward Slice Testing

## 1. Introduction

Slice Testing is a white-box testing technique
that examines statements influencing selected
variables at particular program points.

A program slice identifies relevant statements
according to data dependencies and control
dependencies.

Unlike Path Testing, which examines execution
paths, and Data-flow Testing, which examines
definition-use associations, Slice Testing
focuses on the statements influencing a
selected variable or output.

## 2. Function Under Test

`Simulator::simulateLanding(height, velocity)`

### Source Code

- [Simulator.hpp](../../Simulator.hpp)
- [Simulator.cpp](../../Simulator.cpp)

The function returns four values:

    time
    velocity
    position
    steps

Three output variables are selected for
the slice testing analysis:

- Landing time.
- Final velocity.
- Simulation step count.

## 3. Objectives

The objectives are to:

- Identify statements influencing selected outputs.
- Identify relevant data and control dependencies.
- Distinguish relevant and irrelevant statements.
- Derive output-specific test cases.
- Verify immediate-return behaviour.
- Verify single and repeated simulation iterations.
- Verify final numerical results.

## 4. Assumptions and Constraints

| ID | Assumption or Constraint |
|---|---|
| A01 | Motion occurs in one vertical dimension. |
| A02 | Gravity has magnitude 9.81 m/s^2. |
| A03 | Air resistance is excluded from simulateLanding. |
| A04 | Height is finite and within [0, 100] metres. |
| A05 | Velocity is finite and within [-20, 20] m/s. |
| A06 | Ground level is represented by position zero. |
| A07 | The standard simulation time step is 0.01 seconds. |
| A08 | The final step may be shortened. |
| A09 | Invalid inputs throw std::invalid_argument. |
| A10 | Ground-level non-positive velocity returns immediately. |
| A11 | Static backward slicing is performed manually. |
| A12 | Both data and control dependencies are considered. |
| A13 | Statements are subdivided where necessary for analysis. |
| A14 | Library and helper-function internals are not expanded. |
| A15 | Tests execute the original function rather than extracted programs. |
| A16 | Numerical comparisons use a tolerance of 1e-8 where applicable. |

The analysis assumes ordinary sequential execution
of the selected function.

## 5. Program Slicing Techniques

### 5.1 Static Backward Slicing

Identifies statements that may influence
a selected variable at a particular point
across possible executions.

### 5.2 Static Forward Slicing

Identifies statements that may be influenced
by a selected variable definition or
program point.

### 5.3 Dynamic Backward Slicing

Identifies statements influencing a selected
variable during a particular execution.

### 5.4 Dynamic Forward Slicing

Identifies statements influenced by a
selected definition during a particular
execution.

### 5.5 Technique Selection

| Technique | Selected |
|---|---|
| Static backward slicing | Yes |
| Static forward slicing | No |
| Dynamic backward slicing | No |
| Dynamic forward slicing | No |

Static backward slicing was selected because
the objective is to identify statements
that may influence the returned values.

The analysis considers the original source
structure rather than one execution trace.

## 6. Slicing Criterion

A slicing criterion is represented as:

    C = (n, V)

Where:

    n = Selected program point
    V = Variable or set of variables of interest

A backward slice contains statements that
may influence the selected variable at
the selected program point.

## 7. Selected Slicing Criteria

The function contains two successful
return locations:

    N8: Immediate return
    N13: Final landing return

The primary criteria focus on N13.

Supplementary criteria account for
the immediate return at N8.

| Slice Group | Primary Criterion | Supplementary Criterion | Output |
|---|---|---|---|
| S1 | (N13, time) | (N8, time) | Landing time |
| S2 | (N13, velocity) | (N8, velocity) | Final velocity |
| S3 | (N13, steps) | (N8, steps) | Simulation steps |

Each slice group represents one selected
output across the two return locations.

The dependency diagrams show the combined
statement groups for each output.

## 8. Dependency Types

### 8.1 Data Dependency

A statement has a data dependency when
it uses a value defined by another
statement.

Example:

    position = nextPosition;

The new position depends on the
previous calculation of nextPosition.

### 8.2 Control Dependency

A statement has a control dependency
when its execution depends on the
outcome of a decision.

Example:

    if (nextPosition <= 0.0)

The final landing updates are executed
only when this condition is satisfied.

### 8.3 Transitive Dependency

A statement may indirectly influence
an output through intermediate values.

For example:

    velocity -> nextPosition
             -> landing decision
             -> final step count

Although velocity is not directly added
to the step counter, it influences
how many iterations are executed.

## 9. Numbered Statement Groups

The node identifiers follow the Basis
Path Testing and Data-flow Testing analyses.

Some original nodes are subdivided to
distinguish individual assignments.

| Statement | Source Operation |
|---|---|
| Entry | Define height and velocity parameters |
| N1-N4 | Validate inputs and handle invalid input |
| N5a | Initialize dt, g and position |
| N5b | Initialize time to zero |
| N5c | Initialize steps to zero |
| N6-N7 | Ground-level and velocity decisions |
| N8 | Return immediate result |
| N9 | Enter unconditional loop |
| N10 | Calculate nextPosition |
| N11 | Determine whether landing occurs |
| N12a | Calculate remaining landing time |
| N12b | Update final time |
| N12c | Update final velocity |
| N12d | Assign final position to zero |
| N12e | Increment final step count |
| N13 | Return final landing result |
| N14a | Update position |
| N14b | Update velocity |
| N14c | Update accumulated time |
| N14d | Increment step count |

The N5, N12 and N14 subdivisions are
analytical labels for individual statements
within the original numbered source nodes.

They are not additional production statements.

## 10. Backward Slice Derivation Method

The manual analysis follows these steps:

1. Select the output variable and return location.
2. Identify the definition reaching the selected use.
3. Identify variables used by that definition.
4. Trace those variables to their reaching definitions.
5. Include relevant control predicates.
6. Follow loop-carried dependencies.
7. Repeat until relevant dependencies are identified.
8. Identify statements unrelated to the selected output.
9. Select test inputs exercising the relevant statements.

The result is a source-level dependency analysis
rather than an independently generated compiler slice.

## 11. Slice S1: Landing Time

### 11.1 Criterion

Primary:

    (N13, time)

Supplementary:

    (N8, time)

### 11.2 Direct Dependencies

The returned time depends on:

    N5b: Initial time
    N14c: Accumulated time
    N12b: Final time update

The final update uses remaining time:

    time += remaining;

Therefore, N12a is also relevant.

### 11.3 Indirect Dependencies

Remaining time depends on:

    position
    velocity
    g

The number of time updates depends
on the landing condition.

Therefore, the position calculation,
velocity updates, position updates and
landing decision are also relevant.

### 11.4 Relevant Statement Groups

Combined output-specific slice:

    Entry
    N1-N4
    N5a, N5b
    N6-N8
    N9-N11
    N12a, N12b
    N13
    N14a, N14b, N14c

### 11.5 Irrelevant Statement Groups

    N5c
    N12c
    N12d
    N12e
    N14d

The final velocity assignment does not
influence the already calculated landing time.

The step counter is not used to calculate time.

### 11.6 Output-Specific Statement Representation

The following pseudocode retains the
relevant operations for landing time.

    Validate height and velocity

    dt = 0.01
    g = 9.81
    position = height
    time = 0

    if position == 0 and velocity <= 0:
        return time

    while true:
        nextPosition = position
                       + velocity * dt
                       - 0.5 * g * dt * dt

        if nextPosition <= 0:
            remaining = (
                velocity
                + sqrt(velocity^2 + 2*g*position)
            ) / g

            time += remaining
            return time

        position = nextPosition
        velocity -= g * dt
        time += dt

This is explanatory pseudocode.
It is not a separately compiled program.

### 11.7 Slice Diagram

![Backward slice for landing time](../../docs/images/slice_time.png)

- [Graphviz source](../../docs/images/slice_time.dot)

### 11.8 Selected Tests

| Test | Purpose |
|---|---|
| ST01 | Verify initial time reaches immediate return. |
| ST02 | Verify accumulated time and final partial step. |
| ST03 | Verify time during upward launch and return. |

## 12. Slice S2: Final Velocity

### 12.1 Criterion

Primary:

    (N13, velocity)

Supplementary:

    (N8, velocity)

### 12.2 Direct Dependencies

The returned velocity depends on:

    Entry: Initial velocity
    N14b: Velocity updates
    N12c: Final velocity update

The final velocity update uses remaining time.

    velocity -= g * remaining;

Therefore, N12a is relevant.

### 12.3 Indirect Dependencies

The number of velocity updates depends
on when the ball reaches the ground.

The landing decision depends on nextPosition,
which depends on position, velocity, dt and g.

Consequently, position updates and landing
control predicates are retained.

### 12.4 Relevant Statement Groups

Combined output-specific slice:

    Entry
    N1-N4
    N5a
    N6-N8
    N9-N11
    N12a, N12c
    N13
    N14a, N14b

### 12.5 Irrelevant Statement Groups

    N5b
    N5c
    N12b
    N12d
    N12e
    N14c
    N14d

Accumulated time and the step counter
do not directly influence velocity.

The remaining duration of the final step
is still required.

### 12.6 Output-Specific Statement Representation

    Validate height and velocity

    dt = 0.01
    g = 9.81
    position = height

    if position == 0 and velocity <= 0:
        return velocity

    while true:
        nextPosition = position
                       + velocity * dt
                       - 0.5 * g * dt * dt

        if nextPosition <= 0:
            remaining = (
                velocity
                + sqrt(velocity^2 + 2*g*position)
            ) / g

            velocity -= g * remaining
            return velocity

        position = nextPosition
        velocity -= g * dt

This is explanatory pseudocode.
It is not a separately compiled program.

### 12.7 Slice Diagram

![Backward slice for final velocity](../../docs/images/slice_velocity.png)

- [Graphviz source](../../docs/images/slice_velocity.dot)

### 12.8 Selected Tests

| Test | Purpose |
|---|---|
| ST04 | Verify initial velocity reaches immediate return. |
| ST05 | Verify final velocity after repeated free-fall updates. |
| ST06 | Verify final velocity after an upward launch. |

## 13. Slice S3: Simulation Step Count

### 13.1 Criterion

Primary:

    (N13, steps)

Supplementary:

    (N8, steps)

### 13.2 Direct Dependencies

The returned step count depends on:

    N5c: Initialize steps
    N14d: Increment normal step count
    N12e: Increment final step count

### 13.3 Indirect Dependencies

The number of increments depends on the
number of iterations executed.

The landing decision is influenced by
position, velocity, dt and g.

Therefore, the position and velocity
updates remain relevant to the slice.

The calculated remaining duration does
not determine whether the final step
counter is incremented.

### 13.4 Relevant Statement Groups

Combined output-specific slice:

    Entry
    N1-N4
    N5a, N5c
    N6-N8
    N9-N11
    N12e
    N13
    N14a, N14b, N14d

### 13.5 Irrelevant Statement Groups

    N5b
    N12a
    N12b
    N12c
    N12d
    N14c

Time accumulation and the calculation
of final velocity do not determine
the number of simulation steps.

### 13.6 Output-Specific Statement Representation

    Validate height and velocity

    dt = 0.01
    g = 9.81
    position = height
    steps = 0

    if position == 0 and velocity <= 0:
        return steps

    while true:
        nextPosition = position
                       + velocity * dt
                       - 0.5 * g * dt * dt

        if nextPosition <= 0:
            ++steps
            return steps

        position = nextPosition
        velocity -= g * dt
        ++steps

This is explanatory pseudocode.
It is not a separately compiled program.

### 13.7 Slice Diagram

![Backward slice for simulation step count](../../docs/images/slice_steps.png)

- [Graphviz source](../../docs/images/slice_steps.dot)

### 13.8 Selected Tests

| Test | Purpose |
|---|---|
| ST07 | Verify zero simulation iterations. |
| ST08 | Verify one final simulation iteration. |
| ST09 | Verify repeated step-count increments. |

## 14. Complete Slice Dependency Matrix

X indicates that a statement group is
retained in the combined output-specific
analysis.

A dash indicates that the statement group
is not required for the selected output.

| Statement Group | Time | Velocity | Steps |
|---|---|---|---|
| Entry: Input definitions | X | X | X |
| N1-N4: Input validation | X | X | X |
| N5a: Initialize dt, g, position | X | X | X |
| N5b: Initialize time | X | - | - |
| N5c: Initialize steps | - | - | X |
| N6-N7: Ground and velocity checks | X | X | X |
| N8: Immediate return | X | X | X |
| N9: Enter loop | X | X | X |
| N10: Calculate next position | X | X | X |
| N11: Landing condition | X | X | X |
| N12a: Calculate remaining time | X | X | - |
| N12b: Final time update | X | - | - |
| N12c: Final velocity update | - | X | - |
| N12d: Final position assignment | - | - | - |
| N12e: Final step increment | - | - | X |
| N13: Final return | X | X | X |
| N14a: Loop position update | X | X | X |
| N14b: Loop velocity update | X | X | X |
| N14c: Loop time update | X | - | - |
| N14d: Loop step increment | - | - | X |

## 15. Comparison of the Three Slices

| Variable or Operation | Time Slice | Velocity Slice | Step Slice |
|---|---|---|---|
| Position propagation | Required | Required | Required |
| Velocity propagation | Required | Required | Required |
| Remaining time calculation | Required | Required | Not required |
| Elapsed time accumulation | Required | Not required | Not required |
| Step counter accumulation | Not required | Not required | Required |
| Final velocity calculation | Not required | Required | Not required |
| Final position assignment | Not required | Not required | Not required |

The three slices overlap because the
landing condition is influenced by
the same position and velocity updates.

Different slices do not need to contain
mutually exclusive statement sets.

## 16. Test Case Derivation

Three representative tests are selected
for each output-specific slice group.

### 16.1 Time Slice

- Immediate return.
- Free fall with repeated iterations.
- Upward launch followed by landing.

### 16.2 Velocity Slice

- Immediate return with downward velocity.
- Free fall with repeated velocity updates.
- Upward launch followed by downward landing.

### 16.3 Step Slice

- Zero iterations.
- One iteration.
- Multiple iterations.

Therefore:

    Number of slice groups = 3
    Tests per group = 3
    Total test cases = 3 x 3 = 9

The number of tests is a selected test
design decision, not a universal formula
for determining slice testing adequacy.

## 17. Complete Test Cases

| ID | Slice | Height | Initial Velocity | Expected Output |
|---|---|---:|---:|---|
| ST01 | S1: Time | 0 | 0 | 0 |
| ST02 | S1: Time | 10 | 0 | sqrt(20/9.81) |
| ST03 | S1: Time | 0 | 10 | 20/9.81 |
| ST04 | S2: Velocity | 0 | -5 | -5 |
| ST05 | S2: Velocity | 10 | 0 | -sqrt(196.2) |
| ST06 | S2: Velocity | 0 | 10 | -10 |
| ST07 | S3: Steps | 0 | 0 | 0 |
| ST08 | S3: Steps | 0.0001 | 0 | 1 |
| ST09 | S3: Steps | 10 | 0 | 143 |

Height is expressed in metres.

Velocity is expressed in m/s.

Time is expressed in seconds.

Step count is an integer.

## 18. Test Case Traceability

| Test | Return Location | Relevant Behaviour |
|---|---|---|
| ST01 | N8 | N5b initializes time and N8 returns it. |
| ST02 | N13 | N14c and N12b update landing time. |
| ST03 | N13 | Ground-level upward branch followed by time updates. |
| ST04 | N8 | Initial velocity reaches the immediate return. |
| ST05 | N13 | N14b and N12c update velocity. |
| ST06 | N13 | Upward launch and final velocity propagation. |
| ST07 | N8 | N5c initializes steps and N8 returns it. |
| ST08 | N13 | N12e increments steps during the first iteration. |
| ST09 | N13 | N14d repeatedly increments steps before N12e. |

This matrix identifies the particular
output-specific behaviour targeted by
each test.

It does not imply that only the listed
statements execute during the test.

## 19. Mathematical Test Oracle

For constant gravitational acceleration:

    p(t) = h + v0*t - 0.5*g*t^2

    v(t) = v0 - g*t

Solving for the landing time:

    t = (v0 + sqrt(v0^2 + 2*g*h)) / g

The final landing velocity is:

    vf = -sqrt(v0^2 + 2*g*h)

For the selected non-immediate test cases:

    steps = ceil(t / dt)

Where:

    g = 9.81 m/s^2
    dt = 0.01 seconds

The immediate-return condition is
handled separately.

### 19.1 ST01: Initial Time

    h = 0
    v0 = 0

Expected time:

    t = 0 seconds

### 19.2 ST02: Free-Fall Time

    h = 10
    v0 = 0

    t = sqrt(2*10 / 9.81)
      = sqrt(20 / 9.81)

### 19.3 ST03: Upward Launch Time

    h = 0
    v0 = 10

    t = 2*10 / 9.81
      = 20 / 9.81

### 19.4 ST04: Initial Velocity

    h = 0
    v0 = -5

The function returns immediately.

Expected velocity:

    vf = -5 m/s

### 19.5 ST05: Free-Fall Velocity

    h = 10
    v0 = 0

    vf = -sqrt(2*9.81*10)
       = -sqrt(196.2)

### 19.6 ST06: Upward Launch Velocity

    h = 0
    v0 = 10

    vf = -sqrt(10^2)
       = -10 m/s

### 19.7 ST07: Zero Steps

    h = 0
    v0 = 0

The simulation loop is not entered.

    steps = 0

### 19.8 ST08: Single Step

    h = 0.0001
    v0 = 0

    t = sqrt(0.0002 / 9.81)

The landing time is less than dt.

    steps = ceil(t / 0.01)
          = 1

### 19.9 ST09: Multiple Steps

    h = 10
    v0 = 0

    t = sqrt(20 / 9.81)

    steps = ceil(t / 0.01)
          = 143

This consists of 142 normal iterations
and one final landing iteration.

## 20. Test Implementation

Google Test is used to verify the
selected output values.

Each test executes the original
simulateLanding function.

Only the output corresponding to
the selected slicing criterion is
asserted by the dedicated slice test.

### Assertions

| Slice | Assertion |
|---|---|
| Time | EXPECT_DOUBLE_EQ or EXPECT_NEAR |
| Velocity | EXPECT_DOUBLE_EQ or EXPECT_NEAR |
| Steps | EXPECT_EQ |

Numerical tolerance:

    1e-8

Step counts are compared using exact
integer equality.

CTest registers the tests using the
slice label and a timeout of 10 seconds.

### Implementation Files

- [Slice testing implementation](slice_testing.cpp)
- [CMake configuration](CMakeLists.txt)

## 21. Test Execution

From the repository root:

    cmake -S . -B build
    cmake --build build -j
    ctest --test-dir build -L "^slice$" --output-on-failure

Alternatively:

    ./build/testing/white_box/slice_testing_test

## 22. Test Results

| Slice | Executed | Passed | Failed |
|---|---:|---:|---:|
| S1: Landing time | 3 | 3 | 0 |
| S2: Final velocity | 3 | 3 | 0 |
| S3: Simulation steps | 3 | 3 | 0 |
| Total | 9 | 9 | 0 |

Overall pass rate: 100 percent.

- [Execution results](slice_results.txt)

## 23. Relationship to Other White-Box Techniques

| Technique | Primary Focus |
|---|---|
| Basis Path Testing | Independent execution paths |
| Data-flow Testing | Definitions and subsequent uses |
| Slice Testing | Statements influencing selected outputs |

The three techniques analyze the same
production function from different
structural perspectives.

Some test inputs are shared across
techniques because the same execution
can support different testing objectives.

The resulting test suites are distinguished
by their design rationale and assertions.

## 24. Coverage and Limitations

The test suite verifies:

- Three selected output-specific slice groups.
- Immediate-return output propagation.
- Repeated time and velocity updates.
- Final shortened-step calculations.
- Zero, single and multiple step counts.

Limitations:

- Slices are manually derived.
- The analysis uses grouped source statements.
- Separate executable slices are not generated.
- The pseudocode is explanatory and is not compiled.
- No automated slicing tool independently verifies
  the identified dependency sets.
- The dedicated slice suite does not exercise
  invalid-input exception paths.
- The final position output is not selected as
  a separate slicing criterion.
- Slice-specific tests verify selected outputs
  rather than every field of LandingResult.
- Not every feasible execution of each slice
  is exhaustively tested.
- Passing the tests does not prove that all
  possible slicing-related defects are absent.

This analysis demonstrates output-oriented
testing based on manually derived data
and control dependencies.

## 25. Related Documentation

- [Basis Path Testing](path_testing.md)
- [Data-flow Testing](dataflow_testing.md)

## 26. Reference

Paul C. Jorgensen, Software Testing: A Craftsman's
Approach, Fourth Edition, CRC Press, 2013.
Program Slicing and Structural Testing.
