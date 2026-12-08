# Object-Oriented Testing

## Objective

Verify object-oriented behaviour at unit,
integration and system testing levels.

## Class Architecture

```mermaid
classDiagram
    Simulator *-- Cannonball
    Simulator ..> Integrator : uses
    Integrator <|-- MidpointIntegrator
    Integrator <|-- TrapezoidIntegrator
    Integrator <|-- SimpsonIntegrator

    class Integrator {
        <<abstract>>
        +integrate()
    }

    class Simulator {
        -Cannonball cannonball_
        +calculateMotionStep()
        +integrateVelocity()
    }

    class Cannonball {
        -double mass_
        -double radius_
        +getMass()
        +getRadius()
        +getArea()
    }

## 14. Update TESTING.md and README.md

```bash
cat >> TESTING.md <<'EOF'

## Object-Oriented Testing

Object-oriented testing examines encapsulation,
composition, abstraction, inheritance and polymorphism.

| Testing Level | Test Cases |
|---|---:|
| OOP Unit Testing | 15 |
| OOP Integration Testing | 8 |
| OOP System Testing | 6 |
| Total | 29 |

The numerical integration hierarchy includes
MidpointIntegrator, TrapezoidIntegrator and
SimpsonIntegrator.

The Simulator uses the abstract Integrator interface
to support runtime algorithm selection.

### Detailed Test Plans

- [Object-Oriented Testing](testing/oop/oop_testing.md)
- [OOP Unit Testing](testing/oop/unit/unit_testing.md)
- [OOP Integration Testing](testing/oop/integration/integration_testing.md)
- [OOP System Testing](testing/oop/system/system_testing.md)

### Execution

Inside Docker:

    ctest --test-dir build -L "^oop-" --output-on-failure

### Results

[Consolidated OOP Results](testing/oop/test_results.txt)
