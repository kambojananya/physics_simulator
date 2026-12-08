# Extended Use Case Specifications

## 1. Introduction

This document describes the functional interactions
between the user and the Physics Simulator.

Each extended use case specification identifies
the actor, trigger, preconditions, postconditions,
main success scenario and alternative flows.

## 2. System Actor

| Actor | Responsibility |
|---|---|
| User | Supplies simulation parameters, selects operations and observes results |

## 3. Use Case Diagram

![Use Case Diagram](images/use_case_diagram.png)

## 4. Primary Use Cases

### UC01 - Calculate Acceleration

| Attribute | Description |
|---|---|
| Actor | User |
| Trigger | User selects the acceleration command |
| Preconditions | Simulator executable is available |
| Inputs | Mass, force and drag |
| Postconditions | Acceleration is calculated and displayed |
| Failure condition | Invalid input is rejected |

#### Main Success Scenario

1. User selects the acceleration command.
2. User supplies mass, force and drag.
3. System validates the numeric inputs.
4. System validates the permitted input ranges.
5. System calculates acceleration.
6. System displays the result.
7. Application terminates successfully.

#### Alternative Flow

- 3a. Numeric input cannot be interpreted.
- 4a. Input is outside its permitted range.
- System displays an error and terminates unsuccessfully.

#### Constraints

- Mass: 5 to 50 kg.
- Force: 0 to 1000 N.
- Drag: -100 to 100 N.

#### Related Tests

Boundary value, equivalence class, decision table,
special case and system testing.

---

### UC02 - Calculate Aerodynamic Drag

| Attribute | Description |
|---|---|
| Actor | User |
| Trigger | User selects the drag command |
| Preconditions | Simulator executable is available |
| Inputs | Mass, radius, drag coefficient, density and velocity |
| Postconditions | Aerodynamic drag is calculated and displayed |
| Failure condition | Invalid physical parameters are rejected |

#### Main Success Scenario

1. User selects the drag command.
2. User supplies cannonball and environmental parameters.
3. System validates mass and radius.
4. System constructs the Cannonball object.
5. System validates aerodynamic parameters.
6. System calculates the cross-sectional area.
7. System calculates the aerodynamic drag.
8. System displays the result.

#### Alternative Flow

- 3a. Invalid cannonball dimensions or mass.
- 5a. Invalid drag coefficient, density or velocity.
- System reports an error and terminates unsuccessfully.

#### Constraints

- Mass: 5 to 50 kg.
- Radius: 0.05 to 0.50 m.
- Drag coefficient: 0 to 1.
- Fluid density: finite and greater than zero.
- Velocity: -100 to 100 m/s.

#### Related Tests

Integration, OOP unit, system and coverage testing.

---

### UC03 - Simulate Cannonball Landing

| Attribute | Description |
|---|---|
| Actor | User |
| Trigger | User selects the landing command |
| Preconditions | Simulator executable is available |
| Inputs | Initial height and velocity |
| Postconditions | Landing time, velocity, position and steps are displayed |
| Failure condition | Invalid initial conditions are rejected |

#### Main Success Scenario

1. User selects the landing command.
2. User supplies initial height and velocity.
3. System validates the initial conditions.
4. System initializes position, velocity and time.
5. System advances the simulation using fixed time steps.
6. System determines when the cannonball reaches the ground.
7. System calculates the final landing state.
8. System displays the landing results.

#### Alternative Flow A - Invalid Input

- 3a. Height or velocity is outside the permitted range.
- System reports an error and terminates unsuccessfully.

#### Alternative Flow B - Immediate Landing

- 4a. Initial height is zero and velocity is non-positive.
- System returns the initial landing state.
- No simulation steps are required.

#### Constraints

- Initial height: 0 to 100 m.
- Initial velocity: -20 to 20 m/s.
- Gravitational acceleration: -9.81 m/s^2.
- The landing model does not include aerodynamic drag.

#### Related Tests

Path, dataflow, slice, integration and system testing.

---

### UC04 - Calculate Motion Step

| Attribute | Description |
|---|---|
| Actor | User |
| Trigger | User selects the motion command |
| Preconditions | Simulator executable is available |
| Inputs | Mass, radius, position, velocity, force, coefficient, density and time step |
| Postconditions | Updated position, velocity, acceleration and drag are displayed |
| Failure condition | Invalid motion parameters are rejected |

#### Main Success Scenario

