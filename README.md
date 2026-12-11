# IoT Telemetry API

A scalable IoT telemetry ingestion platform built with **NestJS, TypeScript, PostgreSQL, MQTT, Redis, BullMQ, and Docker**.

The project demonstrates how to build an IoT backend capable of receiving telemetry from devices through multiple communication protocols, validating incoming messages, processing them asynchronously, and reliably persisting device data.

The architecture separates message ingestion from background processing, making it easier to scale individual components as the platform grows.

## Architecture

The platform supports HTTP and MQTT ingestion.

- **HTTP:** Requests are validated and handled through the NestJS API.
- **MQTT:** Devices publish telemetry through the Mosquitto broker.
- **BullMQ:** MQTT messages are added to a Redis-backed queue for asynchronous processing.
- **PostgreSQL:** Processed telemetry records are persisted using TypeORM.

```mermaid
flowchart TD
    A[IoT Devices]

    A -->|HTTP| B[NestJS HTTP API]
    A -->|MQTT| C[Mosquitto MQTT Broker]

    B --> D[Validation Layer]
    C --> E[NestJS MQTT Consumer]

    E --> F[BullMQ Queue]
    F <--> G[(Redis)]

    D --> H[Telemetry Service]
    F --> I[Telemetry Processor]
    I --> H

    H --> J[(PostgreSQL)]
```

## Tech Stack

| Technology     | Purpose                            |
| -------------- | ---------------------------------- |
| Node.js        | Runtime                            |
| TypeScript     | Programming language               |
| NestJS         | Backend framework                  |
| MQTT           | IoT messaging protocol             |
| Mosquitto      | MQTT broker                        |
| PostgreSQL     | Persistent telemetry storage       |
| TypeORM        | Database ORM                       |
| Redis          | Queue storage and job coordination |
| BullMQ         | Asynchronous background processing |
| Docker         | Containerization                   |
| Docker Compose | Service orchestration              |
| MQTTX          | MQTT testing and simulation        |
| Postman        | HTTP API testing                   |
| Vitest         | Unit and integration testing       |

## Features

### Implemented

- **Hybrid ingestion:** Receive telemetry through HTTP and MQTT.
- **MQTT integration:** NestJS MQTT microservice connected to Mosquitto.
- **Wildcard subscriptions:** Subscribe to multiple device topics using `devices/+/telemetry`.
- **Payload validation:** Global NestJS ValidationPipe with transformation, whitelisting, and rejection of unexpected properties.
- **Asynchronous processing:** Use BullMQ to process MQTT telemetry outside the message ingestion handler.
- **Redis integration:** Redis-backed job queue infrastructure.
- **Telemetry persistence:** Store processed telemetry records in PostgreSQL using TypeORM.
- **Duplicate protection:** Use database-level uniqueness and conflict handling to prevent duplicate telemetry records.
- **Containerized infrastructure:** Run NestJS, PostgreSQL, Redis, and Mosquitto using Docker Compose.
- **Environment-based configuration:** Configure application and infrastructure through environment variables.
- **Persistent storage:** Docker volumes for PostgreSQL and Redis data.

### Planned

- Multi-tenant device management and data isolation.
- Device authentication and authorization.
- TCP-based device communication.
- Distributed MQTT consumers and worker scaling.
- Real-time telemetry streaming.
- Alerting and threshold monitoring.
- Horizontal scaling and load testing.
- Production monitoring and observability.
- PostgreSQL Row-Level Security.

## Getting Started

### Prerequisites

- Node.js 22+
- npm
- Docker
- Docker Compose

### 1. Clone the repository

```bash
git clone https://github.com/mynameisalaa/iot-telemetry-api.git

cd iot-telemetry-api
```

### 2. Configure environment variables

Create a `.env` file in the project root.

You can use `.env.example` as a starting point.

```bash
cp .env.example .env
```

Example configuration:

```env
PORT=3000

# PostgreSQL
DB_HOST=postgres
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=your_password
DB_DATABASE=iot_telemetry

# MQTT
MQTT_URL=mqtt://mosquitto:1883

# Redis
REDIS_HOST=redis
REDIS_PORT=6379
```

Make sure the values match your Docker Compose configuration.

### 3. Start the infrastructure

