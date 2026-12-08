/**
 * @file special_cases.cpp
 * @brief Special Case Testing of acceleration.
 * @author Ananya
 * @date 2026-12-07
 *
 * @details Verifies unusual floating-point inputs
 * including NaN, infinity, valid fractional values
 * and fractional values outside input boundaries.
 *
 * Total test cases: 12.
 * Valid cases: 1.
 * Invalid cases: 11.
 */

#include <gtest/gtest.h>

#include <limits>
#include <stdexcept>

#include "Simulator.hpp"

namespace {

/** @brief Not-a-Number constant. */
constexpr double NAN_VALUE =
    std::numeric_limits<double>::quiet_NaN();

/** @brief Positive infinity constant. */
constexpr double INF =
    std::numeric_limits<double>::infinity();

}  // namespace

/**
 * @brief Verifies rejection of NaN mass.
 */
TEST(SpecialCases, S01_MassNaN) {
    EXPECT_THROW(
        Simulator::calculateAcceleration(
            NAN_VALUE, 500, 0),
        std::invalid_argument);
}

/**
 * @brief Verifies rejection of positive infinite mass.
 */
TEST(SpecialCases, S02_MassPositiveInfinity) {
    EXPECT_THROW(
        Simulator::calculateAcceleration(
            INF, 500, 0),
        std::invalid_argument);
}

/**
 * @brief Verifies rejection of negative infinite mass.
 */
TEST(SpecialCases, S03_MassNegativeInfinity) {
    EXPECT_THROW(
        Simulator::calculateAcceleration(
            -INF, 500, 0),
        std::invalid_argument);
}

/**
 * @brief Verifies rejection of NaN force.
 */
TEST(SpecialCases, S04_ForceNaN) {
    EXPECT_THROW(
        Simulator::calculateAcceleration(
            25, NAN_VALUE, 0),
        std::invalid_argument);
}

/**
 * @brief Verifies rejection of positive infinite force.
 */
TEST(SpecialCases, S05_ForcePositiveInfinity) {
    EXPECT_THROW(
        Simulator::calculateAcceleration(
            25, INF, 0),
        std::invalid_argument);
}

/**
 * @brief Verifies rejection of negative infinite force.
 */
TEST(SpecialCases, S06_ForceNegativeInfinity) {
    EXPECT_THROW(
        Simulator::calculateAcceleration(
            25, -INF, 0),
        std::invalid_argument);
}

/**
 * @brief Verifies rejection of NaN drag.
 */
TEST(SpecialCases, S07_DragNaN) {
    EXPECT_THROW(
        Simulator::calculateAcceleration(
            25, 500, NAN_VALUE),
        std::invalid_argument);
}

/**
 * @brief Verifies rejection of positive infinite drag.
 */
TEST(SpecialCases, S08_DragPositiveInfinity) {
    EXPECT_THROW(
        Simulator::calculateAcceleration(
            25, 500, INF),
        std::invalid_argument);
}

/**
 * @brief Verifies rejection of negative infinite drag.
 */
TEST(SpecialCases, S09_DragNegativeInfinity) {
    EXPECT_THROW(
        Simulator::calculateAcceleration(
            25, 500, -INF),
        std::invalid_argument);
}

/**
 * @brief Verifies valid fractional input calculations.
 */
TEST(SpecialCases, S10_ValidDecimalInputs) {
    EXPECT_NEAR(
        Simulator::calculateAcceleration(
            12.5, 125.5, -0.5),
        0.19,
        1e-9);
}

/**
 * @brief Verifies rejection of mass below its minimum.
 */
TEST(SpecialCases, S11_MassBelowMinimum) {
    EXPECT_THROW(
        Simulator::calculateAcceleration(
            4.999, 500, 0),
        std::invalid_argument);
}

/**
 * @brief Verifies rejection of drag above its maximum.
 */
TEST(SpecialCases, S12_DragAboveMaximum) {
    EXPECT_THROW(
        Simulator::calculateAcceleration(
            25, 500, 100.001),
        std::invalid_argument);
}
