# Software Packaging and Distribution

## Objective

Distribute the Physics Simulator as an installable
application and verify the generated packages.

## Packaging Tools

| Tool | Purpose |
|---|---|
| CMake | Release build configuration |
| CPack | Software package generation |
| dpkg | Debian package installation and removal |
| dpkg-deb | Package inspection |
| SHA256 | Package integrity verification |
| Docker | Isolated installation testing |

## Distribution Formats

| Format | Purpose |
|---|---|
| DEB | Installation on compatible Debian-based systems |
| TAR.GZ | Compressed Linux application distribution |

## Package Version

Version: 1.0.0

## Packaging Process

1. Configure a release build.
2. Compile the application.
3. Execute all 167 automated regression tests.
4. Generate the Debian package.
5. Generate the compressed archive.
6. Generate integrity checksums.
7. Inspect package metadata and contents.
8. Execute installation and distribution tests.

## Package Verification

| ID | Test Objective | Expected Result |
|---|---|---|
| PK01 | Debian installation | Successful installation |
| PK02 | Installed help command | Correct help output |
| PK03 | Acceleration calculation | Correct result |
| PK04 | Numerical integration | Correct displacement |
| PK05 | Invalid input | Error and exit status 1 |
| PK06 | Installed documentation | Required files exist |
| PK07 | Package removal | Successful removal |
| PK08 | Archive extraction | Successful extraction |
| PK09 | Extracted application | Correct result |
| PK10 | Integrity verification | Valid checksums |

## Installation Testing

Installation and removal are performed inside
a disposable Docker container.

The package verification suite is separate
from the CTest regression suite.

## Build Instructions

    docker run --rm \
        --user "$(id -u):$(id -g)" \
        -v "$(pwd):/project" \
        seng4110:projectf \
        bash packaging/build_package.sh

## Installation Instructions

On a compatible Ubuntu or Debian environment:

    sudo apt install ./physics-simulator_1.0.0_amd64.deb

Run the application:

    simulator help

Uninstall:

    sudo apt remove physics-simulator

## Limitations

The generated binaries depend on the target
processor architecture and compatible Linux
runtime libraries.

The compressed archive is not a universally
portable executable.

Installation verification is performed in the
project Docker environment.

## Evidence

- [Package Configuration](CPackConfig.cmake)
- [Build Script](build_package.sh)
- [Package Testing Script](test_package.sh)
- [Regression Results](reports/regression_results.txt)
- [DEB Build Results](reports/deb_build_results.txt)
- [Archive Build Results](reports/tgz_build_results.txt)
- [Package Inspection](reports/package_inspection.txt)
- [Installation Results](reports/installation_results.txt)
