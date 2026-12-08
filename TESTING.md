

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
