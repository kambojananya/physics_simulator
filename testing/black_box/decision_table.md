# Decision Table-Based Testing

## 1. Introduction

Decision Table-Based Testing is a black-box testing
technique used to represent combinations of input
conditions and their corresponding actions.

It is particularly useful when software behaviour
depends on multiple logical conditions.

A decision table consists of:

- Condition stub: Defines the conditions.
- Condition entries: Specifies condition values.
- Action stub: Defines the possible actions.
- Action entries: Identifies the actions to execute.
- Rules: Columns representing condition combinations
  and their corresponding actions.

## 2. Function Under Test

`Simulator::calculateAcceleration(mass, force, drag)`

### Source Code

- [Simulator.hpp](../../Simulator.hpp)
- [Simulator.cpp](../../Simulator.cpp)

### Mathematical Specification

Newton's second law:

    ma = F + Fd + mg

Therefore:

    a = (F + Fd) / m + g

For this simulator:

    a = (force + drag) / mass - 9.81

The acceleration function was selected because
its behaviour depends on three independent
input-validation conditions.

## 3. Assumptions and Constraints

| ID | Assumption or Constraint |
|---|---|
| A01 | Motion occurs in one vertical dimension. |
| A02 | Gravity is constant at -9.81 m/s^2. |
| A03 | All parameters are doubles. |
| A04 | Mass must be finite and within [5, 50] kg. |
| A05 | External force must be finite and within [0, 1000] N. |
| A06 | Signed drag must be finite and within [-100, 100] N. |
| A07 | All boundaries are inclusive. |
| A08 | Acceleration is calculated only when all inputs are valid. |
| A09 | Any invalid input causes std::invalid_argument. |
| A10 | Validation occurs in the order mass, force and drag. |
| A11 | Each validation condition has a Boolean outcome. |
| A12 | The reduced rules are mutually exclusive and collectively exhaustive. |

The numerical input ranges are simulator design
constraints rather than universal physical limits.

The selected test cases use finite numeric inputs.
Non-finite inputs are tested separately through
Special Case Testing.

## 4. Decision Table Testing Approaches

### 4.1 Limited-Entry Decision Table

A limited-entry decision table represents each
condition using Boolean values such as True
and False.

It is appropriate when each condition can
be expressed as a binary decision.

### 4.2 Reduced Limited-Entry Decision Table

A reduced limited-entry decision table combines
compatible rules using don't-care entries.

A condition becomes irrelevant when its value
cannot change the required action under the
remaining conditions.

### 4.3 Extended-Entry Decision Table

An extended-entry decision table permits
conditions with more than two possible entries.

For example, mass could be represented as:

- Below the permitted interval.
- Within the permitted interval.
- Above the permitted interval.
- Non-finite.

This provides more detailed input classifications
than a Boolean valid-or-invalid representation.

### 4.4 Reduced Extended-Entry Decision Table

An extended-entry table can also be reduced
when different condition combinations lead
to equivalent actions.

### 4.5 Method Selection

| Technique | Condition Representation | Selected |
|---|---|---|
| Limited-entry | Boolean conditions | Used for initial analysis |
| Reduced limited-entry | Boolean conditions and don't-care entries | Yes |
| Extended-entry | Multiple condition values | Not implemented |
| Reduced extended-entry | Multiple values with rule reduction | Not implemented |

Reduced Limited-Entry Decision Table Testing
was selected because the function determines
whether each parameter is valid or invalid.

The detailed numeric partitions are already
addressed through Strong Robust Equivalence
Class Testing.

## 5. Condition Definitions

| ID | Condition | True | False |
|---|---|---|---|
| C1 | Mass is finite and within [5, 50] | Valid mass | Invalid mass |
| C2 | Force is finite and within [0, 1000] | Valid force | Invalid force |
| C3 | Drag is finite and within [-100, 100] | Valid drag | Invalid drag |

Each condition describes the validity of an
entire parameter, including its finiteness
and permitted numerical range.

## 6. Action Definitions

| ID | Action | Expected Behaviour |
|---|---|---|
| A1 | Calculate acceleration | Return the numerical acceleration |
| A2 | Reject invalid input | Throw std::invalid_argument |

Exactly one of the specified actions is expected
for every input combination.

## 7. Decision Logic

The validation order follows the simulator
implementation.

    Start
      |
      v
    C1: Is mass valid?
      |
      +-- False --> A2: Throw exception
      |
      True
      |
      v
    C2: Is force valid?
      |
      +-- False --> A2: Throw exception
      |
      True
      |
      v
    C3: Is drag valid?
      |
      +-- False --> A2: Throw exception
      |
      True
      |
      v
    A1: Calculate acceleration
      |
      v
     End

The function uses fail-fast validation.

