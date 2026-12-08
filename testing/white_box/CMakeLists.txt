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

# Dataflow Testing.
add_executable(dataflow_testing_test
    dataflow_testing.cpp
)

# Link simulator library and Google Test.
target_link_libraries(dataflow_testing_test PRIVATE
    PhysicsSimulatorCore
    GTest::gtest_main
)

# Enable compiler warnings.
target_compile_options(dataflow_testing_test PRIVATE
    -Wall
    -Wextra
    -Wpedantic
)

# Register Dataflow Testing cases.
gtest_discover_tests(dataflow_testing_test
    PROPERTIES
        LABELS "dataflow"
        TIMEOUT 10
)

# Backward Slice Testing.
add_executable(slice_testing_test
    slice_testing.cpp
)

# Link simulator library and Google Test.
target_link_libraries(slice_testing_test PRIVATE
    PhysicsSimulatorCore
    GTest::gtest_main
)

# Enable compiler warnings.
target_compile_options(slice_testing_test PRIVATE
    -Wall
    -Wextra
    -Wpedantic
)

# Register Slice Testing cases.
gtest_discover_tests(slice_testing_test
    PROPERTIES
        LABELS "slice"
        TIMEOUT 10
)
