/**
 * @file Simulator.hpp
 * @brief Declaration of physics simulator classes.
 * @author Ananya
 * @date 2026-12-07
 *
 * @details Defines the cannonball and simulator classes
 * used to demonstrate software testing techniques.
 */

#ifndef SIMULATOR_HPP_
#define SIMULATOR_HPP_



/**
 * @struct LandingResult
 * @brief Stores the results of a landing simulation.
 */
struct LandingResult {
    double time;
    double velocity;
    double position;
    int steps;
};

/**
 * @class Cannonball
 * @brief Represents the physical properties of a cannonball.
 *
 * @details Demonstrates encapsulation by keeping physical
 * attributes private and providing public access methods.
 */
class Cannonball {
 public:
    /**
     * @brief Constructs a cannonball.
     * @param mass Cannonball mass in kilograms.
     * @param radius Cannonball radius in meters.
     * @throws std::invalid_argument If inputs are invalid.
     */
    Cannonball(double mass, double radius);

    /**
     * @brief Returns the cannonball mass.
     * @return Mass in kilograms.
     */
    double getMass() const;

    /**
     * @brief Returns the cannonball radius.
     * @return Radius in meters.
     */
    double getRadius() const;

    /**
     * @brief Calculates the cross-sectional area.
     * @return Area in square meters.
     */
    double getArea() const;

 private:
    double mass_;
    double radius_;
};

/**
 * @class Simulator
 * @brief Performs cannonball physics calculations.
 */
class Simulator {
 public:
    /**
     * @brief Constructs a simulator containing a cannonball.
     * @param mass Cannonball mass in kilograms.
     * @param radius Cannonball radius in meters.
     */
    Simulator(double mass, double radius);

    /**
     * @brief Calculates vertical acceleration.
     * @param mass Cannonball mass in kilograms [5, 50].
     * @param force External force in newtons [0, 1000].
     * @param drag Signed drag force in newtons [-100, 100].
     * @return Acceleration in meters per second squared.
     * @throws std::invalid_argument If inputs are invalid.
     */
    static double calculateAcceleration(
        double mass, double force, double drag);

    /**
     * @brief Simulates vertical cannonball motion.
     * @param height Initial height in metres [0, 100].
     * @param velocity Initial vertical velocity [-20, 20].
     * @return Landing time, velocity, position and steps.
     * @throws std::invalid_argument If inputs are invalid.
     */
    static LandingResult simulateLanding(
        double height, double velocity);



    /**
     * @brief Calculates the drag force.
     * @param coefficient Drag coefficient.
     * @param density Fluid density in kilograms per cubic meter.
     * @param velocity Signed velocity in meters per second.
     * @return Signed drag force in newtons.
     */
    double calculateDrag(double coefficient,
                         double density,
                         double velocity) const;

    /**
     * @brief Returns the contained cannonball.
     * @return Constant reference to the cannonball.
     */
    const Cannonball& getCannonball() const;

 private:
    Cannonball cannonball_;

    static constexpr double GRAVITY = -9.81;
};

#endif  // SIMULATOR_HPP_
