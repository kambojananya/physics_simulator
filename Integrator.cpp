/**
 * @file Integrator.cpp
 * @brief Implementation of numerical integration methods.
 * @author Ananya
 * @date 2026-12-07
 */

#include "Integrator.hpp"

#include <cmath>
#include <stdexcept>

namespace {

/**
 * @brief Validates numerical integration inputs.
 */
void validateInputs(
    const std::function<double(double)>& function,
    double a,
    double b) {

    if (!function) {
        throw std::invalid_argument("Invalid function");
    }

    if (!std::isfinite(a) || !std::isfinite(b)) {
        throw std::invalid_argument(
            "Invalid integration limits");
    }
}

}  // namespace

double MidpointIntegrator::integrate(
    const std::function<double(double)>& function,
    double a,
    double b) const {

    validateInputs(function, a, b);

    return (b - a) *
           function(a + (b - a) / 2.0);
}

double TrapezoidIntegrator::integrate(
    const std::function<double(double)>& function,
    double a,
    double b) const {

    validateInputs(function, a, b);

    return (b - a) *
           (function(a) + function(b)) / 2.0;
}

double SimpsonIntegrator::integrate(
    const std::function<double(double)>& function,
    double a,
    double b) const {

    validateInputs(function, a, b);

    const double midpoint =
        a + (b - a) / 2.0;

    return (b - a) *
           (function(a) +
            4.0 * function(midpoint) +
            function(b)) / 6.0;
}
