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

# Strong Robust Equivalence Class Testing.
add_executable(equivalence_class_test
    equivalence_class.cpp
)

# Link simulator library and Google Test.
target_link_libraries(equivalence_class_test PRIVATE
    PhysicsSimulatorCore
    GTest::gtest_main
)

# Define external test data directory.
target_compile_definitions(equivalence_class_test PRIVATE
    TEST_DATA_DIR="${CMAKE_CURRENT_SOURCE_DIR}/test_data"
)

# Enable compiler warnings.
target_compile_options(equivalence_class_test PRIVATE
    -Wall
    -Wextra
    -Wpedantic
)

# Register individual ECT cases with CTest.
gtest_discover_tests(equivalence_class_test
    PROPERTIES LABELS "ect"
)

# Reduced Decision Table-Based Testing.
add_executable(decision_table_test
    decision_table.cpp
)

# Link simulator library and Google Test.
target_link_libraries(decision_table_test PRIVATE
    PhysicsSimulatorCore
    GTest::gtest_main
)

# Define external test data directory.
target_compile_definitions(decision_table_test PRIVATE
    TEST_DATA_DIR="${CMAKE_CURRENT_SOURCE_DIR}/test_data"
)

# Enable compiler warnings.
target_compile_options(decision_table_test PRIVATE
    -Wall
    -Wextra
    -Wpedantic
)

# Register individual decision table tests.
gtest_discover_tests(decision_table_test
    PROPERTIES LABELS "decision-table"
)

# Special Case Testing.
add_executable(special_cases_test
    special_cases.cpp
)

# Link simulator library and Google Test.
target_link_libraries(special_cases_test PRIVATE
    PhysicsSimulatorCore
    GTest::gtest_main
)

# Enable compiler warnings.
target_compile_options(special_cases_test PRIVATE
    -Wall
    -Wextra
    -Wpedantic
)

# Register individual special case tests.
gtest_discover_tests(special_cases_test
    PROPERTIES LABELS "special"
)
