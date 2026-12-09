# System Testing

## 1. Introduction

System Testing evaluates the behaviour of the
complete integrated software application.

Unlike unit testing, which examines individual
functions, and integration testing, which examines
interactions between selected components, System
Testing verifies observable application behaviour
from the user's perspective.

The physics simulator is tested through its
command-line interface using the real compiled
application.

## 2. Objectives

The objectives of this system testing suite are to:

- Verify successful execution of simulator commands.
- Verify complete application output.
- Verify user input processing.
- Verify numerical calculations.
- Verify application error handling.
- Verify standard output and standard error streams.
- Verify process exit status.
- Establish traceability between use cases and tests.

## 3. System Under Test

The system under test is the compiled simulator
executable.

It integrates:

- Command-line argument processing.
- Numeric input parsing.
- Cannonball construction and validation.
- Acceleration calculations.
- Aerodynamic drag calculations.
- Cannonball landing simulation.
- Integrated motion calculations.
- Numerical integration.
- Application help.
- Exception handling.
- Output presentation.

### Source Code

- [CLI implementation](../../main.cpp)
- [Simulator header](../../Simulator.hpp)
- [Simulator implementation](../../Simulator.cpp)
- [Integrator implementation](../../Integrator.cpp)

## 4. Assumptions and Constraints

| ID | Assumption or Constraint |
|---|---|
| A01 | The simulator executable has been successfully built. |
| A02 | The application uses a command-line interface. |
| A03 | Each test launches an independent simulator process. |
| A04 | Input files contain command-line arguments. |
| A05 | Numerical parameters must be finite. |
| A06 | Physical inputs must satisfy their permitted ranges. |
| A07 | Successful execution returns exit status 0. |
| A08 | Unsuccessful execution returns exit status 1. |
| A09 | Successful output is written to standard output. |
| A10 | Error messages are written to standard error. |
| A11 | Numerical output is formatted to six decimal places. |
| A12 | Negligible output values may be normalized to positive zero. |
| A13 | Leading and trailing output whitespace is ignored by the driver. |
| A14 | Expected output is otherwise compared exactly. |
| A15 | The simulator process has a five-second timeout. |
| A16 | Each CTest system case has a ten-second timeout. |
| A17 | Landing simulation uses constant gravity without aerodynamic drag. |
| A18 | Motion calculations assume constant acceleration during one time step. |
| A19 | The final use-case identifiers are defined in docs/use_cases.md. |

The numerical input ranges and presentation
requirements are established by the implemented
simulator specification.

## 5. System Testing Approach

A black-box, use-case-based approach is selected.

The tests interact with the complete application
through its externally accessible command-line
interface.

The system tests do not directly invoke individual
C++ calculation functions.

Instead, the test driver launches the simulator
executable and verifies externally observable
results.

Real production components are used throughout
the application.

No simulated physics components or mocked
application outputs are used.

## 6. System Actor

| Actor | Responsibility |
|---|---|
| User | Selects commands, supplies physical parameters and observes results |
| Automated test driver | Performs the selected user scenarios and verifies the resulting behaviour |

The automated driver acts as a surrogate user.

## 7. Use Case Specifications

The authoritative functional use-case descriptions
are available in:

- [Extended use cases](../../docs/use_cases.md)
- [Requirements traceability matrix](../../docs/traceability_matrix.md)

### 7.1 Selected Use Cases

| Use Case | Description | Selected Tests |
|---|---|---|
| UC01 | Calculate acceleration | ST01-ST02 |
| UC02 | Calculate aerodynamic drag | ST03-ST04 |
| UC03 | Simulate cannonball landing | ST05-ST07 |
| UC04 | Calculate motion step | ST08-ST09 |
| UC05 | Display application help | ST16 |
| EUC01 | Handle invalid input and request errors | ST10-ST15 |
| EUC02 | Handle immediate landing | ST05 |

UC06, numerical integration, is examined through
the separate Object-Oriented System Testing suite.

The current system suite contains 16 registered
test cases.

### 7.2 Common Preconditions

