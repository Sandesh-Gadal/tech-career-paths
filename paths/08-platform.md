# Platform Engineer

**What the role does:** Builds internal developer platforms so product teams can ship without fighting infrastructure.

**Builds on:** DevOps Engineer and Cloud Engineer

## Core concepts
### Platform as a product
- **Developer experience (DevEx)**: measuring friction, surveys, DORA and SPACE metrics
- **Golden paths**: paved, opinionated ways to build and ship common services
- **Self-service**: templates and APIs instead of tickets
- **Treating developers as customers**: roadmaps, docs, adoption

### Building the platform
- **Internal developer portals**: service catalogs, scaffolding (Backstage)
- **Kubernetes as a platform**: operators, custom resources, multi-tenancy
- **Infrastructure abstractions**: Crossplane, Terraform modules, platform APIs
- **Environments**: ephemeral preview environments, namespaces
- **Policy as code**: OPA/Gatekeeper, Kyverno
- **Secrets and config delivery at scale**

### Operating it
- **Platform reliability**: SLOs for the platform itself
- **Cost visibility** per team and service
- **Migrations**: moving many teams onto new tooling safely

## Key tools
Kubernetes, Backstage, Crossplane, Terraform, Argo CD, OPA, Kyverno, Vault, service meshes (Istio/Linkerd)

## You've mastered it when
- A new team can go from zero to a production service in hours, without asking you
