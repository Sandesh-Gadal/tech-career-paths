# Network Engineer / Network Automation (NetDevOps)

> Designs, builds and automates the networks that everything runs on.

| | |
|---|---|
| **Builds on** | Foundations networking |
| **Common job titles** | Network Engineer, Network Automation Engineer, NetDevOps Engineer |
| **Related paths** | [Cloud](07-cloud.md), [Linux SysAdmin](43-linux-sysadmin.md), [IoT](18-iot.md) |

## 🟢 Beginner
| Topic | What to master |
|---|---|
| **OSI and TCP/IP models** | Layers, encapsulation |
| **IP addressing** | IPv4, subnetting, CIDR, IPv6 basics, NAT |
| **Switching** | MAC addresses, VLANs, trunking, spanning tree |
| **Routing** | Static routes, default gateways, routing tables |
| **Core services** | DHCP, DNS, ARP, ICMP |
| **Troubleshooting** | `ping`, `traceroute`, `nslookup`/`dig`, Wireshark |

**Build:** A lab network (Packet Tracer, GNS3 or Containerlab) with VLANs, routing and DHCP. Aim for CCNA.

## 🟡 Intermediate
| Topic | What to master |
|---|---|
| **Dynamic routing** | OSPF, BGP basics, route redistribution |
| **Security** | Firewalls, ACLs, VPNs (IPsec, WireGuard), 802.1X |
| **Wireless** | Wi-Fi standards, channels, controllers |
| **Load balancing** | L4 vs L7, HAProxy, F5 |
| **Network automation** | Python (Netmiko, NAPALM), Ansible network modules |
| **Cloud networking** | VPCs, transit gateways, hybrid connectivity |

**Build:** Automate config backup and compliance checks for a multi-device lab with Python/Ansible.

## 🔴 Advanced
| Topic | What to master |
|---|---|
| **BGP at scale** | Policies, communities, peering, anycast |
| **Data centre networking** | Spine-leaf, EVPN-VXLAN, ECMP |
| **Software-defined networking** | SD-WAN, intent-based networking |
| **NetDevOps** | Source of truth (NetBox), CI/CD for network config, testing (Batfish) |
| **Telemetry** | Streaming telemetry, gNMI, SNMP, flow analysis |
| **Kubernetes networking** | CNI, Cilium, eBPF, service meshes |

**Build:** A CI/CD pipeline that validates and deploys network changes from a source of truth.

## 🤖 How AI is changing this role
| | |
|---|---|
| **Being automated** | Config generation, troubleshooting suggestions |
| **Growing in value** | Network design, automation pipelines, security |
| **How to stay ahead** | Network automation plus AI ops is the growth path |

## 🧰 Key tools
| Category | Tools |
|---|---|
| Labs | Cisco Packet Tracer, GNS3, Containerlab, EVE-NG |
| Automation | Python, Netmiko, NAPALM, Nornir, Ansible, NetBox, Batfish |
| Analysis | Wireshark, tcpdump |
| Certifications | CCNA, CCNP, JNCIA, DevNet |

## ✅ You've mastered it when
- [ ] You can design, automate and troubleshoot a multi-site network without touching devices by hand
