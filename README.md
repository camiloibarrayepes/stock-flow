# StockFlow

### Inventory Management Microservice

![Node.js](https://img.shields.io/badge/Node.js-24-339933?logo=node.js&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-Containerized-2496ED?logo=docker&logoColor=white)
![Kubernetes](https://img.shields.io/badge/Kubernetes-Orchestration-326CE5?logo=kubernetes&logoColor=white)
![Helm](https://img.shields.io/badge/Helm-Charts-0F1689?logo=helm&logoColor=white)
![ArgoCD](https://img.shields.io/badge/ArgoCD-GitOps-EF7B4D?logo=argo&logoColor=white)
![CI/CD](https://github.com/camiloibarrayepes/stock-flow/actions/workflows/ci-cd.yml/badge.svg)

## Información académica

| Campo | Información |
|---|---|
| Universidad | Universidad de La Sabana |
| Programa | Maestría en Arquitectura de Software |
| Asignatura | Arquitectura de Software |
| Actividad | Actividad 3 - Trabajo K8S |
| Autor | Camilo Ibarra Yepes |
| Año | 2026 |

## 1. Descripción del proyecto

StockFlow es un microservicio REST orientado a la gestión de
inventarios para plataformas de comercio electrónico.

El proyecto tiene como propósito demostrar la implementación
de una arquitectura de software mantenible y reproducible,
integrando herramientas de contenerización, orquestación,
gestión de configuraciones e integración y despliegue continuo.

La solución implementa un flujo automatizado basado en GitOps,
en el cual Git actúa como fuente de verdad para definir el
estado deseado de la aplicación desplegada en Kubernetes.

## 2. Objetivos

### Objetivo general

Diseñar e implementar un microservicio desplegable mediante
Docker, Kubernetes y Helm, integrando un pipeline automatizado
de CI/CD mediante GitHub Actions y ArgoCD.

### Objetivos específicos

- Implementar un microservicio REST con arquitectura por capas.
- Separar las responsabilidades de presentación, negocio y datos.
- Contenerizar la aplicación mediante Docker.
- Gestionar los recursos de Kubernetes utilizando Helm.
- Personalizar configuraciones mediante overrides por entorno.
- Implementar pruebas automatizadas.
- Automatizar la construcción y publicación de imágenes Docker.
- Implementar despliegue continuo mediante GitOps y ArgoCD.
- Validar la actualización automática del microservicio ante
  cambios en el código fuente.

## 3. Tecnologías utilizadas

| Tecnología | Responsabilidad |
|---|---|
| Node.js | Entorno de ejecución |
| Express | Framework para la API REST |
| Jest | Framework de pruebas |
| Supertest | Pruebas de integración HTTP |
| Docker | Contenerización |
| Docker Buildx | Construcción de imágenes multiarch |
| Kubernetes | Orquestación de contenedores |
| Helm | Gestión de manifiestos y configuraciones |
| GitHub Actions | Automatización de CI/CD |
| GitHub Container Registry | Registro de imágenes Docker |
| ArgoCD | Despliegue continuo mediante GitOps |
| Git | Control de versiones |

## 4. Arquitectura del microservicio

StockFlow implementa una arquitectura por capas
(Layered Architecture), separando las responsabilidades
de cada componente para facilitar el mantenimiento,
la evolución y las pruebas del sistema.

```mermaid
flowchart TD
    A["Cliente HTTP"] --> B["Routes"]
    B --> C["Controllers"]
    C --> D["Services"]
    D --> E["Repositories"]
    E --> F[("In-memory Storage")]

    style A fill:#475569,color:#fff
    style B fill:#2563eb,color:#fff
    style C fill:#0891b2,color:#fff
    style D fill:#7c3aed,color:#fff
    style E fill:#059669,color:#fff
    style F fill:#475569,color:#fff
```

### Responsabilidades de las capas

| Capa | Responsabilidad |
|---|---|
| Routes | Definición de endpoints HTTP |
| Controllers | Gestión de solicitudes y respuestas |
| Services | Reglas de negocio y validaciones |
| Repositories | Acceso y administración de datos |
| Storage | Almacenamiento temporal en memoria |

Esta separación permite reducir el acoplamiento entre
los componentes y facilita la sustitución futura del
almacenamiento en memoria por una base de datos persistente.

## 5. Estructura del proyecto

```text
stock-flow/
├── .github/
│   └── workflows/
│       └── ci-cd.yml
├── argocd/
│   └── application.yaml
├── helm/
│   └── stock-flow/
│       ├── Chart.yaml
│       ├── values.yaml
│       ├── values-dev.yaml
│       ├── values-prod.yaml
│       └── templates/
│           ├── configmap.yaml
│           ├── deployment.yaml
│           └── service.yaml
├── src/
│   ├── controllers/
│   │   └── product.controller.js
│   ├── repositories/
│   │   └── product.repository.js
│   ├── routes/
│   │   └── product.routes.js
│   ├── services/
│   │   └── product.service.js
│   ├── app.js
│   └── server.js
├── tests/
│   └── products.test.js
├── .dockerignore
├── .gitignore
├── Dockerfile
├── package.json
├── package-lock.json
└── README.md
```

## 6. Endpoints disponibles

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/health` | Estado de salud del microservicio |
| GET | `/ready` | Disponibilidad para recibir solicitudes |
| GET | `/version` | Versión y entorno desplegado |
| GET | `/info` | Información del microservicio |
| GET | `/products` | Consultar todos los productos |
| GET | `/products/:id` | Consultar un producto |
| POST | `/products` | Registrar un producto |
| PATCH | `/products/:id/stock` | Actualizar existencias |
| GET | `/inventory/low-stock` | Consultar productos con bajo inventario |

### Ejemplo de consulta de productos

```bash
curl http://localhost:3000/products
```

Respuesta:

```json
[
  {
    "id": "1",
    "name": "Laptop",
    "stock": 15
  },
  {
    "id": "2",
    "name": "Keyboard",
    "stock": 4
  },
  {
    "id": "3",
    "name": "Monitor",
    "stock": 20
  }
]
```

### Registrar un producto

```bash
curl -X POST http://localhost:3000/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Mouse","stock":10}'
```

### Actualizar inventario

```bash
curl -X PATCH http://localhost:3000/products/1/stock \
  -H "Content-Type: application/json" \
  -d '{"stock":25}'
```

## 7. Ejecución local

### Requisitos

- Node.js 24 o una versión compatible.
- npm.
- Git.

### Instalación

```bash
git clone https://github.com/camiloibarrayepes/stock-flow.git

cd stock-flow

npm ci
```

### Ejecutar la aplicación

```bash
npm start
```

La aplicación estará disponible en:

http://localhost:3000

### Modo desarrollo

```bash
npm run dev
```

### Verificar funcionamiento

```bash
curl http://localhost:3000/health

curl http://localhost:3000/ready

curl http://localhost:3000/version

curl http://localhost:3000/products
```

## 8. Pruebas automatizadas

Se implementaron pruebas automatizadas utilizando Jest
y Supertest para validar el comportamiento de la API REST.

```bash
npm test
```

Las pruebas incluyen:

- Estado de salud y disponibilidad.
- Información de versión.
- Consulta de productos.
- Registro de productos.
- Actualización de existencias.
- Validación de cantidades negativas.
- Validación de nombres inválidos.
- Manejo de productos inexistentes.
- Consulta de inventario bajo.
- Información del microservicio.

### Resultados de la validación inicial

| Métrica | Resultado |
|---|---:|
| Pruebas exitosas | 13 de 13 |
| Statements | 100% |
| Branches | 95% |
| Functions | 100% |
| Lines | 100% |
| Tiempo de ejecución | 0.394 segundos |

Estos resultados corresponden a la primera validación
de los módulos incluidos en el reporte de Jest.

Posteriormente se incorporó una prueba adicional para
el endpoint `/info`.

Las pruebas se ejecutan automáticamente dentro del pipeline
de integración continua antes de construir la imagen Docker.

## 9. Contenerización con Docker

La aplicación utiliza un Dockerfile basado en Multi-stage Build.

Esta estrategia separa la instalación de dependencias
del entorno final de ejecución.

Características:

- Imagen base Node.js 24 Alpine.
- Instalación exclusiva de dependencias de producción.
- Exclusión de archivos innecesarios mediante .dockerignore.
- Ejecución con usuario no privilegiado.
- Exposición del puerto 3000.
- Manejo de SIGTERM para finalización ordenada.

### Construir imagen

```bash
docker build -t stock-flow:1.0.0 .
```

### Ejecutar contenedor

```bash
docker run -d \
  --name stock-flow-container \
  -p 3001:3000 \
  -e LOW_STOCK_THRESHOLD=5 \
  stock-flow:1.0.0
```

### Verificar contenedor

```bash
docker ps

docker logs stock-flow-container

curl http://localhost:3001/health

curl http://localhost:3001/version
```

## 10. Arquitectura de despliegue en Kubernetes

El microservicio se despliega en un clúster local
de Kubernetes proporcionado por Docker Desktop.

Se utiliza un namespace independiente denominado
`stock-flow` para aislar lógicamente sus recursos.

```mermaid
flowchart TD
    A["Cliente HTTP"] --> B["kubectl port-forward"]

    subgraph K8S["Kubernetes - Namespace stock-flow"]
        B --> C["Service - ClusterIP"]
        D["Deployment"] --> E["ReplicaSet"]
        E --> F["Pod - StockFlow API"]
        C --> F
        G["ConfigMap"] --> F
        H["Liveness Probe /health"] -.-> F
        I["Readiness Probe /ready"] -.-> F
    end

    J["Container Registry"] -.-> F

    style C fill:#2563eb,color:#fff
    style D fill:#2563eb,color:#fff
    style E fill:#2563eb,color:#fff
    style F fill:#059669,color:#fff
    style G fill:#7c3aed,color:#fff
```

### Recursos implementados

| Recurso | Responsabilidad |
|---|---|
| Namespace | Aislamiento lógico |
| Deployment | Gestión del ciclo de vida de los pods |
| ReplicaSet | Administración de réplicas |
| Pod | Ejecución del microservicio |
| Service | Acceso estable a la aplicación |
| ConfigMap | Configuración externa |
| Liveness Probe | Verificación de salud |
| Readiness Probe | Verificación de disponibilidad |

## 11. Gestión de configuraciones mediante Helm

Se desarrolló un Helm Chart personalizado para
gestionar los manifiestos de Kubernetes.

El Chart contiene las plantillas de Deployment,
Service y ConfigMap.

### Configuración por entorno

| Parámetro | Default | Desarrollo | Producción |
|---|---:|---:|---:|
| Réplicas | 1 | 1 | 1 |
| Umbral de inventario bajo | 5 | 10 | 3 |
| CPU Request | 100m | 50m | 100m |
| CPU Limit | 250m | 150m | 500m |
| Memory Request | 64Mi | 32Mi | 64Mi |
| Memory Limit | 128Mi | 128Mi | 256Mi |

Se utiliza una sola réplica debido a que el almacenamiento
en memoria no se comparte entre diferentes pods.

### Validar el Chart

```bash
helm lint helm/stock-flow
```

### Renderizar manifiestos

```bash
helm template stock-flow helm/stock-flow \
  --namespace stock-flow \
  -f helm/stock-flow/values-dev.yaml
```

### Despliegue manual inicial

Los siguientes comandos corresponden a la etapa inicial
del laboratorio, antes de transferir la gestión a ArgoCD.

```bash
kubectl create namespace stock-flow
```

Para un clúster Docker Desktop basado en Kind, la imagen
local puede importarse al runtime del nodo:

```bash
docker save stock-flow:1.0.0 | \
  docker exec -i desktop-control-plane \
  ctr --namespace k8s.io images import -
```

Instalación del entorno de desarrollo:

```bash
helm install stock-flow helm/stock-flow \
  --namespace stock-flow \
  -f helm/stock-flow/values-dev.yaml
```

Actualización al entorno de producción:

```bash
helm upgrade stock-flow helm/stock-flow \
  --namespace stock-flow \
  -f helm/stock-flow/values-prod.yaml
```

### Validar recursos

```bash
kubectl get all -n stock-flow

kubectl get configmap -n stock-flow

kubectl rollout status deployment/stock-flow -n stock-flow
```

> Una vez que ArgoCD administra la aplicación, no se deben
> ejecutar instalaciones o actualizaciones manuales mediante
> Helm sobre los mismos recursos.

## 12. GitOps mediante ArgoCD

ArgoCD supervisa el repositorio Git y compara el estado
deseado de la aplicación con el estado actual del clúster.

La configuración declarativa se encuentra en:

`argocd/application.yaml`

### Instalación de ArgoCD

```bash
kubectl create namespace argocd

kubectl apply --server-side -n argocd \
  -f https://raw.githubusercontent.com/argoproj/argo-cd/stable/manifests/install.yaml
```

### Verificar instalación

```bash
kubectl get pods -n argocd

kubectl get crd | grep argoproj
```

### Registrar aplicación

En un entorno donde exista el release manual del laboratorio,
debe retirarse antes de registrar la aplicación en ArgoCD.
Esta transición implica una interrupción temporal.

```bash
helm uninstall stock-flow -n stock-flow
```

Registrar el manifiesto declarativo:

```bash
kubectl apply -f argocd/application.yaml
```

### Acceder al dashboard

```bash
kubectl port-forward svc/argocd-server \
  -n argocd 8085:443
```

https://localhost:8085

### Políticas de sincronización

| Política | Descripción |
|---|---|
| Automated Sync | Sincronización automática |
| Prune | Eliminación de recursos retirados de Git |
| Self Heal | Reconciliación de modificaciones manuales |
| CreateNamespace | Creación automática del namespace |

## 13. Pipeline CI/CD

El pipeline se encuentra definido en:

`.github/workflows/ci-cd.yml`

Se ejecuta automáticamente ante cambios relevantes
en la rama main del repositorio.

```mermaid
flowchart TD
    A["Desarrollador"] -->|Git push| B["GitHub - main"]
    B --> C["GitHub Actions - CI"]

    subgraph PIPELINE["Pipeline automatizado"]
        C --> D["Instalar dependencias"]
        D --> E["Ejecutar pruebas"]
        E --> F{"Pruebas exitosas?"}
        F -->|No| G["Detener pipeline"]
        F -->|Si| H["Docker Buildx"]
        H --> I["Publicar imagen multiarch"]
        I --> J["Actualizar values-prod.yaml"]
        J --> K["Commit automatico GitOps"]
    end

    I --> L["GitHub Container Registry"]
    K --> M["Repositorio Git"]
    M --> N["ArgoCD"]
    N -->|Auto Sync| O["Kubernetes"]
    L -->|Image Pull| O
    O --> P["Nueva version de StockFlow"]

    style C fill:#2563eb,color:#fff
    style G fill:#dc2626,color:#fff
    style L fill:#475569,color:#fff
    style N fill:#ea580c,color:#fff
    style O fill:#2563eb,color:#fff
    style P fill:#059669,color:#fff
```

### Etapas del pipeline

#### Continuous Integration

- Descarga del código fuente.
- Configuración de Node.js.
- Instalación de dependencias.
- Ejecución de pruebas automatizadas.
- Generación del reporte de cobertura.

#### Build and Publish Docker Image

- Configuración de QEMU.
- Configuración de Docker Buildx.
- Construcción de imágenes AMD64 y ARM64.
- Autenticación mediante GITHUB_TOKEN.
- Publicación en GitHub Container Registry.
- Etiquetado basado en el SHA del commit.

#### Update GitOps Deployment

- Actualización de values-prod.yaml.
- Incorporación del nuevo tag de imagen.
- Generación de un commit automático.
- Publicación de la configuración en GitHub.

#### Continuous Deployment

ArgoCD detecta el cambio en Git y sincroniza
automáticamente los recursos de Kubernetes.

El pipeline no requiere acceso directo al clúster local,
ya que ArgoCD realiza la reconciliación desde Kubernetes.

## 14. GitHub Container Registry

Las imágenes se publican en:

https://github.com/camiloibarrayepes/stock-flow/pkgs/container/stock-flow

Registro:

```text
ghcr.io/camiloibarrayepes/stock-flow
```

Cada imagen se identifica mediante un tag asociado
al commit que originó su construcción.

Ejemplos:

```text
sha-fd40369
sha-c31d9f1
```

Esto permite mantener trazabilidad entre el código
fuente y las versiones desplegadas.

## 15. Validación del despliegue automatizado

Durante el laboratorio se realizaron dos ejecuciones
exitosas del pipeline CI/CD.

| Etapa | Primera ejecución | Segunda ejecución |
|---|---:|---:|
| Continuous Integration | 13 s | 10 s |
| Build and Publish | 51 s | 44 s |
| Update GitOps Deployment | 6 s | 4 s |
| Tiempo total | 77 s | 64 s |
| Estado | Success | Success |

### Trazabilidad de despliegues

| Evento | Identificador |
|---|---|
| Integración inicial de ArgoCD | 40986f7 |
| Primer commit del pipeline | fd40369 |
| Primer commit automático GitOps | 3951fba |
| Primera imagen publicada | sha-fd40369 |
| Commit de nueva funcionalidad | c31d9f1 |
| Segundo commit automático GitOps | 7c61a4e |
| Segunda imagen publicada | sha-c31d9f1 |

La segunda ejecución incorporó el endpoint `/info`,
demostrando que una modificación del código fuente
puede llegar automáticamente al clúster sin realizar
despliegues manuales.

### Verificar estado de ArgoCD

```bash
kubectl get applications -n argocd
```

Resultado observado:

```text
NAME         SYNC STATUS   HEALTH STATUS
stock-flow   Synced        Healthy
```

### Verificar imagen desplegada

```bash
kubectl get deployment stock-flow -n stock-flow \
  -o jsonpath='{.spec.template.spec.containers[0].image}'
```

Imagen observada en la segunda ejecución:

```text
ghcr.io/camiloibarrayepes/stock-flow:sha-c31d9f1
```

### Acceder al microservicio

```bash
kubectl port-forward svc/stock-flow \
  3005:3000 -n stock-flow
```

Desde otra terminal:

```bash
curl http://localhost:3005/version

curl http://localhost:3005/info
```

Respuesta de version:

```json
{
  "service": "stock-flow",
  "version": "sha-c31d9f1",
  "environment": "production"
}
```

Respuesta de info:

```json
{
  "name": "StockFlow",
  "description": "Inventory Management Microservice",
  "architecture": "Layered Architecture",
  "deployment": "Kubernetes",
  "delivery": "GitOps with ArgoCD"
}
```

## 16. Decisiones arquitectónicas

| Decisión | Justificación |
|---|---|
| Arquitectura por capas | Separación de responsabilidades |
| Docker Multi-stage Build | Separación de dependencias y ejecución |
| Usuario no privilegiado | Reducción de privilegios del contenedor |
| Kubernetes | Gestión declarativa de contenedores |
| Helm | Reutilización y parametrización de manifiestos |
| ConfigMap | Externalización de configuraciones |
| GitOps | Git como fuente de verdad |
| ArgoCD | Reconciliación y despliegue continuo |
| Imágenes multiarch | Portabilidad entre AMD64 y ARM64 |
| Tags basados en SHA | Trazabilidad de versiones |
| Pruebas automatizadas | Validación previa al despliegue |
| Una réplica | Evitar inconsistencias del almacenamiento en memoria |

## 17. Atributos de calidad

### Mantenibilidad

La separación por capas facilita la modificación
de componentes y reglas de negocio.

### Portabilidad

Docker y las imágenes multiarch permiten ejecutar
la aplicación en diferentes entornos compatibles.

### Disponibilidad

Kubernetes utiliza probes de salud y disponibilidad
para gestionar el estado de los contenedores.

El entorno académico utiliza un único nodo y una réplica,
por lo que no proporciona alta disponibilidad real.

### Reproducibilidad

Los manifiestos de Helm y la configuración de ArgoCD
se encuentran versionados dentro del repositorio.

### Trazabilidad

Los tags de las imágenes y los commits de Git permiten
identificar las versiones construidas y desplegadas.

### Escalabilidad

Kubernetes permite configurar múltiples réplicas.
Sin embargo, la aplicación requiere almacenamiento
compartido y persistente antes de escalar horizontalmente
sin inconsistencias de inventario.

## 18. Limitaciones y trabajo futuro

El proyecto fue desarrollado con fines académicos.

Las principales limitaciones identificadas son:

- Almacenamiento temporal en memoria.
- Pérdida de datos al reiniciar el microservicio.
- Clúster local de un único nodo.
- Ausencia de autenticación y autorización en la API.
- Ausencia de observabilidad centralizada.
- Ausencia de pruebas de carga.
- Advertencias de deprecación en algunas acciones del pipeline.

Como trabajo futuro se propone:

- Integración con PostgreSQL.
- Escalamiento horizontal mediante HPA.
- Implementación de autenticación y autorización.
- Integración con Prometheus y Grafana.
- Análisis estático de código.
- Escaneo de vulnerabilidades de imágenes Docker.
- Actualización de dependencias y acciones de GitHub.
- Implementación de estrategias avanzadas de despliegue.

## 19. Cumplimiento de la actividad

| Requerimiento | Estado |
|---|---|
| Microservicio funcional | Completado |
| Contenerización Docker | Completado |
| Despliegue Kubernetes | Completado |
| Helm Chart personalizado | Completado |
| Valores predeterminados | Completado |
| Overrides por entorno | Completado |
| Instalación de ArgoCD | Completado |
| Integración con Git | Completado |
| Pipeline CI/CD | Completado |
| Publicación automática de imágenes | Completado |
| Despliegue continuo | Completado |
| Validación de nueva funcionalidad | Completado |
| Documentación técnica | Completado |

## 20. Conclusiones

El desarrollo de StockFlow permitió integrar conceptos
de arquitectura de software con prácticas de automatización,
contenerización y orquestación de aplicaciones.

La arquitectura por capas facilitó la separación de
responsabilidades, mientras que Docker proporcionó
un entorno de ejecución portable.

Kubernetes permitió administrar los recursos del microservicio
y Helm facilitó la personalización de configuraciones
según el entorno.

Finalmente, la integración de GitHub Actions, GitHub
Container Registry y ArgoCD permitió implementar un flujo
automatizado de integración y despliegue continuo basado
en GitOps.

Las dos ejecuciones exitosas del pipeline y la validación
del nuevo endpoint `/info` demostraron la capacidad
de actualizar el microservicio sin intervención manual
en el proceso de despliegue.

## 21. Referencias

- Node.js: https://nodejs.org/
- Express: https://expressjs.com/
- Docker: https://docs.docker.com/
- Kubernetes: https://kubernetes.io/docs/
- Helm: https://helm.sh/docs/
- ArgoCD: https://argo-cd.readthedocs.io/
- GitHub Actions: https://docs.github.com/actions
- GitHub Packages: https://docs.github.com/packages
- Jest: https://jestjs.io/

---

**Camilo Ibarra Yepes**

Maestría en Arquitectura de Software

Universidad de La Sabana - 2026