When an invalid parameter is encountered,
an exception is thrown immediately.

Subsequent validation conditions are not
evaluated.

## 8. Boolean Specification

The acceleration calculation is permitted when:

    A1 = C1 AND C2 AND C3

An exception is required when:

    A2 = NOT (C1 AND C2 AND C3)

Using De Morgan's law:

    A2 = NOT C1 OR NOT C2 OR NOT C3

Therefore, any invalid parameter is sufficient
to reject the calculation.

## 9. Complete Limited-Entry Decision Table

Number of Boolean conditions:

    n = 3

Number of complete decision rules:

    N = 2^n
      = 2^3
      = 8

| Condition/Action | R1 | R2 | R3 | R4 | R5 | R6 | R7 | R8 |
|---|---|---|---|---|---|---|---|---|
| C1 | T | T | T | T | F | F | F | F |
| C2 | T | T | F | F | T | T | F | F |
| C3 | T | F | T | F | T | F | T | F |
| A1 | X | | | | | | | |
| A2 | | X | X | X | X | X | X | X |

Legend:

- T: Condition is true.
- F: Condition is false.
- X: Execute the specified action.
- Blank: Action is not executed.

The complete table contains:

- One rule resulting in valid acceleration.
- Seven rules resulting in an exception.

All eight Boolean combinations are feasible.

The complete decision table represents the
logical validity of the supplied inputs,
even when the implementation terminates
before evaluating subsequent conditions.

## 10. Rule Reduction

Rules can be combined when changing a condition
does not change the required action.

### 10.1 Invalid Mass

Complete rules:

| Rule | C1 | C2 | C3 | Action |
|---|---|---|---|---|
| R5 | F | T | T | A2 |
| R6 | F | T | F | A2 |
| R7 | F | F | T | A2 |
| R8 | F | F | F | A2 |

When C1 is false, the function rejects
the input regardless of C2 and C3.

These four rules can be combined:

    C1 = F
    C2 = -
    C3 = -
    Action = A2

### 10.2 Invalid External Force

Complete rules:

| Rule | C1 | C2 | C3 | Action |
|---|---|---|---|---|
| R3 | T | F | T | A2 |
| R4 | T | F | F | A2 |

When mass is valid but force is invalid,
drag validity cannot change the action.

These two rules can be combined:

    C1 = T
    C2 = F
    C3 = -
    Action = A2

### 10.3 Invalid Signed Drag

Complete rule:

| Rule | C1 | C2 | C3 | Action |
|---|---|---|---|---|
| R2 | T | T | F | A2 |

No further reduction is required for this
rule within the selected sequential
validation representation.

### 10.4 All Valid Inputs

Complete rule:

| Rule | C1 | C2 | C3 | Action |
|---|---|---|---|---|
| R1 | T | T | T | A1 |

All three conditions must be true before
acceleration is calculated.

## 11. Reduced Limited-Entry Decision Table

| Condition/Action | RR1 | RR2 | RR3 | RR4 |
|---|---|---|---|---|
| C1 | T | F | T | T |
| C2 | T | - | F | T |
| C3 | T | - | - | F |
| A1 | X | | | |
| A2 | | X | X | X |

Legend:

- T: True.
- F: False.
- Dash (-): Don't care.
- X: Execute action.
- Blank: Do not execute action.

### 11.1 Complete-to-Reduced Rule Mapping

| Reduced Rule | Complete Rules | Combinations Represented | Action |
|---|---|---:|---|
| RR1 | R1 | 1 | A1 |
| RR2 | R5, R6, R7, R8 | 4 | A2 |
| RR3 | R3, R4 | 2 | A2 |
| RR4 | R2 | 1 | A2 |
| Total | R1-R8 | 8 | |

All eight complete rules are represented.

The reduced rules do not overlap because they
distinguish the first invalid parameter,
or the case where all parameters are valid.

### 11.2 Rule Reduction Percentage

    Reduction = (8 - 4) / 8 x 100
              = 50 percent

The complete table is reduced from eight
rules to four mutually exclusive rules.

### 11.3 Meaning of Don't-Care Entries

A don't-care entry means that the value of
a condition cannot change the expected
action for that reduced rule.

It does not mean that the corresponding
input parameter is omitted.

The test still supplies a concrete value
for every parameter.

For example, RR2 does not depend on force
or drag validity because invalid mass
already causes an exception.

The selected test D02 supplies valid force
and drag values to isolate the mass failure.

## 12. Test Case Derivation

One representative test case is selected
for each reduced decision rule.

| Rule | Required Conditions | Selected Input Strategy |
|---|---|---|
| RR1 | T T T | Select three valid values |
| RR2 | F - - | Select invalid mass and valid remaining values |
| RR3 | T F - | Select valid mass, invalid force and valid drag |
| RR4 | T T F | Select valid mass and force with invalid drag |

