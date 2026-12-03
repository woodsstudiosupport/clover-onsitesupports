<!-- SPDX-License-Identifier: MIT -->
<!-- Copyright (C) 2026 Woods Studio -->
# Woods Studio Clover WebKit — implementation notes

**Distribution:** Clover WebKit E3.HTML · **Maintainer:** Woods Studio · **Base:** unkernel / Linux-on-WebAssembly

## Compatibility rules

- Keep internal `kw.*` persisted keys and disk locations. Renaming them can strand existing user data.
- Keep `virtual:unkernel-kernel`, kernel ABI, module/bundle names and upstream package exports until a coordinated migration is tested.
- Do not imply this runtime is a full HTML renderer; the browser hosting the workspace is responsible for web page rendering.
- The upstream Linux, Wisp, JavaScript and emulator features are retained; Clover E3 here is a branded shell, not a rewritten virtual machine.
- Source credit and GPL/MIT notices must remain visible. Preserve `LICENSE-MIT` and `THIRD-PARTY.md`.

## Next implementation stages

1. Publish compatible, integrity-checked Clover-hosted kernel and distro artifacts with range and CORS support; only then change remote release configuration.
2. Provide bespoke icons in every PWA raster size; currently only the vector favicon and desktop mark have the Clover look.
3. Connect optional Clover Account / Clover Studio services through separately configured endpoints and explicit consent. No account keys are bundled.
4. Run browser type checks, boot smoke tests and an end-to-end deploy before announcing a release.