- The simulator executable is available.
- The test input file is available.
- The required command-line parameters are supplied
  for successful scenarios.
- The execution environment contains the necessary
  application dependencies.

### 7.3 Common Success Postconditions

- The requested operation is performed.
- The result is displayed.
- Standard error is empty.
- The application returns exit status 0.

### 7.4 Common Failure Postconditions

- The invalid request is rejected.
- An error message is written to standard error.
- Standard output is empty.
- The application returns exit status 1.

## 8. System Testing Architecture

![System testing architecture](../../docs/images/system_testing_graph.png)

- [Graphviz source](../../docs/images/system_testing_graph.dot)

The system testing architecture contains:

1. External input files.
2. CTest test registration.
3. CMake execution driver.
4. Compiled simulator executable.
5. Real physics implementation.
6. Expected-output oracle.
7. Automated pass or fail determination.

## 9. Command-Line Interface

| Command | Parameters |
|---|---|
| acceleration | mass force drag |
| drag | mass radius coefficient density velocity |
| landing | height velocity |
| motion | mass radius position velocity force coefficient density dt |
| integrate | method velocity acceleration quadratic duration |
| help | No additional parameters |

The application also displays help when started
without command-line arguments.

The current 16-case suite directly exercises
acceleration, drag, landing, motion, help and
invalid request scenarios.

Numerical integration is listed in the help
output but is functionally exercised by a
separate OOP system suite.

## 10. Test Case Derivation

The test cases are derived from selected main
success scenarios and alternative or exceptional
flows of the extended use cases.

| Group | Selected Behaviour | Tests |
|---|---|---|
| G1 | Successful acceleration | ST01-ST02 |
| G2 | Signed aerodynamic drag | ST03-ST04 |
| G3 | Landing and immediate return | ST05-ST07 |
| G4 | Integrated motion | ST08-ST09 |
| G5 | Invalid physical and CLI requests | ST10-ST15 |
| G6 | Application help | ST16 |

The selection contains ten successful
scenarios and six unsuccessful scenarios.

## 11. UC01: Calculate Acceleration

### Actor

User.

### Main Success Scenario

1. User selects the acceleration command.
2. User supplies mass, external force and drag.
3. The application validates the inputs.
4. The simulator calculates acceleration.
5. The application displays acceleration.
6. The application exits successfully.

### Mathematical Specification

    a = (force + drag) / mass - 9.81

### ST01: Gravity-Only Acceleration

Command:

    simulator acceleration 10 0 0

Expected calculation:

    a = (0 + 0) / 10 - 9.81
      = -9.81 m/s^2

Expected standard output:

    Acceleration: -9.810000

Expected exit status: 0.

### ST02: Applied External Force

Command:

    simulator acceleration 10 100 0

Expected calculation:

    a = 100 / 10 - 9.81
      = 0.19 m/s^2

Expected standard output:

    Acceleration: 0.190000

Expected exit status: 0.

## 12. UC02: Calculate Aerodynamic Drag

### Main Success Scenario

1. User selects the drag command.
2. User supplies cannonball and environmental properties.
3. The simulator constructs the cannonball.
4. The application validates the aerodynamic inputs.
5. The simulator calculates cross-sectional area.
6. The simulator calculates signed drag.
7. The application displays the result.

### Mathematical Specification

    A = pi * radius^2

    Fd = -0.5 * coefficient * density
         * A * velocity * abs(velocity)

### ST03: Upward Motion

Command:

    simulator drag 10 0.1 1 1 10

Expected calculation:

    A = pi * 0.1^2
      = 0.01 * pi

    Fd = -0.5 * 1 * 1 * 0.01*pi * 100
       = -1.570796326795 N

Expected standard output:

    Drag: -1.570796

Expected exit status: 0.

The negative drag opposes upward motion.

### ST04: Downward Motion

Command:

    simulator drag 10 0.1 1 1 -10

Expected calculation:

    Fd = 1.570796326795 N

Expected standard output:

    Drag: 1.570796

Expected exit status: 0.

The positive drag opposes downward motion.

## 13. UC03: Simulate Cannonball Landing

### Main Success Scenario

