# Object-Oriented Integration Testing

## Objective

Verify interactions between the Simulator, Cannonball
and numerical integration class hierarchy.

## Integration Approach

Bottom-up integration is used to combine previously
tested object-oriented components.

The Simulator accepts an abstract Integrator reference
and invokes its virtual integrate() method.

## Test Cases

| ID | Objective | Expected |
|---|---|---|
| OI01 | Simulator and Midpoint | 2 |
| OI02 | Simulator and Trapezoid | 4 |
| OI03 | Simulator and Simpson | 8/3 |
| OI04 | Runtime algorithm selection | 12, 14, 38/3 |
| OI05 | Composition and motion integration | 0.95095 m |
| OI06 | Constant velocity integration | 20 m |
| OI07 | Invalid duration | Exception |
| OI08 | Virtual method dispatch | Correct result and invocation |

## Test Oracle

Velocity is represented by:

v(t) = v0 + at + qt^2

The analytical displacement is:

d = v0*T + a*T^2/2 + q*T^3/3

Midpoint and Trapezoid results are calculated using
their respective single-interval integration rules.

Simpson's rule is exact for the selected quadratic
velocity function under ideal arithmetic.

## Coverage

- Composition.
- Encapsulation.
- Runtime polymorphism.
- Interactions between objects.
- Interface validation.
- Test double for virtual dispatch.

Total test cases: 8.

## Implementation and Results

- [C++ tests](test.cpp)
- [Execution results](test_results.txt)
