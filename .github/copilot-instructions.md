# AI Guidelines - DevMeet Project (DDD & SOLID)

This document provides guidelines for working on this project, which uses an architecture based on Domain-Driven Design (DDD) and SOLID principles.

## Architecture and Patterns

The project is structured into modules, each containing four main layers: `domain`, `application`, `infra`, and `presentation`.

1.  **`domain`**: Contains the core business logic.
    -   **Entities (`domain/entities`)**: The heart of the domain. Business logic and validations should reside here. Example: `Event.ts`.
    -   **Entity Creation**: Always use static factory methods (e.g., `Event.create(...)`). Constructors are private to ensure objects are created in a consistent state.
    -   **Value Objects (`domain/value-objects`)**: Use to encapsulate primitive types and their validations (e.g., `Capacity.ts`). Creation is also done via factory methods (e.g., `Capacity.of(...)`).

2.  **`application`**: Orchestrates the domain logic.
    -   **Use Cases (`application/use-cases`)**: Should not contain business logic. Their function is to: 1) fetch an entity from the repository, 2) call a business method on the entity, 3) persist the updated state. Example: `RegisterForEvent.ts`.
    -   **Ports (`application/ports`)**: Define the interfaces for the infrastructure layer, such as repositories (e.g., `EventRepository.ts`).

3.  **`infra`**: Implements technical details.
    -   **Repositories (`infra/repositories`)**: Contain the concrete implementation of the application ports, such as `PrismaEventRepository.ts`.

4.  **`presentation`**: Exposes the application to the outside world (e.g., HTTP API).
    -   **Controllers (`presentation/http`)**: Responsible for receiving requests, calling use cases, and formatting the response.

## Development Workflow

-   **Tests (TDD)**: Development should be test-driven. Before implementing a new feature or fixing a bug, create a failing test.
    -   **Test command**: `npm test`
    -   **Test location**: Test files for the domain are in `src/modules/scheduling/domain/__tests__` and follow the `*.spec.ts` pattern.
    -   **Test focus**: Exhaustively test the business rules in the entities.

## Code Conventions

-   **Error Handling**: Instead of generic `Error`, create and use specific domain exceptions to represent business rule failures (e.g., `ParticipantAlreadyRegisteredError`).
-   **Dependency Injection**: The project uses `awilix` for dependency injection, configured in `src/core/container.ts`. Dependencies are registered in the container and injected where needed.
