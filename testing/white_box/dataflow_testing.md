# Data-flow Testing

## 1. Introduction

Data-flow Testing is a white-box testing technique
that examines how variables are defined, used,
redefined and propagated through a program.

Unlike Path Testing, which focuses on execution
paths, Data-flow Testing focuses on the relationships
between variable definitions and their subsequent uses.

The technique helps identify defects such as:

- Incorrect variable initialization.
- Incorrect variable updates.
- Use of outdated values.
- Incorrect propagation of intermediate results.
- Incorrect loop-carried values.
- Incorrect values returned to the caller.

## 2. Function Under Test

`Simulator::simulateLanding(height, velocity)`

### Source Code

- [Simulator.hpp](../../Simulator.hpp)
- [Simulator.cpp](../../Simulator.cpp)

The function was selected because it contains
input definitions, predicate uses, computational
uses, repeated variable redefinitions and
multiple output paths.

## 3. Objectives

Verify that:

- Input definitions reach their validation decisions.
- Initialized variables reach their intended uses.
- Intermediate values influence subsequent computations.
- Loop-carried definitions reach later iterations.
- Variables are correctly updated during landing.
- Final definitions reach the returned result.

## 4. Assumptions and Constraints

| ID | Assumption or Constraint |
|---|---|
| A01 | Motion occurs in one vertical dimension. |
| A02 | Gravity has magnitude 9.81 m/s^2. |
| A03 | Air resistance is excluded from this function. |
| A04 | Height is finite and within [0, 100] metres. |
| A05 | Velocity is finite and within [-20, 20] m/s. |
| A06 | Ground level is represented by position zero. |
| A07 | The normal simulation time step is 0.01 seconds. |
| A08 | The final step is shortened to reach ground level. |
| A09 | Invalid inputs throw std::invalid_argument. |
| A10 | Input parameters are defined at function entry. |
| A11 | Predicate uses are associated with outgoing decision edges. |
| A12 | Read-modify-write statements contain a use followed by a definition. |
| A13 | The analysis is performed at the numbered source-node level. |
| A14 | Internal operations of library functions and validation helpers are not expanded. |
| A15 | Only feasible definition-use associations are considered. |

## 5. Terminology

| Term | Meaning |
|---|---|
| Definition (D) | Assignment or initialization of a variable. |
| Computational use (C-use) | Use of a variable in a calculation or returned result. |
| Predicate use (P-use) | Use of a variable in a decision. |
| Redefinition | Assignment of a new value to an existing variable. |
| DU association | A definition reaching a use without an intervening redefinition. |
| Definition-clear path | A path containing no intervening definition of the selected variable. |
| Loop-carried definition | A definition in one iteration that reaches a use in a later iteration. |

For example:

    time += dt

This statement uses the existing values of time
and dt before defining a new value of time.

## 6. Data-flow Coverage Criteria

| Criterion | Description |
|---|---|
| All-definitions | Every reachable definition reaches at least one feasible use. |
| All-c-uses | Every feasible computational use of each definition is exercised. |
| All-p-uses | Every feasible predicate use of each definition is exercised. |
| All-uses | Every feasible computational and predicate use of each definition is exercised. |
| All-DU-paths | Every feasible definition-clear DU path under the selected path convention is exercised. |

### 6.1 Selected Criterion

The test design targets All-uses coverage.

The analysis considers reachable definitions
and their computational and predicate uses
within the selected function-level abstraction.

All-DU-paths is not selected because exhaustive
definition-clear path testing requires a more
detailed analysis of feasible paths and loops.

Coverage is evaluated through source inspection
and test-path reasoning rather than independent
runtime data-flow instrumentation.

## 7. Variables Under Analysis

| Variable | Type | Purpose |
|---|---|---|
| height | double | Initial height |
| velocity | double | Initial and current vertical velocity |
| dt | const double | Normal simulation time step |
| g | const double | Positive gravitational magnitude |
| position | double | Current vertical position |
| time | double | Accumulated simulation time |
| steps | int | Number of simulation iterations |
| nextPosition | const double | Predicted position for the current iteration |
| remaining | const double | Duration of the final shortened step |

