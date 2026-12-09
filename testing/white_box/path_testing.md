# Basis Path Testing

## 1. Introduction

Basis Path Testing is a white-box testing technique
that derives test cases from the internal control
structure of a program.

A Control Flow Graph (CFG) represents executable
statements, decisions and possible transfers of control.

Cyclomatic complexity determines the number of
linearly independent paths in the selected graph.

Unlike black-box testing, which derives tests from
input specifications, Basis Path Testing examines
the internal structure of the implementation.

## 2. Function Under Test

`Simulator::simulateLanding(height, velocity)`

### Source Code

- [Simulator.hpp](../../Simulator.hpp)
- [Simulator.cpp](../../Simulator.cpp)

### Function Selection

The landing simulation was selected because it contains:

- Input validation.
- Exception handling.
- Nested conditional statements.
- Variable initialization.
- Repeated loop execution.
- Variable updates.
- Multiple return statements.
- Mathematical calculations.

These characteristics make it suitable for
nontrivial structural testing.

## 3. Objective

Verify that the independent execution paths of the
landing simulation are exercised and that each
selected path produces its expected behaviour.

Additional test cases examine alternative
ground-level and upward-launch scenarios.

## 4. Input and Output Specification

### 4.1 Inputs

| Parameter | Type | Valid Range | Unit |
|---|---|---|---|
| Height | double | [0, 100] | m |
| Velocity | double | [-20, 20] | m/s |

Both inputs must be finite.

### 4.2 Outputs

The function returns a LandingResult structure.

| Field | Type | Description |
|---|---|---|
| time | double | Total landing time in seconds |
| velocity | double | Final velocity in m/s |
| position | double | Final vertical position in metres |
| steps | int | Number of simulation iterations |

Invalid inputs throw std::invalid_argument.

## 5. Assumptions and Constraints

| ID | Assumption or Constraint |
|---|---|
| A01 | Motion occurs in one vertical dimension. |
| A02 | Gravity has a constant magnitude of 9.81 m/s^2. |
| A03 | Positive velocity represents upward motion. |
| A04 | Negative velocity represents downward motion. |
| A05 | Air resistance is excluded from this function. |
| A06 | Ground level is represented by position zero. |
| A07 | The standard time step is 0.01 seconds. |
| A08 | The final step is shortened to reach ground level. |
| A09 | Initial height must be finite and within [0, 100]. |
| A10 | Initial velocity must be finite and within [-20, 20]. |
| A11 | Input range boundaries are inclusive. |
| A12 | Invalid inputs throw std::invalid_argument. |
| A13 | Ground-level non-positive velocity returns immediately. |
| A14 | Validation helpers are treated as atomic decisions in the CFG. |
| A15 | All returns and exceptions connect to a common exit node. |

The input ranges and time-step selection are
simulator design constraints.

## 6. Mathematical Specification

For constant gravitational acceleration:

    p(t) = h + v0*t - 0.5*g*t^2

    v(t) = v0 - g*t

Where:

| Symbol | Description |
|---|---|
| h | Initial height |
| v0 | Initial vertical velocity |
| g | Positive gravitational magnitude, 9.81 m/s^2 |
| t | Elapsed time |
| p(t) | Vertical position |
| v(t) | Vertical velocity |

The landing condition is:

    p(t) = 0

Solving the quadratic equation gives:

    t = (v0 + sqrt(v0^2 + 2*g*h)) / g

The corresponding landing velocity is:

    vf = v0 - g*t

Equivalently:

    vf = -sqrt(v0^2 + 2*g*h)

These formulas apply to valid trajectories
that proceed until the cannonball reaches
the ground.

The immediate-return condition at ground
level is handled separately.

### 6.1 Iteration Equations

For a normal simulation step:

    nextPosition = position
                   + velocity*dt
                   - 0.5*g*dt^2

    nextVelocity = velocity - g*dt

    nextTime = time + dt

    nextSteps = steps + 1

When nextPosition is zero or negative,
the remaining time until the ground
intersection is calculated.

    remaining = (velocity
                 + sqrt(velocity^2 + 2*g*position))
                 / g

The final step updates time and velocity
using the remaining duration instead of
the full time step.

## 7. Numbered Source Code

The following node identifiers correspond
to the numbered comments in Simulator.cpp.

| Node | Source Operation |
|---|---|
| N1 | Validate initial height |
| N2 | Throw invalid height exception |
| N3 | Validate initial velocity |
| N4 | Throw invalid velocity exception |
| N5 | Initialize dt, g, position, time and steps |
| N6 | Check whether position equals zero |
| N7 | Check whether velocity is non-positive |
| N8 | Return immediate landing result |
| N9 | Enter unconditional simulation loop |
| N10 | Calculate nextPosition |
| N11 | Check whether nextPosition is zero or negative |
| N12 | Calculate remaining time and update landing variables |
| N13 | Return final landing result |
| N14 | Advance the simulation by one normal step |
| N15 | Common artificial exit node |

