# Robust Boundary Value Testing

## Function Under Test

Simulator::calculateAcceleration(mass, force, drag)

## Objective

Verify the behavior of the acceleration function
at valid and invalid input boundaries.

## Mathematical Specification

a = (force + drag) / mass - 9.81

## Input Domains

| Input | Minimum | Nominal | Maximum |
|---|---:|---:|---:|
| Mass (kg) | 5 | 25 | 50 |
| Force (N) | 0 | 500 | 1000 |
| Drag (N) | -100 | 0 | 100 |

## Boundary Values

| Input | Min-1 | Min | Min+1 | Nominal | Max-1 | Max | Max+1 |
|---|---:|---:|---:|---:|---:|---:|---:|
| Mass | 4 | 5 | 6 | 25 | 49 | 50 | 51 |
| Force | -1 | 0 | 1 | 500 | 999 | 1000 | 1001 |
| Drag | -101 | -100 | -99 | 0 | 99 | 100 | 101 |

## Method Selection

Robust BVT was selected because the simulator
must handle both valid and invalid input boundaries.

The single-fault assumption is applied by varying
one input while keeping the remaining inputs at
their nominal values.

Number of test cases = 6n + 1 = 19.

## Test Cases

| ID | Mass | Force | Drag | Expected |
|---|---:|---:|---:|---|
| B01 | 25 | 500 | 0 | 10.19 |
| B02 | 4 | 500 | 0 | Invalid |
| B03 | 5 | 500 | 0 | 90.19 |
| B04 | 6 | 500 | 0 | 73.523333 |
| B05 | 49 | 500 | 0 | 0.394082 |
| B06 | 50 | 500 | 0 | 0.19 |
| B07 | 51 | 500 | 0 | Invalid |
| B08 | 25 | -1 | 0 | Invalid |
| B09 | 25 | 0 | 0 | -9.81 |
| B10 | 25 | 1 | 0 | -9.77 |
| B11 | 25 | 999 | 0 | 30.15 |
| B12 | 25 | 1000 | 0 | 30.19 |
| B13 | 25 | 1001 | 0 | Invalid |
| B14 | 25 | 500 | -101 | Invalid |
| B15 | 25 | 500 | -100 | 6.19 |
| B16 | 25 | 500 | -99 | 6.23 |
| B17 | 25 | 500 | 99 | 14.15 |
| B18 | 25 | 500 | 100 | 14.19 |
| B19 | 25 | 500 | 101 | Invalid |

## Test Oracle

Valid inputs produce acceleration according
to the mathematical specification.

Invalid inputs must throw std::invalid_argument.

Numerical comparisons use a tolerance of 1e-9.
Values in the documentation table are rounded.

## Coverage

- 13 valid test cases.
- 6 invalid test cases.
- Single-fault assumption.
- One-unit boundary increments.

Multiple-invalid-input combinations are covered
separately by Strong Robust Equivalence Class Testing.

## Implementation and Results

- [C++ implementation](boundary_value.cpp)
- [External test data](test_data/robust_bvt.txt)
- [Execution results](bvt_results.txt)