```bash
docker compose up -d --build
```

Check running containers:

```bash
docker compose ps
```

View application logs:

```bash
docker compose logs -f api
```

### 4. Run locally (optional)

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run start:dev
```

For local execution outside Docker, make sure PostgreSQL, Redis, and Mosquitto are available and that the environment variables point to their accessible addresses.

## HTTP Telemetry Ingestion

The API exposes an HTTP endpoint for receiving telemetry.

**Endpoint**

```http
POST /telemetry
Content-Type: application/json
```

Example request:

```json
{
  "deviceId": "device-001",
  "temperature": 25.6,
  "humidity": 60
}
```

The request passes through NestJS validation before being processed by the telemetry service and persisted in PostgreSQL.

Use the current telemetry DTO as the source of truth for accepted fields.

## MQTT Telemetry Ingestion

The application also supports MQTT-based telemetry ingestion.

**Subscribed topic:**

```text
devices/+/telemetry
```

The `+` wildcard allows the application to receive telemetry from multiple devices using the same subscription pattern.

Examples:

```text
devices/device-001/telemetry
devices/device-002/telemetry
devices/device-003/telemetry
```

### MQTT message processing flow

1. An IoT device publishes a telemetry message.
2. Mosquitto receives the message.
3. The NestJS MQTT consumer receives the message.
4. The message is added to a BullMQ queue.
5. A BullMQ processor picks up the job.
6. The telemetry service handles persistence.
7. PostgreSQL stores the telemetry record.

This approach separates MQTT message reception from database processing and allows background processing to be managed independently.

### Testing with MQTTX

1. Start the Docker Compose infrastructure.
2. Open MQTTX.
3. Create a new MQTT connection.

**Local connection:**

```text
Host: localhost
Port: 1883
Protocol: MQTT
```

4. Connect to the Mosquitto broker.
5. Publish a message to:

```text
devices/device-001/telemetry
```

6. Send a JSON payload matching the application's telemetry DTO.

The NestJS MQTT consumer receives the message and submits it to BullMQ for background processing.

## Docker Services

The Docker Compose environment includes:

| Service    | Container     | Purpose            | Port |
| ---------- | ------------- | ------------------ | ---- |
| API        | iot-api       | NestJS application | 3000 |
| PostgreSQL | iot-postgres  | Persistent storage | 5432 |
| Redis      | iot-redis     | BullMQ job storage | 6379 |
| Mosquitto  | iot-mosquitto | MQTT broker        | 1883 |

PostgreSQL and Redis use Docker volumes to persist their data.

## Testing

The project uses Vitest for automated testing.

Run unit tests:

```bash
npm test
```

Run tests in watch mode:

```bash
npm run test:watch
```

Run tests with coverage:

```bash
npm run test:cov
```

Run end-to-end tests:

```bash
npm run test:e2e
```

## Project Structure

```text
iot-telemetry-api/
├── src/
│   ├── telemetry/
│   │   ├── dto/
│   │   ├── entities/
│   │   ├── telemetry.controller.ts
│   │   ├── telemetry.mqtt.controller.ts
│   │   ├── telemetry.processor.ts
│   │   ├── telemetry.service.ts
│   │   └── telemetry.module.ts
│   │
│   ├── app.module.ts
│   └── main.ts
│
├── mosquitto/
│   └── config/
│
├── test/
├── docker-compose.yml
├── docker-compose.dev.yml
├── Dockerfile
├── Dockerfile.dev
├── .env.example
├── package.json
└── README.md
```

## Engineering Goals

This project is being developed with real-world IoT backend requirements in mind:

- Support high-volume telemetry ingestion.
- Separate message ingestion from heavy processing.
- Design for horizontal scalability.
- Maintain reliable data persistence.
- Prevent duplicate message processing.
- Support multiple communication protocols.
- Introduce tenant-level data isolation.
- Build fault-tolerant asynchronous processing pipelines.

## Author

**Alaa Adel**

Senior Full Stack Engineer | Backend & IoT Systems

- GitHub: https://github.com/mynameisalaa
- LinkedIn: https://linkedin.com/in/mynameisalaa

---

_This is an actively developed project. Features and architecture will evolve as additional capabilities are implemented._