The return structure contains the final values
of time, velocity, position and steps.

## 8. Numbered Source Nodes

| Node | Operation |
|---|---|
| Entry | Define height and velocity parameters |
| N1 | Validate height |
| N2 | Throw invalid height exception |
| N3 | Validate velocity |
| N4 | Throw invalid velocity exception |
| N5 | Initialize simulation variables |
| N6 | Check whether position equals zero |
| N7 | Check whether velocity is non-positive |
| N8 | Return immediate landing result |
| N9 | Enter unconditional loop |
| N10 | Calculate nextPosition |
| N11 | Check for ground intersection |
| N12 | Calculate remaining time and update landing variables |
| N13 | Return final landing result |
| N14 | Advance simulation by one normal step |
| N15 | Artificial common exit |

These identifiers correspond to the numbered
source operations used in Basis Path Testing.

- [Basis Path Testing analysis](path_testing.md)

## 9. Definition-Use Table

| Node | Definitions | Computational Uses | Predicate Uses |
|---|---|---|---|
| Entry | height, velocity | None | None |
| N1 | None | None | height |
| N2 | None | None | None |
| N3 | None | None | velocity |
| N4 | None | None | None |
| N5 | dt, g, position, time, steps | height | None |
| N6 | None | None | position |
| N7 | None | None | velocity |
| N8 | None | time, velocity, position, steps | None |
| N9 | None | None | None |
| N10 | nextPosition | position, velocity, dt, g | None |
| N11 | None | None | nextPosition |
| N12 | remaining, time, velocity, position, steps | velocity, g, position, remaining, time, steps | None |
| N13 | None | time, velocity, position, steps | None |
| N14 | position, velocity, time, steps | nextPosition, velocity, g, dt, time, steps | None |
| N15 | None | None | None |

Predicate uses are associated with outgoing
True and False edges.

N12 and N14 contain several individual statements.
Uses and definitions within these nodes follow
the original source-code statement order.

## 10. Data-flow Graph

![Data-flow dependencies of simulateLanding](../../docs/images/dataflow_graph.png)

- [Graphviz source](../../docs/images/dataflow_graph.dot)

The graph represents definition-use dependencies,
including initialization, computation, loop-carried
definitions and final output propagation.

Arrows represent data dependencies rather than
ordinary control-flow transfers.

The control-flow structure is described separately
in the Basis Path Testing analysis.

## 11. Computational and Predicate Use Examples

### 11.1 Definition

    double position = height;

The variable position is defined using height.

### 11.2 Computational Use

    nextPosition = position
                   + velocity * dt
                   - 0.5 * g * dt * dt;

The variables position, velocity, dt and g
are computationally used.

The variable nextPosition is defined.

### 11.3 Predicate Use

    if (nextPosition <= 0.0)

The value of nextPosition determines
whether the simulation has reached the ground.

### 11.4 Redefinition

    position = nextPosition;

The previous definition of position is
replaced by the calculated nextPosition.

### 11.5 Read-Modify-Write

    velocity -= g * dt;
    time += dt;
    ++steps;

Each statement uses the existing variable value
before defining its replacement.

### 11.6 Final Result Propagation

    return {time, velocity, position, steps};

The final definitions of the four variables
reach the returned LandingResult structure.

## 12. Principal Definition-Use Associations

The following associations preserve the original
DU identifiers used in the test design.

| ID | Variable | Definition | Use | Type |
|---|---|---|---|---|
| DU01 | height | Entry | N1 | P |
| DU02 | height | Entry | N5 | C |
| DU03 | velocity | Entry | N3 | P |
| DU04 | velocity | Entry | N7 | P |
| DU05 | position | N5 | N6 | P |
| DU06 | position | N5 | N8 | C |
| DU07 | position | N5 | N10 | C |
| DU08 | velocity | Entry | N10 | C |
| DU09 | nextPosition | N10 | N11 | P |
| DU10 | nextPosition | N10 | N14 | C |
| DU11 | position | N14 | N10 | C |
| DU12 | velocity | N14 | N10 | C |
| DU13 | time | N5 | N14 | C |
| DU14 | time | N14 | N14 | C |
| DU15 | time | N14 | N12 | C |
| DU16 | remaining | N12 | N12 | C |
| DU17 | velocity | N12 | N13 | C |
| DU18 | time | N12 | N13 | C |
| DU19 | position | N12 | N13 | C |
| DU20 | steps | N12 | N13 | C |

