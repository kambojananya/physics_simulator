#!/usr/bin/env bash

# Project: Physics Simulator
# Course: SENG 4110 - Software Testing
# Author: Ananya
# Description: Automated code quality verification.

set -euo pipefail

cd "$(dirname "$0")/../.."

REPORT_DIR="testing/lint"

mkdir -p "$REPORT_DIR"

echo "===== CPPLINT ====="

git ls-files -z -- "*.cpp" "*.hpp" "*.h" |
    xargs -0 -r cpplint \
    2>&1 | tee "$REPORT_DIR/cpplint_final.txt"

echo "===== CLANG-FORMAT ====="

git ls-files -z -- "*.cpp" "*.hpp" "*.h" |
    xargs -0 -r clang-format --dry-run --Werror \
    2>&1 | tee "$REPORT_DIR/clang_format_results.txt"

echo "PASS: Formatting verification completed." |
    tee -a "$REPORT_DIR/clang_format_results.txt"

echo "===== COMPILATION DATABASE ====="

cmake -S . -B build \
    -DCMAKE_EXPORT_COMPILE_COMMANDS=ON \
    -DENABLE_COVERAGE=OFF

cmake --build build -j

echo "===== CLANG-TIDY ====="

clang-tidy \
    -p build \
    --warnings-as-errors='*' \
    Simulator.cpp \
    Integrator.cpp \
    main.cpp \
    2>&1 | tee "$REPORT_DIR/clang_tidy_final.txt"

echo "===== REGRESSION TESTING ====="

ctest --test-dir build \
    --no-tests=error \
    --output-on-failure \
    2>&1 | tee "$REPORT_DIR/regression_results.txt"

echo "===== ALL QUALITY CHECKS PASSED ====="
