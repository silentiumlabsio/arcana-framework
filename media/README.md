# Arcana Media

Repository images are deterministic, `1600`-pixel-wide content captures from a `1600 × 1000` local browser viewport. They contain only static fictional fixtures.

| Asset | View |
|---|---|
| `arcana-x-overview.jpg` | Assessment overview |
| `arcana-x-mission-builder.jpg` | Controlled profile and mission review |
| `arcana-x-recon.jpg` | Reserved-target reconnaissance fixtures |
| `arcana-x-findings-evidence.jpg` | Analyst finding and evidence relationship |
| `arcana-x-workstation.jpg` | Compatibility copy of the current recon capture |

Before publishing a regenerated image:

1. build the production demo;
2. use the `1600 × 1000` viewport;
3. confirm the visible `DEMO DATA — NO NETWORK ACTIVITY` marker;
4. inspect every target, artifact, identity, timestamp, and visible pixel;
5. verify that only example domains and documentation address ranges appear; and
6. inspect JPEG application/comment segments and confirm there is no EXIF, text, profile, location, workstation, or browser metadata.

Do not capture browser chrome, bookmarks, profiles, terminal windows, desktop content, or real assessment material.
