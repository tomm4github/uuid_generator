# UUID Generator Service

A RESTful UUID generator and manager using TypeScript, Express, and AWS DynamoDB.

## Endpoints

- `POST /uuid` — Generate a new UUID and store info
  - Body: `{ "info": { ... } }`
- `GET /uuid/:id` — Retrieve UUID info
- `PUT /uuid/:id` — Replace UUID info
  - Body: `{ "info": { ... } }`
- `PATCH /uuid/:id` — Partially update UUID info
  - Body: `{ "info": { ... } }`
- `DELETE /uuid/:id` — Remove UUID

## Environment Variables

You can set environment variables in a `.env` file in the project root:

```
AWS_REGION=us-east-1
DYNAMODB_TABLE=UUIDs
PORT=3000
```

Or set them in your shell or Docker as described below.

## DynamoDB Table Schema

- **id** (string, hash key): UUID
- **info** (map): Arbitrary info object

## Development

```sh
npm install
npm run dev
```

## Build & Run (Locally)

```sh
npm run build
npm start
```

## Docker

Build and run the container:

```sh
docker build -t uuid-generator-service .
docker run -p 3000:3000 \
  -e AWS_REGION=us-east-1 \
  -e DYNAMODB_TABLE=UUIDs \
  uuid-generator-service
```
