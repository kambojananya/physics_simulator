/**
 * @file dataflow_testing.cpp
 * @brief Dataflow Testing of cannonball landing.
 * @author Ananya
 * @date 2026-12-07
 *
 * @details Targets definition-use associations
 * involving computational and predicate uses.
 *
 * The tests exercise initialization, validation,
 * immediate return, loop redefinitions and final
 * landing result propagation.
 *
 * Total test cases: 8.
 */

#include <gtest/gtest.h>

#include <cmath>
#include <stdexcept>

#include "Simulator.hpp"

namespace {

/** @brief Reference gravitational acceleration. */
constexpr double G = 9.81;

/** @brief Reference simulation time step. */
constexpr double DT = 0.01;

/**
 * @brief Calculates analytical landing time.
 * @param height Initial height in metres.
 * @param velocity Initial vertical velocity.
 * @return Expected landing time in seconds.
 *
 * @details Uses the analytical solution to the
 * constant-acceleration displacement equation.
 */
double expectedTime(double height, double velocity) {
    return (velocity +
            std::sqrt(velocity * velocity +
                      2.0 * G * height)) / G;
}

/**
 * @brief Calculates analytical landing velocity.
 * @param height Initial height in metres.
 * @param velocity Initial vertical velocity.
 * @return Expected signed landing velocity.
 *
 * @details Uses the kinematic energy relationship
 * independently of the simulation loop.
 */
double expectedVelocity(double height,
                        double velocity) {
    return -std::sqrt(
        velocity * velocity + 2.0 * G * height);
}

}  // namespace

/**
 * @brief DF01: Height definition reaches validation.
 * @details Entry -> N1 -> N2.
 */
TEST(DataflowTesting, DF01_HeightPredicateUse) {
    EXPECT_THROW(
        Simulator::simulateLanding(-5.0, 0.0),
        std::invalid_argument);
}

/**
 * @brief DF02: Velocity definition reaches validation.
 * @details Entry -> N3 -> N4.
 */
TEST(DataflowTesting, DF02_VelocityPredicateUse) {
    EXPECT_THROW(
        Simulator::simulateLanding(10.0, -21.0),
        std::invalid_argument);
}

/**
 * @brief DF03: Initial definitions reach return.
 * @details N5 -> N6 -> N7 -> N8.
 */
TEST(DataflowTesting, DF03_InitialDefinitions) {
    const auto result =
        Simulator::simulateLanding(0.0, -2.0);

    EXPECT_DOUBLE_EQ(result.time, 0.0);
    EXPECT_DOUBLE_EQ(result.velocity, -2.0);
    EXPECT_DOUBLE_EQ(result.position, 0.0);
    EXPECT_EQ(result.steps, 0);
}

/**
 * @brief DF04: Initial velocity reaches multiple uses.
 * @details Covers predicate and computational uses
 * of velocity during a short upward launch.
 */
TEST(DataflowTesting, DF04_VelocityUses) {
    const double height = 0.0;
    const double velocity = 0.01;

    const auto result =
        Simulator::simulateLanding(height, velocity);

    EXPECT_NEAR(result.time,
                expectedTime(height, velocity), 1e-9);

    EXPECT_NEAR(result.velocity,
                expectedVelocity(height, velocity), 1e-9);

    EXPECT_DOUBLE_EQ(result.position, 0.0);
    EXPECT_EQ(result.steps, 1);
}

/**
 * @brief DF05: Initial definitions reach landing.
 * @details N5 -> N10 -> N11 -> N12 -> N13.
 */
TEST(DataflowTesting, DF05_FirstStepLanding) {
    const double height = 0.0001;
    const double velocity = 0.0;

    const auto result =
        Simulator::simulateLanding(height, velocity);

    EXPECT_NEAR(result.time,
                expectedTime(height, velocity), 1e-9);

    EXPECT_NEAR(result.velocity,
                expectedVelocity(height, velocity), 1e-9);

    EXPECT_DOUBLE_EQ(result.position, 0.0);
    EXPECT_EQ(result.steps, 1);
}

/**
 * @brief DF06: Loop definitions reach the next use.
 * @details Exercises N14 -> N10 and the final
 * landing update after one full simulation step.
 */
TEST(DataflowTesting, DF06_LoopRedefinition) {
    const double height = 0.001;
    const double velocity = 0.0;

    const auto result =
        Simulator::simulateLanding(height, velocity);

    EXPECT_NEAR(result.time,
                expectedTime(height, velocity), 1e-9);

    EXPECT_NEAR(result.velocity,
                expectedVelocity(height, velocity), 1e-9);

    EXPECT_DOUBLE_EQ(result.position, 0.0);
    EXPECT_EQ(result.steps, 2);
    EXPECT_GT(result.time, DT);
    EXPECT_LT(result.time, 2.0 * DT);
}

/**
 * @brief DF07: Repeated definitions reach later uses.
 * @details Exercises loop-carried definitions of
 * position, velocity, time and steps.
 */
TEST(DataflowTesting, DF07_RepeatedDefinitions) {
    const double height = 10.0;
    const double velocity = 5.0;

    const auto result =
        Simulator::simulateLanding(height, velocity);

    const double time =
        expectedTime(height, velocity);

    EXPECT_NEAR(result.time, time, 1e-8);

    EXPECT_NEAR(result.velocity,
                expectedVelocity(height, velocity), 1e-8);

    EXPECT_DOUBLE_EQ(result.position, 0.0);

    EXPECT_EQ(result.steps,
              static_cast<int>(std::ceil(time / DT)));

    EXPECT_GT(result.steps, 2);
}

/**
 * @brief DF08: Final definitions reach returned output.
 * @details Verifies propagation of time, velocity,
 * position and steps during downward motion.
 */
TEST(DataflowTesting, DF08_FinalDefinitions) {
    const double height = 20.0;
    const double velocity = -10.0;

    const auto result =
        Simulator::simulateLanding(height, velocity);

    const double time =
        expectedTime(height, velocity);

    EXPECT_NEAR(result.time, time, 1e-8);

    EXPECT_NEAR(result.velocity,
                expectedVelocity(height, velocity), 1e-8);

    EXPECT_DOUBLE_EQ(result.position, 0.0);

    EXPECT_EQ(result.steps,
              static_cast<int>(std::ceil(time / DT)));
}
