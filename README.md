# Clover WebKit

**A Woods Studio project — Clover E3 experience**

Clover WebKit is the Woods Studio-branded browser workspace built from the [unkernel](https://github.com/pithings/unkernel) Linux-on-WebAssembly project. It runs a WebAssembly Linux kernel and ARM64 Linux user-space software in a browser or in Node.js. The underlying WebAssembly system is **not** Apple's WebKit rendering engine or a replacement HTML/CSS browser engine. "Clover WebKit" is the product name used by Woods Studio for this fork.

## Woods Studio experience

- Clover E3 desktop is the default visual shell, with Woods Studio purple/obsidian colours, a Clover mark and an integrated dock, desktop, settings and system monitor.
- Browser metadata, installable app name, About screen and documentation carry Clover WebKit branding.
- Browser guest capabilities remain those supported by upstream (Linux, storage, networking, terminal, optional display/graphics, device integrations).
- Existing `unkernel` internal APIs, virtual modules, storage keys and binary assets are intentionally unchanged to retain compatibility. No claims are made that upstream has been replaced with a separate Woods Studio implementation.

## Local development

Requires Node.js 24+, pnpm and, for native/kernel rebuilds, the upstream Zig/kernel toolchains. The web workspace is in `web/`.

```sh
pnpm install
pnpm -C web dev
pnpm -C web typecheck
pnpm -C web build
```

The web build may require a compatible local kernel and distro bundle or a release described in [`.agents/web.md`](.agents/web.md); it is not self-contained. The default release source is upstream until Clover WebKit builds and publishes compatible bundles. Do not replace the upstream release mirror URL without configuring a CORS-compatible, range-capable artifact host.

## Licensing and credits

This fork builds on [unkernel](https://github.com/pithings/unkernel), authored by Pooya Parsa and contributors. Existing source files, the MIT portions and GPL-covered Linux/guest portions retain their upstream notices and respective licences. See [LICENSE-MIT](LICENSE-MIT) and [THIRD-PARTY.md](THIRD-PARTY.md). Woods Studio's Clover branding and original new artwork are distinct from third-party code. The custom root LICENSE text must not be understood to override third-party open-source rights or obligations.

[Woods Studio](https://www.woodsstudio.dev/) · [Fork repository](https://github.com/woodsstudiosupport/clover-onsitesupports)
