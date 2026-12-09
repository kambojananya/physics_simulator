# Robust Boundary Value Testing

## 1. Introduction

Boundary Value Testing (BVT) is a black-box testing
technique that evaluates software behaviour at the
boundaries of its input domains.

Errors frequently occur at boundaries because of
incorrect comparison operators, incorrect range
validation and off-by-one mistakes.

Robust Boundary Value Testing extends traditional
Boundary Value Testing by including values outside
the valid input boundaries.

## 2. Function Under Test

`Simulator::calculateAcceleration(mass, force, drag)`

### Source Code

- [Simulator.hpp](../../Simulator.hpp)
- [Simulator.cpp](../../Simulator.cpp)

### Mathematical Specification

Based on Newton's second law:

    ma = F + Fd + mg

Rearranging:

    a = (F + Fd) / m + g

For this simulator:

    a = (force + drag) / mass - 9.81

| Symbol | Description | Unit |
|---|---|---|
| a | Vertical acceleration | m/s^2 |
| m | Cannonball mass | kg |
| F | External force | N |
| Fd | Signed drag force | N |
| g | Gravitational acceleration | m/s^2 |

The function was selected because it contains three
input parameters, range validation, exception handling
and a mathematical calculation.

## 3. Assumptions and Constraints

| ID | Assumption or Constraint |
|---|---|
| A01 | Motion is considered in one vertical dimension. |
| A02 | Gravitational acceleration is constant at -9.81 m/s^2. |
| A03 | Mass must be between 5 and 50 kg. |
| A04 | External force must be between 0 and 1000 N. |
| A05 | Signed drag must be between -100 and 100 N. |
| A06 | Minimum and maximum boundaries are inclusive. |
| A07 | All three parameters are finite double values. |
| A08 | Invalid inputs throw std::invalid_argument. |
| A09 | One input is varied while other inputs remain nominal. |
| A10 | A one-unit boundary sampling increment is selected. |
| A11 | Nominal values are representative valid interior values. |
| A12 | Negative acceleration is a valid output. |

The numerical input ranges are simulator design
constraints rather than universal physical limits.

The signed drag input represents a supplied force.
Its direction is not independently checked against
velocity by this function.

Although the inputs accept decimal values, this
test suite uses a sampling increment of one unit.
This does not represent the smallest possible
floating-point difference.

## 4. Input Domains

| Input | Data Type | Minimum | Nominal | Maximum |
|---|---|---:|---:|---:|
| Mass (kg) | double | 5 | 25 | 50 |
| Force (N) | double | 0 | 500 | 1000 |
| Drag (N) | double | -100 | 0 | 100 |

## 5. Boundary Value Representation

The diagrams below are schematic and are not drawn
to numerical scale.

### 5.1 Mass

    Invalid |          Valid Domain         | Invalid
            |                               |
       4    5    6          25       49    50    51
    ---o----o----o-----------o--------o-----o-----o---
     Min-1 Min Min+1      Nominal   Max-1  Max  Max+1

Valid interval: [5, 50] kg.

### 5.2 External Force

    Invalid |          Valid Domain         | Invalid
            |                               |
      -1    0    1          500      999   1000  1001
    ---o----o----o-----------o--------o-----o-----o---
     Min-1 Min Min+1      Nominal   Max-1  Max  Max+1

Valid interval: [0, 1000] N.

### 5.3 Signed Drag Force

    Invalid |          Valid Domain         | Invalid
            |                               |
     -101  -100  -99          0       99   100   101
    ---o----o----o------------o--------o-----o-----o---
     Min-1 Min Min+1       Nominal   Max-1  Max  Max+1

Valid interval: [-100, 100] N.

## 6. Boundary Value Selection

| Input | Min-1 | Min | Min+1 | Nominal | Max-1 | Max | Max+1 |
|---|---:|---:|---:|---:|---:|---:|---:|
| Mass | 4 | 5 | 6 | 25 | 49 | 50 | 51 |
| Force | -1 | 0 | 1 | 500 | 999 | 1000 | 1001 |
| Drag | -101 | -100 | -99 | 0 | 99 | 100 | 101 |

### Boundary Classification

| Value | Classification |
|---|---|
| Min-1 | Invalid lower boundary |
| Min | Valid minimum |
| Min+1 | Valid near-lower boundary |
| Nominal | Valid representative interior value |
| Max-1 | Valid near-upper boundary |
| Max | Valid maximum |
| Max+1 | Invalid upper boundary |

## 7. Method Selection

Four common boundary testing approaches are considered.

| Technique | Formula | Cases for n = 3 |
|---|---|---:|
| Normal BVT | 4n + 1 | 13 |
| Robust BVT | 6n + 1 | 19 |
| Worst-Case BVT | 5^n | 125 |
| Robust Worst-Case BVT | 7^n | 343 |

Robust BVT was selected because the simulator must
correctly accept valid boundary values and reject
invalid boundary values.

The single-fault assumption is applied by varying
one input at a time while keeping the remaining
inputs at their nominal values.

This provides systematic boundary testing with
fewer cases than the worst-case alternatives.

## 8. Test Case Derivation

Number of input variables:

    n = 3

Six non-nominal values are selected for each input:

    Min-1, Min, Min+1, Max-1, Max, Max+1

