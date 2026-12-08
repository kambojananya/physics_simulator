# Software Documentation

## Objective

Provide maintainable, automatically generated
documentation for the Physics Simulator.

## Documentation Tools

| Tool | Purpose |
|---|---|
| Doxygen | Source-code documentation |
| Graphviz | UML and architecture diagrams |
| Markdown | Project and testing documentation |
| HTML | Browsable documentation website |

## Documentation Scope

- Production source code.
- Public and private class members.
- Numerical integration interfaces.
- Function parameters and return values.
- Exception documentation.
- Automated testing implementation.
- Project architecture.
- Testing methodology.

## Object-Oriented Architecture

The architecture demonstrates encapsulation,
composition, abstraction, inheritance and
runtime polymorphism.

The Simulator contains a Cannonball object
and uses the abstract Integrator interface.

Three concrete numerical integration classes
implement the common integration operation.

## Generated Diagrams

- [Class Diagram](images/class_diagram.svg)
- [Testing Architecture](images/testing_architecture.svg)

Doxygen also generates applicable inheritance,
collaboration, include dependency and call graphs.

## Generation Procedure

From the project root:

    docker run --rm \
        --user "$(id -u):$(id -g)" \
        -v "$(pwd):/project" \
        seng4110:projectf \
        bash docs/generate_docs.sh

## Evidence

- [Doxygen Configuration](Doxyfile)
- [Documentation Script](generate_docs.sh)
- [Generation Results](reports/doxygen_results.txt)
- [Documentation Website](generated/html/index.html)

## Maintenance

Documentation should be regenerated after
changes to the production or testing source code.

Doxygen output is derived from the current
source implementation and its comments.

Documentation generation alone does not
establish that every function is completely
or accurately documented.
