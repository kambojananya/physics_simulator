#!/usr/bin/env bash

# Project: Physics Simulator
# Course: SENG 4110 - Software Testing
# Description: Verify software package installation.

set -euo pipefail

cd "$(dirname "$0")/.."

DEB=$(find packaging/dist -maxdepth 1 -name "*.deb" -print -quit)
TGZ=$(find packaging/dist -maxdepth 1 -name "*.tar.gz" -print -quit)

test -n "$DEB"
test -n "$TGZ"

echo "===== PK01: INSTALLATION ====="

dpkg --path-include="/usr/share/doc/physics-simulator/*" -i "$DEB"

test -x /usr/bin/simulator

echo "PASS: PK01"

echo "===== PK02: HELP COMMAND ====="

simulator help | grep -F "Physics Simulator"

echo "PASS: PK02"

echo "===== PK03: ACCELERATION ====="

test "$(simulator acceleration 10 100 0)" \
    = "Acceleration: 0.190000"

echo "PASS: PK03"

echo "===== PK04: NUMERICAL INTEGRATION ====="

test "$(simulator integrate simpson 0 0 1 2)" \
    = "Displacement: 2.666667"

echo "PASS: PK04"

echo "===== PK05: INVALID INPUT ====="

status=0

output=$(simulator acceleration 1 100 0 2>&1) || status=$?

test "$status" -eq 1
[[ "$output" == Error:* ]]

echo "PASS: PK05"

echo "===== PK06: DOCUMENTATION ====="

for file in README.md TESTING.md use_cases.md traceability_matrix.md
do
    if [ -f "/usr/share/doc/physics-simulator/$file" ]; then
        echo "FOUND: $file"
    else
        echo "MISSING: $file"
        exit 1
    fi
done

echo "PASS: PK06"

echo "===== PK07: UNINSTALLATION ====="

dpkg -r physics-simulator

test ! -e /usr/bin/simulator

echo "PASS: PK07"

echo "===== PK08: ARCHIVE EXTRACTION ====="

TEMP_DIR=$(mktemp -d)

trap 'rm -rf "$TEMP_DIR"' EXIT

tar -xzf "$TGZ" -C "$TEMP_DIR"

EXECUTABLE=$(find "$TEMP_DIR" -type f -name simulator -print -quit)

test -n "$EXECUTABLE"
test -x "$EXECUTABLE"

echo "PASS: PK08"

echo "===== PK09: ARCHIVE EXECUTION ====="

test "$("$EXECUTABLE" integrate midpoint 0 0 1 2)" \
    = "Displacement: 2.000000"

echo "PASS: PK09"

echo "===== PK10: CHECKSUM VERIFICATION ====="

(
    cd packaging/dist

    shopt -s nullglob
    checksums=(*.sha256)

    test "${#checksums[@]}" -ge 2

    for checksum in "${checksums[@]}"; do
        sha256sum -c "$checksum"
    done
)

echo "PASS: PK10"

echo "========================================"
echo "10/10 PACKAGE VERIFICATION TESTS PASSED"
echo "========================================"
