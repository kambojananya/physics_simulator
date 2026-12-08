/**
 * @file slice_testing.cpp
 * @brief Backward Slice Testing of cannonball landing.
 * @author Ananya
 * @date 2026-12-07
 *
 * @details Tests three selected output slicing criteria:
 * S1: Landing time.
 * S2: Final velocity.
 * S3: Number of simulation steps.
 *
 * The test cases verify output-specific dependencies
 * identified through static backward slice analysis.
 *
 * Total test cases: 9.
 */

#include <gtest/gtest.h>

#include <cmath>

#include "Simulator.hpp"

namespace {

/** @brief Reference gravitational acceleration. */
constexpr double G = 9.81;

/** @brief Numerical comparison tolerance. */
constexpr double TOLERANCE = 1e-8;

}  // namespace

// ========================================
// Slice S1: Landing time
// ========================================

/**
 * @brief ST01: Verifies initial time definition.
 *
 * @details Tests the immediate-return path,
 * where no simulation update is required.
 */
TEST(SliceTesting, ST01_InitialTime) {
    const auto result =
        Simulator::simulateLanding(0.0, 0.0);

    EXPECT_DOUBLE_EQ(result.time, 0.0);
}

/**
 * @brief ST02: Verifies accumulated landing time.
 *
 * @details Exercises repeated time updates and
 * the final partial time step.
 */
TEST(SliceTesting, ST02_FreeFallTime) {
    const auto result =
        Simulator::simulateLanding(10.0, 0.0);

    const double expected =
        std::sqrt(20.0 / G);

    EXPECT_NEAR(
        result.time, expected, TOLERANCE);
}

/**
 * @brief ST03: Verifies upward launch landing time.
 */
TEST(SliceTesting, ST03_UpwardLaunchTime) {
    const auto result =
        Simulator::simulateLanding(0.0, 10.0);

    const double expected = 20.0 / G;

    EXPECT_NEAR(
        result.time, expected, TOLERANCE);
}

// ========================================
// Slice S2: Final velocity
// ========================================

/**
 * @brief ST04: Verifies initial velocity propagation.
 */
TEST(SliceTesting, ST04_InitialVelocity) {
    const auto result =
        Simulator::simulateLanding(0.0, -5.0);

    EXPECT_DOUBLE_EQ(result.velocity, -5.0);
}

/**
 * @brief ST05: Verifies final velocity after free fall.
 *
 * @details Uses the analytical kinematic equation
 * as an independent test oracle.
 */
TEST(SliceTesting, ST05_FreeFallVelocity) {
    const auto result =
        Simulator::simulateLanding(10.0, 0.0);

    const double expected =
        -std::sqrt(2.0 * G * 10.0);

    EXPECT_NEAR(
        result.velocity, expected, TOLERANCE);
}

/**
 * @brief ST06: Verifies return velocity following
 * an upward launch from ground level.
 */
TEST(SliceTesting, ST06_UpwardLaunchVelocity) {
    const auto result =
        Simulator::simulateLanding(0.0, 10.0);

    EXPECT_NEAR(
        result.velocity, -10.0, TOLERANCE);
}

// ========================================
// Slice S3: Simulation step count
// ========================================

/**
 * @brief ST07: Verifies zero simulation iterations.
 */
TEST(SliceTesting, ST07_ZeroSteps) {
    const auto result =
        Simulator::simulateLanding(0.0, 0.0);

    EXPECT_EQ(result.steps, 0);
}

/**
 * @brief ST08: Verifies a single landing iteration.
 */
TEST(SliceTesting, ST08_SingleStep) {
    const auto result =
        Simulator::simulateLanding(0.0001, 0.0);

    EXPECT_EQ(result.steps, 1);
}

/**
 * @brief ST09: Verifies repeated step definitions.
 */
TEST(SliceTesting, ST09_MultipleSteps) {
    const auto result =
        Simulator::simulateLanding(10.0, 0.0);

    EXPECT_EQ(result.steps, 143);
}
