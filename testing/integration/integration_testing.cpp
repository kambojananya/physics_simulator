/**
 * @file integration_testing.cpp
 * @brief Bottom-up integration testing of physics components.
 * @author Ananya
 * @date 2026-12-07
 *
 * @details Verifies interactions between cannonball
 * properties, drag force, acceleration, motion calculations
 * and landing simulation.
 *
 * Total test cases: 10.
 */

#include <gtest/gtest.h>

#include <cmath>
#include <stdexcept>

#include "Simulator.hpp"

namespace {

/** @brief Independent mathematical reference constant. */
constexpr double PI = 3.141592653589793;

/** @brief Reference gravitational acceleration. */
constexpr double G = 9.81;

/** @brief Numerical comparison tolerance. */
constexpr double TOLERANCE = 1e-8;

}  // namespace

/**
 * @brief IT01: Integrates radius, area and drag force.
 */
TEST(IntegrationTesting, IT01_AreaAndDrag) {
    Simulator simulator(10.0, 0.10);

    const double expectedArea = PI * 0.10 * 0.10;
    const double expectedDrag =
        -0.5 * 0.47 * 1.225 * expectedArea * 400.0;

    EXPECT_NEAR(
        simulator.getCannonball().getArea(),
        expectedArea,
        TOLERANCE);

    EXPECT_NEAR(
        simulator.calculateDrag(0.47, 1.225, 20.0),
        expectedDrag,
        TOLERANCE);
}

/**
 * @brief IT02: Verifies the relationship between
 * cannonball radius and aerodynamic drag.
 */
TEST(IntegrationTesting, IT02_RadiusAndDragScaling) {
    Simulator small(10.0, 0.10);
    Simulator large(10.0, 0.20);

    const double smallDrag =
        small.calculateDrag(0.47, 1.225, 20.0);

    const double largeDrag =
        large.calculateDrag(0.47, 1.225, 20.0);

    EXPECT_LT(smallDrag, 0.0);

    EXPECT_NEAR(
        largeDrag,
        4.0 * smallDrag,
        TOLERANCE);
}

/**
 * @brief IT03: Integrates mass, drag and acceleration.
 */
TEST(IntegrationTesting, IT03_DragAndAcceleration) {
    Simulator simulator(10.0, 0.10);

    const double drag =
        simulator.calculateDrag(0.47, 1.225, 20.0);

    const double actual =
        Simulator::calculateAcceleration(
            simulator.getCannonball().getMass(),
            100.0,
            drag);

    const double expectedDrag =
        -0.5 * 0.47 * 1.225 * PI * 0.01 * 400.0;

    const double expectedAcceleration =
        (100.0 + expectedDrag) / 10.0 - G;

    EXPECT_NEAR(
        actual,
        expectedAcceleration,
        TOLERANCE);
}

/**
 * @brief IT04: Integrates gravity-only acceleration
 * with position and velocity updates.
 */
TEST(IntegrationTesting, IT04_GravityOnlyMotion) {
    Simulator simulator(10.0, 0.10);

    const auto result = simulator.calculateMotionStep(
        10.0, 0.0, 0.0, 0.0, 1.225, 0.1);

    EXPECT_DOUBLE_EQ(result.drag, 0.0);

    EXPECT_NEAR(
        result.acceleration, -9.81, TOLERANCE);

    EXPECT_NEAR(
        result.velocity, -0.981, TOLERANCE);

    EXPECT_NEAR(
        result.position, 9.95095, TOLERANCE);
}

/**
 * @brief IT05: Integrates all physics calculations
 * during upward movement with aerodynamic drag.
 */
