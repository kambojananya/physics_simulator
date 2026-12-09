# Strong Robust Equivalence Class Testing

## 1. Introduction

Equivalence Class Testing (ECT) is a black-box testing
technique that divides input domains into partitions
whose members are expected to receive equivalent
treatment from the software.

Instead of testing every possible input, representative
values are selected from each equivalence class.

For this function, equivalent treatment refers to
input acceptance or rejection. Valid values do not
necessarily produce identical numerical acceleration.

## 2. Function Under Test

`Simulator::calculateAcceleration(mass, force, drag)`

### Source Code

- [Simulator.hpp](../../Simulator.hpp)
- [Simulator.cpp](../../Simulator.cpp)

### Mathematical Specification

Based on Newton's second law:

    ma = F + Fd + mg

Therefore:

    a = (F + Fd) / m + g

For this simulator:

    a = (force + drag) / mass - 9.81

| Variable | Description | Unit |
|---|---|---|
| m | Cannonball mass | kg |
| F | External force | N |
| Fd | Signed drag force | N |
| g | Gravitational acceleration | m/s^2 |
| a | Vertical acceleration | m/s^2 |

## 3. Assumptions and Constraints

| ID | Assumption or Constraint |
|---|---|
| A01 | Motion occurs in one vertical dimension. |
| A02 | Gravity is constant at -9.81 m/s^2. |
| A03 | All input parameters are doubles. |
| A04 | Mass is valid within [5, 50] kg. |
| A05 | External force is valid within [0, 1000] N. |
| A06 | Signed drag is valid within [-100, 100] N. |
| A07 | All range boundaries are inclusive. |
| A08 | All inputs must be finite. |
| A09 | Invalid inputs throw std::invalid_argument. |
| A10 | One representative is selected from each class. |
| A11 | Multiple invalid inputs may occur simultaneously. |
| A12 | Equivalence classes are disjoint and collectively cover the finite input domain. |
| A13 | Non-finite values are tested separately. |

The numerical ranges are simulator design constraints.

The input partitions are defined independently for
mass, force and drag.

No additional relationship between the three inputs
is imposed by the acceleration function.

## 4. Equivalence Class Partitioning

Each finite input domain is divided into three
equivalence classes:

- Invalid lower class.
- Valid class.
- Invalid upper class.

### 4.1 Mass Classes

| Class | Condition | Representative (kg) | Validity |
|---|---|---:|---|
| M1 | m < 5 | 2 | Invalid |
| M2 | 5 <= m <= 50 | 30 | Valid |
| M3 | m > 50 | 75 | Invalid |

### 4.2 External Force Classes

| Class | Condition | Representative (N) | Validity |
|---|---|---:|---|
| F1 | F < 0 | -50 | Invalid |
| F2 | 0 <= F <= 1000 | 600 | Valid |
| F3 | F > 1000 | 1500 | Invalid |

### 4.3 Signed Drag Classes

| Class | Condition | Representative (N) | Validity |
|---|---|---:|---|
| D1 | Fd < -100 | -150 | Invalid |
| D2 | -100 <= Fd <= 100 | -20 | Valid |
| D3 | Fd > 100 | 150 | Invalid |

## 5. Equivalence Class Number Lines

The following diagrams are schematic and are not
drawn to numerical scale.

The boundary values belong to the valid classes.
The marked representative values are the actual
values used in the external test data.

### 5.1 Mass

    M1: Invalid       M2: Valid       M3: Invalid

          2        5       30      50       75
    <-----x--------[-------x-------]--------x----->

    M1 = (-infinity, 5)
    M2 = [5, 50]
    M3 = (50, infinity)

### 5.2 External Force

    F1: Invalid       F2: Valid       F3: Invalid

         -50       0      600     1000     1500
    <-----x--------[-------x-------]--------x----->

    F1 = (-infinity, 0)
    F2 = [0, 1000]
    F3 = (1000, infinity)

### 5.3 Signed Drag Force

    D1: Invalid       D2: Valid       D3: Invalid

        -150     -100      -20     100      150
    <-----x--------[-------x-------]--------x----->

    D1 = (-infinity, -100)
    D2 = [-100, 100]
    D3 = (100, infinity)

Legend:

    x = Selected representative
    [ = Inclusive lower boundary
    ] = Inclusive upper boundary

The infinity notation represents unbounded intervals
of finite values, not floating-point infinity inputs.

## 6. Representative Value Selection

| Class | Representative | Justification |
|---|---:|---|
| M1 | 2 | Finite mass below the permitted minimum. |
| M2 | 30 | Interior value within the valid mass interval. |
| M3 | 75 | Finite mass above the permitted maximum. |
| F1 | -50 | Finite force below the permitted minimum. |
| F2 | 600 | Interior value within the valid force interval. |
| F3 | 1500 | Finite force above the permitted maximum. |
| D1 | -150 | Finite drag below the permitted minimum. |
| D2 | -20 | Interior negative value within the valid drag interval. |
| D3 | 150 | Finite drag above the permitted maximum. |

