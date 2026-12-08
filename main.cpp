/**
 * @file main.cpp
 * @brief Command-line interface for the physics simulator.
 * @author Ananya
 * @date 2026-12-07
 *
 * @details Provides user access to acceleration,
 * aerodynamic drag, landing simulation and integrated
 * motion calculations.
 */

#include <cmath>
#include <iomanip>
#include <iostream>
#include <memory>
#include <stdexcept>
#include <string>

#include "Integrator.hpp"
#include "Simulator.hpp"

namespace {

/**
 * @brief Converts a command-line argument to a double.
 * @param argument Numerical argument.
 * @return Parsed finite numerical value.
 * @throws std::invalid_argument If the argument is invalid.
 */
double parseNumber(const char* argument) {
    const std::string text(argument);
    std::size_t parsed = 0;

    double value;

    try {
        value = std::stod(text, &parsed);
    } catch (const std::exception&) {
        throw std::invalid_argument("Invalid numeric input");
    }

    if (parsed != text.size() || !std::isfinite(value)) {
        throw std::invalid_argument("Invalid numeric input");
    }

    return value;
}

/**
 * @brief Checks the number of command-line arguments.
 */
void requireArguments(int actual, int expected) {
    if (actual != expected) {
        throw std::invalid_argument(
            "Incorrect number of arguments");
    }
}

/**
 * @brief Displays available simulator commands.
 */

/**
 * @brief Normalizes values that round to zero.
 * @param value Numerical output value.
 * @return Positive zero for negligible values.
 *
 * @details Prevents negative zero in output
 * formatted to six decimal places.
 */
double normalizeOutput(double value) {
    return std::abs(value) < 0.0000005
        ? 0.0 : value;
}


/**
 * @brief Creates the selected numerical integration algorithm.
 * @param method Algorithm name.
 * @return Owning pointer to the selected integrator.
 */
std::unique_ptr<Integrator> createIntegrator(
    const std::string& method) {

    if (method == "midpoint") {
        return std::make_unique<MidpointIntegrator>();
    }

    if (method == "trapezoid") {
        return std::make_unique<TrapezoidIntegrator>();
    }

    if (method == "simpson") {
        return std::make_unique<SimpsonIntegrator>();
    }

    throw std::invalid_argument("Unknown integration method");
}

void printHelp() {
    std::cout
        << "Physics Simulator\n"
        << "Commands:\n"
        << "acceleration mass force drag\n"
        << "drag mass radius coefficient density velocity\n"
        << "landing height velocity\n"
        << "motion mass radius position velocity "
        << "force coefficient density dt\n"
        << "integrate method velocity acceleration quadratic duration\n"
        << "help\n";
}

}  // namespace

/**
 * @brief Application entry point.
 * @param argc Number of command-line arguments.
 * @param argv Command-line arguments.
 * @return Zero on success, one on failure.
 */
int main(int argc, char* argv[]) {
    std::cout << std::fixed << std::setprecision(6);

    try {
        if (argc == 1) {
            printHelp();
            return 0;
        }

        const std::string command(argv[1]);

        if (command == "help") {
            requireArguments(argc, 2);
            printHelp();

        } else if (command == "acceleration") {
            requireArguments(argc, 5);

            const double result =
                Simulator::calculateAcceleration(
                    parseNumber(argv[2]),
                    parseNumber(argv[3]),
                    parseNumber(argv[4]));

            std::cout << "Acceleration: "
                      << normalizeOutput(result) << '\n';

        } else if (command == "drag") {
            requireArguments(argc, 7);

            Simulator simulator(
                parseNumber(argv[2]),
                parseNumber(argv[3]));

            const double result =
                simulator.calculateDrag(
                    parseNumber(argv[4]),
                    parseNumber(argv[5]),
                    parseNumber(argv[6]));

            std::cout << "Drag: "
                      << (result == 0.0 ? 0.0 : result)
                      << '\n';

        } else if (command == "landing") {
            requireArguments(argc, 4);

            const auto result =
                Simulator::simulateLanding(
                    parseNumber(argv[2]),
                    parseNumber(argv[3]));

            std::cout
                << "Time: " << normalizeOutput(result.time) << '\n'
                << "Velocity: " << normalizeOutput(result.velocity) << '\n'
                << "Position: " << normalizeOutput(result.position) << '\n'
                << "Steps: " << result.steps << '\n';

        } else if (command == "motion") {
            requireArguments(argc, 10);

            Simulator simulator(
                parseNumber(argv[2]),
                parseNumber(argv[3]));

            const auto result =
                simulator.calculateMotionStep(
                    parseNumber(argv[4]),
                    parseNumber(argv[5]),
                    parseNumber(argv[6]),
                    parseNumber(argv[7]),
                    parseNumber(argv[8]),
                    parseNumber(argv[9]));

            std::cout
                << "Position: " << normalizeOutput(result.position) << '\n'
                << "Velocity: " << normalizeOutput(result.velocity) << '\n'
                << "Acceleration: "
                << normalizeOutput(result.acceleration) << '\n'
                << "Drag: "
                << normalizeOutput(result.drag)
                << '\n';


        } else if (command == "integrate") {
            requireArguments(argc, 7);

            const auto integrator =
                createIntegrator(argv[2]);

            const double displacement =
                Simulator::integrateVelocity(
                    *integrator,
                    parseNumber(argv[3]),
                    parseNumber(argv[4]),
                    parseNumber(argv[5]),
                    parseNumber(argv[6]));

            std::cout << "Displacement: "
                      << normalizeOutput(displacement)
                      << '\n';

        } else {
            throw std::invalid_argument("Unknown command");
        }

        return 0;

    } catch (const std::exception& error) {
        std::cerr << "Error: "
                  << error.what() << '\n';
        return 1;
    }
}
