// Copyright 2026 Ananya

/**
 * @file decision_table.cpp
 * @brief Reduced Decision Table-Based Testing.
 * @author Ananya
 * @date 2026-12-07
 *
 * @details Verifies acceleration input validation
 * using three Boolean conditions and two actions.
 *
 * The complete decision table contains eight rules
 * and is reduced to four rules using don't-care
 * conditions.
 *
 * Total test cases: 4.
 * Valid cases: 1.
 * Invalid cases: 3.
 */

#include "TestData.hpp"

/**
 * @class ReducedDecisionTable
 * @brief Parameterized fixture for decision table
 * testing.
 */
class ReducedDecisionTable : public testing::TestWithParam<TestCase> {};

/**
 * @brief Verifies the expected action for each
 * reduced decision rule.
 *
 * @details Valid input combinations must produce
 * the expected acceleration. Invalid combinations
 * must throw std::invalid_argument.
 */
TEST_P(ReducedDecisionTable, Acceleration) { executeTestCase(GetParam()); }

/**
 * @brief Registers the four reduced decision rules
 * from the external test data file.
 */
INSTANTIATE_TEST_SUITE_P(
    Decision, ReducedDecisionTable,
    testing::ValuesIn(loadTestData("reduced_decision_table.txt", 4)), testName);
