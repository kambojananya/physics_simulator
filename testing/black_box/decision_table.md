# Decision Table-Based Testing

## Function Under Test

Simulator::calculateAcceleration(mass, force, drag)

## Objective

Verify the actions performed by the acceleration
function for different input-validation conditions.

## Conditions

| ID | Description |
|---|---|
| C1 | Mass is finite and within [5, 50] |
| C2 | Force is finite and within [0, 1000] |
| C3 | Drag is finite and within [-100, 100] |

## Actions

| ID | Description |
|---|---|
| A1 | Calculate acceleration |
| A2 | Throw std::invalid_argument |

## Complete Decision Table

| Condition/Action | R1 | R2 | R3 | R4 | R5 | R6 | R7 | R8 |
|---|---|---|---|---|---|---|---|---|
| C1 | T | T | T | T | F | F | F | F |
| C2 | T | T | F | F | T | T | F | F |
| C3 | T | F | T | F | T | F | T | F |
| A1 | X | | | | | | | |
| A2 | | X | X | X | X | X | X | X |

Number of complete rules = 2^3 = 8.

## Reduced Decision Table

| Condition/Action | R1 | R2 | R3 | R4 |
|---|---|---|---|---|
| C1 | T | F | T | T |
| C2 | T | - | F | T |
| C3 | T | - | - | F |
| A1 | X | | | |
| A2 | | X | X | X |

T = True

F = False

- = Don't care

X = Execute action

## Rule Reduction

The complete table is reduced from eight rules
to four rules because a single invalid input is
sufficient to reject the acceleration calculation.

When mass is invalid, the validity of force and
drag does not affect the required action.

When mass is valid but force is invalid, the
validity of drag does not affect the action.

## Test Cases

| ID | Rule | Mass | Force | Drag | Expected |
|---|---|---:|---:|---:|---|
| D01 | R1 | 20 | 400 | -10 | 9.69 |
| D02 | R2 | 2 | 400 | -10 | Invalid |
| D03 | R3 | 20 | -50 | -10 | Invalid |
| D04 | R4 | 20 | 400 | 150 | Invalid |

## Test Oracle

For valid inputs:

a = (force + drag) / mass - 9.81

Invalid inputs must throw std::invalid_argument.

Numerical comparisons use a tolerance of 1e-9.

## Coverage

- Four reduced decision rules.
- One valid input combination.
- Three invalid input combinations.
- Both specified actions.

Additional multiple-invalid-input combinations
are covered by Strong Robust ECT.

## Implementation and Results

- [C++ implementation](decision_table.cpp)
- [External test data](test_data/reduced_decision_table.txt)
- [Execution results](decision_table_results.txt)
