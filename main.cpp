/**
 * @file main.cpp
 * @brief Entry point for the physics simulator.
 * @author Ananya
 * @date 2026-12-07
 *
 * @details Demonstrates cannonball property calculations,
 * aerodynamic drag and vertical acceleration.
 */

#include <exception>
#include <iomanip>
#include <iostream>

#include "Simulator.hpp"

/**
 * @brief Executes the physics simulator demonstration.
 * @return Zero on success or one on failure.
 */
int main() {
    try {
        Simulator simulator(10.0, 0.10);

        const double velocity = 20.0;
        const double force = 100.0;
        const double coefficient = 0.47;
        const double density = 1.225;

        const double drag = simulator.calculateDrag(
            coefficient, density, velocity);

        const double acceleration =
            Simulator::calculateAcceleration(
                simulator.getCannonball().getMass(),
                force,
                drag);

        std::cout << std::fixed << std::setprecision(4);

        std::cout << "===== PHYSICS SIMULATOR =====\n";

        std::cout << "Mass: "
                  << simulator.getCannonball().getMass()
                  << " kg\n";

        std::cout << "Radius: "
                  << simulator.getCannonball().getRadius()
                  << " m\n";

        std::cout << "Area: "
                  << simulator.getCannonball().getArea()
                  << " m^2\n";

        std::cout << "Velocity: "
                  << velocity << " m/s\n";

        std::cout << "External force: "
                  << force << " N\n";

        std::cout << "Drag force: "
                  << drag << " N\n";

        std::cout << "Acceleration: "
                  << acceleration << " m/s^2\n";

        return 0;

    } catch (const std::exception& error) {
        std::cerr << "Error: " << error.what() << '\n';
        return 1;
    }
}
