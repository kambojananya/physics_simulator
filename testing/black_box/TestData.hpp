/**
 * @file TestData.hpp
 * @brief Common utilities for black-box testing.
 * @author Ananya
 * @date 2026-12-07
 *
 * @details Loads external test cases and compares
 * actual simulator results with expected results.
 */

#ifndef TESTING_BLACK_BOX_TESTDATA_HPP_
#define TESTING_BLACK_BOX_TESTDATA_HPP_

#include <gtest/gtest.h>

#include <cmath>
#include <cstddef>
#include <fstream>
#include <sstream>
#include <stdexcept>
#include <string>
#include <vector>

#include "Simulator.hpp"

/**
 * @struct TestCase
 * @brief Represents one black-box test case.
 */
struct TestCase {
    std::string id;
    double mass;
    double force;
    double drag;
    std::string expected;
};

/**
 * @brief Loads test cases from an external text file.
 * @param filename Name of the test data file.
 * @param expectedCount Required number of test cases.
 * @return Vector containing the loaded test cases.
 * @throws std::runtime_error If test data is invalid.
 */
inline std::vector<TestCase> loadTestData(
    const std::string& filename,
    std::size_t expectedCount) {

    const std::string path =
        std::string(TEST_DATA_DIR) + "/" + filename;

    std::ifstream file(path);

    if (!file) {
        throw std::runtime_error(
            "Cannot open test data: " + path);
    }

    std::vector<TestCase> cases;
    std::string line;

    while (std::getline(file, line)) {
        std::istringstream record(line);
        TestCase tc{};
        std::string extra;

        if (!(record >> tc.id
                     >> tc.mass
                     >> tc.force
                     >> tc.drag
                     >> tc.expected) ||
            (record >> extra)) {
            throw std::runtime_error(
                "Invalid test record: " + line);
        }

        cases.push_back(tc);
    }

    if (cases.size() != expectedCount) {
        throw std::runtime_error(
            "Incorrect test case count: " + path);
    }

    return cases;
}

/**
 * @brief Executes and verifies one test case.
 * @param tc Test case containing inputs and expected output.
 */
inline void executeTestCase(const TestCase& tc) {
    SCOPED_TRACE(tc.id);

    if (tc.expected == "INVALID") {
        EXPECT_THROW(
            Simulator::calculateAcceleration(
                tc.mass, tc.force, tc.drag),
            std::invalid_argument);
    } else {
        std::size_t parsed = 0;
        const double expected =
            std::stod(tc.expected, &parsed);

        ASSERT_EQ(parsed, tc.expected.size());
        ASSERT_TRUE(std::isfinite(expected));

        EXPECT_NEAR(
            Simulator::calculateAcceleration(
                tc.mass, tc.force, tc.drag),
            expected,
            1e-9);
    }
}

/**
 * @brief Returns the identifier of a parameterized test.
 * @param info Google Test parameter information.
 * @return Test case identifier.
 */
inline std::string testName(
    const testing::TestParamInfo<TestCase>& info) {
    return info.param.id;
}

#endif  // TESTING_BLACK_BOX_TESTDATA_HPP_
