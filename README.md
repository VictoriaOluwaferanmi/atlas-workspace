
# Atlas Workspace

A TypeScript and Express backend used to demonstrate
AWS blue/green deployment and infrastructure reliability.

## Application versions

- Blue: blue-v1
- Green: green-v2

## Requirements

- Node.js
- npm

## Installation

npm install

## Build

npm run build

## Start

APP_VERSION=blue-v1 PORT=3001 npm start

## Endpoints

| Endpoint | Purpose |
|---|---|
| / | Application information |
| /health | Liveness check |
| /ready | Readiness check |
| /version | Application version |
| /slow?ms=5000 | Simulate a slow request |
| /simulate-error | Simulate an HTTP 500 response |

## Infrastructure objective

Deploy both application versions behind an
AWS Application Load Balancer using separate
target groups and controlled traffic transitions.
