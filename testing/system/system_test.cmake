# Project: Physics Simulator
# Course: SENG 4110 - Software Testing
# Author: Ananya
#
# Description:
# Executes the complete simulator application
# and verifies output and exit status.

foreach(variable
        SIMULATOR INPUT_FILE EXPECTED_EXIT EXPECTED_OUTPUT)
    if(NOT DEFINED ${variable})
        message(FATAL_ERROR
            "Missing required variable: ${variable}")
    endif()
endforeach()

# Read command-line arguments from the test data.
file(READ "${INPUT_FILE}" INPUT_TEXT)
string(STRIP "${INPUT_TEXT}" INPUT_TEXT)

separate_arguments(
    ARGUMENTS UNIX_COMMAND "${INPUT_TEXT}"
)

# Execute the real simulator application.
execute_process(
    COMMAND "${SIMULATOR}" ${ARGUMENTS}
    RESULT_VARIABLE ACTUAL_EXIT
    OUTPUT_VARIABLE ACTUAL_OUTPUT
    ERROR_VARIABLE ACTUAL_ERROR
    TIMEOUT 5
)

# Verify process exit status.
if(NOT "${ACTUAL_EXIT}" STREQUAL "${EXPECTED_EXIT}")
    message(FATAL_ERROR
        "Incorrect exit status.\n"
        "Expected: ${EXPECTED_EXIT}\n"
        "Actual: ${ACTUAL_EXIT}\n"
        "Output: ${ACTUAL_OUTPUT}\n"
        "Error: ${ACTUAL_ERROR}")
endif()

string(STRIP "${ACTUAL_OUTPUT}" ACTUAL_OUTPUT)
string(STRIP "${ACTUAL_ERROR}" ACTUAL_ERROR)

# Select the expected output stream.
if("${EXPECTED_EXIT}" STREQUAL "0")
    set(RESULT_TEXT "${ACTUAL_OUTPUT}")

    if(NOT "${ACTUAL_ERROR}" STREQUAL "")
        message(FATAL_ERROR "Unexpected error output")
    endif()
else()
    set(RESULT_TEXT "${ACTUAL_ERROR}")

    if(NOT "${ACTUAL_OUTPUT}" STREQUAL "")
        message(FATAL_ERROR "Unexpected standard output")
    endif()
endif()

# Verify complete output.
if(NOT "${RESULT_TEXT}" STREQUAL "${EXPECTED_OUTPUT}")
    message(FATAL_ERROR
        "Output mismatch.\n"
        "Expected:\n${EXPECTED_OUTPUT}\n"
        "Actual:\n${RESULT_TEXT}")
endif()

message(STATUS "Input: ${INPUT_TEXT}")
message(STATUS "Exit code: ${ACTUAL_EXIT}")
message(STATUS "Output:\n${RESULT_TEXT}")
message(STATUS "System test PASSED")
