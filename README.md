# Physics Simulator

## Overview

This project is a simple physics simulator designed to demonstrate
rigid body kinematics and dynamics by simulating a cannon launching
a ball across an empty field.

The simulator considers projectile mass, initial velocity,
applied force, aerodynamic drag, and gravity.

## Development Tools

- C++
- CMake
- Google Test
- Docker
- Doxygen
- GitLab CI/CD

## Installation

To be completed.

## Build

To be completed.

## Usage

To be completed.

## Testing

See [TESTING.md](TESTING.md) for the test plan and test cases.

## Documentation

Source code documentation will be generated using Doxygen.

## Author

Ananya Kamboj

SENG 4110 - Software Testing

Thompson Rivers University

### Numerical Integration

The simulator supports three interchangeable
numerical integration algorithms.

    ./build/simulator integrate midpoint 0 0 1 2
    ./build/simulator integrate trapezoid 0 0 1 2
    ./build/simulator integrate simpson 0 0 1 2

Arguments:

    integrate method velocity acceleration quadratic duration

The command calculates displacement by integrating
a prescribed time-dependent velocity function:

    v(t) = v0 + at + qt^2

Supported methods:

- midpoint
- trapezoid
- simpson

The integration duration must be within [0, 100]
seconds. Numerical methods use a single interval.
