# System Testing

## Objective

Verify the behaviour of the complete physics
simulator application from the user's perspective.

System testing executes the compiled application
through its command-line interface.

## System Under Test

The compiled simulator executable integrates:

- User input processing.
- Cannonball properties.
- Acceleration calculations.
- Aerodynamic drag.
- Landing simulation.
- Integrated motion calculations.
- Error handling and output presentation.

## Testing Architecture

```mermaid
flowchart TD
    A[External Test Input] --> B[CTest Driver]
    B --> C[Simulator Executable]
    C --> D[Physics Simulator Core]
    D --> E[Application Output]
    E --> F[Compare Expected and Actual]
    F --> G{Correct Result?}
    G -->|Yes| H[Pass]
    G -->|No| I[Fail]

## 15. Update TESTING.md

```bash
cat >> TESTING.md <<'EOF'

## System Testing

### Objective

Verify the complete compiled simulator application
through its command-line interface.

### Selected Use Cases

| Use Case | Description | Test Cases |
|---|---|---:|
| UC01 | Acceleration | 2 |
| UC02 | Aerodynamic drag | 2 |
| UC03 | Landing simulation | 3 |
| UC04 | Integrated motion | 2 |
| UC05 | Error handling | 6 |
| UC06 | Help instructions | 1 |
| Total | | 16 |

### Testing Approach

External input files supply command-line arguments
to the compiled simulator executable.

CTest executes the application and verifies
standard output, standard error and exit status.

### Detailed Test Plan

[System Testing](testing/system/system_testing.md)

### Execution

Inside Docker:

    ctest --test-dir build -L "^system$" --output-on-failure

### Results

[System Test Results](testing/system/test_results.txt)
