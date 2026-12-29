# Changes in node-vscp-type

Every change that goes into a release is listed here, newest release first.
Add each change under **Unreleased** when it is made. When a release is
tagged, rename **Unreleased** to the version and date, and start a new
**Unreleased** section above it.

## Unreleased

## v1.0.25 - 2026-12-29

- Docs: link to the documentation at the top of the README
- Leave the local .codacy/ folder out of the npm package (.npmignore; npm does not use .gitignore when .npmignore exists)

## v1.0.24 - 2026-12-18

- Type definitions: CLASS1.ENERGY_STATUS (108: Type=1 Energy price, Type=2 Energy prices published) and CLASS2.LEVEL1.ENERGY_STATUS (620), from vscp-classes
- Replaced the external README logo with a locally included, attributed VSCP logo.

## v1.0.23 - 2026-12-01

- Regenerated type constants from vscp-classes 7ad8001
- Added CLASS1.DATA types 7-20 (GENERAL_COUNTER, PARTS_PER_X, STATE, PID_*)
- Fixed misspelled tokens: CATALYTIC_ACTIVITY, DOSE_EQUIVALENT, WEATHER_ARMAGEDDON,
  CONFIGURATION_RELOAD_ACK (old spellings kept as aliases)
- Removed trailing space from START_BLOCK_ACK / BLOCK_CHUNK_ACK names in the type map
- eslint devDependency >=9.39.1 (332d6b3)
- Dependabot updates: brace-expansion, js-yaml, @humanfs/node, flatted, minimatch
- Added README_CHANGES.md (5300c26)

## v1.0.22 - 2025-02-23

- Updated dependencies (8d93d3f)
- Fixed VSCP2_TYPE_PROTOCOL_WRITE_REGISTER_DIRECT (f91560c)
