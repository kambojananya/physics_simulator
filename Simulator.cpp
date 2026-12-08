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
