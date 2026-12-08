/**
 * @file path_testing.cpp
 * @brief Basis Path Testing of cannonball landing.
 * @author Ananya
 * @date 2026-12-07
 *
 * @details Tests six independent execution paths
 * and two supplementary ground-level scenarios.
 *
 * Cyclomatic complexity: 6.
 * Total test cases: 8.
 */

#include <gtest/gtest.h>

#include <cmath>
#include <stdexcept>

#include "Simulator.hpp"

/** @brief P1: Rejects invalid initial height. */
TEST(PathTesting, P01_InvalidHeight) {
    EXPECT_THROW(
        Simulator::simulateLanding(-1.0, 0.0),
        std::invalid_argument);
}

/** @brief P2: Rejects invalid initial velocity. */
TEST(PathTesting, P02_InvalidVelocity) {
    EXPECT_THROW(
        Simulator::simulateLanding(10.0, 21.0),
        std::invalid_argument);
}

/** @brief P3: Returns immediately at ground level. */
TEST(PathTesting, P03_AlreadyOnGround) {
    const auto result =
        Simulator::simulateLanding(0.0, 0.0);

    EXPECT_DOUBLE_EQ(result.time, 0.0);
    EXPECT_DOUBLE_EQ(result.velocity, 0.0);
    EXPECT_DOUBLE_EQ(result.position, 0.0);
    EXPECT_EQ(result.steps, 0);
}

/** @brief P4: Upward launch lands in one step. */
TEST(PathTesting, P04_ShortUpwardLaunch) {
    const auto result =
        Simulator::simulateLanding(0.0, 0.01);

    EXPECT_NEAR(result.time, 0.02 / 9.81, 1e-9);
    EXPECT_NEAR(result.velocity, -0.01, 1e-9);
    EXPECT_DOUBLE_EQ(result.position, 0.0);
    EXPECT_EQ(result.steps, 1);
}

/** @brief P5: Lands from above ground in one step. */
TEST(PathTesting, P05_SingleIteration) {
    const auto result =
        Simulator::simulateLanding(0.0001, 0.0);

    const double expectedTime =
        std::sqrt(0.0002 / 9.81);

    EXPECT_NEAR(result.time, expectedTime, 1e-9);
    EXPECT_NEAR(result.velocity,
                -std::sqrt(0.001962), 1e-9);

    EXPECT_DOUBLE_EQ(result.position, 0.0);
    EXPECT_EQ(result.steps, 1);
}

/** @brief P6: Executes multiple simulation steps. */
TEST(PathTesting, P06_MultipleIterations) {
    const auto result =
        Simulator::simulateLanding(10.0, 0.0);

    EXPECT_NEAR(result.time,
                std::sqrt(20.0 / 9.81), 1e-8);

    EXPECT_NEAR(result.velocity,
                -std::sqrt(196.2), 1e-8);

    EXPECT_DOUBLE_EQ(result.position, 0.0);
    EXPECT_EQ(result.steps, 143);
}

/** @brief Checks downward velocity at ground level. */
TEST(PathTesting, P07_DownwardAtGround) {
    const auto result =
        Simulator::simulateLanding(0.0, -5.0);

    EXPECT_DOUBLE_EQ(result.time, 0.0);
    EXPECT_DOUBLE_EQ(result.velocity, -5.0);
    EXPECT_DOUBLE_EQ(result.position, 0.0);
    EXPECT_EQ(result.steps, 0);
}

/** @brief Checks a complete upward launch and return. */
TEST(PathTesting, P08_NormalUpwardLaunch) {
    const auto result =
        Simulator::simulateLanding(0.0, 10.0);

    EXPECT_NEAR(result.time, 20.0 / 9.81, 1e-8);
    EXPECT_NEAR(result.velocity, -10.0, 1e-8);
    EXPECT_DOUBLE_EQ(result.position, 0.0);
    EXPECT_EQ(result.steps, 204);
}
