# DRETEC WiFi Simulator

**Sistema inteligente para la simulación, análisis y optimización de cobertura en redes Wi-Fi.**

<p align="center">
  <strong>Simula · Analiza · Visualiza · Optimiza</strong>
</p>

---

## 1. Descripción del proyecto

**DRETEC WiFi Simulator** es una plataforma de simulación de cobertura inalámbrica diseñada para analizar el comportamiento de una red Wi-Fi dentro de un espacio físico definido.

El sistema permite configurar las características de un punto de acceso (Access Point), establecer las dimensiones del escenario y calcular la intensidad estimada de señal recibida en diferentes posiciones del espacio.

Los resultados se representan mediante un mapa de calor interactivo que facilita la identificación de zonas con buena cobertura y áreas donde la señal presenta deficiencias.

El proyecto utiliza modelos matemáticos de propagación de ondas de radiofrecuencia para estimar el comportamiento de la señal inalámbrica.

Actualmente se encuentra en su **versión V1 funcional**, con una arquitectura basada en React, FastAPI y PostgreSQL.

## 2. Objetivos

- Simular la propagación de una señal Wi-Fi en espacios bidimensionales.
- Calcular valores estimados de intensidad de señal (RSSI).
- Visualizar la distribución de cobertura mediante mapas de calor.
- Analizar zonas con cobertura aceptable y deficiente.
- Evaluar diferentes configuraciones de frecuencia y potencia.
- Almacenar y consultar simulaciones realizadas.

## 3. Funcionalidades implementadas

| Funcionalidad | Descripción |
|---|---|
| Configuración del escenario | Definición del ancho y alto del espacio |
| Configuración del AP | Potencia y coordenadas del punto de acceso |
| Selección de frecuencia | Bandas de 2.4 GHz y 5 GHz |
| Modelo de propagación | Log-Distance Path Loss |
| Cálculo RSSI | Estimación de intensidad de señal |
| Mapa de calor | Representación gráfica de cobertura |
| Análisis de cobertura | Identificación de puntos aceptables y deficientes |
| Métricas | RSSI mínimo, máximo y porcentaje de cobertura |
| Persistencia | Almacenamiento de simulaciones en PostgreSQL |

## 4. Arquitectura del sistema

El proyecto utiliza una arquitectura separada en tres componentes principales:

```text
DRETEC WiFi Simulator
│
├── frontend/
│   ├── React
│   ├── TypeScript
│   ├── Vite
│   ├── Axios
│   └── Visualización Canvas
│
├── backend/
│   ├── FastAPI
│   ├── Python
│   ├── NumPy
│   ├── SQLAlchemy
│   ├── Motor de simulación Wi-Fi
│   └── API REST
│
└── PostgreSQL
    └── Persistencia de simulaciones
```

### Flujo de funcionamiento

1. El usuario configura los parámetros de simulación desde la interfaz web.
2. El frontend envía la información al backend mediante una petición HTTP.
3. FastAPI procesa la solicitud y ejecuta el motor matemático.
4. El motor calcula la distribución estimada de RSSI.
5. El backend almacena la simulación en PostgreSQL.
6. El frontend recibe los resultados y representa el mapa de calor y las métricas.

## 5. Tecnologías utilizadas

### Frontend

- React 19
- TypeScript
- Vite 8
- Axios
- Lucide React
- HTML5 Canvas
- CSS3

### Backend

- Python 3.12
- FastAPI
- NumPy
- SQLAlchemy
- Pydantic Settings
- Psycopg 3
- Uvicorn

### Base de datos

- PostgreSQL 17

### Herramientas de desarrollo

- Visual Studio Code
- Git
- GitHub
- Docker

## 6. Modelo matemático

La versión actual utiliza el modelo **Log-Distance Path Loss**, que permite estimar la pérdida de potencia de una señal de radiofrecuencia en función de la distancia.

La expresión general del modelo es:

\[
PL(d)=PL(d_0)+10n\log_{10}\left(\frac{d}{d_0}\right)
\]

Donde:

- \(PL(d)\): pérdida de propagación a la distancia evaluada.
- \(PL(d_0)\): pérdida de referencia.
- \(n\): exponente de pérdida de propagación.
- \(d\): distancia entre el punto de acceso y el punto evaluado.
- \(d_0\): distancia de referencia.

El RSSI estimado se obtiene considerando la potencia de transmisión y las pérdidas de propagación.

El sistema utiliza un umbral de referencia de **-67 dBm** para clasificar los puntos de cobertura.

**Importante:** los resultados son estimaciones matemáticas. No representan mediciones físicas de una instalación Wi-Fi real.

## 7. Requisitos del sistema

Para ejecutar el proyecto se necesita:

| Componente | Requisito |
|---|---|
| Sistema operativo | Windows, Linux o macOS |
| Python | 3.12 o superior |
| Node.js | 24 o superior |
| npm | 11 o superior |
| PostgreSQL | 17 |
| Git | Instalado |
| Navegador | Compatible con aplicaciones web modernas |

## 8. Instalación y configuración

