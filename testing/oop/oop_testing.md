# Object-Oriented Testing

## 1. Introduction

Object-Oriented Testing verifies class behaviour,
object state, object relationships and interactions
through unit, integration and system testing.

The Physics Simulator implements encapsulation,
composition, abstraction, inheritance and
runtime polymorphism.

## 2. Objectives

- Verify correct object initialization.
- Verify protection of object invariants.
- Verify composition and independent object state.
- Verify inheritance and abstract interfaces.
- Verify runtime polymorphic behaviour.
- Verify interactions between numerical algorithms
  and simulator operations.
- Verify complete application behaviour.

## 3. Class Architecture

![Object-oriented class hierarchy](../../docs/images/oop_unit_uml.png)

- [Graphviz source](../../docs/images/oop_unit_uml.dot)

The Simulator contains a Cannonball object
and uses the abstract Integrator interface.

The concrete numerical integration classes are:

- MidpointIntegrator.
- TrapezoidIntegrator.
- SimpsonIntegrator.

Each concrete class overrides the common
integration operation.

## 4. Object-Oriented Concepts

| Concept | Implementation |
|---|---|
| Encapsulation | Private Cannonball attributes and public accessors |
| Composition | Simulator contains a Cannonball object |
| Abstraction | Integrator defines a pure virtual operation |
| Inheritance | Concrete numerical integration subclasses |
| Polymorphism | Invocation through base-class references and pointers |
| Ownership | unique_ptr and virtual destructor |
| Dependency injection | Caller supplies the selected Integrator |

## 5. Testing Levels

| Testing Level | Objective | Registered Cases |
|---|---|---:|
| Unit | Verify classes and object properties | 15 |
| Integration | Verify interactions between objects | 8 |
| System | Verify complete numerical integration CLI scenarios | 6 |
| Total | | 29 |

## 6. Unit Testing

Unit testing examines individual class
responsibilities, object invariants,
composition, inheritance and virtual dispatch.

- [Detailed unit testing](unit/unit_testing.md)
- [Unit execution results](unit/test_results.txt)

## 7. Integration Testing

Integration testing examines interactions
between Simulator and concrete numerical
integration algorithms.

It also verifies composition, runtime
algorithm replacement and virtual
invocation through a test double.

![OOP integration architecture](../../docs/images/oop_integration_graph.png)

- [Detailed integration testing](integration/integration_testing.md)
- [Integration execution results](integration/test_results.txt)

## 8. System Testing

System testing executes the compiled
application through the integrate command.

The selected scenarios examine different
integration algorithms, unsupported methods
and invalid command-line requests.

- [Detailed system testing](system/system_testing.md)
- [System execution results](system/test_results.txt)

## 9. Testing Strategy

The test design progresses from individual
classes to integrated components and complete
application behaviour.

Google Test provides unit and integration
test drivers.

CTest and the shared CMake system test driver
execute complete command-line scenarios.

Production classes are used except where
the integration suite intentionally supplies
a recording test double.

## 10. Concept Traceability

| Concept | Unit Evidence | Integration Evidence | System Evidence |
|---|---|---|---|
| Encapsulation | OU01-OU04 | OI05 | Indirect |
| Composition | OU05-OU06 | OI05 | Not separately targeted |
| Inheritance | OU07-OU09 | Concrete implementations | Indirect |
| Abstraction | OU10-OU12 | OI01-OI06, OI08 | Indirect |
| Polymorphism | OU10-OU12, OU15 | OI01-OI06, OI08 | Algorithm selection |
| Ownership | OU15 | OI04 | Indirect |
| Interface validation | OU13-OU14 | OI07 | Invalid requests |

System tests verify externally observable
behaviour rather than directly inspecting
internal object relationships.

## 11. Execution

From the repository root:

    cmake -S . -B build
    cmake --build build -j

Execute all OOP tests:

    ctest --test-dir build -L "^oop-" --output-on-failure

Execute individual testing levels:

    ctest --test-dir build -L "^oop-unit$" --output-on-failure
    ctest --test-dir build -L "^oop-integration$" --output-on-failure
    ctest --test-dir build -L "^oop-system$" --output-on-failure

## 12. Execution Evidence

- [Consolidated OOP results](test_results.txt)
- [Unit results](unit/test_results.txt)
- [Integration results](integration/test_results.txt)
- [System results](system/test_results.txt)

## 13. Scope and Limitations

The OOP testing suites examine selected
class properties, component interactions
and user-visible scenarios.

They do not exhaustively test all possible
object states, numerical input combinations
or execution sequences.

Successful execution provides evidence
for the selected test objectives rather
than a proof of complete program correctness.
