# Object-Oriented System Testing

## Objective

Verify that users can select different numerical
integration algorithms through the complete
command-line simulator application.

## Use Cases

| ID | Use Case |
|---|---|
| OUC01 | Select Midpoint integration |
| OUC02 | Select Trapezoid integration |
| OUC03 | Select Simpson integration |
| OUC04 | Handle invalid integration requests |

## Test Cases

| ID | Scenario | Expected | Exit |
|---|---|---|---:|
| OS01 | Midpoint | 2.000000 | 0 |
| OS02 | Trapezoid | 4.000000 | 0 |
| OS03 | Simpson | 2.666667 | 0 |
| OS04 | Unknown method | Error | 1 |
| OS05 | Invalid duration | Error | 1 |
| OS06 | Missing arguments | Error | 1 |

## Testing Approach

The existing system test driver is reused to execute
the actual simulator executable.

Each test verifies:

- Command-line input processing.
- Runtime object creation.
- Virtual method dispatch.
- Numerical displacement output.
- Error messages.
- Process exit status.

Total test cases: 6.

## Implementation and Results

- [External inputs](inputs/)
- [Shared test driver](../../system/system_test.cmake)
- [Execution results](test_results.txt)
