#!/usr/bin/env bash

# Project: Physics Simulator
# Course: SENG 4110 - Software Testing
# Author: Ananya
# Description: Automated code coverage analysis.

set -euo pipefail

cd "$(dirname "$0")/../.."

BUILD_DIR="build-coverage"
REPORT_DIR="testing/coverage"

mkdir -p "$REPORT_DIR"

echo "===== CONFIGURING COVERAGE ====="

cmake -S . -B "$BUILD_DIR" \
    -DENABLE_COVERAGE=ON \
    -DCMAKE_BUILD_TYPE=Debug

echo "===== COMPILING ====="

cmake --build "$BUILD_DIR" -j

echo "===== RESETTING COUNTERS ====="

find "$BUILD_DIR" -name '*.gcda' -delete

echo "===== RUNNING TESTS ====="

ctest --test-dir "$BUILD_DIR" \
    --no-tests=error \
    --output-on-failure \
    2>&1 | tee "$REPORT_DIR/test_results.txt"

echo "===== GCOVR COVERAGE ====="

gcovr \
    --root . \
    --object-directory "$BUILD_DIR" \
    --filter '^(Simulator|Integrator|main)\.cpp$' \
    --filter '^(Simulator|Integrator)\.hpp$' \
    --exclude-unreachable-branches \
    --print-summary \
    --txt "$REPORT_DIR/coverage_summary.txt" \
    2>&1 | tee "$REPORT_DIR/coverage_metrics.txt"

echo "===== ADJUSTED GCOVR COVERAGE ====="

gcovr \
    --root . \
    --object-directory "$BUILD_DIR" \
    --filter '^(Simulator|Integrator|main)\.cpp$' \
    --filter '^(Simulator|Integrator)\.hpp$' \
    --exclude-unreachable-branches \
    --exclude-throw-branches \
    --print-summary \
    2>&1 | tee "$REPORT_DIR/adjusted_coverage_metrics.txt"

echo "===== GCOVR HTML REPORT ====="

gcovr \
    --root . \
    --object-directory "$BUILD_DIR" \
    --filter '^(Simulator|Integrator|main)\.cpp$' \
    --filter '^(Simulator|Integrator)\.hpp$' \
    --exclude-unreachable-branches \
    --html-details "$REPORT_DIR/coverage.html"

echo "===== LCOV COVERAGE ====="

lcov \
    --capture \
    --directory "$BUILD_DIR/CMakeFiles/PhysicsSimulatorCore.dir" \
    --directory "$BUILD_DIR/CMakeFiles/simulator.dir" \
    --ignore-errors mismatch \
    --output-file "$BUILD_DIR/coverage_raw.info" \
    --rc branch_coverage=1

lcov \
    --extract "$BUILD_DIR/coverage_raw.info" \
    "$(pwd)/Simulator.cpp" \
    "$(pwd)/Simulator.hpp" \
    "$(pwd)/Integrator.cpp" \
    "$(pwd)/Integrator.hpp" \
    "$(pwd)/main.cpp" \
    --output-file "$REPORT_DIR/coverage.info" \
    --ignore-errors unused \
    --rc branch_coverage=1

echo "===== GENERATING HTML REPORT ====="

genhtml \
    "$REPORT_DIR/coverage.info" \
    --branch-coverage \
    --output-directory "$REPORT_DIR/lcov_report" \
    2>&1 | tee "$REPORT_DIR/lcov_summary.txt"

echo "===== FINAL COVERAGE SUMMARY ====="

cat "$REPORT_DIR/coverage_summary.txt"

echo "===== COVERAGE COMPLETE ====="