Representative values are deliberately selected
away from the boundaries because individual
boundary values are already examined by
Robust Boundary Value Testing.

The representatives are not required to be exact
midpoints of their equivalence classes.

## 7. Equivalence Class Testing Approaches

Four common approaches are considered.

### 7.1 Weak Normal ECT

Uses valid equivalence classes under the
single-fault assumption.

For the current partitions, each input has
one valid equivalence class.

    Number of tests = max(1, 1, 1)
                    = 1

### 7.2 Strong Normal ECT

Uses the Cartesian product of valid equivalence
classes under the multiple-fault assumption.

    Number of tests = 1 x 1 x 1
                    = 1

### 7.3 Weak Robust ECT

Includes valid and invalid equivalence classes
under the single-fault assumption.

One input is invalid at a time while the
remaining inputs are valid.

    Number of tests = 1 + 2 + 2 + 2
                    = 7

### 7.4 Strong Robust ECT

Uses the Cartesian product of valid and invalid
equivalence classes under the multiple-fault
assumption.

    Number of tests = 3 x 3 x 3
                    = 27

### 7.5 Technique Comparison

| Technique | Valid Cases | Invalid Cases | Total |
|---|---:|---:|---:|
| Weak Normal | 1 | 0 | 1 |
| Strong Normal | 1 | 0 | 1 |
| Weak Robust | 1 | 6 | 7 |
| Strong Robust | 1 | 26 | 27 |

## 8. Method Selection

Strong Robust ECT was selected because the simulator
must reject invalid input combinations, including
situations where multiple input parameters are
invalid simultaneously.

Robust BVT examines individual boundary conditions
under the single-fault assumption.

Strong Robust ECT complements that technique by
examining every combination of the selected
finite numeric equivalence classes.

## 9. Test Case Derivation

The selected class sets are:

    M = {M1, M2, M3}
    F = {F1, F2, F3}
    D = {D1, D2, D3}

The test suite is derived from the Cartesian product:

    M x F x D

Therefore:

    N = 3 x 3 x 3
      = 27 test cases

### 9.1 Distribution by Invalid Input Count

| Invalid Inputs | Derivation | Cases |
|---|---|---:|
| Zero | 1 x 1 x 1 | 1 |
| One | 3 x 2 | 6 |
| Two | 3 x 2 x 2 | 12 |
| Three | 2 x 2 x 2 | 8 |
| Total | 1 + 6 + 12 + 8 | 27 |

Only M2, F2 and D2 form an entirely valid
input combination.

## 10. Combination Matrices

Rows represent external force classes.
Columns represent signed drag classes.

### 10.1 Mass Class M1: Invalid Lower Mass

| Force / Drag | D1 | D2 | D3 |
|---|---|---|---|
| F1 | E01 Invalid | E02 Invalid | E03 Invalid |
| F2 | E04 Invalid | E05 Invalid | E06 Invalid |
| F3 | E07 Invalid | E08 Invalid | E09 Invalid |

### 10.2 Mass Class M2: Valid Mass

| Force / Drag | D1 | D2 | D3 |
|---|---|---|---|
| F1 | E10 Invalid | E11 Invalid | E12 Invalid |
| F2 | E13 Invalid | E14 Valid | E15 Invalid |
| F3 | E16 Invalid | E17 Invalid | E18 Invalid |

### 10.3 Mass Class M3: Invalid Upper Mass

| Force / Drag | D1 | D2 | D3 |
|---|---|---|---|
| F1 | E19 Invalid | E20 Invalid | E21 Invalid |
| F2 | E22 Invalid | E23 Invalid | E24 Invalid |
| F3 | E25 Invalid | E26 Invalid | E27 Invalid |

## 11. Complete Test Cases

Expected numerical acceleration is expressed
in m/s^2.

| ID | Classes | Mass | Force | Drag | Invalid Inputs | Expected |
|---|---|---:|---:|---:|---:|---|
| E01 | M1 F1 D1 | 2 | -50 | -150 | 3 | Invalid |
| E02 | M1 F1 D2 | 2 | -50 | -20 | 2 | Invalid |
| E03 | M1 F1 D3 | 2 | -50 | 150 | 3 | Invalid |
| E04 | M1 F2 D1 | 2 | 600 | -150 | 2 | Invalid |
| E05 | M1 F2 D2 | 2 | 600 | -20 | 1 | Invalid |
| E06 | M1 F2 D3 | 2 | 600 | 150 | 2 | Invalid |
| E07 | M1 F3 D1 | 2 | 1500 | -150 | 3 | Invalid |
| E08 | M1 F3 D2 | 2 | 1500 | -20 | 2 | Invalid |
| E09 | M1 F3 D3 | 2 | 1500 | 150 | 3 | Invalid |
| E10 | M2 F1 D1 | 30 | -50 | -150 | 2 | Invalid |
| E11 | M2 F1 D2 | 30 | -50 | -20 | 1 | Invalid |
| E12 | M2 F1 D3 | 30 | -50 | 150 | 2 | Invalid |
| E13 | M2 F2 D1 | 30 | 600 | -150 | 1 | Invalid |
| E14 | M2 F2 D2 | 30 | 600 | -20 | 0 | 9.523333 |
| E15 | M2 F2 D3 | 30 | 600 | 150 | 1 | Invalid |
| E16 | M2 F3 D1 | 30 | 1500 | -150 | 2 | Invalid |
| E17 | M2 F3 D2 | 30 | 1500 | -20 | 1 | Invalid |
| E18 | M2 F3 D3 | 30 | 1500 | 150 | 2 | Invalid |
| E19 | M3 F1 D1 | 75 | -50 | -150 | 3 | Invalid |
| E20 | M3 F1 D2 | 75 | -50 | -20 | 2 | Invalid |
| E21 | M3 F1 D3 | 75 | -50 | 150 | 3 | Invalid |
| E22 | M3 F2 D1 | 75 | 600 | -150 | 2 | Invalid |
| E23 | M3 F2 D2 | 75 | 600 | -20 | 1 | Invalid |
| E24 | M3 F2 D3 | 75 | 600 | 150 | 2 | Invalid |
| E25 | M3 F3 D1 | 75 | 1500 | -150 | 3 | Invalid |
| E26 | M3 F3 D2 | 75 | 1500 | -20 | 2 | Invalid |
| E27 | M3 F3 D3 | 75 | 1500 | 150 | 3 | Invalid |

