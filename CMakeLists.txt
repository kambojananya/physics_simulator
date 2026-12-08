# Project: Physics Simulator
# Course: SENG 4110 - Software Testing
# Author: Ananya
# Description: Configures the simulator library,
# executable and automated Google Test suites.

cmake_minimum_required(VERSION 3.16)

project(PhysicsSimulator
    VERSION 1.0.0
    LANGUAGES CXX
)

# Configure C++ standard.
set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
set(CMAKE_CXX_EXTENSIONS OFF)


# Optional code coverage instrumentation.
option(ENABLE_COVERAGE "Enable code coverage" OFF)

if(ENABLE_COVERAGE)
    if(CMAKE_CXX_COMPILER_ID STREQUAL "GNU")
        message(STATUS "Code coverage enabled")

        add_compile_options(
            --coverage
            -O0
            -g
        )

        add_link_options(--coverage)
    else()
        message(FATAL_ERROR
            "Coverage configuration requires GCC")
    endif()
endif()

# Create the simulator library.
add_library(PhysicsSimulatorCore
    Simulator.cpp
    Integrator.cpp
)

target_include_directories(PhysicsSimulatorCore
    PUBLIC ${CMAKE_CURRENT_SOURCE_DIR}
)

target_compile_options(PhysicsSimulatorCore PRIVATE
    -Wall
    -Wextra
    -Wpedantic
)

# Create the simulator executable.
add_executable(simulator
    main.cpp
)

target_link_libraries(simulator PRIVATE
    PhysicsSimulatorCore
)

# Configure Google Test.
enable_testing()

find_package(GTest REQUIRED)

add_executable(simulator_test
    test.cpp
)

target_link_libraries(simulator_test PRIVATE
    PhysicsSimulatorCore
    GTest::gtest_main
)

include(GoogleTest)

gtest_discover_tests(simulator_test)

# Black-box testing suites.
add_subdirectory(testing/black_box)

# White-box testing suites.
add_subdirectory(testing/white_box)

# Integration testing suites.
add_subdirectory(testing/integration)

# System testing suites.
add_subdirectory(testing/system)

# Object-oriented testing suites.
add_subdirectory(testing/oop)

# Coverage improvement tests.
add_subdirectory(testing/coverage)

# Software packaging and distribution.
include(packaging/CPackConfig.cmake)