TEST(IntegrationTesting, IT05_UpwardMotionWithDrag) {
    Simulator simulator(10.0, 0.10);

    const auto result = simulator.calculateMotionStep(
        10.0, 20.0, 100.0, 0.47, 1.225, 0.1);

    const double expectedDrag =
        -0.5 * 0.47 * 1.225 * PI * 0.01 * 400.0;

    const double expectedAcceleration =
        (100.0 + expectedDrag) / 10.0 - G;

    const double expectedVelocity =
        20.0 + expectedAcceleration * 0.1;

    const double expectedPosition =
        12.0 + 0.005 * expectedAcceleration;

    EXPECT_NEAR(
        result.drag, expectedDrag, TOLERANCE);

    EXPECT_NEAR(
        result.acceleration,
        expectedAcceleration,
        TOLERANCE);

    EXPECT_NEAR(
        result.velocity,
        expectedVelocity,
        TOLERANCE);

    EXPECT_NEAR(
        result.position,
        expectedPosition,
        TOLERANCE);
}

/**
 * @brief IT06: Verifies drag opposes downward motion
 * and reduces the magnitude of downward acceleration.
 */
TEST(IntegrationTesting, IT06_DownwardMotionWithDrag) {
    Simulator simulator(10.0, 0.10);

    const auto result = simulator.calculateMotionStep(
        10.0, -20.0, 0.0, 0.47, 1.225, 0.1);

    const double expectedDrag =
        0.5 * 0.47 * 1.225 * PI * 0.01 * 400.0;

    const double expectedAcceleration =
        expectedDrag / 10.0 - G;

    EXPECT_GT(result.drag, 0.0);

    EXPECT_NEAR(
        result.drag, expectedDrag, TOLERANCE);

    EXPECT_GT(result.acceleration, -G);

    EXPECT_NEAR(
        result.acceleration,
        expectedAcceleration,
        TOLERANCE);

    EXPECT_NEAR(
        result.velocity,
        -20.0 + expectedAcceleration * 0.1,
        TOLERANCE);

    EXPECT_NEAR(
        result.position,
        8.0 + 0.005 * expectedAcceleration,
        TOLERANCE);
}

/**
 * @brief IT07: Verifies propagation of an invalid
 * external force exception from the acceleration unit.
 */
TEST(IntegrationTesting, IT07_InvalidForcePropagation) {
    Simulator simulator(10.0, 0.10);

    EXPECT_THROW(
        simulator.calculateMotionStep(
            10.0, 20.0, -1.0, 0.47, 1.225, 0.1),
        std::invalid_argument);
}

/**
 * @brief IT08: Verifies that a calculated drag force
 * exceeding the acceleration input range is rejected.
 */
TEST(IntegrationTesting, IT08_ExcessiveDragPropagation) {
    Simulator simulator(10.0, 0.50);

    const double drag =
        simulator.calculateDrag(1.0, 1.225, 100.0);

    ASSERT_LT(drag, -100.0);

    EXPECT_THROW(
        simulator.calculateMotionStep(
            10.0, 100.0, 0.0, 1.0, 1.225, 0.1),
        std::invalid_argument);
}

/**
 * @brief IT09: Verifies the integrated motion interface
 * rejects an invalid time step.
 */
TEST(IntegrationTesting, IT09_InvalidTimeStep) {
    Simulator simulator(10.0, 0.10);

    EXPECT_THROW(
        simulator.calculateMotionStep(
            10.0, 0.0, 0.0, 0.0, 1.225, 0.0),
        std::invalid_argument);
}

/**
 * @brief IT10: Verifies consistency between the
 * integrated motion step and landing simulation
 * when aerodynamic drag is disabled.
 */
TEST(IntegrationTesting, IT10_MotionAndLanding) {
    Simulator simulator(10.0, 0.10);

    const double height = 0.0001;
    const double expectedTime =
        std::sqrt(2.0 * height / G);

    const auto landing =
        Simulator::simulateLanding(height, 0.0);

    const auto motion =
        simulator.calculateMotionStep(
            height, 0.0, 0.0,
            0.0, 1.225, expectedTime);

    EXPECT_NEAR(
        landing.time,
        expectedTime,
        TOLERANCE);

    EXPECT_NEAR(
        motion.position,
        landing.position,
        TOLERANCE);

    EXPECT_NEAR(
        motion.velocity,
        landing.velocity,
        TOLERANCE);

    EXPECT_EQ(landing.steps, 1);
}
