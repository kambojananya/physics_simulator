# Project: Physics Simulator
# Course: SENG 4110 - Software Testing
# Author: Ananya
# Description: Object-oriented testing configuration.

include(GoogleTest)

# Object-oriented unit testing.
add_executable(oop_unit_test
    unit/test.cpp
)

target_link_libraries(oop_unit_test PRIVATE
    PhysicsSimulatorCore
    GTest::gtest_main
)

target_compile_options(oop_unit_test PRIVATE
    -Wall
    -Wextra
    -Wpedantic
)

gtest_discover_tests(oop_unit_test
    PROPERTIES
        LABELS "oop-unit"
        TIMEOUT 10
)
