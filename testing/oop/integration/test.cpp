/**
 * @file test.cpp
 * @brief Object-oriented integration testing.
 * @author Ananya
 * @date 2026-12-07
 *
 * @details Tests interaction between Simulator,
 * Cannonball and the numerical integration hierarchy.
 *
 * Total test cases: 8.
 */

#include <gtest/gtest.h>

#include <functional>
#include <memory>
#include <stdexcept>

#include "Integrator.hpp"
#include "Simulator.hpp"

namespace {

/** @brief Numerical comparison tolerance. */
constexpr double TOLERANCE = 1e-8;

/**
 * @brief Test double verifying virtual method dispatch.
 */
class RecordingIntegrator : public Integrator {
 public:
    mutable bool called = false;

    double integrate(
        const std::function<double(double)>& function,
        double a,
        double b) const override {

        called = true;

        return (b - a) * function((a + b) / 2.0);
    }
};

}  // namespace

/** @brief OI01: Simulator and Midpoint integration. */
TEST(OOPIntegrationTesting, OI01_Midpoint) {
    MidpointIntegrator method;

    EXPECT_NEAR(
        Simulator::integrateVelocity(
            method, 0.0, 0.0, 1.0, 2.0),
        2.0,
        TOLERANCE);
}

/** @brief OI02: Simulator and Trapezoid integration. */
TEST(OOPIntegrationTesting, OI02_Trapezoid) {
    TrapezoidIntegrator method;

    EXPECT_NEAR(
        Simulator::integrateVelocity(
            method, 0.0, 0.0, 1.0, 2.0),
        4.0,
        TOLERANCE);
}

/** @brief OI03: Simulator and Simpson integration. */
TEST(OOPIntegrationTesting, OI03_Simpson) {
    SimpsonIntegrator method;

    EXPECT_NEAR(
        Simulator::integrateVelocity(
            method, 0.0, 0.0, 1.0, 2.0),
        8.0 / 3.0,
        TOLERANCE);
}

/** @brief OI04: Runtime replacement of integrators. */
TEST(OOPIntegrationTesting, OI04_RuntimeSelection) {
    std::unique_ptr<Integrator> method =
        std::make_unique<MidpointIntegrator>();

    EXPECT_NEAR(
        Simulator::integrateVelocity(
            *method, 2.0, 3.0, 1.0, 2.0),
        12.0,
        TOLERANCE);

    method = std::make_unique<TrapezoidIntegrator>();

    EXPECT_NEAR(
        Simulator::integrateVelocity(
            *method, 2.0, 3.0, 1.0, 2.0),
        14.0,
        TOLERANCE);

    method = std::make_unique<SimpsonIntegrator>();

    EXPECT_NEAR(
        Simulator::integrateVelocity(
            *method, 2.0, 3.0, 1.0, 2.0),
        38.0 / 3.0,
        TOLERANCE);
}

/**
 * @brief OI05: Integrates object composition,
 * motion calculations and numerical integration.
 */
TEST(OOPIntegrationTesting, OI05_PhysicsIntegration) {
    Simulator simulator(10.0, 0.1);
    SimpsonIntegrator method;

    const auto motion =
        simulator.calculateMotionStep(
            10.0, 10.0, 0.0,
            0.0, 1.225, 0.1);

    const double displacement =
        Simulator::integrateVelocity(
            method,
            10.0,
            motion.acceleration,
            0.0,
            0.1);

    EXPECT_DOUBLE_EQ(
        simulator.getCannonball().getMass(),
        10.0);

    EXPECT_NEAR(
        displacement,
        0.95095,
        TOLERANCE);

    EXPECT_NEAR(
        10.0 + displacement,
        motion.position,
        TOLERANCE);
}

/**
 * @brief OI06: All numerical methods agree
 * for constant velocity.
 */
TEST(OOPIntegrationTesting, OI06_ConstantVelocity) {
    MidpointIntegrator midpoint;
    TrapezoidIntegrator trapezoid;
    SimpsonIntegrator simpson;

    const Integrator* methods[] = {
        &midpoint, &trapezoid, &simpson
    };

    for (const auto* method : methods) {
        EXPECT_NEAR(
            Simulator::integrateVelocity(
                *method, 5.0, 0.0, 0.0, 4.0),
            20.0,
            TOLERANCE);
    }
}

/** @brief OI07: Rejects invalid integration duration. */
TEST(OOPIntegrationTesting, OI07_InvalidDuration) {
    SimpsonIntegrator method;

    EXPECT_THROW(
        Simulator::integrateVelocity(
            method, 10.0, 0.0, 0.0, -1.0),
        std::invalid_argument);
}

/**
 * @brief OI08: Verifies virtual dispatch using
 * an additional test implementation.
 */
TEST(OOPIntegrationTesting, OI08_VirtualDispatch) {
    RecordingIntegrator method;

    EXPECT_NEAR(
        Simulator::integrateVelocity(
            method, 5.0, 0.0, 0.0, 2.0),
        10.0,
        TOLERANCE);

    EXPECT_TRUE(method.called);
}