## 12. Test Oracle

A test oracle determines whether the actual
software behaviour matches the expected behaviour.

### 12.1 All Valid Inputs: E14

    Mass = 30 kg
    Force = 600 N
    Drag = -20 N

    a = (600 - 20) / 30 - 9.81
      = 580 / 30 - 9.81
      = 19.333333333333 - 9.81
      = 9.523333333333 m/s^2

Expected result:

    9.523333333333 m/s^2

### 12.2 One Invalid Input: E05

    Mass = 2 kg       Invalid
    Force = 600 N     Valid
    Drag = -20 N      Valid

Expected result:

    std::invalid_argument

### 12.3 Two Invalid Inputs: E02

    Mass = 2 kg       Invalid
    Force = -50 N     Invalid
    Drag = -20 N      Valid

Expected result:

    std::invalid_argument

### 12.4 Three Invalid Inputs: E27

    Mass = 75 kg      Invalid
    Force = 1500 N    Invalid
    Drag = 150 N      Invalid

Expected result:

    std::invalid_argument

### 12.5 Validation Order

The implementation validates mass first,
followed by external force and signed drag.

When multiple inputs are invalid, the first
invalid parameter encountered causes an exception.

The test oracle verifies the exception type.
It does not verify the exception message or
require all invalid parameters to be reported.

### 12.6 Numerical Precision

Valid numerical results are compared using
Google Test EXPECT_NEAR with an absolute
tolerance of 1e-9.

The documentation table uses rounded values.
The external test data retains greater precision.

## 13. Test Implementation

The StrongRobustECT parameterized fixture loads
27 cases from strong_robust.txt.

Each external record contains:

    TestID Mass Force Drag ExpectedResult

The shared TestData.hpp utility:

- Opens and reads the external test data file.
- Rejects malformed records and extra columns.
- Verifies that the expected number of cases is loaded.
- Uses EXPECT_THROW for invalid input combinations.
- Uses EXPECT_NEAR for valid numerical results.
- Associates each assertion with its test identifier.

The tests are registered with CTest using
the ect label.

### Implementation Files

- [ECT implementation](equivalence_class.cpp)
- [Shared test utilities](TestData.hpp)
- [External test data](test_data/strong_robust.txt)
- [CMake configuration](CMakeLists.txt)

## 14. Test Execution

From the repository root, using the documented
development environment:

    cmake -S . -B build
    cmake --build build -j
    ctest --test-dir build -L "^ect$" --output-on-failure

Alternatively, run the Google Test executable:

    ./build/testing/black_box/equivalence_class_test

## 15. Test Results

| Metric | Result |
|---|---:|
| Planned cases | 27 |
| Executed cases | 27 |
| Passed | 27 |
| Failed | 0 |
| Valid combinations | 1 |
| Invalid combinations | 26 |
| Pass rate | 100% |
| Selected class combinations exercised | 27/27 |

- [Execution results](ect_results.txt)

## 16. Coverage and Limitations

The suite exercises every combination of the
nine selected finite numeric equivalence classes
across the three input parameters.

This provides complete coverage of the defined
class combinations, not exhaustive coverage
of every possible numeric input.

Limitations:

- Only one representative is selected per class.
- Valid values can produce different numerical results.
- Only one entirely valid combination is examined.
- Exact boundary values are tested separately by BVT.
- NaN and infinity are tested separately.
- Exception messages are not verified.
- Fail-fast validation can mask later invalid inputs.
- Passing every class combination does not prove
  correctness for every value within each class.

The suite complements Robust Boundary Value Testing,
Decision Table Testing and Special Case Testing.

## 17. Reference

Paul C. Jorgensen, Software Testing: A Craftsman's
Approach, Fourth Edition, CRC Press, 2013.
Equivalence Class Testing.
