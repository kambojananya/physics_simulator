// Copyright 2026 Ananya

/**
 * @file boundary_value.cpp
 * @brief Robust Boundary Value Testing of acceleration.
 * @author Ananya
 * @date 2026-12-07
 *
 * @details Applies the single-fault assumption to
 * three acceleration input parameters.
 *
 * Number of test cases: 6n + 1 = 19.
 *
 * Valid cases: 13.
 * Invalid cases: 6.
 */

#include "TestData.hpp"

/**
 * @class RobustBVT
 * @brief Parameterized fixture for Robust BVT.
 */
class RobustBVT : public testing::TestWithParam<TestCase> {};

/**
 * @brief Verifies acceleration at valid and invalid
 * input boundaries.
 */
TEST_P(RobustBVT, Acceleration) { executeTestCase(GetParam()); }

/**
 * @brief Registers all 19 external BVT test cases.
 */
INSTANTIATE_TEST_SUITE_P(Boundary, RobustBVT,
                         testing::ValuesIn(loadTestData("robust_bvt.txt", 19)),
                         testName);
