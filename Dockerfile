# Project: Physics Simulator
# Course: SENG 4110 - Software Testing
# Description: Docker development environment for building,
# testing, analyzing and documenting the C++ simulator.

FROM ubuntu:24.04

ENV DEBIAN_FRONTEND=noninteractive

RUN apt-get update && apt-get install -y \
    build-essential \
    cmake \
    make \
    git \
    libgtest-dev \
    clang \
    clang-format \
    clang-tidy \
    cpplint \
    doxygen \
    graphviz \
    lcov \
    gcovr \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /project

CMD ["/bin/bash"]

# Debian packaging dependencies.
RUN apt-get update && \
    apt-get install -y --no-install-recommends \
        file \
        dpkg-dev && \
    rm -rf /var/lib/apt/lists/*
