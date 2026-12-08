# Slice Testing

## Function Under Test

Simulator::simulateLanding(height, velocity)

## Objective

Identify and test the statements that influence
selected outputs of the landing simulation.

## Selected Technique

Static Backward Slicing was selected because it
identifies statements that may affect a selected
variable at a particular program point.

Both data dependencies and control dependencies
are considered.

## Slicing Criteria

A slicing criterion is represented as (n, V),
where n is the program point and V is the
variable of interest.

| Slice | Criterion | Description |
|---|---|---|
| S1 | (N13, time) | Landing time |
| S2 | (N13, velocity) | Final velocity |
| S3 | (N13, steps) | Simulation step count |

The immediate-return node N8 is also considered
when testing the corresponding outputs.

## Statement Groups

| Statement | Description |
|---|---|
| N1-N4 | Validate inputs |
| N5 | Initialize simulation variables |
| N6-N7 | Initial ground and velocity decisions |
| N10 | Calculate next position |
| N11 | Landing condition |
| N12a | Calculate remaining time |
| N12b | Update landing time |
| N12c | Update final velocity |
| N12d | Set final position to zero |
| N12e | Increment steps |
| N14a | Update position |
| N14b | Update velocity |
| N14c | Update elapsed time |
| N14d | Increment steps |

The letter suffixes distinguish individual
statements within the original control flow nodes.

## Backward Slice S1: Landing Time

Relevant statement groups:

N1-N4, N5, N6-N7, N10, N11,
N12a, N12b, N14a, N14b, N14c.

Time depends on the initial conditions,
position and velocity updates, landing
condition and accumulated time.

Step counter updates do not influence
landing time.

## Backward Slice S2: Final Velocity

Relevant statement groups:

N1-N4, N5, N6-N7, N10, N11,
N12a, N12c, N14a, N14b.

Final velocity depends on initial velocity,
gravity, simulation updates and the final
partial time step.

Elapsed time accumulation and step counter
updates do not directly influence velocity.

## Backward Slice S3: Simulation Steps

Relevant statement groups:

N1-N4, N5, N6-N7, N10, N11,
N12e, N14a, N14b, N14d.

The step count depends on how many times
the simulation advances before landing.

Elapsed time accumulation and the final
velocity assignment are not required to
calculate the step count.

## Slice Dependency Matrix

| Statement Group | Time | Velocity | Steps |
|---|---|---|---|
| Input validation | X | X | X |
| Initial conditions | X | X | X |
| Ground and velocity checks | X | X | X |
| Next position | X | X | X |
| Landing condition | X | X | X |
| Remaining time | X | X | |
| Final time update | X | | |
| Final velocity update | | X | |
| Final position assignment | | | |
| Final step increment | | | X |
| Loop position update | X | X | X |
| Loop velocity update | X | X | X |
| Loop time update | X | | |
| Loop step increment | | | X |

## Test Cases

| ID | Slice | Height | Velocity | Expected |
|---|---|---:|---:|---|
| ST01 | Time | 0 | 0 | 0 |
| ST02 | Time | 10 | 0 | sqrt(20/9.81) |
| ST03 | Time | 0 | 10 | 20/9.81 |
| ST04 | Velocity | 0 | -5 | -5 |
| ST05 | Velocity | 10 | 0 | -sqrt(196.2) |
| ST06 | Velocity | 0 | 10 | -10 |
| ST07 | Steps | 0 | 0 | 0 |
| ST08 | Steps | 0.0001 | 0 | 1 |
| ST09 | Steps | 10 | 0 | 143 |

## Test Oracle

Landing time and velocity are verified
against analytical kinematic equations.

The number of steps is determined from
the simulation time step of 0.01 seconds.

Numerical comparisons use a tolerance
of 1e-8.

## Coverage

The tests exercise:

- Initial output definitions.
- Immediate-return scenarios.
- Single-iteration scenarios.
- Repeated variable updates.
- Final output calculations.

Three output-specific slicing criteria
are examined through nine test cases.

The slices are manually derived static
dependency analyses. The tests execute
the original function and verify selected
outputs rather than executing separately
extracted program slices.

## Implementation and Results

- [C++ implementation](slice_testing.cpp)
- [Execution results](slice_results.txt)
- [Control flow graph](path_testing.md)
- [Definition-use analysis](dataflow_testing.md)
