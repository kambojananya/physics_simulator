# Special Case Testing

## Function Under Test

Simulator::calculateAcceleration(mass, force, drag)

## Objective

Verify the behaviour of the acceleration function
when unusual floating-point inputs are supplied.

## Method Selection

The acceleration function accepts double values.
Therefore, non-finite and fractional inputs must
be considered in addition to ordinary finite
numeric boundary and equivalence class tests.

## Test Cases

| ID | Mass | Force | Drag | Expected |
|---|---:|---:|---:|---|
| S01 | NaN | 500 | 0 | Invalid |
| S02 | +Inf | 500 | 0 | Invalid |
| S03 | -Inf | 500 | 0 | Invalid |
| S04 | 25 | NaN | 0 | Invalid |
| S05 | 25 | +Inf | 0 | Invalid |
| S06 | 25 | -Inf | 0 | Invalid |
| S07 | 25 | 500 | NaN | Invalid |
| S08 | 25 | 500 | +Inf | Invalid |
| S09 | 25 | 500 | -Inf | Invalid |
| S10 | 12.5 | 125.5 | -0.5 | 0.19 |
| S11 | 4.999 | 500 | 0 | Invalid |
| S12 | 25 | 500 | 100.001 | Invalid |

## Test Oracle

Valid inputs produce:

a = (force + drag) / mass - 9.81

Invalid inputs must throw std::invalid_argument.

Numerical comparisons use a tolerance of 1e-9.

## Coverage

- NaN: 3 cases.
- Positive infinity: 3 cases.
- Negative infinity: 3 cases.
- Valid fractional inputs: 1 case.
- Invalid fractional inputs: 2 cases.

Total: 12 test cases.

## Implementation and Results

- [C++ implementation](special_cases.cpp)
- [Execution results](special_results.txt)
