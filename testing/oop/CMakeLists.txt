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

# Object-oriented integration testing.
add_executable(oop_integration_test
    integration/test.cpp
)

target_link_libraries(oop_integration_test PRIVATE
    PhysicsSimulatorCore
    GTest::gtest_main
)

target_compile_options(oop_integration_test PRIVATE
    -Wall
    -Wextra
    -Wpedantic
)

gtest_discover_tests(oop_integration_test
    PROPERTIES
        LABELS "oop-integration"
        TIMEOUT 10
)

# Object-oriented end-to-end system testing.
function(add_oop_system_case id expected_exit expected_output)
    add_test(
        NAME OOPSystemTesting.${id}
        COMMAND ${CMAKE_COMMAND}
            "-DSIMULATOR=$<TARGET_FILE:simulator>"
            "-DINPUT_FILE=${CMAKE_CURRENT_SOURCE_DIR}/system/inputs/${id}.txt"
            "-DEXPECTED_EXIT=${expected_exit}"
            "-DEXPECTED_OUTPUT=${expected_output}"
            -P "${CMAKE_CURRENT_SOURCE_DIR}/../system/system_test.cmake"
    )

    set_tests_properties(
        OOPSystemTesting.${id}
        PROPERTIES
            LABELS "oop-system"
            TIMEOUT 10
    )
endfunction()

add_oop_system_case(OS01 0
    "Displacement: 2.000000")

add_oop_system_case(OS02 0
    "Displacement: 4.000000")

add_oop_system_case(OS03 0
    "Displacement: 2.666667")

add_oop_system_case(OS04 1
    "Error: Unknown integration method")

add_oop_system_case(OS05 1
    "Error: Invalid integration duration")

add_oop_system_case(OS06 1
    "Error: Incorrect number of arguments")