1. User selects the landing command.
2. User supplies initial height and velocity.
3. The application validates the inputs.
4. The simulator initializes the landing state.
5. The simulator advances through time steps.
6. The simulator determines the ground intersection.
7. The final landing state is calculated.
8. The application displays the results.

### Mathematical Specification

    t = (v0 + sqrt(v0^2 + 2*g*h)) / g

    vf = -sqrt(v0^2 + 2*g*h)

For the selected non-immediate trajectories:

    steps = ceil(t / 0.01)

The final ground position is zero.

### ST05: Immediate Landing

Command:

    simulator landing 0 0

This scenario also covers EUC02.

The cannonball is already at ground level
with no upward velocity.

Expected standard output:

    Time: 0.000000
    Velocity: 0.000000
    Position: 0.000000
    Steps: 0

Expected exit status: 0.

### ST06: Free Fall from Positive Height

Command:

    simulator landing 10 0

Expected calculation:

    t = sqrt(20 / 9.81)

    vf = -sqrt(196.2)

    steps = 143

Expected standard output:

    Time: 1.427843
    Velocity: -14.007141
    Position: 0.000000
    Steps: 143

Expected exit status: 0.

### ST07: Upward Launch and Return

Command:

    simulator landing 0 10

Expected calculation:

    t = 20 / 9.81

    vf = -10 m/s

    steps = 204

Expected standard output:

    Time: 2.038736
    Velocity: -10.000000
    Position: 0.000000
    Steps: 204

Expected exit status: 0.

## 14. UC04: Calculate Motion Step

### Main Success Scenario

1. User selects the motion command.
2. User supplies physical and simulation parameters.
3. The simulator constructs the cannonball.
4. The inputs are validated.
5. Aerodynamic drag is calculated.
6. Acceleration is calculated.
7. Updated velocity is calculated.
8. Updated position is calculated.
9. The application displays the motion state.

### Mathematical Specification

    a = (force + drag) / mass - 9.81

    v_next = v + a*dt

    p_next = p + v*dt + 0.5*a*dt^2

### ST08: Gravity-Only Motion

Command:

    simulator motion 10 0.1 10 0 0 0 1.225 0.1

Expected calculation:

    Fd = 0

    a = -9.81

    v_next = -9.81 * 0.1
           = -0.981

    p_next = 10 - 0.5*9.81*0.1^2
           = 9.95095

Expected standard output:

    Position: 9.950950
    Velocity: -0.981000
    Acceleration: -9.810000
    Drag: 0.000000

Expected exit status: 0.

### ST09: Balanced Forces

Command:

    simulator motion 10 0.1 10 0 98.1 0 1.225 0.1

The applied force balances the gravitational force.

Expected acceleration:

    a = 98.1 / 10 - 9.81
      = 0

The position and velocity therefore remain
unchanged for the selected motion step.

Expected standard output:

    Position: 10.000000
    Velocity: 0.000000
    Acceleration: 0.000000
    Drag: 0.000000

Expected exit status: 0.

## 15. EUC01: Invalid Input and Error Handling

### Exceptional Flow

1. User supplies an invalid command or input.
2. Input processing or a physics component detects
   the invalid request.
3. An exception is raised.
4. The application catches the exception.
5. The application writes an error message.
6. The application exits unsuccessfully.

### ST10: Invalid External Force

Command:

    simulator acceleration 10 -1 0

The force is below the permitted minimum.

Expected standard error:

    Error: Invalid external force

Expected exit status: 1.

Related primary use case: UC01.

### ST11: Invalid Initial Height

Command:

    simulator landing -5 0

The height is below the permitted minimum.

Expected standard error:

    Error: Invalid height

Expected exit status: 1.

Related primary use case: UC03.

### ST12: Invalid Numeric Input

Command:

    simulator acceleration abc 100 0

The string abc cannot be parsed as a valid
finite numerical value.

Expected standard error:

    Error: Invalid numeric input

Expected exit status: 1.

Related primary use case: UC01.

### ST13: Incorrect Argument Count

Command:

    simulator acceleration 10 100

The drag parameter is missing.