These principal associations capture the major
data propagation scenarios of the simulation.

The expanded associations below account for
additional reachable uses.

## 13. Additional DU Associations

| ID | Variable | Definition | Use | Type | Representative Test |
|---|---|---|---|---|---|
| DU21 | dt | N5 | N10 | C | DF05 |
| DU22 | dt | N5 | N14 | C | DF06 |
| DU23 | g | N5 | N10 | C | DF05 |
| DU24 | g | N5 | N12 | C | DF05 |
| DU25 | g | N5 | N14 | C | DF06 |
| DU26 | velocity | Entry | N8 | C | DF03 |
| DU27 | velocity | Entry | N12 | C | DF05 |
| DU28 | velocity | Entry | N14 | C | DF06 |
| DU29 | velocity | N14 | N12 | C | DF06 |
| DU30 | velocity | N14 | N14 | C | DF07 |
| DU31 | position | N5 | N12 | C | DF05 |
| DU32 | position | N14 | N12 | C | DF06 |
| DU33 | time | N5 | N8 | C | DF03 |
| DU34 | time | N5 | N12 | C | DF05 |
| DU35 | steps | N5 | N8 | C | DF03 |
| DU36 | steps | N5 | N12 | C | DF05 |
| DU37 | steps | N5 | N14 | C | DF06 |
| DU38 | steps | N14 | N14 | C | DF07 |
| DU39 | steps | N14 | N12 | C | DF06 |

These associations supplement the original
20 principal associations.

Multiple uses of the same definition within
one numbered node are grouped at node level.

For example, the repeated use of velocity
inside the square-root expression at N12
is represented by its association with N12.

The analysis does not claim statement-level
or expression-level exhaustive DU coverage.

## 14. Predicate-Use Edge Coverage

The following table distinguishes the
outgoing edges associated with each p-use.

| Variable | Definition | Predicate Edge | Representative Test |
|---|---|---|---|
| height | Entry | N1 -> N2, invalid | DF01 |
| height | Entry | N1 -> N3, valid | DF02 |
| velocity | Entry | N3 -> N4, invalid | DF02 |
| velocity | Entry | N3 -> N5, valid | DF03 |
| position | N5 | N6 -> N7, ground level | DF03 |
| position | N5 | N6 -> N9, above ground | DF05 |
| velocity | Entry | N7 -> N8, non-positive | DF03 |
| velocity | Entry | N7 -> N9, positive | DF04 |
| nextPosition | N10 | N11 -> N12, landing | DF05 |
| nextPosition | N10 | N11 -> N14, continue | DF06 |

All ten listed predicate-use edges have
representative test cases.

This is a source-level mapping of feasible
predicate uses, not an instrumented
coverage report.

## 15. Definition-Clear Paths

### 15.1 Initial Position to First Calculation

Variable:

    position

Definition:

    N5

Use:

    N10

Definition-clear path:

    N5 -> N6 -> N9 -> N10

Representative test:

    DF05

There is no intervening redefinition of
position before its first computational use.

### 15.2 Initial Velocity to Immediate Return

Variable:

    velocity

Definition:

    Entry

Use:

    N8

Definition-clear path:

    Entry -> N1 -> N3 -> N5
          -> N6 -> N7 -> N8

Representative test:

    DF03

### 15.3 Loop-Carried Position

Variable:

    position

Definition:

    N14

Use:

    N10

Definition-clear path:

    N14 -> N9 -> N10

Representative test:

    DF06

The newly defined position is used
during the following iteration.

### 15.4 Loop-Carried Time

Variable:

    time

Definition:

    N14

Use:

    N14

Definition-clear path:

    N14 -> N9 -> N10 -> N11 -> N14

Representative test:

    DF07