N15 is introduced for graph analysis.
It is not an additional executable statement
in the production source code.

## 8. Control Flow Graph

![Control Flow Graph of simulateLanding](../../docs/images/path_cfg.png)

- [Graphviz source](../../docs/images/path_cfg.dot)

The graph represents the control flow of
simulateLanding at function level.

The isValid helper is treated as an atomic
Boolean decision at each call site.

Its internal short-circuit comparisons
are not expanded into separate CFG nodes.

The unconditional while loop does not
have a separate false-condition exit.

The loop terminates through the return
statement following the landing decision.

## 9. Graph Edges

| Edge | From | To | Meaning |
|---|---|---|---|
| E01 | N1 | N2 | Invalid height |
| E02 | N1 | N3 | Valid height |
| E03 | N2 | N15 | Height exception exit |
| E04 | N3 | N4 | Invalid velocity |
| E05 | N3 | N5 | Valid velocity |
| E06 | N4 | N15 | Velocity exception exit |
| E07 | N5 | N6 | Initialization complete |
| E08 | N6 | N7 | Starts at ground level |
| E09 | N6 | N9 | Starts above ground |
| E10 | N7 | N8 | Non-positive initial velocity |
| E11 | N7 | N9 | Positive initial velocity |
| E12 | N8 | N15 | Immediate return |
| E13 | N9 | N10 | Begin iteration |
| E14 | N10 | N11 | Evaluate next position |
| E15 | N11 | N12 | Ground intersection detected |
| E16 | N11 | N14 | Continue simulation |
| E17 | N12 | N13 | Landing variables updated |
| E18 | N13 | N15 | Normal return |
| E19 | N14 | N9 | Repeat simulation loop |

Total nodes: 15.

Total directed edges: 19.

## 10. Predicate Nodes

| Predicate | Condition |
|---|---|
| N1 | Initial height is valid |
| N3 | Initial velocity is valid |
| N6 | Initial position equals zero |
| N7 | Initial velocity is non-positive |
| N11 | Calculated next position is non-positive |

Total predicate nodes: 5.

The graph uses positive validity predicates
for readability. The source implements the
validation guards using negated validity
conditions.

## 11. Cyclomatic Complexity

### 11.1 Edge and Node Method

    V(G) = E - N + 2P

Where:

    E = Number of edges = 19
    N = Number of nodes = 15
    P = Connected components = 1

Therefore:

    V(G) = 19 - 15 + 2(1)
         = 6

### 11.2 Predicate Method

    V(G) = Number of binary predicates + 1
         = 5 + 1
         = 6

Both methods produce the same complexity.

Six independent paths are selected for
the defined function-level CFG.

Cyclomatic complexity is not the total
number of possible execution paths,
because the simulation loop can repeat.

## 12. Independent Path Derivation

An independent path introduces at least
one control-flow edge not exercised by
the previously selected paths.

### IP1: Invalid Height

    N1 -> N2 -> N15

Purpose:

Verify rejection of an invalid initial height.

Representative test: P01.

### IP2: Invalid Velocity

    N1 -> N3 -> N4 -> N15

Purpose:

Verify rejection of an invalid velocity
after successful height validation.

Representative test: P02.

New edge: N3 -> N4.

### IP3: Immediate Landing

    N1 -> N3 -> N5 -> N6 -> N7
       -> N8 -> N15

Purpose:

Verify immediate return when the ball starts
at ground level without upward motion.

Representative test: P03.

New edge: N7 -> N8.

### IP4: Short Upward Launch

    N1 -> N3 -> N5 -> N6 -> N7
       -> N9 -> N10 -> N11 -> N12
       -> N13 -> N15

Purpose:

Verify that a ball starting at ground level
with positive velocity enters the loop and
returns to the ground within one iteration.

Representative test: P04.

New edge: N7 -> N9.

### IP5: Single Iteration from Above Ground

    N1 -> N3 -> N5 -> N6
       -> N9 -> N10 -> N11 -> N12
       -> N13 -> N15

Purpose:

Verify the path that starts above ground
and reaches ground within one iteration.

Representative test: P05.

New edge: N6 -> N9.

### IP6: Multiple Iterations

    N1 -> N3 -> N5 -> N6
       -> N9 -> N10 -> N11 -> N14
       -> N9 -> ...
       -> N10 -> N11 -> N12
       -> N13 -> N15

Purpose:

Verify repeated simulation steps followed
by successful landing.

Representative test: P06.

New edges:

    N11 -> N14
    N14 -> N9

The ellipsis represents repeated normal
simulation iterations.

P06 executes 143 iterations, including
142 normal steps and one final landing step.

## 13. Feasibility Analysis

All six selected independent paths have
feasible input combinations.

Some arbitrary combinations of graph
edges cannot occur in a valid execution.

Examples:

- Invalid height cannot proceed to velocity validation.
- Invalid velocity cannot proceed to initialization.
- The ground-level velocity decision is not reached
  when initial height is positive.
- Immediate return cannot occur after entering the loop.
- A normal loop continuation cannot occur when
  nextPosition is zero or negative.
- The unconditional while loop has no false exit.

The selected tests therefore represent
feasible execution paths rather than
arbitrary combinations of graph nodes.

## 14. Complete Test Cases

| ID | Height | Velocity | Purpose | Expected Outcome |
|---|---:|---:|---|---|
| P01 | -1.0 | 0.0 | Invalid height | Exception |
| P02 | 10.0 | 21.0 | Invalid velocity | Exception |
| P03 | 0.0 | 0.0 | Immediate landing | Zero iterations |
| P04 | 0.0 | 0.01 | Short upward launch | One iteration |
| P05 | 0.0001 | 0.0 | Single iteration | One iteration |
| P06 | 10.0 | 0.0 | Multiple iterations | 143 iterations |
| P07 | 0.0 | -5.0 | Downward at ground | Zero iterations |
| P08 | 0.0 | 10.0 | Normal upward launch | 204 iterations |

### 14.1 Basis and Supplementary Tests

| Test | Classification | Path |
|---|---|---|
| P01 | Basis path | IP1 |
| P02 | Basis path | IP2 |
| P03 | Basis path | IP3 |
| P04 | Basis path | IP4 |
| P05 | Basis path | IP5 |
| P06 | Basis path | IP6 |
| P07 | Supplementary | Same structural path as IP3 |
| P08 | Supplementary | Ground-level upward entry with loop repetition |

P07 verifies a different velocity value
within the immediate-return path.

P08 combines the ground-level upward
launch path with repeated loop execution.

Neither supplementary test introduces
an additional independent graph edge.

## 15. Test Oracle

### 15.1 P01: Invalid Height

    Height = -1.0 m

The height is below the permitted minimum.

Expected result:

    std::invalid_argument

### 15.2 P02: Invalid Velocity

    Height = 10.0 m
    Velocity = 21.0 m/s

The height is valid but velocity exceeds
the permitted maximum.

Expected result:

    std::invalid_argument

### 15.3 P03: Immediate Landing

    Height = 0
    Velocity = 0

Expected result:

    Time = 0
    Velocity = 0
    Position = 0
    Steps = 0

### 15.4 P04: Short Upward Launch

    Height = 0
    Initial velocity = 0.01 m/s

Landing time:

    t = (2 * 0.01) / 9.81
      = 0.02 / 9.81

Landing velocity:

    vf = -0.01 m/s

Since the landing time is less than 0.01
seconds, one iteration is sufficient.

Expected result:

    Time = 0.02 / 9.81
    Velocity = -0.01
    Position = 0
    Steps = 1

### 15.5 P05: Single Iteration

    Height = 0.0001 m
    Initial velocity = 0

Landing time:

    t = sqrt(2 * 0.0001 / 9.81)
      = sqrt(0.0002 / 9.81)

Landing velocity:

    vf = -sqrt(2 * 9.81 * 0.0001)
       = -sqrt(0.001962)

The landing time is less than one
standard simulation time step.

Expected result:

    Time = sqrt(0.0002 / 9.81)
    Velocity = -sqrt(0.001962)
    Position = 0
    Steps = 1

### 15.6 P06: Multiple Iterations

    Height = 10 m
    Initial velocity = 0

Landing time:

    t = sqrt(20 / 9.81)

Landing velocity:

    vf = -sqrt(196.2)

Expected number of steps:

    steps = ceil(t / 0.01)
          = 143

Expected result:

    Time = sqrt(20 / 9.81)
    Velocity = -sqrt(196.2)
    Position = 0
    Steps = 143

### 15.7 P07: Downward at Ground

    Height = 0
    Initial velocity = -5 m/s

The ball is already at ground level and
is not moving upward.

Expected result:

    Time = 0
    Velocity = -5
    Position = 0
    Steps = 0

### 15.8 P08: Normal Upward Launch

    Height = 0
    Initial velocity = 10 m/s

Landing time:

    t = 2 * 10 / 9.81
      = 20 / 9.81

Landing velocity:

    vf = -10 m/s

