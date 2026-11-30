<div align="center">

<img src="./media/v2x-ui-logo.svg" alt="v2x-ui Logo" width="720" />

<br/><br/>

[![GitHub Release](https://img.shields.io/github/v/release/v2hype/v2x-ui?style=for-the-badge&color=2563eb&labelColor=090c14)](https://github.com/v2hype/v2x-ui/releases/latest)
[![Telegram Channel](https://img.shields.io/badge/Telegram-@v2hype-26A5E4?style=for-the-badge&logo=telegram&logoColor=white&labelColor=090c14)](https://t.me/v2hype)
[![GitHub](https://img.shields.io/badge/GitHub-v2hype-181717?style=for-the-badge&logo=github&logoColor=white&labelColor=090c14)](https://github.com/v2hype)
[![License](https://img.shields.io/github/license/v2hype/v2x-ui?style=for-the-badge&color=3b82f6&labelColor=090c14)](./LICENSE)

**A sleek, modern, high-performance web control panel built on Xray-core — featuring a Black & Blue Dark / White & Blue Light UI, multi-protocol support, multi-node management, and built-in Telegram & Discord bots.**

[English](./README.md) • [فارسی](./README.fa_IR.md)

</div>

---

## Quick Install

Run the one-line installer as `root` on any supported Linux server (Ubuntu 20+, Debian 11+, CentOS/Alma/Rocky 8+, Fedora, Arch):

```bash
bash <(curl -Ls https://raw.githubusercontent.com/v2hype/v2x-ui/main/install.sh)
```

### Install a Specific Version

```bash
VERSION=v1.0.0 bash <(curl -Ls "https://raw.githubusercontent.com/v2hype/v2x-ui/main/install.sh") "$VERSION"
```

---

## Key Features

- **Modern Redesigned UI:** Crisp **Black & Blue** Dark Mode and **White & Blue** Light Mode, centered glassmorphic login, smooth sidebar navigation with `⌘K` / `Ctrl+K` Command Palette, and clean monochrome protocol tags.
- **Multi-Protocol Support:**
  - `VLESS` (Vision, Reality, XHTTP, gRPC, WS, TCP, KCP)
  - `VMess` & `Trojan`
  - `Shadowsocks` (including 2022)
  - `AmneziaWG` & `WireGuard`
  - `Hysteria2` & `TUIC v5`
  - `MTProto` (multi-secret sidecar), `MASQUE`, `HTTP`, `Mixed`, `Tunnel`
- **Multi-Node Management:** Control multiple remote `v2x-ui` servers from a single master panel with mTLS, certificate pinning, and automatic traffic/sync reconciliation.
- **Hot-Reload Config Engine:** Applies inbound and client changes via Xray gRPC API without dropping active connections.
- **Traffic & Quota Control:** Real-time per-client and per-inbound traffic tracking, expiry dates, IP limits, periodic resets (hourly/daily/weekly/monthly), and client groups.
- **Subscription Server:** Dedicated subscription endpoint supporting Raw, JSON, and Clash/Mihomo YAML with per-inbound host overrides.
- **Bots & Alerts:** Built-in Telegram bot, Discord bot, and SMTP email alerts for traffic, expiry, CPU/RAM, and login events.
- **Multi-Language & Calendar:** 14 built-in languages including English and Persian (with Jalali calendar support).
- **Database Flexibility:** SQLite by default, with optional PostgreSQL (`XUI_DB_TYPE=postgres`).

---

## Docker Deployment

```bash
mkdir -p v2x-ui && cd v2x-ui
curl -fsSL https://raw.githubusercontent.com/v2hype/v2x-ui/main/docker-compose.yml -o docker-compose.yml
docker compose up -d
```

---

## Server Management CLI

After installation, run `x-ui` in your terminal to open the **v2x-ui Management Console** for:

- Updating panel & Xray-core directly from GitHub (`v2hype/v2x-ui`)
- Resetting admin username, password, port, or web base path
- Managing SSL certificates (ACME / Cloudflare DNS)
- Enabling BBR, Firewall rules, IP Limits, and viewing live logs

---

## Creator & Community

<div align="left">

- **Telegram Channel:** [@v2hype](https://t.me/v2hype)
- **GitHub:** [github.com/v2hype](https://github.com/v2hype)

</div>

---

## License

This project is licensed under the [GPL-3.0 License](./LICENSE).
