# Project: Physics Simulator
# Course: SENG 4110 - Software Testing
# Author: Ananya
# Description: Configuration for black-box testing.

include(GoogleTest)

# Robust Boundary Value Testing executable.
add_executable(boundary_value_test
    boundary_value.cpp
)

# Link simulator library and Google Test.
target_link_libraries(boundary_value_test PRIVATE
    PhysicsSimulatorCore
    GTest::gtest_main
)

# Define external test data directory.
target_compile_definitions(boundary_value_test PRIVATE
    TEST_DATA_DIR="${CMAKE_CURRENT_SOURCE_DIR}/test_data"
)

# Enable compiler warnings.
target_compile_options(boundary_value_test PRIVATE
    -Wall
    -Wextra
    -Wpedantic
)

# Register individual tests with CTest.
gtest_discover_tests(boundary_value_test
    PROPERTIES LABELS "bvt"
)