The earlier time definition reaches
the next read-modify-write operation
before a new time value is assigned.

### 15.5 Final Landing Position

Variable:

    position

Definition:

    N12

Use:

    N13

Definition-clear path:

    N12 -> N13

Representative test:

    DF08

The final position of zero reaches
the returned LandingResult structure.

## 16. Loop-Carried Definitions

During each normal simulation step,
N14 updates the following variables:

    position
    velocity
    time
    steps

These definitions can reach later
computational uses.

| Variable | Definition | Subsequent Use |
|---|---|---|
| position | N14 | N10 or N12 |
| velocity | N14 | N10, N14 or N12 |
| time | N14 | N14 or N12 |
| steps | N14 | N14 or N12 |

DF06 examines one normal step followed
by a final landing step.

DF07 examines repeated normal steps
and loop-carried redefinitions.

DF08 examines propagation of loop
definitions into the final landing result.

## 17. Test Case Derivation

Test cases are selected to exercise
different definition-use scenarios.

| ID | Height | Velocity | Data-flow Objective |
|---|---:|---:|---|
| DF01 | -5 | 0 | Height definition reaches invalid predicate edge |
| DF02 | 10 | -21 | Velocity definition reaches invalid predicate edge |
| DF03 | 0 | -2 | Initial definitions reach immediate return |
| DF04 | 0 | 0.01 | Initial velocity reaches predicate and computational uses |
| DF05 | 0.0001 | 0 | Initial definitions reach first-step landing |
| DF06 | 0.001 | 0 | Loop definitions reach subsequent uses |
| DF07 | 10 | 5 | Repeated loop-carried definitions |
| DF08 | 20 | -10 | Final definitions reach returned output |

Each test is selected according to its
data-flow objective rather than solely
its input classification.

## 18. Principal DU Traceability

| Test | Principal Associations |
|---|---|
| DF01 | DU01 |
| DF02 | DU01, DU03 |
| DF03 | DU01-DU06 |
| DF04 | DU01-DU05, DU07-DU09, DU16-DU20 |
| DF05 | DU01-DU03, DU05, DU07-DU09, DU16-DU20 |
| DF06 | DU01-DU03, DU05, DU07-DU13, DU15-DU20 |
| DF07 | DU01-DU03, DU05, DU07-DU20 |
| DF08 | DU01-DU03, DU05, DU07-DU20 |

Additional associations DU21-DU39
are mapped individually in Section 13.

The matrix lists source-level associations
expected to be exercised by the selected
test cases.

The tests verify returned behaviour rather
than directly recording runtime DU traces.

## 19. Mathematical Test Oracle

For constant gravitational acceleration:

    p(t) = h + v0*t - 0.5*g*t^2

    v(t) = v0 - g*t

At landing:

    p(t) = 0

Therefore:

    t = (v0 + sqrt(v0^2 + 2*g*h)) / g

    vf = -sqrt(v0^2 + 2*g*h)

For the selected non-immediate trajectories:

    Expected steps = ceil(t / 0.01)

The immediate-return scenario has zero
simulation steps and preserves the initial
non-positive velocity.

The mathematical oracle is independent
of the iterative simulation algorithm.

## 20. Worked Data-flow Example

Consider DF06:

    Initial height = 0.001 m
    Initial velocity = 0 m/s
    dt = 0.01 seconds
    g = 9.81 m/s^2

### Initial Definitions at N5

    position = 0.001
    time = 0
    steps = 0

### First Iteration at N10

    nextPosition = 0.001
                   + 0 * 0.01
                   - 0.5 * 9.81 * 0.01^2

                 = 0.0005095 m

The predicted position is positive.

N11 therefore selects the continuation edge.

### Redefinitions at N14

    position = 0.0005095 m
    velocity = -0.0981 m/s
    time = 0.01 seconds
    steps = 1

### Second Iteration at N10

The new definitions reach the next calculation.

    nextPosition = 0.0005095
                   - 0.0981 * 0.01
                   - 0.5 * 9.81 * 0.01^2

                 = -0.000962 m

The predicted position is negative.

N11 selects the landing branch.

### Final Definitions at N12

