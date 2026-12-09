#!/usr/bin/env bash

# Project: Physics Simulator
# Course: SENG 4110 - Software Testing
# Author: Ananya
# Description: Generate project documentation and diagrams.

set -euo pipefail

cd "$(dirname "$0")/.."

mkdir -p docs/generated
mkdir -p docs/reports
mkdir -p docs/images

echo "===== GENERATING PROJECT DIAGRAMS ====="

shopt -s nullglob

diagrams=(docs/images/*.dot)

if [ "${#diagrams[@]}" -eq 0 ]; then
    echo "ERROR: No Graphviz diagram sources found."
    exit 1
fi

for source in "${diagrams[@]}"; do
    base="${source%.dot}"

    echo "Generating: $base"

    dot -Tpng "$source" -o "${base}.png"
    dot -Tsvg "$source" -o "${base}.svg"

    test -s "${base}.png"
    test -s "${base}.svg"
done

echo "PASS: All ${#diagrams[@]} diagrams generated."

echo "===== GENERATING DOXYGEN DOCUMENTATION ====="

: > docs/reports/doxygen_warnings.txt

doxygen docs/Doxyfile \
    2>&1 | tee docs/reports/doxygen_results.txt

echo "===== VERIFYING DOCUMENTATION ====="

test -s docs/generated/html/index.html

echo "PASS: Documentation website generated."

echo "===== DOCUMENTATION WARNINGS ====="

if [ -s docs/reports/doxygen_warnings.txt ]; then
    cat docs/reports/doxygen_warnings.txt
    echo "FAIL: Doxygen warnings detected."
    exit 1
else
    echo "PASS: No Doxygen warnings."
fi

echo "===== GENERATED FILE COUNTS ====="

echo "HTML files:"
find docs/generated/html -name '*.html' | wc -l

echo "SVG diagrams:"
find docs/images -maxdepth 1 -name '*.svg' | wc -l

echo "PNG diagrams:"
find docs/images -maxdepth 1 -name '*.png' | wc -l

echo "===== DOCUMENTATION GENERATION COMPLETE ====="
