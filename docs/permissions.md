# Permissions

Every photo, film and name published on the site needs a clear status here. `scripts/check-launch.ts`
reads this table during `npm run build`:

- While `launchMode` is `open`, any row still marked `open` fails the build.
- A row with a consent key must agree with `site.consent` in `src/lib/data/site.ts`: `cleared` means `true`.

Status values: `open` (not cleared) or `cleared` (written permission on file).

| Item                                                    | Consent key  | Status | Owner          | Evidence                            |
| ------------------------------------------------------- | ------------ | ------ | -------------- | ----------------------------------- |
| Brand photographs and films (from the Instagram export) | —            | open   | Business owner | TODO: written permission to publish |
| Barista photo (`gallery/barista.jpg`)                   | baristaPhoto | open   | Team member    | TODO: consent from the team member  |
