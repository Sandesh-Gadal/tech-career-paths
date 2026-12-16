# Cryptography Engineer

> Designs and implements cryptographic systems correctly: encryption, signatures, protocols and key management.

| | |
|---|---|
| **Builds on** | [Systems Programmer](19-systems-programming.md) Beginner, maths (number theory, probability) |
| **Common job titles** | Cryptography Engineer, Applied Cryptographer, PKI Engineer |
| **Related paths** | [Security Engineer](14-security-engineering.md), [Blockchain](20-blockchain.md) |

## 🟢 Beginner
| Topic | What to master |
|---|---|
| **Building blocks** | Hashes, MACs, symmetric encryption (AES), asymmetric (RSA, ECC), signatures, key exchange |
| **Modes and AEAD** | ECB's problems, CBC, CTR, GCM, ChaCha20-Poly1305 |
| **Randomness** | CSPRNGs, nonces, IVs |
| **Using libraries correctly** | libsodium, high-level APIs, never rolling your own |
| **Password storage** | Argon2, bcrypt, scrypt |

**Build:** Solve the Cryptopals challenges sets 1-3.

## 🟡 Intermediate
| Topic | What to master |
|---|---|
| **Protocols** | TLS 1.3, Noise, Signal protocol, SSH |
| **PKI** | Certificates, CAs, chains, revocation, certificate transparency |
| **Key management** | KMS, HSMs, rotation, envelope encryption |
| **Attacks** | Padding oracles, timing attacks, nonce reuse, length extension |
| **Maths** | Modular arithmetic, groups, elliptic curves |

**Build:** Finish Cryptopals and implement a secure messaging protocol with a library.

## 🔴 Advanced
| Topic | What to master |
|---|---|
| **Post-quantum cryptography** | ML-KEM, ML-DSA, hybrid schemes, migration |
| **Advanced constructions** | Zero-knowledge proofs, MPC, homomorphic encryption, threshold signatures |
| **Side channels** | Constant-time code, power and cache attacks |
| **Formal methods** | Protocol verification (ProVerif, Tamarin) |
| **Auditing** | Reviewing crypto code and protocols |

**Build:** A post-quantum migration plan and implementation, or an audited cryptographic library.

## 🤖 How AI is changing this role
| | |
|---|---|
| **Being automated** | Using standard libraries correctly (AI helps) |
| **Growing in value** | Protocol design, post-quantum migration, auditing |
| **How to stay ahead** | Post-quantum migration will be a decade-long, in-demand project |

## 🧰 Key tools
| Category | Tools |
|---|---|
| Libraries | libsodium, OpenSSL, BoringSSL, RustCrypto, Tink |
| Learning | Cryptopals, *Serious Cryptography*, *Real-World Cryptography*, Dan Boneh's course |

## ✅ You've mastered it when
- [ ] You can design and review cryptographic systems and spot subtle misuse