Expected number of steps:

    steps = ceil(t / 0.01)
          = 204

Expected result:

    Time = 20 / 9.81
    Velocity = -10
    Position = 0
    Steps = 204

The ceiling calculation provides the
expected step counts for these selected
non-integer time-step ratios.

Floating-point rounding near exact
time-step multiples is a separate
numerical consideration.

## 16. Complete Expected Output Table

| ID | Time | Final Velocity | Position | Steps |
|---|---|---|---:|---:|
| P01 | Exception | N/A | N/A | N/A |
| P02 | Exception | N/A | N/A | N/A |
| P03 | 0 | 0 | 0 | 0 |
| P04 | 0.02/9.81 | -0.01 | 0 | 1 |
| P05 | sqrt(0.0002/9.81) | -sqrt(0.001962) | 0 | 1 |
| P06 | sqrt(20/9.81) | -sqrt(196.2) | 0 | 143 |
| P07 | 0 | -5 | 0 | 0 |
| P08 | 20/9.81 | -10 | 0 | 204 |

## 17. Loop Testing

The path suite also examines zero, one
and multiple loop iterations.

| Loop Execution Category | Test Cases |
|---|---|
| Zero iterations | P03, P07 |
| One iteration | P04, P05 |
| Multiple iterations | P06, P08 |

P01 and P02 terminate during input
validation and do not reach the loop.

The suite examines both outcomes of
the landing decision:

- Ground intersection detected.
- Another simulation step required.

This is representative loop testing,
not exhaustive testing of every
possible iteration count.

## 18. Predicate Outcome Coverage

| Predicate | True Example | False Example |
|---|---|---|
| N1: Height valid | P02 | P01 |
| N3: Velocity valid | P03 | P02 |
| N6: Position equals zero | P03 | P05 |
| N7: Velocity non-positive | P03 | P04 |
| N11: Next position non-positive | P05 | P06 |

Every predicate in the selected CFG
has a test exercising each outcome.

The path derivation also accounts for
all 19 graph edges.

This is analytical coverage of the
selected function-level graph, not
an independently instrumented edge
coverage measurement.

## 19. Test Implementation

The tests are implemented using Google Test.

- EXPECT_THROW verifies exception behaviour.
- EXPECT_NEAR verifies numerical landing results.
- EXPECT_DOUBLE_EQ verifies expected zero values
  and other directly returned floating-point values.
- EXPECT_EQ verifies exact iteration counts.

Numerical tolerances:

| Tests | Absolute Tolerance |
|---|---|
| P04, P05 | 1e-9 |
| P06, P08 | 1e-8 |

The tolerance accommodates small
floating-point arithmetic errors.

CTest registers these cases under
the path label with a timeout of
10 seconds per test.

### Implementation Files

- [Path testing implementation](path_testing.cpp)
- [CMake configuration](CMakeLists.txt)

## 20. Test Execution

From the repository root:

    cmake -S . -B build
    cmake --build build -j
    ctest --test-dir build -L "^path$" --output-on-failure

To execute the Google Test binary directly:

    ./build/testing/white_box/path_testing_test

## 21. Test Results

| Metric | Result |
|---|---:|
| Cyclomatic complexity | 6 |
| Selected independent paths | 6 |
| Basis path test cases | 6 |
| Supplementary test cases | 2 |
| Total executed tests | 8 |
| Passed | 8 |
| Failed | 0 |
| Pass rate | 100 percent |
| Selected basis paths represented | 6/6 |
| Predicate outcomes represented | 10/10 |
| Graph edges represented analytically | 19/19 |

- [Execution results](path_results.txt)

The execution report confirms that
all eight test assertions passed.

Structural coverage claims in this
document are derived by examining
the source code and selected inputs.

## 22. Coverage and Limitations

The suite exercises six selected independent
paths and two supplementary scenarios.

It covers validation failures, immediate
returns, single iterations and repeated
simulation iterations.

Limitations:

- The CFG treats validation helpers as atomic.
- Internal short-circuit conditions in isValid
  are not separately represented.
- Every possible loop iteration count is
  not examined.
- Exception messages are not verified.
- Non-finite inputs are not explicitly
  exercised by this dedicated path suite.
- Exact floating-point step-boundary cases
  are not exhaustively tested.
- Air resistance is not part of this
  selected landing simulation.
- Passing basis path tests does not prove
  correctness for every possible input.
- Structural path representation is not
  equivalent to exhaustive path coverage.

The technique complements Dataflow Testing
and Slice Testing of the same function.

## 23. Reference

Paul C. Jorgensen, Software Testing: A Craftsman's
Approach, Fourth Edition, CRC Press, 2013.
Path Testing and Structural Testing.
