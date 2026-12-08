

## Black-Box Testing

### Function Under Test

Simulator::calculateAcceleration(mass, force, drag)

### Requirements

The acceleration function calculates:

a = (force + drag) / mass - 9.81

| Input | Minimum | Maximum |
|---|---:|---:|
| Mass (kg) | 5 | 50 |
| Force (N) | 0 | 1000 |
| Drag (N) | -100 | 100 |

All inputs must be finite.

Invalid inputs must throw std::invalid_argument.

### Selected Testing Techniques

| Technique | Valid | Invalid | Total |
|---|---:|---:|---:|
| Robust BVT | 13 | 6 | 19 |
| Strong Robust ECT | 1 | 26 | 27 |
| Reduced Decision Table | 1 | 3 | 4 |
| Special Case Testing | 1 | 11 | 12 |
| Total | 16 | 46 | 62 |

### Justification

Robust Boundary Value Testing was selected to
verify valid and invalid boundary values under
the single-fault assumption.

Strong Robust Equivalence Class Testing was
selected to verify combinations of valid and
invalid equivalence classes under the
multiple-fault assumption.

Reduced Decision Table Testing verifies all
four reduced input-validation rules.

Special Case Testing verifies non-finite and
fractional numerical inputs.

These techniques complement one another while
avoiding unnecessary exhaustive combinations.

### Detailed Test Plans

- [Boundary Value Testing](testing/black_box/boundary_value.md)
- [Equivalence Class Testing](testing/black_box/equivalence_class.md)
- [Decision Table Testing](testing/black_box/decision_table.md)
- [Special Case Testing](testing/black_box/special_cases.md)

### Test Environment

- C++17
- Google Test
- CMake
- Docker
- Ubuntu 24.04

### Test Execution

Inside the Docker development environment:

    cmake -S . -B build
    cmake --build build -j
    ctest --test-dir build --output-on-failure

### Execution Results

- [Robust BVT results](testing/black_box/bvt_results.txt)
- [Strong Robust ECT results](testing/black_box/ect_results.txt)
- [Decision Table results](testing/black_box/decision_table_results.txt)
- [Special Case results](testing/black_box/special_results.txt)
- [Consolidated results](testing/black_box/test_results.txt)

## White-Box Testing

### Function Under Test

Simulator::simulateLanding(height, velocity)

The landing simulation was selected because
it contains input validation, conditional
statements, iterative computations, variable
redefinitions and multiple return paths.

### Testing Techniques

| Technique | Selected Approach | Cases |
|---|---|---:|
| Path Testing | Basis Path Testing | 8 |
| Dataflow Testing | All-uses objective | 8 |
| Slice Testing | Static Backward Slicing | 9 |
| Total | | 25 |

### Path Testing

The function-level cyclomatic complexity is 6.

Six basis paths and two supplementary
scenarios are tested.

### Dataflow Testing

Definition-use associations, computational
uses, predicate uses and loop-carried
definitions are analyzed and tested.

### Slice Testing

Static backward slices are identified for
landing time, final velocity and step count.

### Detailed Test Plans

- [Path Testing](testing/white_box/path_testing.md)
- [Dataflow Testing](testing/white_box/dataflow_testing.md)
- [Slice Testing](testing/white_box/slice_testing.md)

### Test Execution

Inside Docker:

    ctest --test-dir build -L "^(path|dataflow|slice)$" --output-on-failure

### Test Results

- [Path results](testing/white_box/path_results.txt)
- [Dataflow results](testing/white_box/dataflow_results.txt)
- [Slice results](testing/white_box/slice_results.txt)
- [Consolidated results](testing/white_box/test_results.txt)
