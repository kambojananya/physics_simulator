#!/usr/bin/env bash

# Project: Physics Simulator
# Course: SENG 4110 - Software Testing
# Author: Ananya
# Description: Generate project documentation and UML diagrams.

set -euo pipefail

cd "$(dirname "$0")/.."

mkdir -p docs/generated
mkdir -p docs/reports
mkdir -p docs/images

echo "===== GENERATING CLASS DIAGRAM ====="

dot -Tsvg docs/images/class_diagram.dot \
    -o docs/images/class_diagram.svg

dot -Tpng docs/images/class_diagram.dot \
    -o docs/images/class_diagram.png

echo "===== GENERATING TESTING ARCHITECTURE ====="

dot -Tsvg docs/images/testing_architecture.dot \
    -o docs/images/testing_architecture.svg

dot -Tpng docs/images/testing_architecture.dot \
    -o docs/images/testing_architecture.png


echo "===== GENERATING USE CASE DIAGRAM ====="

dot -Tpng docs/images/use_case_diagram.dot \
    -o docs/images/use_case_diagram.png

dot -Tsvg docs/images/use_case_diagram.dot \
    -o docs/images/use_case_diagram.svg

echo "===== GENERATING DOXYGEN DOCUMENTATION ====="

doxygen docs/Doxyfile \
    2>&1 | tee docs/reports/doxygen_results.txt

echo "===== VERIFYING DOCUMENTATION ====="

test -s docs/generated/html/index.html

echo "PASS: Documentation website generated."

echo "===== DOCUMENTATION WARNINGS ====="

if [ -s docs/reports/doxygen_warnings.txt ]; then
    cat docs/reports/doxygen_warnings.txt
else
    echo "No warnings reported in the warning log."
fi

echo "===== HTML FILE COUNT ====="

find docs/generated/html -name '*.html' | wc -l

echo "===== DOCUMENTATION GENERATION COMPLETE ====="
