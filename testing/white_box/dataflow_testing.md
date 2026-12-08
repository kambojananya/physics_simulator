# Dataflow Testing

## Function Under Test

Simulator::simulateLanding(height, velocity)

## Objective

Verify the correct definition, use and propagation
of variables throughout the landing simulation.

## Selected Criterion

The test design targets All-uses coverage by
considering computational uses and predicate uses
of reachable variable definitions.

## Terminology

- D: Definition of a variable.
- C-use: Computational use.
- P-use: Predicate use.
- DU association: A definition reaching a use
  without an intervening redefinition.

## Definition-Use Table

| Node | Definitions | C-uses | P-uses |
|---|---|---|---|
| Entry | height, velocity | - | - |
| N1 | - | - | height |
| N3 | - | - | velocity |
| N5 | dt, g, position, time, steps | height | - |
| N6 | - | - | position |
| N7 | - | - | velocity |
| N8 | - | time, velocity, position, steps | - |
| N10 | nextPosition | position, velocity, dt, g | - |
| N11 | - | - | nextPosition |
| N12 | remaining, time, velocity, position, steps | velocity, g, position, remaining, time, steps | - |
| N13 | - | time, velocity, position, steps | - |
| N14 | position, velocity, time, steps | nextPosition, velocity, g, dt, time, steps | - |

Predicate uses are associated with the outgoing
true and false decision edges.

Read-modify-write statements contain both a
computational use and a new definition.

## Principal DU Associations

| ID | Variable | Definition | Use | Type |
|---|---|---|---|---|
| DU01 | height | Entry | N1 | P |
| DU02 | height | Entry | N5 | C |
| DU03 | velocity | Entry | N3 | P |
| DU04 | velocity | Entry | N7 | P |
| DU05 | position | N5 | N6 | P |
| DU06 | position | N5 | N8 | C |
| DU07 | position | N5 | N10 | C |
| DU08 | velocity | Entry | N10 | C |
| DU09 | nextPosition | N10 | N11 | P |
| DU10 | nextPosition | N10 | N14 | C |
| DU11 | position | N14 | N10 | C |
| DU12 | velocity | N14 | N10 | C |
| DU13 | time | N5 | N14 | C |
| DU14 | time | N14 | N14 | C |
| DU15 | time | N14 | N12 | C |
| DU16 | remaining | N12 | N12 | C |
| DU17 | velocity | N12 | N13 | C |
| DU18 | time | N12 | N13 | C |
| DU19 | position | N12 | N13 | C |
| DU20 | steps | N12 | N13 | C |

## Dataflow Test Cases

| ID | Height | Velocity | Objective |
|---|---:|---:|---|
| DF01 | -5 | 0 | Height predicate use |
| DF02 | 10 | -21 | Velocity predicate use |
| DF03 | 0 | -2 | Initial definitions reach return |
| DF04 | 0 | 0.01 | Velocity predicate and computational uses |
| DF05 | 0.0001 | 0 | First-step landing definitions |
| DF06 | 0.001 | 0 | Loop redefinition |
| DF07 | 10 | 5 | Repeated loop-carried definitions |
| DF08 | 20 | -10 | Final definitions reach output |

## Traceability Matrix

| Test | Principal DU associations exercised |
|---|---|
| DF01 | DU01 |
| DF02 | DU01, DU03 |
| DF03 | DU01-DU06 |
| DF04 | DU01-DU05, DU07-DU09, DU16-DU20 |
| DF05 | DU01-DU03, DU05, DU07-DU09, DU16-DU20 |
| DF06 | DU01-DU03, DU05, DU07-DU13, DU15-DU20 |
| DF07 | DU01-DU03, DU05, DU07-DU20 |
| DF08 | DU01-DU03, DU05, DU07-DU20 |

## Test Oracle

Expected landing time and velocity are calculated
using analytical constant-acceleration equations.

Landing time:

t = (v + sqrt(v^2 + 2gh)) / g

Landing velocity:

vf = -sqrt(v^2 + 2gh)

The final ground position is zero.

The expected number of simulation steps is the
ceiling of the landing time divided by the time
step, except for immediate-return scenarios.

## Coverage

The test suite exercises:

- Input definitions and validation.
- Computational and predicate uses.
- Initial definitions reaching output.
- Loop-carried definitions.
- Variable redefinitions.
- Final result propagation.

All 20 listed principal DU associations are
addressed by the test design.

This is a source-level analysis, not an
instrumented measurement of complete All-uses
coverage for every statement and variable.

## Implementation and Results

- [C++ implementation](dataflow_testing.cpp)
- [Execution results](dataflow_results.txt)
- [Control flow graph](path_testing.md)
