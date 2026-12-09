# Physics Simulator
# SENG 4110 - Software Testing
# Author: Ananya Kamboj

.RECIPEPREFIX := >
.DEFAULT_GOAL := help

.PHONY: help configure build test coverage lint docs dependencies package clean

help:
>@echo "Physics Simulator - Available targets"
>@echo "make build         Build application and tests"
>@echo "make test          Execute regression tests"
>@echo "make coverage      Generate coverage reports"
>@echo "make lint          Execute quality checks"
>@echo "make docs          Generate documentation"
>@echo "make dependencies  Verify dependencies"
>@echo "make package       Build distribution packages"
>@echo "make clean         Remove build directories"

configure:
>cmake -S . -B build -DENABLE_COVERAGE=OFF

build: configure
>cmake --build build -j2

test: build
>ctest --test-dir build --no-tests=error --output-on-failure

coverage:
>bash testing/coverage/run_coverage.sh

lint:
>bash testing/lint/run_lint.sh

docs:
>bash docs/generate_docs.sh

dependencies:
>bash testing/dependency/check_dependencies.sh

package:
>bash packaging/build_package.sh

clean:
>rm -rf build build-coverage build-dependency build-package
