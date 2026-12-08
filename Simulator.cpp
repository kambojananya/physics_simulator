/**
 * @file Simulator.cpp
 * @brief Implementation of cannonball physics calculations.
 * @author Ananya
 * @date 2026-12-07
 *
 * @details Implements input validation, cannonball
 * properties, acceleration and aerodynamic drag.
 */

#include "Simulator.hpp"

#include <cmath>
#include <stdexcept>

namespace {

/** @brief Mathematical constant pi. */
constexpr double PI = 3.141592653589793;

/**
 * @brief Checks whether a value is within a valid range.
 * @param value Input value.
 * @param minimum Minimum permitted value.
 * @param maximum Maximum permitted value.
 * @return True if the input is finite and within range.
 */
bool isValid(double value, double minimum, double maximum) {
    return std::isfinite(value) &&
           value >= minimum &&
           value <= maximum;
}

}  // namespace

Cannonball::Cannonball(double mass, double radius)
    : mass_(mass), radius_(radius) {
    if (!isValid(mass, 5.0, 50.0)) {
        throw std::invalid_argument("Invalid cannonball mass");
    }

    if (!isValid(radius, 0.05, 0.50)) {
        throw std::invalid_argument("Invalid cannonball radius");
    }
}

double Cannonball::getMass() const {
    return mass_;
}

double Cannonball::getRadius() const {
    return radius_;
}

double Cannonball::getArea() const {
    return PI * radius_ * radius_;
}

Simulator::Simulator(double mass, double radius)
    : cannonball_(mass, radius) {
}

double Simulator::calculateAcceleration(
    double mass, double force, double drag) {

    if (!isValid(mass, 5.0, 50.0)) {
        throw std::invalid_argument("Invalid mass");
    }

    if (!isValid(force, 0.0, 1000.0)) {
        throw std::invalid_argument("Invalid external force");
    }

    if (!isValid(drag, -100.0, 100.0)) {
        throw std::invalid_argument("Invalid drag force");
    }

    return (force + drag) / mass + GRAVITY;
}

double Simulator::calculateDrag(
    double coefficient,
    double density,
    double velocity) const {

    if (!isValid(coefficient, 0.0, 1.0)) {
        throw std::invalid_argument("Invalid drag coefficient");
    }

    if (!std::isfinite(density) || density <= 0.0) {
        throw std::invalid_argument("Invalid fluid density");
    }

    if (!isValid(velocity, -100.0, 100.0)) {
        throw std::invalid_argument("Invalid velocity");
    }

    return -0.5 * coefficient * density *
           cannonball_.getArea() *
           velocity * std::abs(velocity);
}

const Cannonball& Simulator::getCannonball() const {
    return cannonball_;
}

/**
 * @brief Simulates the vertical motion of a cannonball.
 *
 * @details Uses constant-acceleration updates with a
 * fixed time step. The final step is shortened to
 * calculate the actual ground intersection.
 */
LandingResult Simulator::simulateLanding(
    double height, double velocity) {

    // N1: Validate initial height.
    if (!isValid(height, 0.0, 100.0)) {
        // N2: Invalid height.
        throw std::invalid_argument("Invalid height");
    }

    // N3: Validate initial velocity.
    if (!isValid(velocity, -20.0, 20.0)) {
        // N4: Invalid velocity.
        throw std::invalid_argument("Invalid velocity");
    }

    // N5: Initialize simulation variables.
    const double dt = 0.01;
    const double g = -GRAVITY;

    double position = height;
    double time = 0.0;
    int steps = 0;

    // N6: Check whether the ball starts at ground level.
    if (position == 0.0) {

        // N7: Check whether it can move upward.
        if (velocity <= 0.0) {

            // N8: Ball is already at ground level.
            return {time, velocity, position, steps};
        }
    }

    // N9: Repeatedly advance the simulation.
    while (true) {

        // N10: Calculate the next position.
        const double nextPosition =
            position + velocity * dt
            - 0.5 * g * dt * dt;

        // N11: Check whether the ball reaches the ground.
        if (nextPosition <= 0.0) {

            // N12: Calculate the exact remaining time.
            const double remaining =
                (velocity + std::sqrt(
                    velocity * velocity +
                    2.0 * g * position)) / g;

            time += remaining;
            velocity -= g * remaining;
            position = 0.0;
            ++steps;

            // N13: Return landing results.
            return {time, velocity, position, steps};
        }

        // N14: Advance to the next simulation step.
        position = nextPosition;
        velocity -= g * dt;
        time += dt;
        ++steps;
    }
}

/**
 * @brief Integrates physics components for one motion step.
 *
 * @details Combines cannonball properties, aerodynamic
 * drag, acceleration and kinematic equations. Acceleration
 * is assumed constant over the selected time interval.
 */
MotionStepResult Simulator::calculateMotionStep(
    double position,
    double velocity,
    double force,
    double coefficient,
    double density,
    double dt) const {

    // Validate the current position.
    if (!std::isfinite(position)) {
        throw std::invalid_argument("Invalid position");
    }

    // Validate the simulation time step.
    if (!std::isfinite(dt) || dt <= 0.0 || dt > 1.0) {
        throw std::invalid_argument("Invalid time step");
    }

    // Integration 1: Cannonball area and drag calculation.
    const double drag =
        calculateDrag(coefficient, density, velocity);

    // Integration 2: Cannonball mass, drag and acceleration.
    const double acceleration =
        calculateAcceleration(
            cannonball_.getMass(),
            force,
            drag);

    // Integration 3: Acceleration and motion calculations.
    const double nextVelocity =
        velocity + acceleration * dt;

    const double nextPosition =
        position + velocity * dt
        + 0.5 * acceleration * dt * dt;

    return {
        nextPosition,
        nextVelocity,
        acceleration,
        drag
    };
}


/**
 * @brief Calculates displacement through runtime polymorphism.
 *
 * @details Integrates the velocity function v(t) = v0 + at + qt^2
 * using the numerical integration algorithm supplied by the caller.
 */
double Simulator::integrateVelocity(
    const Integrator& integrator,
    double velocity,
    double acceleration,
    double quadratic,
    double duration) {

    if (!std::isfinite(velocity) ||
        !std::isfinite(acceleration) ||
        !std::isfinite(quadratic)) {
        throw std::invalid_argument("Invalid velocity parameters");
    }

    if (!isValid(duration, 0.0, 100.0)) {
        throw std::invalid_argument("Invalid integration duration");
    }

    const auto velocityFunction =
        [velocity, acceleration, quadratic](double t) {
            return velocity +
                   acceleration * t +
                   quadratic * t * t;
        };

    const double displacement =
        integrator.integrate(
            velocityFunction, 0.0, duration);

    if (!std::isfinite(displacement)) {
        throw std::overflow_error("Invalid displacement result");
    }

    return displacement;
}
