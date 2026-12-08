/**
 * @file coverage_testing.cpp
 * @brief Targeted code coverage improvement tests.
 * @author Ananya
 * @date 2026-12-08
 *
 * @details Tests previously uncovered validation,
 * exception handling and numerical overflow.
 */

#include <gtest/gtest.h>

#include <limits>
#include <stdexcept>

#include "Integrator.hpp"
#include "Simulator.hpp"

namespace {

constexpr double INF =
    std::numeric_limits<double>::infinity();

constexpr double NAN_VALUE =
    std::numeric_limits<double>::quiet_NaN();

}  // namespace

/** @brief CV01: Invalid drag coefficient. */
TEST(CoverageTesting, CV01_InvalidCoefficient) {
    Simulator simulator(10.0, 0.1);

    EXPECT_THROW(
        simulator.calculateDrag(1.5, 1.225, 20.0),
        std::invalid_argument);
}

/** @brief CV02: Zero fluid density. */
TEST(CoverageTesting, CV02_ZeroDensity) {
    Simulator simulator(10.0, 0.1);

    EXPECT_THROW(
        simulator.calculateDrag(0.47, 0.0, 20.0),
        std::invalid_argument);
}

/** @brief CV03: Infinite fluid density. */
TEST(CoverageTesting, CV03_InfiniteDensity) {
    Simulator simulator(10.0, 0.1);

    EXPECT_THROW(
        simulator.calculateDrag(0.47, INF, 20.0),
        std::invalid_argument);
}

/** @brief CV04: Invalid drag velocity. */
TEST(CoverageTesting, CV04_InvalidDragVelocity) {
    Simulator simulator(10.0, 0.1);

    EXPECT_THROW(
        simulator.calculateDrag(0.47, 1.225, 101.0),
        std::invalid_argument);
}

/** @brief CV05: Non-finite position. */
TEST(CoverageTesting, CV05_InvalidPosition) {
    Simulator simulator(10.0, 0.1);

    EXPECT_THROW(
        simulator.calculateMotionStep(
            NAN_VALUE, 0.0, 0.0,
            0.0, 1.225, 0.1),
        std::invalid_argument);
}

/** @brief CV06: Infinite time step. */
TEST(CoverageTesting, CV06_InfiniteTimeStep) {
    Simulator simulator(10.0, 0.1);

    EXPECT_THROW(
        simulator.calculateMotionStep(
            10.0, 0.0, 0.0,
            0.0, 1.225, INF),
        std::invalid_argument);
}

/** @brief CV07: Excessive time step. */
TEST(CoverageTesting, CV07_ExcessiveTimeStep) {
    Simulator simulator(10.0, 0.1);

    EXPECT_THROW(
        simulator.calculateMotionStep(
            10.0, 0.0, 0.0,
            0.0, 1.225, 1.1),
        std::invalid_argument);
}

/** @brief CV08: Non-finite initial velocity. */
TEST(CoverageTesting, CV08_InvalidInitialVelocity) {
    SimpsonIntegrator method;

    EXPECT_THROW(
        Simulator::integrateVelocity(
            method, INF, 0.0, 0.0, 2.0),
        std::invalid_argument);
}

/** @brief CV09: Non-finite acceleration. */
TEST(CoverageTesting, CV09_InvalidAcceleration) {
    SimpsonIntegrator method;

    EXPECT_THROW(
        Simulator::integrateVelocity(
            method, 0.0, INF, 0.0, 2.0),
        std::invalid_argument);
}

/** @brief CV10: Non-finite quadratic coefficient. */
TEST(CoverageTesting, CV10_InvalidQuadratic) {
    SimpsonIntegrator method;

    EXPECT_THROW(
        Simulator::integrateVelocity(
            method, 0.0, 0.0, NAN_VALUE, 2.0),
        std::invalid_argument);
}

/** @brief CV11: Numerical displacement overflow. */
TEST(CoverageTesting, CV11_DisplacementOverflow) {
    SimpsonIntegrator method;

    const double maximum =
        std::numeric_limits<double>::max();

    EXPECT_THROW(
        Simulator::integrateVelocity(
            method, maximum, 0.0, 0.0, 100.0),
        std::overflow_error);
}
