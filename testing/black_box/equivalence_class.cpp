// Copyright 2026 Ananya

/**
 * @file equivalence_class.cpp
 * @brief Strong Robust Equivalence Class Testing.
 * @author Ananya
 * @date 2026-12-07
 *
 * @details Tests the acceleration function using all
 * combinations of valid and invalid finite numeric
 * equivalence classes.
 *
 * Testing technique: Strong Robust ECT.
 * Fault assumption: Multiple fault.
 * Total test cases: 3 x 3 x 3 = 27.
 *
 * Valid combinations: 1.
 * Invalid combinations: 26.
 */

#include "TestData.hpp"

/**
 * @class StrongRobustECT
 * @brief Parameterized fixture for equivalence
 * class testing.
 */
class StrongRobustECT : public testing::TestWithParam<TestCase> {};

/**
 * @brief Verifies acceleration for representative
 * equivalence class combinations.
 *
 * @details Valid combinations must produce the
 * expected numerical acceleration. Invalid
 * combinations must throw std::invalid_argument.
 */
TEST_P(StrongRobustECT, Acceleration) { executeTestCase(GetParam()); }

/**
 * @brief Registers all 27 Strong Robust ECT cases
 * from the external test data file.
 */
INSTANTIATE_TEST_SUITE_P(Equivalence, StrongRobustECT,
                         testing::ValuesIn(loadTestData("strong_robust.txt",
                                                        27)),
                         testName);
