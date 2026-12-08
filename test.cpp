/**
 * @file test.cpp
 * @brief Basic unit tests for the physics simulator.
 * @author Ananya
 * @date 2026-12-07
 *
 * @details Verifies the fundamental functionality of
 * the cannonball and physics simulator classes using
 * the Google Test framework.
 */

#include <gtest/gtest.h>
#include <stdexcept>

#include "Simulator.hpp"

/**
 * @brief Verifies cannonball mass initialization.
 */
TEST(CannonballTest, ValidMass) {
    Cannonball ball(10.0, 0.10);

    EXPECT_DOUBLE_EQ(ball.getMass(), 10.0);
}

/**
 * @brief Verifies cannonball radius initialization.
 */
TEST(CannonballTest, ValidRadius) {
    Cannonball ball(10.0, 0.10);

    EXPECT_DOUBLE_EQ(ball.getRadius(), 0.10);
}

/**
 * @brief Verifies cross-sectional area calculation.
 */
TEST(CannonballTest, CalculateArea) {
    Cannonball ball(10.0, 0.10);

    EXPECT_NEAR(ball.getArea(), 0.0314159265, 1e-9);
}

/**
 * @brief Verifies rejection of invalid cannonball mass.
 */
TEST(CannonballTest, InvalidMass) {
    EXPECT_THROW(
        Cannonball(0.0, 0.10),
        std::invalid_argument
    );
}

/**
 * @brief Verifies rejection of invalid cannonball radius.
 */
TEST(CannonballTest, InvalidRadius) {
    EXPECT_THROW(
        Cannonball(10.0, -0.10),
        std::invalid_argument
    );
}

/**
 * @brief Verifies acceleration with no external forces.
 */
TEST(AccelerationTest, GravityOnly) {
    EXPECT_DOUBLE_EQ(
        Simulator::calculateAcceleration(
            10.0, 0.0, 0.0
        ),
        -9.81
    );
}

/**
 * @brief Verifies acceleration with external force.
 */
TEST(AccelerationTest, AppliedForce) {
    EXPECT_NEAR(
        Simulator::calculateAcceleration(
            10.0, 100.0, 0.0
        ),
        0.19,
        1e-9
    );
}

/**
 * @brief Verifies acceleration with aerodynamic drag.
 */
TEST(AccelerationTest, AppliedForceAndDrag) {
    EXPECT_NEAR(
        Simulator::calculateAcceleration(
            10.0, 100.0, -5.0
        ),
        -0.31,
        1e-9
    );
}

/**
 * @brief Verifies zero drag for a stationary cannonball.
 */
TEST(DragTest, ZeroVelocity) {
    Simulator simulator(10.0, 0.10);

    EXPECT_DOUBLE_EQ(
        simulator.calculateDrag(0.47, 1.225, 0.0),
        0.0
    );
}

/**
 * @brief Verifies drag opposes positive velocity.
 */
TEST(DragTest, PositiveVelocity) {
    Simulator simulator(10.0, 0.10);

    EXPECT_LT(
        simulator.calculateDrag(0.47, 1.225, 20.0),
        0.0
    );
}

/**
 * @brief Verifies drag opposes negative velocity.
 */
TEST(DragTest, NegativeVelocity) {
    Simulator simulator(10.0, 0.10);

    EXPECT_GT(
        simulator.calculateDrag(0.47, 1.225, -20.0),
        0.0
    );
}