### 8.1. Clonar el repositorio

```bash
git clone https://github.com/DIEGOAP232/dretec-wifi-simulator.git
cd dretec-wifi-simulator
```

### 8.2. Configurar el backend

Ingresar al directorio:

```bash
cd backend
```

Crear un entorno virtual:

```bash
python -m venv .venv
```

Activar el entorno virtual en Windows CMD:

```cmd
.venv\Scripts\activate
```

Instalar dependencias:

```bash
pip install -r requirements.txt
```

Crear el archivo `.env` a partir de `.env.example` y configurar la conexión a PostgreSQL:

```env
APP_NAME=DRETEC WiFi Simulator
APP_ENV=development
DATABASE_URL=postgresql+psycopg://dretec_app:TU_PASSWORD@localhost:5432/wifi_simulator
```

Asegurarse de que PostgreSQL esté activo y que la base de datos y el usuario configurados existan.

### 8.3. Iniciar el backend

Desde el directorio `backend/`:

```bash
python -m uvicorn app.main:app --reload
```

El backend estará disponible en:

- API: http://127.0.0.1:8000
- Documentación Swagger: http://127.0.0.1:8000/docs
- Estado del servicio: http://127.0.0.1:8000/health

### 8.4. Configurar el frontend

Abrir una segunda terminal y acceder al directorio:

```bash
cd frontend
```

Instalar las dependencias:

```bash
npm install
```

### 8.5. Iniciar el frontend

```bash
npm run dev
```

La aplicación estará disponible en:

http://localhost:5173/

## 9. API

El backend proporciona endpoints para la gestión y ejecución de simulaciones.

| Método | Endpoint | Función |
|---|---|---|
| GET | `/` | Información básica del servicio |
| GET | `/health` | Estado del backend |
| GET | `/health/database` | Comprobación de conexión a la base de datos |
| POST | `/simulations/` | Ejecutar y almacenar una simulación |
| GET | `/simulations/` | Consultar simulaciones almacenadas |

La documentación interactiva de los endpoints está disponible mediante Swagger en `/docs`.

## 10. Estructura del proyecto

```text
dretec-wifi-simulator/
│
├── backend/
│   ├── app/
│   │   ├── api/
│   │   ├── core/
│   │   ├── database/
│   │   ├── models/
│   │   ├── schemas/
│   │   ├── services/
│   │   └── main.py
│   │
│   ├── .env.example
│   ├── .gitignore
│   └── requirements.txt
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── services/
│   │   ├── types/
│   │   ├── App.tsx
│   │   ├── App.css
│   │   └── main.tsx
│   │
│   ├── package.json
│   └── vite.config.ts
│
├── .gitignore
└── README.md
```

## 11. Alcance y limitaciones de V1

La versión actual constituye una primera implementación funcional del simulador.

**Incluido en V1:**

- Escenarios rectangulares bidimensionales.
- Un único punto de acceso.
- Bandas de 2.4 GHz y 5 GHz.
- Modelo Log-Distance Path Loss.
- Cálculo de RSSI.
- Visualización mediante mapas de calor.
- Métricas de cobertura.
- Persistencia de simulaciones.

**Todavía no implementado:**

- Optimización automática mediante Particle Swarm Optimization (PSO).
- Importación y procesamiento de planos arquitectónicos.
- Modelado de paredes y materiales.
- Obstáculos físicos y atenuación por materiales.
- Múltiples puntos de acceso.
- Simulación de espacios multinivel.
- Mediciones reales mediante dispositivos Wi-Fi.

Estas funcionalidades forman parte de las líneas de evolución del proyecto y no deben considerarse características disponibles de V1.

## 12. Hoja de ruta

| Versión | Objetivo |
|---|---|
| V1 | Simulación básica, análisis RSSI y mapa de calor |
| V2 | Incorporación de obstáculos, paredes y materiales |
| V3 | Importación de planos arquitectónicos |
| V4 | Optimización de ubicación de AP mediante PSO |
| V5 | Múltiples puntos de acceso y análisis avanzado |
| V6 | Ampliación de capacidades y validación con mediciones reales |

*La hoja de ruta representa objetivos de desarrollo, no funcionalidades ya entregadas.*

## 13. Contribución

Las contribuciones, propuestas de mejora y reportes de errores son bienvenidos.

Para contribuir:

1. Realizar un fork del repositorio.
2. Crear una rama para el cambio.
3. Implementar y probar las modificaciones.
4. Enviar un Pull Request con la descripción de los cambios.

## 14. Autoría

**DRETEC**

Proyecto de desarrollo tecnológico orientado a la simulación, análisis y optimización de redes inalámbricas.

Repositorio oficial:

https://github.com/DIEGOAP232/dretec-wifi-simulator

## 15. Licencia

La licencia del proyecto está pendiente de definición. Hasta que se incorpore un archivo de licencia, no se concede automáticamente permiso para redistribuir o reutilizar el código.

---

<p align="center">
  <strong>DRETEC WiFi Simulator</strong><br>
  Ingeniería, simulación y análisis de redes inalámbricas.
</p>
