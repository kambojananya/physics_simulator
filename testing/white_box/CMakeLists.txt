# Project: Physics Simulator
# Course: SENG 4110 - Software Testing
# Author: Ananya
#
# Description:
# Configures white-box testing executables.

include(GoogleTest)

# Basis Path Testing.
add_executable(path_testing_test
    path_testing.cpp
)

target_link_libraries(path_testing_test PRIVATE
    PhysicsSimulatorCore
    GTest::gtest_main
)

target_compile_options(path_testing_test PRIVATE
    -Wall
    -Wextra
    -Wpedantic
)

gtest_discover_tests(path_testing_test
    PROPERTIES
        LABELS "path"
        TIMEOUT 10
)