One additional test uses all nominal values.

Therefore:

    N = 6n + 1
      = 6(3) + 1
      = 19 test cases

### Test Case Distribution

| Group | Test IDs | Valid | Invalid | Total |
|---|---|---:|---:|---:|
| All nominal | B01 | 1 | 0 | 1 |
| Mass boundaries | B02-B07 | 4 | 2 | 6 |
| Force boundaries | B08-B13 | 4 | 2 | 6 |
| Drag boundaries | B14-B19 | 4 | 2 | 6 |
| Total | B01-B19 | 13 | 6 | 19 |

## 9. Test Cases

Expected numerical outputs are expressed in m/s^2.

| ID | Mass | Force | Drag | Expected | Justification |
|---|---:|---:|---:|---|---|
| B01 | 25 | 500 | 0 | 10.19 | All nominal |
| B02 | 4 | 500 | 0 | Invalid | Mass below minimum |
| B03 | 5 | 500 | 0 | 90.19 | Minimum mass |
| B04 | 6 | 500 | 0 | 73.523333 | Mass above minimum |
| B05 | 49 | 500 | 0 | 0.394082 | Mass below maximum |
| B06 | 50 | 500 | 0 | 0.19 | Maximum mass |
| B07 | 51 | 500 | 0 | Invalid | Mass above maximum |
| B08 | 25 | -1 | 0 | Invalid | Force below minimum |
| B09 | 25 | 0 | 0 | -9.81 | Minimum force |
| B10 | 25 | 1 | 0 | -9.77 | Force above minimum |
| B11 | 25 | 999 | 0 | 30.15 | Force below maximum |
| B12 | 25 | 1000 | 0 | 30.19 | Maximum force |
| B13 | 25 | 1001 | 0 | Invalid | Force above maximum |
| B14 | 25 | 500 | -101 | Invalid | Drag below minimum |
| B15 | 25 | 500 | -100 | 6.19 | Minimum drag |
| B16 | 25 | 500 | -99 | 6.23 | Drag above minimum |
| B17 | 25 | 500 | 99 | 14.15 | Drag below maximum |
| B18 | 25 | 500 | 100 | 14.19 | Maximum drag |
| B19 | 25 | 500 | 101 | Invalid | Drag above maximum |

## 10. Test Oracle

The expected numerical results are calculated from
the mathematical specification.

### Example 1: Nominal Input (B01)

    a = (500 + 0) / 25 - 9.81
      = 20 - 9.81
      = 10.19 m/s^2

### Example 2: Minimum Mass (B03)

    a = (500 + 0) / 5 - 9.81
      = 100 - 9.81
      = 90.19 m/s^2

### Example 3: Minimum Force (B09)

    a = (0 + 0) / 25 - 9.81
      = -9.81 m/s^2

A negative result represents downward acceleration
and is not an invalid output.

### Example 4: Minimum Drag (B15)

    a = (500 - 100) / 25 - 9.81
      = 16 - 9.81
      = 6.19 m/s^2

### Example 5: Invalid Mass (B02)

    mass = 4 kg
    minimum permitted mass = 5 kg

The expected behaviour is to throw
std::invalid_argument without performing the
acceleration calculation.

### Numerical Precision

Numerical comparisons use a tolerance of 1e-9.

Values in the documentation table are rounded
for readability. The external test data retains
additional numerical precision where required.

## 11. Test Implementation

Google Test parameterized testing is used to execute
the 19 externally defined test cases.

Each external data row contains:

    TestID Mass Force Drag ExpectedResult

The expected result is either a numerical acceleration
or the INVALID marker.

The RobustBVT fixture loads 19 test cases and executes
the shared test oracle for each case.

CTest registers these tests under the bvt label.

### Implementation Files

- [BVT implementation](boundary_value.cpp)
- [Shared test utilities](TestData.hpp)
- [External test data](test_data/robust_bvt.txt)
- [CMake configuration](CMakeLists.txt)

## 12. Test Execution

Run the following commands from the repository root
using the documented development environment:

    cmake -S . -B build
    cmake --build build -j
    ctest --test-dir build -L "^bvt$" --output-on-failure

To execute the Google Test executable directly:

    ./build/testing/black_box/boundary_value_test

## 13. Test Results

| Metric | Result |
|---|---:|
| Planned test cases | 19 |
| Executed test cases | 19 |
| Passed | 19 |
| Failed | 0 |
| Valid input cases | 13 |
| Invalid input cases | 6 |
| Pass rate | 100% |

- [Execution results](bvt_results.txt)

## 14. Coverage and Limitations

This test suite exercises the six selected non-nominal
boundary values for each input and one all-nominal case.

It verifies valid boundary acceptance, invalid boundary
rejection and the corresponding numerical outputs.

Limitations:

- Only one input is varied at a time.
- Simultaneous boundary combinations are not exhaustive.
- The selected one-unit increment does not examine all
  representable floating-point values near each boundary.
- Passing these tests does not prove that the function
  is correct for every possible input.
- Non-finite values require additional special-case tests.

Multiple-invalid-input combinations are addressed by
Strong Robust Equivalence Class Testing.

## 15. Reference

Paul C. Jorgensen, Software Testing: A Craftsman's
Approach, Fourth Edition, CRC Press, 2013.
Boundary Value Testing.

