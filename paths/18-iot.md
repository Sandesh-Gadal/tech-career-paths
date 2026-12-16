# IoT Engineer

> Connects physical devices to the cloud and builds systems that collect, process and act on their data.

| | |
|---|---|
| **Builds on** | [Embedded](17-embedded.md) Beginner and [Backend](02-backend.md) Beginner |
| **Common job titles** | IoT Engineer, IoT Solutions Developer, Connected Devices Engineer |
| **Related paths** | [Network Engineer](41-network-engineering.md), [Data Engineering](09-data-engineering.md) |

## 🟢 Beginner
| Topic | What to master |
|---|---|
| **Devices** | ESP32, Raspberry Pi, sensors and actuators, reading sensor data |
| **Connectivity** | Wi-Fi, Bluetooth Low Energy basics |
| **MQTT** | Brokers, topics, publish/subscribe, QoS levels, retained messages |
| **Dashboards** | Node-RED, Grafana, simple web dashboards |
| **Time-series data** | Storing sensor readings, timestamps |

**Build:** A home sensor network that publishes over MQTT to a dashboard with alerts.

## 🟡 Intermediate
| Topic | What to master |
|---|---|
| **Cloud IoT platforms** | AWS IoT Core, Azure IoT Hub: device registry, rules, routing |
| **Device management** | Provisioning, device shadows/twins, fleet grouping, OTA updates |
| **Protocols** | CoAP, LwM2M, HTTP vs MQTT trade-offs, MQTT 5 features |
| **Low-power networks** | LoRaWAN, Zigbee, Thread/Matter, NB-IoT, LTE-M |
| **Edge computing** | Processing on gateways, store-and-forward, intermittent connectivity |
| **Time-series databases** | InfluxDB, TimescaleDB, retention, downsampling |
| **Security** | Device certificates, TLS on constrained devices, secure provisioning |

**Build:** A fleet of devices provisioned with certificates, managed through a cloud platform with OTA updates.

## 🔴 Advanced
| Topic | What to master |
|---|---|
| **Scale** | Millions of devices, broker clustering, back-pressure, message ordering |
| **Industrial IoT** | Modbus, OPC UA, SCADA, PLC integration, digital twins |
| **Edge AI** | Running ML models on devices (TinyML, TensorFlow Lite Micro) |
| **Streaming analytics** | Real-time anomaly detection, Kafka/Flink on sensor streams |
| **Security depth** | Secure boot, hardware roots of trust, threat modelling for devices |
| **Reliability** | Offline operation, conflict resolution, battery life planning |
| **Standards and compliance** | Matter certification, radio regulations, ETSI EN 303 645 |

**Build:** An industrial monitoring system with edge anomaly detection and secure fleet management.

## 🤖 How AI is changing this role
| | |
|---|---|
| **Being automated** | Device code templates, dashboards, data pipelines |
| **Growing in value** | Fleet reliability, security, edge AI deployment |
| **How to stay ahead** | Learn to run small models on devices (TinyML, edge AI) |

## 🧰 Key tools
| Category | Tools |
|---|---|
| Hardware | ESP32, Raspberry Pi, Arduino, LoRa modules |
| Brokers | Mosquitto, EMQX, HiveMQ |
| Cloud | AWS IoT, Azure IoT Hub, ThingsBoard |
| Data | InfluxDB, TimescaleDB, Grafana, Node-RED |

## ✅ You've mastered it when
- [ ] You can build a device fleet that reports securely, updates over the air and survives bad networks
