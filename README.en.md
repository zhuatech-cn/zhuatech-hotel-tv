[简体中文](README.md) | **English**

# ZhuaTech Hotel TV Platform

> A source-available enterprise project by [ZhuaTech](https://www.zhuatech.cn/en.html) for connected devices, edge operations, and multi-screen experiences.

ZhuaTech Hotel TV Platform provides a practical, self-hosted foundation for connected devices, edge operations, and multi-screen experiences. It is designed for device operators, field teams, service managers, and platform administrators, with clear business records, controlled workflows, operational visibility, and auditable actions.

This repository is intended for learning, technical evaluation, and non-commercial collaboration. The included implementation, tests, database resources, and container configuration provide a reproducible starting point for further enterprise adaptation.

**Search topics:** enterprise hotel tv platform, self-hosted hotel tv platform, self-hosted enterprise software, digital transformation.

## Preview the impact of a correction

Open /handover.html, load de-identified JSON, reconcile it, and choose a current record in the correction dialog. The ID stays fixed. Recompute the entire batch before applying. Inspect before/after reasons, affected neighbours, new issues and recovered rows. Export trial CSV separately. Editing any field invalidates the proposal; invalid values cannot be applied.

Confirm to update the current batch and recalculate against the unchanged pinned baseline. Undo restores only the previous input before another manual edit, import, check, reset or navigation. Changes remain in this page; no source system is updated. The comparison is not an approval or an identity assertion. See trialCorrection and test/handover.test.mjs.

## Service desk SLA review

Open `/handover.html` and load the example to inspect the field contract. The self-contained browser utility accepts a UTF-8 JSON array (1 MiB, 500 rows), filters exceptions and exports CSV. No API, persistence or operational side effects. Use authorized, de-identified input. Test with `node --test test/handover.test.mjs`.

**Evidence CSV.** Response and snapshot clocks, remaining SLA time and overdue minutes. Only current rows are used; for pairs, matching either end selects the whole pair once.

**Recheck after changes:** Run the first batch, select **设为基线** and check a revised batch with the same scope. Filter by record ID, transition and current exceptions. Missing rows remain unverified and are never counted as recovered. CSV contains only the filtered rows. The baseline stays in memory until removed, both batches are cleared or the page is left.

## Product Scope

- **Primary users:** Device operators, field teams, service managers, and platform administrators.
- **Deployment model:** Self-hosted, with container-based local deployment where supported.
- **Governance baseline:** Role-aware operations, validation, approval boundaries, exception handling, and auditability.
- **Production boundary:** Review security, identity, backup, observability, capacity, and compliance controls before production use.

## Capability Map

- **Property** — Manage property with ownership, validation, and explicit lifecycle states.
- **Room** — Coordinate room through controlled workflows and approval gates.
- **Device** — Track device metrics, exceptions, deadlines, and follow-up actions.
- **Content** — Preserve content evidence in searchable, traceable operational history.
- **Guest Stay** — Expose guest stay in role-aware user and administration workspaces.
- **Guest Service Order** — Connect guest service order to external systems through configurable integration boundaries.

## Technology Baseline

**Technology stack:** Docker Compose

### Repository Layout

- `database/` — database schema, migrations, or demonstration data
- `docs/` — architecture, operations, screenshots, and supporting documentation
- `compose.yaml` — local multi-service orchestration

## Run Locally

```bash
docker compose up -d --build
```

- Review `compose.yaml` before changing published ports, storage paths, or production credentials.

## Interface Preview

### Console

![Console](docs/images/console.png)

### Device

![Device](docs/images/device.png)

## Security and Production Readiness

- Never commit real passwords, API keys, tokens, certificates, customer data, or production connection strings.
- Replace all local demonstration credentials and secrets before deployment.
- Apply least privilege, tenant isolation, backup and restore drills, monitoring, rate limiting, and vulnerability management.
- Please report security issues privately through the contact channels below instead of publishing sensitive details.

## Usage and Commercial Licensing

Copyright © 2026 Shanghai Rujing Zhihua Information Technology Co., Ltd.

This project is a publicly available source edition intended solely for personal learning, technical research, and non-commercial communication. Commercial use, paid delivery, resale, hosted commercial services, and commercial derivative distribution require prior written authorization from the copyright holder.

Third-party dependencies remain subject to their respective licenses. Review the repository `LICENSE` and `NOTICE` files before use.

## Commercial Licensing and Enterprise Services

For commercial licensing, private deployment, enterprise customization, software outsourcing, implementation services, FDE outsourcing, OPC technical support, or AI transformation consulting, contact ZhuaTech:

- Email: [han@zhuatech.cn](mailto:han@zhuatech.cn)
- Email: [jack@zhuatech.cn](mailto:jack@zhuatech.cn)
- [WhatsApp: +86 17521234993](https://wa.me/8617521234993)
- Website: [https://www.zhuatech.cn/en.html](https://www.zhuatech.cn/en.html)

## About ZhuaTech

[ZhuaTech](https://www.zhuatech.cn/en.html) is operated by Shanghai Rujing Zhihua Information Technology Co., Ltd. We support small and medium-sized enterprises with digital transformation, AI adoption, enterprise software implementation, custom development, software project outsourcing, FDE services, OPC integration, and long-term technical support.
