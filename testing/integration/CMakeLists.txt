# Project: Physics Simulator
# Course: SENG 4110 - Software Testing
# Author: Ananya
#
# Description:
# Configures bottom-up integration testing.

include(GoogleTest)

# Integration testing executable.
add_executable(integration_testing_test
    integration_testing.cpp
)

# Link simulator library and Google Test.
target_link_libraries(integration_testing_test PRIVATE
    PhysicsSimulatorCore
    GTest::gtest_main
)

# Enable compiler warnings.
target_compile_options(integration_testing_test PRIVATE
    -Wall
    -Wextra
    -Wpedantic
)

# Register individual integration test cases.
gtest_discover_tests(integration_testing_test
    PROPERTIES
        LABELS "integration"
        TIMEOUT 10
)
