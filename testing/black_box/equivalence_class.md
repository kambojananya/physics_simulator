# Strong Robust Equivalence Class Testing

## Function Under Test

Simulator::calculateAcceleration(mass, force, drag)

## Objective

Verify the acceleration function using representative
values from all combinations of valid and invalid
finite numeric equivalence classes.

## Mathematical Specification

a = (force + drag) / mass - 9.81

## Equivalence Classes

| Class | Condition | Representative | Validity |
|---|---|---:|---|
| M1 | Mass < 5 | 2 | Invalid |
| M2 | 5 <= Mass <= 50 | 30 | Valid |
| M3 | Mass > 50 | 75 | Invalid |
| F1 | Force < 0 | -50 | Invalid |
| F2 | 0 <= Force <= 1000 | 600 | Valid |
| F3 | Force > 1000 | 1500 | Invalid |
| D1 | Drag < -100 | -150 | Invalid |
| D2 | -100 <= Drag <= 100 | -20 | Valid |
| D3 | Drag > 100 | 150 | Invalid |

## Method Selection

Strong Robust ECT was selected because it considers
all combinations of valid and invalid equivalence
classes under the multiple-fault assumption.

Robust BVT already evaluates individual boundary
conditions under the single-fault assumption.
Strong Robust ECT complements this approach by
evaluating multiple invalid inputs simultaneously.

## Number of Test Cases

3 x 3 x 3 = 27 test cases.

| Category | Number of cases |
|---|---:|
| All inputs valid | 1 |
| One invalid input | 6 |
| Two invalid inputs | 12 |
| Three invalid inputs | 8 |
| Total | 27 |

## Expected Results

Only the combination M2, F2 and D2 is valid.

For test case E14:

Mass = 30 kg
Force = 600 N
Drag = -20 N

Expected acceleration = 9.523333333333 m/s^2.

All other combinations must throw
std::invalid_argument.

## Test Oracle

Expected acceleration is calculated independently
from the mathematical specification.

Numerical comparisons use a tolerance of 1e-9.

Non-finite floating-point inputs are addressed
separately through special case testing.

## Implementation and Results

- [C++ implementation](equivalence_class.cpp)
- [External test data](test_data/strong_robust.txt)
- [Execution results](ect_results.txt)
