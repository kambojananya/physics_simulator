#!/usr/bin/env bash

# Project: Physics Simulator
# Course: SENG 4110 - Software Testing
# Description: Build and package the simulator.

set -euo pipefail

cd "$(dirname "$0")/.."

BUILD_DIR="build-package"
PACKAGE_DIR="$(pwd)/packaging/dist"
REPORT_DIR="packaging/reports"

mkdir -p "$PACKAGE_DIR"
mkdir -p "$REPORT_DIR"

echo "===== CONFIGURING RELEASE BUILD ====="

cmake -S . -B "$BUILD_DIR" \
    -DCMAKE_BUILD_TYPE=Release \
    -DENABLE_COVERAGE=OFF

echo "===== COMPILING ====="

cmake --build "$BUILD_DIR" -j

echo "===== REGRESSION TESTING ====="

ctest --test-dir "$BUILD_DIR" \
    --no-tests=error \
    --output-on-failure \
    2>&1 | tee "$REPORT_DIR/regression_results.txt"

echo "===== GENERATING DEBIAN PACKAGE ====="

cpack \
    --config "$BUILD_DIR/CPackConfig.cmake" \
    -G DEB \
    -B "$PACKAGE_DIR" \
    2>&1 | tee "$REPORT_DIR/deb_build_results.txt"

echo "===== GENERATING TAR.GZ PACKAGE ====="

cpack \
    --config "$BUILD_DIR/CPackConfig.cmake" \
    -G TGZ \
    -B "$PACKAGE_DIR" \
    2>&1 | tee "$REPORT_DIR/tgz_build_results.txt"

echo "===== PACKAGE CONTENTS ====="

find "$PACKAGE_DIR" -maxdepth 1 -type f | sort

echo "===== PACKAGE GENERATION COMPLETE ====="