Expected standard error:

    Error: Incorrect number of arguments

Expected exit status: 1.

Related primary use case: UC01.

### ST14: Unknown Command

Command:

    simulator unknown

The requested command is not supported.

Expected standard error:

    Error: Unknown command

Expected exit status: 1.

This is a command-dispatch failure before
a valid primary use case is selected.

### ST15: Excessive Calculated Drag

Command:

    simulator motion 10 0.5 10 100 0 1 1.225 0.1

The individual drag inputs are valid,
but the calculated signed drag is outside
the acceleration function's permitted range.

Expected drag:

    Fd = -0.5 * 1 * 1.225
         * pi * 0.5^2 * 10000

The result is below -100 N.

Expected standard error:

    Error: Invalid drag force

Expected exit status: 1.

Related primary use case: UC04.

This test verifies that an internal interface
domain restriction is correctly reported
through the complete application.

## 16. UC05: Display Application Help

### Main Success Scenario

1. User requests application help.
2. The application recognizes the help command.
3. Supported commands are displayed.
4. Required command parameters are displayed.
5. The application exits successfully.

### ST16: Explicit Help Request

Command:

    simulator help

Expected standard output:

    Physics Simulator
    Commands:
    acceleration mass force drag
    drag mass radius coefficient density velocity
    landing height velocity
    motion mass radius position velocity force coefficient density dt
    integrate method velocity acceleration quadratic duration
    help

Expected exit status: 0.

The help output must include the numerical
integration command introduced by the
Integrator implementation.

The no-argument help scenario is examined
separately by coverage improvement testing.

## 17. Complete System Test Summary

| ID | Use Case | Scenario | Exit Status |
|---|---|---|---:|
| ST01 | UC01 | Gravity-only acceleration | 0 |
| ST02 | UC01 | Applied external force | 0 |
| ST03 | UC02 | Upward aerodynamic drag | 0 |
| ST04 | UC02 | Downward aerodynamic drag | 0 |
| ST05 | UC03, EUC02 | Immediate landing | 0 |
| ST06 | UC03 | Free fall | 0 |
| ST07 | UC03 | Upward launch and landing | 0 |
| ST08 | UC04 | Gravity-only motion | 0 |
| ST09 | UC04 | Balanced forces | 0 |
| ST10 | UC01, EUC01 | Invalid external force | 1 |
| ST11 | UC03, EUC01 | Invalid initial height | 1 |
| ST12 | UC01, EUC01 | Invalid numeric input | 1 |
| ST13 | UC01, EUC01 | Incorrect argument count | 1 |
| ST14 | EUC01-related error handling | Unknown command | 1 |
| ST15 | UC04, EUC01 | Excessive calculated drag | 1 |
| ST16 | UC05 | Application help | 0 |

## 18. Test Oracle

The system test oracle is based on:

- Independent physical equations.
- Analytical landing calculations.
- Expected command-line output.
- Expected exception messages.
- Expected process exit status.
- Expected output-stream selection.

### 18.1 Successful Execution

A successful system test requires:

    Actual exit status = 0
    Actual stdout = Expected output
    Actual stderr = Empty

### 18.2 Unsuccessful Execution

An unsuccessful application scenario passes
its system test when:

    Actual exit status = 1
    Actual stderr = Expected error message
    Actual stdout = Empty

An expected application error is therefore
not a failed test.

### 18.3 Numerical Precision

The command-line interface formats numerical
results to six decimal places.

Unlike the unit tests, this system suite
compares the formatted textual representation
rather than applying EXPECT_NEAR.

Leading and trailing whitespace is removed
before comparison.

Internal text, labels, numerical formatting
and line ordering must match the expected
output.

## 19. Automated Test Driver

The CMake test driver is responsible for:

1. Verifying that required test configuration exists.
2. Reading the external test input file.
3. Removing leading and trailing input whitespace.
4. Separating the command-line arguments.
5. Launching the real simulator executable.
6. Capturing standard output and standard error.
7. Capturing the process exit status.
8. Comparing the exit status with the expectation.
9. Selecting the appropriate output stream.
10. Comparing the complete expected output.
11. Failing the test when a mismatch occurs.

