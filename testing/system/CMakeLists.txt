# Project: Physics Simulator
# Course: SENG 4110 - Software Testing
# Author: Ananya
#
# Description:
# Registers end-to-end system test cases.

function(add_system_case id expected_exit expected_output)
    add_test(
        NAME SystemTesting.${id}
        COMMAND ${CMAKE_COMMAND}
            "-DSIMULATOR=$<TARGET_FILE:simulator>"
            "-DINPUT_FILE=${CMAKE_CURRENT_SOURCE_DIR}/inputs/${id}.txt"
            "-DEXPECTED_EXIT=${expected_exit}"
            "-DEXPECTED_OUTPUT=${expected_output}"
            -P "${CMAKE_CURRENT_SOURCE_DIR}/system_test.cmake"
    )

    set_tests_properties(
        SystemTesting.${id}
        PROPERTIES
            LABELS "system"
            TIMEOUT 10
    )
endfunction()

# UC01: Acceleration.
add_system_case(ST01 0
    "Acceleration: -9.810000")

add_system_case(ST02 0
    "Acceleration: 0.190000")

# UC02: Aerodynamic drag.
add_system_case(ST03 0
    "Drag: -1.570796")

add_system_case(ST04 0
    "Drag: 1.570796")

# UC03: Landing simulation.
add_system_case(ST05 0
    "Time: 0.000000\nVelocity: 0.000000\nPosition: 0.000000\nSteps: 0")

add_system_case(ST06 0
    "Time: 1.427843\nVelocity: -14.007141\nPosition: 0.000000\nSteps: 143")

add_system_case(ST07 0
    "Time: 2.038736\nVelocity: -10.000000\nPosition: 0.000000\nSteps: 204")

# UC04: Integrated motion.
add_system_case(ST08 0
    "Position: 9.950950\nVelocity: -0.981000\nAcceleration: -9.810000\nDrag: 0.000000")

add_system_case(ST09 0
    "Position: 10.000000\nVelocity: 0.000000\nAcceleration: 0.000000\nDrag: 0.000000")

# EUC01: Error handling and invalid requests.
add_system_case(ST10 1
    "Error: Invalid external force")

add_system_case(ST11 1
    "Error: Invalid height")

add_system_case(ST12 1
    "Error: Invalid numeric input")

add_system_case(ST13 1
    "Error: Incorrect number of arguments")

add_system_case(ST14 1
    "Error: Unknown command")

add_system_case(ST15 1
    "Error: Invalid drag force")

# UC05: Help instructions.
add_system_case(ST16 0
    "Physics Simulator\nCommands:\nacceleration mass force drag\ndrag mass radius coefficient density velocity\nlanding height velocity\nmotion mass radius position velocity force coefficient density dt\nintegrate method velocity acceleration quadratic duration\nhelp")
