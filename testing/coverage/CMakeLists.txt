# Project: Physics Simulator
# Course: SENG 4110 - Software Testing
# Author: Ananya
# Description: Coverage improvement testing.

include(GoogleTest)

# Coverage improvement unit tests.
add_executable(coverage_testing_test
    coverage_testing.cpp
)

target_link_libraries(coverage_testing_test PRIVATE
    PhysicsSimulatorCore
    GTest::gtest_main
)

target_compile_options(coverage_testing_test PRIVATE
    -Wall
    -Wextra
    -Wpedantic
)

gtest_discover_tests(coverage_testing_test
    PROPERTIES
        LABELS "coverage"
        TIMEOUT 10
)

# Coverage improvement system tests.
function(add_coverage_system_case id expected_exit expected_output)
    add_test(
        NAME CoverageSystemTesting.${id}
        COMMAND ${CMAKE_COMMAND}
            "-DSIMULATOR=$<TARGET_FILE:simulator>"
            "-DINPUT_FILE=${CMAKE_CURRENT_SOURCE_DIR}/inputs/${id}.txt"
            "-DEXPECTED_EXIT=${expected_exit}"
            "-DEXPECTED_OUTPUT=${expected_output}"
            -P "${CMAKE_CURRENT_SOURCE_DIR}/../system/system_test.cmake"
    )

    set_tests_properties(
        CoverageSystemTesting.${id}
        PROPERTIES
            LABELS "coverage"
            TIMEOUT 10
    )
endfunction()

add_coverage_system_case(CV12 1
    "Error: Invalid numeric input")

add_coverage_system_case(CV13 1
    "Error: Invalid numeric input")

add_coverage_system_case(CV14 0
    "Physics Simulator\nCommands:\nacceleration mass force drag\ndrag mass radius coefficient density velocity\nlanding height velocity\nmotion mass radius position velocity force coefficient density dt\nintegrate method velocity acceleration quadratic duration\nhelp")