The simulator process is executed using the
CMake execute_process operation.

The process timeout is five seconds.

The registered CTest timeout is ten seconds.

## 20. External Test Data

| Test | Input File |
|---|---|
| ST01 | inputs/ST01.txt |
| ST02 | inputs/ST02.txt |
| ST03 | inputs/ST03.txt |
| ST04 | inputs/ST04.txt |
| ST05 | inputs/ST05.txt |
| ST06 | inputs/ST06.txt |
| ST07 | inputs/ST07.txt |
| ST08 | inputs/ST08.txt |
| ST09 | inputs/ST09.txt |
| ST10 | inputs/ST10.txt |
| ST11 | inputs/ST11.txt |
| ST12 | inputs/ST12.txt |
| ST13 | inputs/ST13.txt |
| ST14 | inputs/ST14.txt |
| ST15 | inputs/ST15.txt |
| ST16 | inputs/ST16.txt |

Separating inputs from the execution driver
improves readability and maintainability.

Expected outputs and exit statuses are
defined in CMakeLists.txt.

## 21. Requirements Traceability

| Requirement | Use Case | System Evidence |
|---|---|---|
| FR01 | UC01 | ST01, ST02, ST10, ST12, ST13 |
| FR02 | UC02 | ST03, ST04 |
| FR03 | UC03 | ST05-ST07, ST11 |
| FR04 | UC04 | ST08, ST09, ST15 |
| FR05 | UC05 | ST16 |
| FR06 | UC06 | Separate OOP system suite |
| FR07 | EUC01 | ST10-ST13, ST15 |
| FR08 | EUC02 | ST05 |
| FR09 | EUC03 | Separate OOP system suite |
| FR10 | EUC04 | Separate coverage testing |

ST14 provides supplementary command-dispatch
error-handling coverage.

The complete requirements traceability
matrix is maintained separately in
docs/traceability_matrix.md.

## 22. Test Implementation

- [System test driver](system_test.cmake)
- [CTest registration](CMakeLists.txt)
- [Execution results](test_results.txt)

CTest registers each test independently
under the system label.

The tests invoke the actual application
rather than calling the internal C++
functions directly.

## 23. Test Execution

From the repository root:

    cmake -S . -B build
    cmake --build build -j

Execute the complete system test suite:

    ctest --test-dir build -L "^system$" --output-on-failure

Generate detailed execution evidence:

    ctest --test-dir build -L "^system$" -V

The verbose report records the supplied
input, exit status and observed output
for each successful test.

## 24. Test Results

| Metric | Result |
|---|---:|
| Registered system test cases | 16 |
| Expected successful application scenarios | 10 |
| Expected unsuccessful application scenarios | 6 |
| Selected primary use cases | 5 |
| Immediate landing extension | 1 scenario |
| Expected error scenarios | 6 |

The latest execution status is recorded in:

- [System testing execution report](test_results.txt)

The expected outcome is that all 16 tests pass.

The execution report must be regenerated whenever
observable application behaviour or expected output
changes.

## 25. Coverage and Limitations

The selected system tests examine:

- Successful CLI operations.
- Input validation.
- Numerical result presentation.
- Immediate and repeated landing calculations.
- Signed aerodynamic drag.
- Integrated motion.
- Invalid arguments.
- Invalid commands.
- Exception reporting.
- Help instructions.
- Process termination behaviour.

Limitations:

- Only selected use-case scenarios are executed.
- The suite does not exhaustively test all input values.
- Numerical integration is tested separately.
- No-argument help is examined separately.
- Internal execution paths are not directly measured
  by the system testing driver.
- Leading and trailing whitespace differences are ignored.
- Performance and load testing are outside this suite.
- The application has no graphical user interface.
- The simulator is not a complete aerodynamic solver.

System Testing complements unit, integration,
white-box and object-oriented testing.

## 26. Reference

Paul C. Jorgensen, Software Testing: A Craftsman's
Approach, Fourth Edition, CRC Press, 2013.
System Testing and Use Case-Based Testing.
