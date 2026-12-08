# Project: Physics Simulator
# Course: SENG 4110 - Software Testing
# Description: Software distribution configuration.

# Install the executable.
install(
    TARGETS simulator
    RUNTIME DESTINATION bin
)

# Install project documentation.
install(
    FILES
        "${CMAKE_SOURCE_DIR}/README.md"
        "${CMAKE_SOURCE_DIR}/TESTING.md"
        "${CMAKE_SOURCE_DIR}/docs/use_cases.md"
        "${CMAKE_SOURCE_DIR}/docs/traceability_matrix.md"
    DESTINATION share/doc/physics-simulator
)

# Install architecture diagrams.
install(
    FILES
        "${CMAKE_SOURCE_DIR}/docs/images/class_diagram.png"
        "${CMAKE_SOURCE_DIR}/docs/images/testing_architecture.png"
        "${CMAKE_SOURCE_DIR}/docs/images/use_case_diagram.png"
    DESTINATION share/doc/physics-simulator/images
)

# General package metadata.
set(CPACK_PACKAGE_NAME "physics-simulator")
set(CPACK_PACKAGE_VERSION "1.0.0")
set(CPACK_PACKAGE_VENDOR "SENG 4110 Student Project")
set(CPACK_PACKAGE_CONTACT "Ananya")
set(CPACK_PACKAGE_DESCRIPTION_SUMMARY
    "C++ Physics Simulator and Software Testing Project"
)

set(CPACK_PACKAGE_DESCRIPTION
    "Physics simulator supporting acceleration, aerodynamic drag, landing simulation, motion calculations and numerical integration."
)

set(CPACK_PACKAGE_FILE_NAME
    "${CPACK_PACKAGE_NAME}-${CPACK_PACKAGE_VERSION}-${CMAKE_SYSTEM_PROCESSOR}"
)

# Package formats.
set(CPACK_GENERATOR "DEB;TGZ")

# Debian package metadata.
set(CPACK_DEBIAN_PACKAGE_MAINTAINER "Ananya")
set(CPACK_DEBIAN_PACKAGE_SECTION "science")
set(CPACK_DEBIAN_PACKAGE_PRIORITY "optional")

# Automatically determine shared library dependencies.
set(CPACK_DEBIAN_PACKAGE_SHLIBDEPS ON)

set(CPACK_DEBIAN_FILE_NAME DEB-DEFAULT)

# Generate integrity checksums.
set(CPACK_PACKAGE_CHECKSUM SHA256)


# Explicit Linux package installation prefix.
set(CPACK_PACKAGING_INSTALL_PREFIX "/usr")
set(CPACK_DEBIAN_PACKAGE_CONTROL_STRICT_PERMISSION TRUE)

include(CPack)