The exact remaining landing time is calculated.

The final values of position, velocity,
time and steps are updated.

### Returned Result at N13

    Landing time = sqrt(0.002 / 9.81)
    Landing velocity = -sqrt(0.01962)
    Position = 0
    Steps = 2

This example demonstrates initial definitions,
computational uses, predicate uses, loop-carried
definitions and final output propagation.

## 21. Expected Test Results

| ID | Expected Time | Expected Velocity | Position | Steps |
|---|---|---|---:|---|
| DF01 | Exception | N/A | N/A | N/A |
| DF02 | Exception | N/A | N/A | N/A |
| DF03 | 0 | -2 | 0 | 0 |
| DF04 | 0.02/9.81 | -0.01 | 0 | 1 |
| DF05 | sqrt(0.0002/9.81) | -sqrt(0.001962) | 0 | 1 |
| DF06 | sqrt(0.002/9.81) | -sqrt(0.01962) | 0 | 2 |
| DF07 | (5+sqrt(221.2))/9.81 | -sqrt(221.2) | 0 | 203 |
| DF08 | (-10+sqrt(492.4))/9.81 | -sqrt(492.4) | 0 | 125 |

Invalid inputs must throw std::invalid_argument.

DF06 additionally verifies that the landing
time is greater than one normal time step
and less than two normal time steps.

DF07 additionally verifies that more than
two simulation steps occur.

## 22. Test Implementation

Google Test is used to verify the results.

The expectedTime and expectedVelocity helper
functions calculate analytical reference values.

Assertions include:

- EXPECT_THROW for invalid inputs.
- EXPECT_NEAR for approximate numerical results.
- EXPECT_DOUBLE_EQ for directly returned values.
- EXPECT_EQ for exact iteration counts.
- EXPECT_GT and EXPECT_LT for timing constraints.

### Numerical Tolerances

| Tests | Absolute Tolerance |
|---|---|
| DF04, DF05, DF06 | 1e-9 |
| DF07, DF08 | 1e-8 |

DF03 uses direct floating-point equality
assertions for the immediate-return result.

CTest registers the cases using the
dataflow label and a timeout of 10 seconds.

### Implementation Files

- [Data-flow implementation](dataflow_testing.cpp)
- [CMake configuration](CMakeLists.txt)

## 23. Test Execution

From the repository root:

    cmake -S . -B build
    cmake --build build -j
    ctest --test-dir build -L "^dataflow$" --output-on-failure

Alternatively:

    ./build/testing/white_box/dataflow_testing_test

## 24. Test Results

| Metric | Result |
|---|---:|
| Planned cases | 8 |
| Executed cases | 8 |
| Passed | 8 |
| Failed | 0 |
| Invalid input cases | 2 |
| Valid input cases | 6 |
| Principal DU associations analyzed | 20 |
| Additional DU associations analyzed | 19 |
| Predicate-use edges analyzed | 10 |
| Test pass rate | 100 percent |

- [Execution results](dataflow_results.txt)

The execution report confirms that
all eight test cases passed.

The DU associations are evaluated
through analytical source-level mapping.

They are not independent runtime
measurements of data-flow coverage.

## 25. Coverage and Limitations

The test design addresses:

- Input definitions and validation.
- Computational and predicate uses.
- Initial definitions reaching output.
- Loop-carried definitions.
- Repeated variable redefinitions.
- Final result propagation.

Limitations:

- All-uses is the selected design criterion.
- Complete statement-level All-uses coverage
  has not been independently instrumented.
- Multiple uses within individual numbered
  nodes may be grouped together.
- All possible definition-clear paths are
  not exhaustively enumerated.
- All possible loop iteration counts are
  not examined.
- Library and validation helper internals
  are excluded from the graph.
- Returned results provide indirect evidence
  of internal variable propagation.
- Passing the tests does not prove absence
  of every possible data-flow anomaly.

The analysis complements Basis Path Testing
and Backward Slice Testing.

## 26. Reference

Paul C. Jorgensen, Software Testing: A Craftsman's
Approach, Fourth Edition, CRC Press, 2013.
Data-flow Testing.
