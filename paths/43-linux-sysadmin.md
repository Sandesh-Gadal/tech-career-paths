# Linux Systems Administrator

> Installs, configures, secures and keeps servers running.

| | |
|---|---|
| **Builds on** | Foundations command line |
| **Common job titles** | Linux Administrator, Systems Administrator, Systems Engineer |
| **Related paths** | [DevOps](05-devops.md), [Network Engineer](41-network-engineering.md) |

## 🟢 Beginner
| Topic | What to master |
|---|---|
| **Shell** | Navigation, file operations, text tools (`grep`, `sed`, `awk`, `find`), pipes and redirection |
| **Files and permissions** | Ownership, `chmod`/`chown`, special permissions, links |
| **Users and groups** | Adding users, `sudo`, password policies |
| **Packages** | `apt`, `dnf`, repositories, updates |
| **Processes and services** | `ps`, `kill`, `systemctl`, `journalctl` |
| **Networking** | `ip`, `ss`, SSH and key-based login, basic firewall (`ufw`, `firewalld`) |
| **Editors** | vim or nano |

**Build:** A hardened web server you set up by hand (users, SSH keys, firewall, Nginx, HTTPS). Aim for Linux+ or RHCSA.

## 🟡 Intermediate
| Topic | What to master |
|---|---|
| **Storage** | Partitions, file systems, LVM, RAID, mounting, `fstab`, disk usage |
| **Boot process** | BIOS/UEFI, GRUB, systemd targets, recovery mode |
| **Scheduling** | cron, systemd timers |
| **Shell scripting** | Bash scripts with error handling, logging |
| **Logging and monitoring** | rsyslog, log rotation, basic monitoring (Netdata, Prometheus node exporter) |
| **Backups** | rsync, snapshots, restore tests |
| **Services** | Nginx/Apache, DNS (BIND), DHCP, NFS, Samba |
| **Security** | SELinux/AppArmor, fail2ban, patching, auditd |

**Build:** A small multi-server environment with central logging, monitoring and automated backups.

## 🔴 Advanced
| Topic | What to master |
|---|---|
| **Automation** | Ansible for fleet configuration |
| **Performance tuning** | CPU, memory, I/O, network analysis (`sar`, `perf`, `iostat`) |
| **Kernel** | Kernel parameters (`sysctl`), modules, upgrades |
| **High availability** | Pacemaker/Corosync, keepalived, load balancers |
| **Virtualisation and containers** | KVM, Proxmox, Docker, Podman |
| **Identity** | LDAP, FreeIPA, Active Directory integration |
| **Compliance** | CIS benchmarks, auditing |

**Build:** An automated, HA server fleet with CIS hardening, managed entirely with Ansible. Aim for RHCE.

## 🤖 How AI is changing this role
| | |
|---|---|
| **Being automated** | Routine commands, scripts, config files |
| **Growing in value** | Automation at scale, troubleshooting, security |
| **How to stay ahead** | Move toward automation (Ansible), cloud and SRE work |

## 🧰 Key tools
| Category | Tools |
|---|---|
| Distros | Ubuntu, RHEL/Rocky/Alma, Debian |
| Automation | Ansible, Bash |
| Virtualisation | KVM, Proxmox, Podman, Docker |
| Certifications | Linux+, LFCS, RHCSA, RHCE |

## ✅ You've mastered it when
- [ ] You can rebuild, secure and recover any server in your fleet, from automation
