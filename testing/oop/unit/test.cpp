/**
 * @file test.cpp
 * @brief Object-oriented unit testing.
 * @author Ananya
 * @date 2026-12-07
 *
 * @details Verifies encapsulation, composition,
 * inheritance and runtime polymorphism.
 *
 * Total test cases: 15.
 */

#include <gtest/gtest.h>

#include <functional>
#include <limits>
#include <memory>
#include <stdexcept>
#include <type_traits>

#include "Integrator.hpp"
#include "Simulator.hpp"

namespace {

/** @brief Reference quadratic function. */
double quadratic(double x) {
    return x * x;
}

/** @brief Numerical comparison tolerance. */
constexpr double TOLERANCE = 1e-9;

}  // namespace

/** @brief OU01: Mass accessor. */
TEST(OOPUnitTesting, OU01_MassEncapsulation) {
    Cannonball ball(10.0, 0.1);

    EXPECT_DOUBLE_EQ(ball.getMass(), 10.0);
}

/** @brief OU02: Radius accessor. */
TEST(OOPUnitTesting, OU02_RadiusEncapsulation) {
    Cannonball ball(10.0, 0.2);

    EXPECT_DOUBLE_EQ(ball.getRadius(), 0.2);
}

/** @brief OU03: Protects mass invariant. */
TEST(OOPUnitTesting, OU03_InvalidMass) {
    EXPECT_THROW(
        Cannonball(0.0, 0.1),
        std::invalid_argument);
}

/** @brief OU04: Protects radius invariant. */
TEST(OOPUnitTesting, OU04_InvalidRadius) {
    EXPECT_THROW(
        Cannonball(10.0, -0.1),
        std::invalid_argument);
}

/** @brief OU05: Simulator contains a Cannonball. */
TEST(OOPUnitTesting, OU05_Composition) {
    Simulator simulator(15.0, 0.2);

    const Cannonball& ball =
        simulator.getCannonball();

    EXPECT_DOUBLE_EQ(ball.getMass(), 15.0);
    EXPECT_DOUBLE_EQ(ball.getRadius(), 0.2);
}

/** @brief OU06: Objects maintain independent state. */
TEST(OOPUnitTesting, OU06_IndependentObjects) {
    Simulator first(10.0, 0.1);
    Simulator second(20.0, 0.2);

    EXPECT_DOUBLE_EQ(
        first.getCannonball().getMass(), 10.0);

    EXPECT_DOUBLE_EQ(
        second.getCannonball().getMass(), 20.0);

    EXPECT_NE(
        &first.getCannonball(),
        &second.getCannonball());
}

/** @brief OU07: Midpoint inheritance relationship. */
TEST(OOPUnitTesting, OU07_MidpointInheritance) {
    EXPECT_TRUE((std::is_base_of_v<
        Integrator, MidpointIntegrator>));
}

/** @brief OU08: Trapezoid inheritance relationship. */
TEST(OOPUnitTesting, OU08_TrapezoidInheritance) {
    EXPECT_TRUE((std::is_base_of_v<
        Integrator, TrapezoidIntegrator>));
}

/** @brief OU09: Simpson inheritance relationship. */
TEST(OOPUnitTesting, OU09_SimpsonInheritance) {
    EXPECT_TRUE((std::is_base_of_v<
        Integrator, SimpsonIntegrator>));
}

/** @brief OU10: Midpoint virtual dispatch. */
TEST(OOPUnitTesting, OU10_MidpointPolymorphism) {
    MidpointIntegrator midpoint;
    const Integrator& integrator = midpoint;

    EXPECT_NEAR(
        integrator.integrate(quadratic, 0.0, 2.0),
        2.0,
        TOLERANCE);
}

/** @brief OU11: Trapezoid virtual dispatch. */
TEST(OOPUnitTesting, OU11_TrapezoidPolymorphism) {
    TrapezoidIntegrator trapezoid;
    const Integrator& integrator = trapezoid;

    EXPECT_NEAR(
        integrator.integrate(quadratic, 0.0, 2.0),
        4.0,
        TOLERANCE);
}

/** @brief OU12: Simpson virtual dispatch. */
TEST(OOPUnitTesting, OU12_SimpsonPolymorphism) {
    SimpsonIntegrator simpson;
    const Integrator& integrator = simpson;

    EXPECT_NEAR(
        integrator.integrate(quadratic, 0.0, 2.0),
        8.0 / 3.0,
        TOLERANCE);
}

/** @brief OU13: Rejects invalid integration limits. */
TEST(OOPUnitTesting, OU13_InvalidLimits) {
    SimpsonIntegrator integrator;

    const double infinity =
        std::numeric_limits<double>::infinity();

    EXPECT_THROW(
        integrator.integrate(
            quadratic, 0.0, infinity),
        std::invalid_argument);
}

/** @brief OU14: Rejects an empty callable function. */
TEST(OOPUnitTesting, OU14_InvalidFunction) {
    MidpointIntegrator integrator;
    std::function<double(double)> empty;

    EXPECT_THROW(
        integrator.integrate(empty, 0.0, 2.0),
        std::invalid_argument);
}

/** @brief OU15: Runtime selection of algorithms. */
TEST(OOPUnitTesting, OU15_RuntimeSelection) {
    std::unique_ptr<Integrator> integrator =
        std::make_unique<MidpointIntegrator>();

    EXPECT_NEAR(
        integrator->integrate(quadratic, 0.0, 2.0),
        2.0,
        TOLERANCE);

    integrator =
        std::make_unique<TrapezoidIntegrator>();

    EXPECT_NEAR(
        integrator->integrate(quadratic, 0.0, 2.0),
        4.0,
        TOLERANCE);

    integrator =
        std::make_unique<SimpsonIntegrator>();

    EXPECT_NEAR(
        integrator->integrate(quadratic, 0.0, 2.0),
        8.0 / 3.0,
        TOLERANCE);

    EXPECT_TRUE(
        std::has_virtual_destructor_v<Integrator>);
}
