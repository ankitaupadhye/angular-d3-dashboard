# Manufacturing Dashboard

## Overview

This application visualizes manufacturing device performance and machine state using live Server-Sent Events (SSE).

The dashboard provides real-time information about:

- Machine status
- Environment indicator
- Order progress
- Parts Per Minute (PPM) history
- Produced parts history
- Production interruptions
- Runtime configuration updates

The solution is built using Angular 16, SCSS, D3.js, and a Facade-based architecture.

---

## Features

### Runtime Configuration

The application loads configuration from:

```text
/config
```

Configuration is refreshed automatically during runtime without requiring an application reload.

### Device Selection

Users can select a device from the available devices list returned by:

```text
/devices
```

### Live Event Streaming

Device events are received using Server-Sent Events (SSE):

```text
/events/{deviceId}
```

The dashboard automatically reconnects if the SSE connection is interrupted.

### Machine Status

Displays:

- Running
- Stopped
- Maintenance

with visual status indicators.

### Environment Indicator

Displays the current environment:

- [TEST]
- [QUAL]
- [PROD]

using the color provided by the configuration endpoint.

### Order Progress

Displays production progress based on order information returned from:

```text
/order/{orderId}
```

### D3 Visualizations

#### Parts Per Minute Chart

Shows historical PPM values for the selected device.

#### Produced Parts Chart

Shows historical produced parts values since device selection.

### Production Interruptions

Tracks and displays the latest machine interruptions:

- stopped
- maintenance

### Global Error Handling

Provides centralized API error handling using Angular HTTP interceptors.

---

## Technology Stack

- Angular 16
- TypeScript
- RxJS
- D3.js
- SCSS
- Angular HttpClient
- Server-Sent Events (SSE)

---

## Architecture

### Core

```text
src/app/core
```

Contains:

- API services
- SSE services
- Runtime configuration
- HTTP interceptors

### Features

```text
src/app/features
```

Contains:

- Dashboard feature
- Device feature

### Shared

```text
src/app/shared
```

Contains:

- Models
- Shared components

### State Management

A Facade Pattern is used through:

```text
DashboardFacade
```

to provide a single source of truth for dashboard state.

---

## Project Structure

```text
src/app

├── core
│   ├── config
│   ├── interceptors
│   └── services
│
├── features
│   ├── dashboard
│   │   ├── components
│   │   ├── models
│   │   ├── pages
│   │   └── services
│   │
│   └── devices
│
└── shared
    ├── components
    └── models
```

---

## Installation

Install dependencies:

```bash
npm install
```

---

## Run Application

Start Angular development server:

```bash
ng serve
```

Navigate to:

```text
http://localhost:4200
```

---

## API Endpoints

Configuration:

```text
/config
```

Devices:

```text
/devices
```

Device Events (SSE):

```text
/events/{deviceId}
```

Order Information:

```text
/order/{orderId}
```

---

## Implemented Requirements

- Runtime configuration loading
- Runtime configuration refresh
- Dynamic endpoint resolution
- Device selection
- Machine status monitoring
- Environment indicator
- Order progress tracking
- Parts Per Minute visualization
- Produced parts visualization
- Production interruption tracking
- Global error handling
- Automatic SSE reconnection
- Feature-based Angular architecture

---

## Future Improvements

- Unit testing
- E2E testing
- Authentication
- Advanced chart interactions
- State persistence
- Docker deployment
- CI/CD pipeline
