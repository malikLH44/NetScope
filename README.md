# NetScope

**Kubernetes Network Observability & Security Platform**

NetScope is a network observability and security analysis
platform designed for Kubernetes environments.

## Objectives

- Visualize network communications between Kubernetes workloads.
- Collect and explore network flow events.
- Detect suspicious network behaviors using deterministic rules.
- Analyze Kubernetes NetworkPolicies.
- Monitor infrastructure and network metrics.

## Architecture

- Kubernetes / Kind
- Cilium / Hubble
- Go Collector
- FastAPI / Python
- PostgreSQL
- React / TypeScript
- Prometheus / Grafana
- Helm

## Architecture Overview

Kubernetes
    -> Cilium / Hubble
    -> Go Collector
    -> FastAPI
    -> PostgreSQL
    -> React Dashboard

Prometheus and Grafana provide infrastructure monitoring.

## Development Roadmap

1. Environment preparation
2. Kubernetes infrastructure
3. Go network flow collector
4. Backend and database
5. Frontend dashboard
6. Security detection engine
7. DevOps integration and CI/CD

## Development Environment

- Windows 11
- PowerShell
- Ubuntu WSL2
- Docker Desktop
- Kind
- kubectl
- Helm

## Project Status

Phase 0 - Environment preparation and repository initialization.

## Security

NetScope uses Cilium and Hubble as existing network
observability components. It does not implement its own CNI.

Security recommendations are informational and are not
automatically applied to Kubernetes clusters.

## License

MIT