Number of implemented test cases:

    N = 4 reduced decision rules
      = 4 test cases

Valid representative values:

    Mass = 20 kg
    Force = 400 N
    Drag = -10 N

Invalid representative values:

    Mass = 2 kg
    Force = -50 N
    Drag = 150 N

These values are representative members
of the relevant input classes.

## 13. Complete Implemented Test Cases

Expected acceleration is expressed in m/s^2.

| ID | Reduced Rule | Mass | Force | Drag | Actual Condition Combination | Expected |
|---|---|---:|---:|---:|---|---|
| D01 | RR1 | 20 | 400 | -10 | T T T | 9.69 |
| D02 | RR2 | 2 | 400 | -10 | F T T | Invalid |
| D03 | RR3 | 20 | -50 | -10 | T F T | Invalid |
| D04 | RR4 | 20 | 400 | 150 | T T F | Invalid |

### Test Case Justification

| ID | Purpose |
|---|---|
| D01 | Verify acceleration when all inputs are valid. |
| D02 | Verify rejection of invalid mass. |
| D03 | Verify rejection of invalid force after valid mass. |
| D04 | Verify rejection of invalid drag after valid mass and force. |

## 14. Test Oracle

### 14.1 Valid Input Combination: D01

    Mass = 20 kg
    Force = 400 N
    Drag = -10 N

    a = (400 - 10) / 20 - 9.81
      = 390 / 20 - 9.81
      = 19.5 - 9.81
      = 9.69 m/s^2

Expected action:

    A1: Return 9.69 m/s^2

### 14.2 Invalid Mass: D02

    Mass = 2 kg
    Valid mass interval = [5, 50] kg

Expected action:

    A2: Throw std::invalid_argument

### 14.3 Invalid Force: D03

    Force = -50 N
    Valid force interval = [0, 1000] N

Expected action:

    A2: Throw std::invalid_argument

### 14.4 Invalid Drag: D04

    Drag = 150 N
    Valid drag interval = [-100, 100] N

Expected action:

    A2: Throw std::invalid_argument

### 14.5 Numerical Precision

Valid numerical results are compared using
Google Test EXPECT_NEAR with an absolute
tolerance of 1e-9.

Invalid input cases use EXPECT_THROW to
verify std::invalid_argument.

Exception messages are not checked.

## 15. Test Implementation

The ReducedDecisionTable parameterized
Google Test fixture loads four externally
defined test cases.

Each record contains:

    TestID Mass Force Drag ExpectedResult

The shared TestData.hpp utility verifies
the external record format and case count.

Each test executes the acceleration
function and checks the expected action.

The tests are registered with CTest using
the decision-table label.

### Implementation Files

- [Decision table implementation](decision_table.cpp)
- [Shared test utilities](TestData.hpp)
- [External test data](test_data/reduced_decision_table.txt)
- [CMake configuration](CMakeLists.txt)

## 16. Test Execution

From the repository root, using the documented
development environment:

    cmake -S . -B build
    cmake --build build -j
    ctest --test-dir build -L "^decision-table$" --output-on-failure

Alternatively, execute the Google Test binary:

    ./build/testing/black_box/decision_table_test

## 17. Test Results

| Metric | Result |
|---|---:|
| Complete decision rules | 8 |
| Reduced decision rules | 4 |
| Planned test cases | 4 |
| Executed test cases | 4 |
| Passed | 4 |
| Failed | 0 |
| Valid cases | 1 |
| Invalid cases | 3 |
| Reduced rule coverage | 100 percent |
| Action coverage | 100 percent |
| Pass rate | 100 percent |

- [Execution results](decision_table_results.txt)

## 18. Coverage and Limitations

The suite executes one representative test
for each reduced rule and exercises both
specified actions.

The reduced table logically represents all
eight complete Boolean rules.

However, the four implemented tests directly
exercise only four of the eight complete
condition combinations.

The remaining multiple-invalid-input
combinations are addressed through
Strong Robust Equivalence Class Testing.

Limitations:

- Only one representative is selected per reduced rule.
- Don't-care conditions are not exhaustively varied.
- Exception messages are not verified.
- Non-finite inputs are tested separately.
- Boundary values are examined separately through BVT.
- Decision rule coverage is not equivalent to
  exhaustive numerical input coverage.
- The full table is a design artifact; only the
  reduced table is implemented as a dedicated suite.

This technique complements Boundary Value Testing,
Equivalence Class Testing and Special Case Testing.

## 19. Reference

Paul C. Jorgensen, Software Testing: A Craftsman's
Approach, Fourth Edition, CRC Press, 2013.
Decision Table-Based Testing.
