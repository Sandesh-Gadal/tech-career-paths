# Robotics Software Engineer

> Writes software that lets robots sense, plan and move in the physical world.

| | |
|---|---|
| **Builds on** | Foundations, Python and C++, linear algebra |
| **Common job titles** | Robotics Engineer, Robotics Software Engineer, Autonomy Engineer, Perception Engineer |
| **Related paths** | [Embedded](17-embedded.md), [Computer Vision](39-computer-vision.md), [Automotive](46-automotive.md) |

## 🟢 Beginner
| Topic | What to master |
|---|---|
| **Maths** | Vectors, matrices, rotations, coordinate frames, trigonometry |
| **ROS 2 basics** | Nodes, topics, publishers/subscribers, services, launch files |
| **Sensors and actuators** | Encoders, IMUs, cameras, LiDAR, motors, servos |
| **Simulation** | Gazebo or Webots, URDF robot descriptions |
| **Control basics** | Open vs closed loop, PID control |

**Build:** A simulated mobile robot driven over ROS 2 with PID speed control.

## 🟡 Intermediate
| Topic | What to master |
|---|---|
| **Kinematics** | Forward and inverse kinematics, Jacobians, differential drive |
| **Transforms** | `tf2`, frame trees, homogeneous transforms |
| **State estimation** | Kalman filter, extended Kalman filter, particle filters, sensor fusion |
| **Localisation and mapping** | SLAM (Cartographer, SLAM Toolbox), occupancy grids |
| **Navigation** | Nav2, costmaps, path planning (A*, Dijkstra, RRT), obstacle avoidance |
| **Perception** | OpenCV, point clouds (PCL), object detection |
| **Manipulation** | MoveIt, grasping, motion planning for arms |

**Build:** A robot (simulated or real) that maps a room, localises and navigates to goals.

## 🔴 Advanced
| Topic | What to master |
|---|---|
| **Advanced control** | Model predictive control, LQR, impedance control |
| **Trajectory optimisation** | Smooth, dynamically feasible paths |
| **Robot learning** | Reinforcement learning, imitation learning, sim-to-real transfer, foundation models for robots |
| **Real-time systems** | Real-time Linux, deterministic execution, ROS 2 QoS and DDS |
| **Multi-robot systems** | Coordination, fleet management |
| **Safety** | Functional safety, fail-safes, ISO 10218/13482 |
| **Hardware integration** | Drivers, calibration, embedded controllers |

**Build:** A real robot doing autonomous pick-and-place or navigation reliably.

## 🤖 How AI is changing this role
| | |
|---|---|
| **Being automated** | Control code templates, simulation setup |
| **Growing in value** | Real-world robustness, safety, robot learning |
| **How to stay ahead** | Robot foundation models are rising: learn imitation and RL methods |

## 🧰 Key tools
| Category | Tools |
|---|---|
| Frameworks | ROS 2, Nav2, MoveIt, OpenCV, PCL |
| Simulation | Gazebo, NVIDIA Isaac Sim, Webots, MuJoCo |
| Languages | C++, Python |
| Hardware | Raspberry Pi, Jetson, TurtleBot |

## ✅ You've mastered it when
- [ ] A robot running your code navigates and manipulates objects reliably in the real world
