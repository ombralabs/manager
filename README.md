<p align="center">
  <img src="public/branding/ombra-c.svg" width="72" height="72" alt="Ombra Manager">
</p>

<h1 align="center">Ombra Manager</h1>

<p align="center">
  <a href="https://github.com/ombralabs/manager/releases"><img src="https://img.shields.io/github/v/release/ombralabs/manager?label=release" alt="Release"></a>
  <a href="LICENSE"><img src="https://img.shields.io/github/license/ombralabs/manager?style=flat" alt="License"></a>
  <a href="https://github.com/ombralabs/manager/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/ombralabs/manager/ci.yml?branch=main&label=CI" alt="CI"></a>
  <a href="https://github.com/ombralabs/manager/commits/main"><img src="https://img.shields.io/github/last-commit/ombralabs/manager" alt="Last Commit"></a>
  <br>
  <a href="https://github.com/ombralabs/manager/stargazers"><img src="https://img.shields.io/github/stars/ombralabs/manager?style=flat" alt="Stars"></a>
  <a href="#download-and-install"><img src="https://img.shields.io/badge/platforms-macOS%20%7C%20Windows%20%7C%20Linux-informational" alt="Platforms"></a>
  <a href="#interface-languages"><img src="https://img.shields.io/badge/UI-22%20languages-blue" alt="22 UI Languages"></a>
</p>

<p align="center">
  <a href="#download-and-install"><strong>Install</strong></a> ·
  <a href="#features">Features</a> ·
  <a href="#local-api">Local API</a> ·
  <a href="#headless-cli">CLI &amp; RPA</a> ·
  <a href="#how-it-works">Architecture</a> ·
  <a href="#comparison">Comparison</a> ·
  <a href="#security-and-privacy">Security</a> ·
  <a href="#development-and-building">Build</a> ·
  <a href="https://github.com/ombralabs/ombra">Engine &amp; SDKs</a>
</p>

<br>

<h3 align="center">Local, open-source anti-detect profile manager, window synchronizer, and RPA workspace.</h3>

<table><tr><td>
Built with <strong>Tauri v2, Rust, and Vue 3</strong>, Ombra Manager runs 100% locally with no account sign-in, no cloud dependency, no external licensing server, and no artificial profile limits. Manage isolated browser profiles backed by C++-patched <strong>Ombra Chromium</strong> builds, automate them through an <strong>AdsPower v1/v2–compatible Local API</strong>, mirror actions across windows in real time, or run visual node-based workflows via the built-in <strong>RPA engine and headless <code>ombra flow</code> CLI</strong>.
</td></tr></table>

<br>

<p align="center">
  Looking for standalone headless automation without a GUI? See <strong><a href="https://github.com/ombralabs/ombra">ombralabs/ombra</a></strong> for the compiled <strong>Ombra Chromium</strong> engine and Python / Node.js / .NET SDKs.
</p>

---

## 🧭 Four Ways to Drive the Same Profiles

Every profile lives in one local SQLite catalog and isolated data directory — control it through whichever interface fits the job, without cloud sync lag:

| Surface | Best for | Details |
|---|---|---|
| 🖥️ **Desktop Workspace** | Daily multi-account management | Native Tauri app for macOS, Windows, and Linux in **22 languages**: profiles, fingerprints, proxies, extensions, cookies, credentials/TOTP, and live window sync. |
| 🔌 **Local HTTP API** | Playwright, Puppeteer & AdsPower scripts | Drop-in **AdsPower v1/v2 compatible** API on `127.0.0.1:45678` (configurable) with Bearer auth and CDP WebSocket endpoints. |
| 🤖 **Visual RPA & `ombra flow` CLI** | No-code workflows & scheduled batch jobs | Node-based workflow editor (Vue Flow), multi-threaded runner (`1–100` threads), CSV/Excel/Google Sheets data sources, and a standalone headless CLI that runs alongside the GUI. |
| 📦 **Standalone SDKs** | CI pipelines, scrapers & containers | Use [`ombralabs/ombra`](https://github.com/ombralabs/ombra) (`ombrabrowser` on PyPI, `@ombralabs/sdk` on npm) to spawn Ombra Chromium directly from code. |

---

<a id="download-and-install"></a>
## 📥 Download and Install

Prebuilt installers and portable archives are published on [**GitHub Releases**](https://github.com/ombralabs/manager/releases) with `.sha256` checksums and JSON build manifests.

| Platform | Target | Artifacts |
|---|---|---|
| 🍎 **macOS Apple Silicon** | `darwin-arm64` | `.dmg` *(Apple Developer ID signed & notarized)*, `.tar.gz` |
| 🍎 **macOS Intel** | `darwin-x64` | `.dmg`, `.tar.gz` |
| 🪟 **Windows x64** | `windows-x64` | NSIS `.exe` installer, portable `.zip` |
| 🐧 **Linux x64** | `linux-x64` | `.deb`, `.rpm`, `.AppImage`, `.tar.xz` |

### 🚀 First-Run Setup (3 Steps)

1. **Install and open Ombra Manager** — no account registration or license key is needed.
2. **Download the browser engine** — desktop installers do not bundle Chromium. On startup (or via **Settings → Browser**), Ombra downloads the latest signed **Ombra Chromium** release from [`ombralabs/ombra`](https://github.com/ombralabs/ombra/releases), verifies its Ed25519 signature and SHA-256 checksum, and unpacks it into `engines/versions/<version>/`. You can also import an engine archive offline or pin/roll back any version.
3. **Create a profile, attach a proxy, and launch** — timezone, language, and WebRTC can auto-resolve from the proxy exit via GeoIP.

<details>
<summary>📁 Default local data directories</summary>

| OS | Default Path |
|---|---|
| 🍎 **macOS** | `~/Library/Application Support/Ombra` |
| 🪟 **Windows** | `%LOCALAPPDATA%\Ombra` |
| 🐧 **Linux** | `$XDG_DATA_HOME/Ombra` (defaults to `~/.local/share/Ombra`) |

</details>

---

<a id="features"></a>
## ✨ Features

### 🎭 Profiles, Fingerprints & Native Humanize
- **Full local catalog** — SQLite-backed profiles with groups, tags, search, notes, start URLs, bookmarks, custom Chromium launch flags, credentials with a built-in **TOTP authenticator generator**, and a **soft-delete Trash** (files stay on disk until emptied).
- **Bulk & portable operations** — bulk create, edit, and clone profiles; CSV import/export; encrypted `.tar.gz` archive import/export for moving profiles between machines.
- **Coherent engine-level fingerprints** — deterministic per-profile `seed` driving OS (`macOS` / `Windows`), OS version, GPU vendor/renderer, CPU cores, RAM, screen & DPR, touch points, timezone, locale, WebRTC, geolocation, canvas/audio noise, and storage quota. Manually edited fields are locked so regenerating a fingerprint never overwrites your overrides.
- **Native humanized input (`ombra-humanize`)** — powered by the open-source Rust crate vendored in `vendor/ombra-engine/crates/ombra-humanize` and compiled into the browser engine. Each profile gets a deterministic typing, mouse, and scroll persona derived from its 64-bit seed, with `default`, `careful`, and `fast` presets, live persona metrics in the profile editor (keys/sec, typo rate, dwell time, mouse speed), optional real-input locking during automation, and a configurable **"Paste as human"** hotkey (e.g. `Ctrl+Alt+V`).

### 🌐 Proxies, Local Relay & GeoIP
- **Protocol support** — HTTP, HTTPS, and SOCKS5 proxies with bulk import, direct-connection mode, and **exclusive proxy locks** shared across the GUI, Local API, and CLI so two profiles never silently share an IP.
- **GeoIP & health checks** — check proxy latency and exit IP, and automatically align profile timezone, language, and WebRTC IP with the proxy exit.
- **Credential-safe local relay** — authenticated proxies are routed through a per-profile local loopback relay so proxy usernames and passwords never appear in browser process arguments (`argv`).
- **Live traffic logs** — inspect per-profile connection and proxy traffic logs directly inside the workspace.

### 🪞 Window Synchronizer
- **Real-time master → follower mirroring** — replicate mouse clicks, keyboard typing, scrolling, URL navigation, tab lifecycle, and page dialogs across multiple running browser windows simultaneously.
- **Full Copy & Varied modes** — mirror actions identically or inject human-like randomized typing chunks and delays (**Varied** mode) with soft target-signature matching across windows.
- **Fine-grained control** — pause, release, or resume individual follower windows on the fly without stopping the session.

### 🤖 Visual RPA & Headless CLI (`ombra flow`)
- **Node-based workflow editor** — build reusable browser automations visually (powered by Vue Flow) with variables, branching, error policies (`interrupt`, `skip`, `branch`), subflows, a built-in template library, live step debugger, and execution journal.
- **Rich built-in nodes** — web/CDP actions (without calling `Runtime.enable`), network listeners, file & clipboard operations, **CSV / Excel (`.xlsx`) / Google Sheets** read & write, **IMAP email** parsing, **captcha solver** APIs, and **OpenAI** chat/image nodes.
- **Scalable execution** — run tasks across `1–100` threads in either **`queue` mode** (shared pool of profiles working through deduplicated rows) or **`per_profile` mode**, with checkpointed `retry --failed` recovery.
- **Side-by-side headless CLI** — run flows unattended via `ombra flow` on the same data directory while the desktop window stays open.

### 🧩 Extensions & Cookies
- **Extension library** — download directly from the Chrome Web Store or import local `.crx`, `.zip`, and unpacked folders; assign reusable extension sets per profile or per group.
- **Cookie management** — import and export cookies in **JSON** or **Netscape** format with live CDP injection into active profiles.

### 📦 Engine Version Management
- **Zero-trust downloads** — fetches stable public releases from [`ombralabs/ombra`](https://github.com/ombralabs/ombra/releases) and verifies `release.json` against the pinned Ed25519 public key ([`src-tauri/engine-signing.pub`](src-tauri/engine-signing.pub)) plus exact archive size, platform, minimum Manager version, and SHA-256 digest before extraction.
- **Immutable version slots** — installed builds live side-by-side under `engines/versions/<version>/`, enabling instant version switching, rollback, and offline archive import without disturbing running profiles.

<a id="interface-languages"></a>
<details>
<summary>🌍 <strong>22 Bundled Interface Languages</strong></summary>

English (`en`) · Русский (`ru`) · Deutsch (`de`) · Español (`es`) · Filipino (`fil`) · Français (`fr`) · हिंदी (`hi`) · Bahasa Indonesia (`id`) · Italiano (`it`) · 日本語 (`ja`) · ខ្មែរ (`km`) · 한국어 (`ko`) · Nederlands (`nl`) · Polski (`pl`) · Português (`pt`) · Română (`ro`) · ไทย (`th`) · Türkçe (`tr`) · Українська (`uk`) · Tiếng Việt (`vi`) · 简体中文 (`zh-Hans`) · 繁體中文 (`zh-Hant`)

</details>

---

<a id="how-it-works"></a>
## 🏗️ How It Works

```mermaid
flowchart LR
    UI["🖥️ Desktop UI<br/>Vue 3 · 22 Languages"]
    API["🔌 Local HTTP API<br/>127.0.0.1:45678 · AdsPower v1/v2"]
    CLI["⚡ Headless CLI<br/>ombra flow"]

    Core["🦀 Rust Core (Tauri v2)<br/>SQLite · Supervisor · Relay · Sync · RPA"]
    Engine["🌐 Ombra Chromium<br/>Ed25519-verified C++ Engine"]
    Profiles[("🔐 Local Storage / APFS Vault<br/>Profiles · Cookies · Keys")]
    CDP["🤖 Playwright / Puppeteer<br/>Direct Loopback CDP"]

    UI --> Core
    API --> Core
    CLI --> Core
    Core -->|"verify + spawn + local proxy relay"| Engine
    Engine <--> Profiles
    API -.->|"returns ws.puppeteer"| CDP
    CDP -.->|"loopback CDP"| Engine
```

---

<a id="local-api"></a>
## 🔌 Local API (AdsPower v1/v2 Compatible)

Enable the Local API in **Settings** (`http://127.0.0.1:45678` by default, port configurable). Existing scripts written for AdsPower Local API v1 or v2 work out of the box — simply point them at Ombra's port and pass `Authorization: Bearer <api_key>` when API key protection is enabled.

### Quick Start with Playwright / Puppeteer

**Node.js (Puppeteer):**

```js
import puppeteer from "puppeteer-core";

const base = "http://127.0.0.1:45678";
const headers = process.env.OMBRA_API_KEY
  ? { Authorization: `Bearer ${process.env.OMBRA_API_KEY}` }
  : {};

const res = await fetch(`${base}/api/v1/browser/start?serial_number=1`, {
  headers,
}).then((r) => r.json());
if (res.code !== 0) throw new Error(res.msg);

const browser = await puppeteer.connect({
  browserWSEndpoint: res.data.ws.puppeteer,
  defaultViewport: null,
});
const page = await browser.newPage();
await page.goto("https://example.com");
await browser.close();

await fetch(`${base}/api/v1/browser/stop?serial_number=1`, { headers });
```

**Python (Playwright):**

```python
import json
import os
import urllib.request
from playwright.sync_api import sync_playwright

base = "http://127.0.0.1:45678"
api_key = os.environ.get("OMBRA_API_KEY")
headers = {"Authorization": f"Bearer {api_key}"} if api_key else {}

req = urllib.request.Request(
    f"{base}/api/v2/browser-profile/start?profile_no=1", headers=headers
)
res = json.loads(urllib.request.urlopen(req).read())
assert res["code"] == 0, res["msg"]

with sync_playwright() as pw:
    browser = pw.chromium.connect_over_cdp(res["data"]["ws"]["puppeteer"])
    page = browser.contexts[0].new_page()
    page.goto("https://example.com")
    print(page.title())
    browser.close()

stop_req = urllib.request.Request(
    f"{base}/api/v2/browser-profile/stop?profile_no=1", headers=headers
)
urllib.request.urlopen(stop_req).read()
```

See also [`tools/api-examples/adspower-puppeteer.js`](tools/api-examples/adspower-puppeteer.js).

<details>
<summary>📡 <strong>Supported Local API Endpoints</strong></summary>

| Domain | Endpoints |
|---|---|
| 💓 **Health** | `/status` |
| 🌐 **Browser lifecycle** | `/api/v1/browser/{start,stop,active,local-active}` · `/api/v2/browser-profile/{start,stop,active}` |
| 👤 **Profiles & cookies** | `/api/v1/user/{create,update,list,delete,regroup,delete-cache}` · `/api/v2/browser-profile/{create,update,list,delete,delete-cache,cookies}` |
| 📁 **Groups** | `/api/v1/group/{create,update,list}` |
| 🌍 **Proxies** | `/api/v2/proxy-list/{create,update,delete,list}` |
| 🧩 **Extensions** | `/api/v1/application/list` · `/api/v2/category/list` |

All endpoints accept both `GET` and `POST` parameters.

</details>

---

<a id="headless-cli"></a>
## ⚡ Headless CLI (`ombra flow`)

The `ombra` executable inside the desktop bundle doubles as a headless RPA runner that shares the same catalog, database locks, and proxy locks with the open desktop app:

```sh
# Optional convenience alias on macOS
alias ombra='/Applications/Ombra.app/Contents/MacOS/ombra'

# Validate a workflow file before running
ombra flow validate tools/flows/examples/login-csv.json

# Run a shared URL/task queue across 3 profiles in parallel with JSON output
ombra flow run tools/flows/examples/login-csv.json \
  --serial 1,2,3 \
  --distribution queue \
  --data tools/flows/examples/login-csv.csv \
  --threads 3 \
  --json

# Resume only failed or interrupted items from a previous run
ombra flow retry <task_id> --failed
```

📖 Full CLI reference, exit codes, secret handling, and real-world workflow examples (`login-csv`, `google-search`, `cian`): [**`docs/automation-cli.md`**](docs/automation-cli.md).

---

<a id="comparison"></a>
## ⚖️ Comparison

A transparent comparison against commercial cloud anti-detect browsers and leading open-source profile managers:

| Capability | **Ombra Manager** | Commercial SaaS *(AdsPower, Multilogin, GoLogin)* | Donut Browser | ShardBrowser | CloakBrowser-Manager | FoxProfile |
|---|---|---|---|---|---|---|
| **Architecture** | 🖥️ Native Desktop *(Tauri / Rust / Vue 3)* | ☁️ Desktop + Cloud SaaS | 🖥️ Native Desktop *(Tauri / Rust)* | 🖥️ Native Desktop *(Tauri / Rust)* | 🐳 Self-hosted Web *(Docker + VNC)* | 🌐 Self-hosted Web / Desktop |
| **Manager License** | ✅ **`GPL-3.0-only`** | ❌ Proprietary | ✅ `AGPL-3.0` | ✅ `MIT` | ✅ `MIT` *(UI/wrappers)* | ✅ `MIT` |
| **Account / Telemetry** | ✅ **None (100% local)** | ❌ Mandatory cloud account | ✅ None (local) | ✅ None (local) | ✅ Self-hosted | ✅ Self-hosted |
| **Profile Count Limits** | ✅ **Unlimited** | ❌ Tiered subscription | ✅ Unlimited | ✅ Unlimited | ✅ Unlimited | ✅ Unlimited |
| **Browser Engine** | ⚙️ C++-patched Ombra Chromium *(separate binary)* | 🔒 Proprietary Chromium / Firefox | 🔒 Wayfern Chromium *(closed binary)* | 🔒 Patched Chromium *(closed binary)* | ⚠️ CloakBrowser Chromium *(Binary License)* | ✅ Camoufox + `fingerprint-chromium` *(100% OSS)* |
| **Native Humanized Input** | ✅ **Built into engine + persona preview** | ⚠️ Basic / RPA only | ❌ No | ❌ No | ❌ No | ❌ No |
| **Local API** | ✅ **AdsPower v1/v2 drop-in + CDP** | ✅ Vendor API + CDP | ⚠️ CDP only | ✅ Local HTTP API + MCP + SDKs | ✅ CDP via API | ✅ REST API + MCP |
| **Window Synchronizer** | ✅ **Built-in (Full Copy & Varied)** | ⚠️ Paid tiers | ❌ No | ❌ No | ❌ No | ❌ No |
| **Visual RPA + Headless CLI** | ✅ **Built-in (`ombra flow` + Vue Flow)** | ⚠️ Paid tiers / limited | ❌ No | ❌ No | ❌ No | ❌ No |
| **Encrypted Local Vault + 2FA** | ✅ **Optional macOS APFS Vault + TOTP 2FA** | ⚠️ Cloud storage | ⚠️ Local files | ⚠️ Local files | ⚠️ Docker volumes | ⚠️ Local files |

> 💡 **Choosing the right tool:** Pick **CloakBrowser-Manager** if you specifically need remote Linux Docker + browser-based VNC access; pick **FoxProfile** if you need a 100% open-source Firefox (`Camoufox`) engine; pick **Ombra Manager** if you want a full-featured native desktop replacement for commercial anti-detect suites with AdsPower API compatibility, window sync, visual RPA, native humanization, and zero cloud lock-in.

---

<a id="security-and-privacy"></a>
## 🛡️ Security and Privacy

- 🔒 **100% local & autonomous** — no account sign-in, no telemetry, no crash beacons, and no remote kill-switch or licensing check.
- ✍️ **Cryptographic engine verification** — every downloaded browser release is verified against a pinned Ed25519 public key ([`src-tauri/engine-signing.pub`](src-tauri/engine-signing.pub)) and SHA-256 digest before extraction, with path-traversal and symlink checks during unpacking.
- 🧱 **Hardened Local API** — binds strictly to `127.0.0.1`, rejects browser-originated requests (`Origin` / `Sec-Fetch-Site`), enforces a DNS-rebinding `Host` allowlist, and supports Bearer API-key authentication.
- 🔀 **Credential-safe proxy relay** — upstream proxy passwords stay in memory inside the local loopback relay and are never passed on Chromium's command line.
- 🔑 **Local key storage (`secrets.key`)** — stores SQLite secret encryption keys locally with `0600` Unix permissions without creating OS Keychain prompts. See [**`docs/local-keys.md`**](docs/local-keys.md) for the exact threat model and backup guidance.
- 🏦 **Optional macOS Encrypted APFS Vault + 2FA** — opt-in full AES-256 APFS sparsebundle encryption (`Profiles.sparsebundle`) for SQLite, profile folders, extensions, RPA artifacts, and logs, protected by PBKDF2-HMAC-SHA256 (`600,000` iterations), XChaCha20-Poly1305 key wrapping, RFC 6238 TOTP 2FA, 8×128-bit single-use recovery codes, exponential brute-force backoff, and a watchdog process that unmounts the vault on exit or crash. See [**`docs/profile-security.md`**](docs/profile-security.md).

---

<a id="development-and-building"></a>
## 🛠️ Development and Building

### Prerequisites

- **Node.js 22+** (22.12+ or 24 LTS) and `npm`
- **Rust toolchain** pinned in [`rust-toolchain.toml`](rust-toolchain.toml) (`1.98.1` with `clippy` and `rustfmt`)
- [**Tauri v2 system prerequisites**](https://v2.tauri.app/start/prerequisites/) for your OS

### Run Locally & Verify

```sh
# Install frontend dependencies
npm ci

# Typecheck, run Vue unit tests, and build frontend
npm run check:web && npm run build

# Run Rust tests and clippy with warnings denied
cargo test --locked --manifest-path src-tauri/Cargo.toml
cargo clippy --locked --all-targets --manifest-path src-tauri/Cargo.toml -- -D warnings

# Run release script tests
node --test tools/release/*.node-test.mjs

# Launch Ombra Manager in development mode
npm run tauri -- dev
```

### Build Release Installers

```sh
npm run build:desktop -- darwin-arm64   # or darwin-x64, windows-x64, linux-x64
```

Outputs (installers, archives, `.sha256` checksums, and JSON manifests) are written to `artifacts/`. See [**`docs/BUILDING.md`**](docs/BUILDING.md) for Linux apt dependencies, macOS Developer ID signing & notarization, and custom engine release URLs.

---

<a id="repository-structure"></a>
## 🗂️ Repository Structure and Documentation

```text
.
├── src/                         # Vue 3 + TypeScript + Pinia frontend (22 i18n locales)
├── src-tauri/
│   ├── src/
│   │   ├── api/                 # AdsPower v1/v2-compatible Local HTTP API (Axum)
│   │   ├── cli/                 # Headless `ombra flow` CLI
│   │   ├── engine/              # Ed25519-verified engine updater, version slots, CDP client
│   │   ├── fingerprint/         # Coherent fingerprint generator, validator & resolver
│   │   ├── flow/                # Visual RPA interpreter, task queue, Excel/Sheets/IMAP/AI ops
│   │   ├── relay/               # Per-profile authenticating proxy relay & GeoIP lookup
│   │   ├── security/            # Local key management & macOS APFS + 2FA vault
│   │   ├── store/               # SQLite catalog, migrations, cookies, extensions, backups
│   │   ├── supervisor/          # Profile process lifecycle & cross-process locks
│   │   ├── sync/                # Master → follower Window Synchronizer
│   │   └── humanize.rs          # Humanize persona configuration & preview
│   └── engine-signing.pub       # Pinned Ed25519 public key for engine releases
├── vendor/ombra-engine/crates/
│   └── ombra-humanize/          # Vendored GPL-3.0-only humanize persona crate
├── tools/
│   ├── api-examples/            # Local API integration examples
│   ├── flows/examples/          # Ready-to-import RPA workflow templates
│   └── release/                 # Cross-platform build, notarization & smoke scripts
└── docs/                        # Technical guides and references
```

### 📚 Documentation Index

- [**`docs/BUILDING.md`**](docs/BUILDING.md) — Cross-platform installer builds, macOS notarization, and engine release verification format
- [**`docs/automation-cli.md`**](docs/automation-cli.md) — `ombra flow` headless CLI reference, queue distribution, and workflow examples
- [**`docs/automation-cdp-methods.md`**](docs/automation-cdp-methods.md) — Exact CDP methods invoked by Ombra RPA (no `Runtime.enable`)
- [**`docs/local-keys.md`**](docs/local-keys.md) — Local key files, Keychain migration, and security boundaries
- [**`docs/profile-security.md`**](docs/profile-security.md) — Encrypted macOS APFS vault, TOTP 2FA, recovery codes, and watchdog unmount
- [**`docs/humanize-manual-check.md`**](docs/humanize-manual-check.md) — Manual verification checklist for humanized input personas

---

## 🤝 Contributing

Contributions are welcome! Please read [`AGENTS.md`](AGENTS.md) before opening a Pull Request:

- Branch off the latest `main` and keep one task per branch/PR.
- Ensure both CI checks (**Vue typecheck, tests and build** and **Rust tests and clippy**) pass locally before pushing.
- Keep Ombra Manager 100% local and autonomous — no mandatory accounts, external license gates, or telemetry.

---

## 📄 License

Ombra Manager — including the desktop application and the vendored [`vendor/ombra-engine/crates/ombra-humanize`](vendor/ombra-engine/crates/ombra-humanize) crate — is free and open-source software licensed under the **GNU General Public License v3.0 only (`GPL-3.0-only`)**. See [`LICENSE`](LICENSE) and [`NOTICE`](NOTICE) for full license and trademark terms.

Compiled **Ombra Chromium** browser engine binaries downloaded at runtime from [`ombralabs/ombra/releases`](https://github.com/ombralabs/ombra/releases) are separate works distributed under their own license terms.

---

## 🔗 Links

- 🌐 **Website** — [ombrabrowser.dev](https://ombrabrowser.dev)
- 🚀 **Desktop Releases** — [github.com/ombralabs/manager/releases](https://github.com/ombralabs/manager/releases)
- 🧠 **Ombra Chromium Engine & SDKs** — [github.com/ombralabs/ombra](https://github.com/ombralabs/ombra)
- 🐛 **Issues & Feature Requests** — [github.com/ombralabs/manager/issues](https://github.com/ombralabs/manager/issues)
- 🏢 **Organization** — [github.com/ombralabs](https://github.com/ombralabs)
