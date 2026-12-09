#!/usr/bin/env bash

# Project: Physics Simulator
# Course: SENG 4110 - Software Testing
# Author: Ananya
# Description: Verify required project dependencies.

set -euo pipefail

cd "$(dirname "$0")/../.."

FAILED=0

echo "===== OPERATING SYSTEM ====="

cat /etc/os-release

echo "===== REQUIRED TOOLS ====="

TOOLS=(
    gcc
    g++
    cmake
    make
    git
    ctest
    gcov
    gcovr
    lcov
    genhtml
    cpplint
    clang
    clang-format
    clang-tidy
    doxygen
    dot
    cpack
    python3
    file
    dpkg-shlibdeps
)

for tool in "${TOOLS[@]}"; do
    if command -v "$tool" >/dev/null 2>&1; then
        echo "PASS: $tool"
    else
        echo "FAIL: $tool is missing"
        FAILED=1
    fi
done

echo "===== REQUIRED PACKAGES AND VERSIONS ====="

while IFS= read -r package; do
    [ -z "$package" ] && continue

    status=$(dpkg-query -W -f='${Status}' \
        "$package" 2>/dev/null || true)

    if [ "$status" = "install ok installed" ]; then
        version=$(dpkg-query -W -f='${Version}' "$package")
        echo "PASS: $package - $version"
    else
        echo "FAIL: $package is missing"
        FAILED=1
    fi
done < testing/dependency/dependencies.txt

echo "===== GOOGLE TEST VERIFICATION ====="

if dpkg-query -W -f='${Status}' libgtest-dev 2>/dev/null |
    grep -qx "install ok installed"; then
    echo "PASS: Google Test development package installed"
else
    echo "FAIL: Google Test is missing"
    FAILED=1
fi

echo "===== FINAL DEPENDENCY STATUS ====="

if [ "$FAILED" -eq 0 ]; then
    echo "PASS: All required dependencies are available."
else
    echo "FAIL: One or more dependencies are missing."
fi

exit "$FAILED"