1. User selects the motion command.
2. User supplies physical and simulation parameters.
3. System constructs the Cannonball object.
4. System validates position and time step.
5. System calculates aerodynamic drag.
6. System calculates acceleration.
7. System calculates the updated velocity.
8. System calculates the updated position.
9. System displays the resulting motion state.

#### Alternative Flow

- 3a. Cannonball parameters are invalid.
- 4a. Position or time step is invalid.
- 5a. Aerodynamic parameters are invalid.
- 6a. Acceleration parameters are outside the permitted ranges.
- System displays an error and terminates unsuccessfully.

#### Constraints

- Position must be finite.
- Time step must be greater than zero and no greater than 1 second.
- Calculated drag must satisfy the acceleration function's accepted range.

#### Related Tests

Integration, system, OOP integration and coverage testing.

---

### UC05 - Display Application Help

| Attribute | Description |
|---|---|
| Actor | User |
| Trigger | User selects help or starts the application without arguments |
| Preconditions | Simulator executable is available |
| Inputs | Help command or no arguments |
| Postconditions | Available commands and parameters are displayed |

#### Main Success Scenario

1. User starts the application.
2. System identifies the help request.
3. System displays available commands.
4. System displays required command parameters.
5. Application terminates successfully.

#### Alternative Flow

- User supplies unexpected arguments to the help command.
- System reports an incorrect argument count.

#### Related Tests

System testing and coverage improvement testing.

---

### UC06 - Perform Numerical Integration

| Attribute | Description |
|---|---|
| Actor | User |
| Trigger | User selects the integrate command |
| Preconditions | Simulator executable is available |
| Inputs | Method, velocity, acceleration, quadratic coefficient and duration |
| Postconditions | Calculated displacement is displayed |
| Failure condition | Invalid method, parameters or numerical result |

#### Main Success Scenario

1. User selects the integrate command.
2. User selects a numerical integration algorithm.
3. User supplies velocity-model parameters.
4. System creates the selected Integrator object.
5. System validates the parameters.
6. System constructs the velocity function.
7. System invokes the selected integration algorithm.
8. System verifies that the result is finite.
9. System displays the displacement.

#### Alternative Flow A - Midpoint

- User selects midpoint.
- System creates MidpointIntegrator.
- System evaluates the midpoint integration rule.

#### Alternative Flow B - Trapezoid

- User selects trapezoid.
- System creates TrapezoidIntegrator.
- System evaluates the trapezoidal integration rule.

#### Alternative Flow C - Simpson

- User selects simpson.
- System creates SimpsonIntegrator.
- System evaluates Simpson's integration rule.

#### Exception Flow

- Unsupported integration method.
- Invalid numeric parameters.
- Integration duration outside the permitted range.
- Non-finite displacement result.

System reports an error and terminates unsuccessfully.

#### Constraints

- Velocity-model parameters must be finite.
- Integration duration: 0 to 100 seconds.
- Numerical integration uses a single interval.

#### Related Tests

OOP unit, OOP integration, OOP system and coverage testing.

## 5. Conditional Extensions

### EUC01 - Handle Invalid Input

| Attribute | Description |
|---|---|
| Extended use cases | UC01, UC02, UC03, UC04, UC05, UC06 |
| Extension point | Input validation |
| Condition | Invalid input or incorrect argument count |
| Expected behaviour | Reject request and report the error |

### EUC02 - Handle Immediate Landing

| Attribute | Description |
|---|---|
| Extended use case | UC03 |
| Extension point | Simulation initialization |
| Condition | Height is zero and velocity is non-positive |
| Expected behaviour | Return landing state without simulation steps |

### EUC03 - Handle Unsupported Integration Method

| Attribute | Description |
|---|---|
| Extended use case | UC06 |
| Extension point | Integration algorithm selection |
| Condition | Unsupported integration method |
| Expected behaviour | Reject request and report an unknown integration method |

### EUC04 - Handle Numerical Overflow

| Attribute | Description |
|---|---|
| Extended use case | UC06 |
| Extension point | Numerical result validation |
| Condition | Displacement is non-finite |
| Expected behaviour | Raise an overflow exception and report the error |

## 6. Implementation Limitations

The simulator provides independent physics calculation
and numerical integration operations rather than a
complete continuously coupled aerodynamic solver.

Extended use case descriptions document successful,
alternative and exceptional execution scenarios.

The UML extend relationships represent conditional
behaviours within the implemented operations.
