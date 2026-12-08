/**
 * @file Integrator.hpp
 * @brief Numerical integration class hierarchy.
 * @author Ananya
 * @date 2026-12-07
 */

#ifndef INTEGRATOR_HPP_
#define INTEGRATOR_HPP_

#include <functional>

/**
 * @class Integrator
 * @brief Abstract base class for numerical integration.
 */
class Integrator {
 public:
    /** @brief Virtual destructor. */
    virtual ~Integrator() = default;

    /**
     * @brief Approximates a definite integral.
     * @param function Function to integrate.
     * @param a Lower integration limit.
     * @param b Upper integration limit.
     * @return Approximate integral.
     */
    virtual double integrate(
        const std::function<double(double)>& function,
        double a,
        double b) const = 0;
};

/**
 * @class MidpointIntegrator
 * @brief Implements the midpoint integration rule.
 */
class MidpointIntegrator : public Integrator {
 public:
    double integrate(
        const std::function<double(double)>& function,
        double a,
        double b) const override;
};

/**
 * @class TrapezoidIntegrator
 * @brief Implements the trapezoidal integration rule.
 */
class TrapezoidIntegrator : public Integrator {
 public:
    double integrate(
        const std::function<double(double)>& function,
        double a,
        double b) const override;
};

/**
 * @class SimpsonIntegrator
 * @brief Implements Simpson's integration rule.
 */
class SimpsonIntegrator : public Integrator {
 public:
    double integrate(
        const std::function<double(double)>& function,
        double a,
        double b) const override;
};

#endif  // INTEGRATOR_HPP_
