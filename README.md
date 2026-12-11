# IoT Telemetry API

A scalable IoT telemetry ingestion platform built with **NestJS, TypeScript, PostgreSQL, MQTT, Redis, and Docker**.

The project demonstrates how to build a backend system capable of receiving telemetry data from IoT devices through multiple communication protocols, validating incoming messages, and persisting device data for further processing and analysis.

## Architecture

The platform uses a hybrid ingestion architecture supporting both HTTP and MQTT.

```mermaid
flowchart TD
    A[IoT Devices] -->|HTTP| B[NestJS API]
    A -->|MQTT| C[MQTT Broker - Mosquitto]
    C -->|Telemetry Messages| B
    B --> D[Validation Layer]
    D --> E[Telemetry Service]
    E --> F[(PostgreSQL)]
    B --> G[(Redis)]
    G -.-> H[Background Jobs - Planned]
```

## Tech Stack

| Technology     | Purpose                     |
| -------------- | --------------------------- |
| Node.js        | Runtime                     |
| TypeScript     | Programming language        |
| NestJS         | Backend framework           |
| MQTT           | IoT messaging protocol      |
| Mosquitto      | MQTT broker                 |
| PostgreSQL     | Telemetry persistence       |
| TypeORM        | Database ORM                |
| Redis          | In-memory data store        |
| Docker         | Containerization            |
| Docker Compose | Service orchestration       |
| MQTTX          | MQTT testing and simulation |
| Postman        | HTTP API testing            |

## Features

### Implemented

- **Hybrid ingestion:** HTTP API and MQTT message ingestion.
- **MQTT integration:** NestJS MQTT microservice.
- **Topic subscriptions:** Subscribe to device telemetry using `devices/+/telemetry`.
- **Data validation:** Global NestJS ValidationPipe with transformation, whitelisting, and rejection of unexpected properties.
- **Database integration:** PostgreSQL with TypeORM.
- **Telemetry persistence:** Store incoming telemetry records.
- **Containerized infrastructure:** Run the API, PostgreSQL, Redis, and Mosquitto using Docker Compose.
- **Environment-based configuration:** Configure services through environment variables.

### Planned

- Background telemetry processing with BullMQ.
- Distributed worker instances.
- Multi-tenant device management.
- Device authentication and authorization.
- Real-time telemetry streaming.
- Alerting and threshold monitoring.
- Horizontal scaling and load testing.
- Production monitoring and observability.

## Getting Started

### Prerequisites

- Node.js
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

Adjust the values to match your Docker Compose configuration.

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

```bash
npm install

npm run start:dev
```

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

The request is validated and processed through the telemetry service before being persisted.

_Adjust the example payload to match the current Telemetry DTO._

## MQTT Telemetry Ingestion

The application also supports MQTT-based telemetry ingestion.

**Subscribed topic:**

```text
devices/+/telemetry
```

The `+` wildcard allows the application to receive telemetry from multiple devices using the same subscription pattern.

For example:

```text
devices/device-001/telemetry
devices/device-002/telemetry
devices/device-003/telemetry
```

### Testing with MQTTX

1. Start the Docker Compose infrastructure.
2. Open MQTTX.
3. Connect to the Mosquitto broker.

**Local connection:**

```text
Host: localhost
Port: 1883
Protocol: MQTT
```

4. Publish a message to:

```text
devices/device-001/telemetry
```

5. Send a JSON telemetry payload matching the application's current DTO.

The NestJS MQTT microservice receives the message and routes it through the telemetry ingestion logic.

## Docker Services

The Docker Compose environment includes:

| Service    | Purpose            | Port |
| ---------- | ------------------ | ---- |
| API        | NestJS application | 3000 |
| PostgreSQL | Persistent storage | 5432 |
| Redis      | In-memory storage  | 6379 |
| Mosquitto  | MQTT broker        | 1883 |

## Project Structure

```text
iot-telemetry-api/
├── src/
│   ├── telemetry/
│   │   ├── entities/
│   │   ├── dto/
│   │   ├── telemetry.controller.ts
│   │   ├── telemetry.mqtt.controller.ts
│   │   ├── telemetry.service.ts
│   │   └── telemetry.module.ts
│   │
│   ├── app.module.ts
│   └── main.ts
│
├── docker-compose.yml
├── Dockerfile
├── .env
├── package.json
└── README.md
```

_The structure above represents the intended organization; adjust filenames as the project evolves._

## Engineering Goals

This project is being developed with real-world IoT backend requirements in mind:

- Support high-volume telemetry ingestion.
- Separate message ingestion from heavy processing.
- Design for horizontal scalability.
- Maintain reliable data persistence.
- Support multiple devices and tenants.
- Build fault-tolerant asynchronous processing pipelines.

## Author

**Alaa Adel**

Senior Full Stack Engineer | Backend & IoT Systems

- GitHub: https://github.com/mynameisalaa
- LinkedIn: https://linkedin.com/in/mynameisalaa

---

_This is an actively developed project. Features and architecture will evolve as additional capabilities are implemented._
