# Object-Oriented Unit Testing

## Objective

Verify individual classes and object-oriented
behaviour independently before integration testing.

## Classes Under Test

- Cannonball
- Simulator
- Integrator
- MidpointIntegrator
- TrapezoidIntegrator
- SimpsonIntegrator

## Test Cases

| ID | Test Objective | Expected Result |
|---|---|---|
| OU01 | Cannonball mass accessor | Correct mass |
| OU02 | Cannonball radius accessor | Correct radius |
| OU03 | Invalid mass | Invalid argument exception |
| OU04 | Invalid radius | Invalid argument exception |
| OU05 | Simulator composition | Correct contained object |
| OU06 | Independent objects | Independent object state |
| OU07 | Midpoint inheritance | Valid base-class relationship |
| OU08 | Trapezoid inheritance | Valid base-class relationship |
| OU09 | Simpson inheritance | Valid base-class relationship |
| OU10 | Midpoint polymorphism | 2.0 |
| OU11 | Trapezoid polymorphism | 4.0 |
| OU12 | Simpson polymorphism | 8/3 |
| OU13 | Invalid integration limits | Invalid argument exception |
| OU14 | Empty callable | Invalid argument exception |
| OU15 | Runtime selection and object lifetime | Correct polymorphic behaviour |

## Object-Oriented Concepts

### Encapsulation

Cannonball attributes are private and accessed
through public member functions.

### Composition

The Simulator contains a Cannonball object.

### Abstraction

Integrator defines a common abstract interface
for numerical integration algorithms.

### Inheritance

The three numerical integration classes
derive from the Integrator base class.

### Polymorphism

Virtual functions allow different integration
algorithms to execute through a common interface.

## Numerical Test Oracle

For the function f(x) = x^2 over [0, 2]:

| Algorithm | Expected Result |
|---|---:|
| Midpoint | 2.0 |
| Trapezoid | 4.0 |
| Simpson | 8/3 |

## Execution

    ctest --test-dir build -L "^oop-unit$" --output-on-failure

## Evidence

- [Test implementation](test.cpp)
- [Test execution results](test_results.txt)

Total test cases: 15.
