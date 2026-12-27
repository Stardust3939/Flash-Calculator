# Flash-Calculator

A manual flash calculator for film and digital cameras. It combines an ambient meter reading with a guide number and flash-to-subject distance to suggest one of 13 power settings.

[Open the calculator](https://stardust3939.github.io/Flash-Calculator/)

## Taking a reading

1. Set the ISO and choose an aperture from f/1.2 to f/32. Meter the subject with the flash off.
2. Enter the metered shutter speed, the shutter speed you want to use and the flash-to-subject distance in meters.
3. In Equipment, select the full-power guide number in meters at ISO 100 for the current flash beam. The default is GN 15–16. Choose Custom GN to enter another rating.
4. Set your camera’s single-burst sync limit, then match the highlighted mark on your flash.

Both shutter menus include 44 speeds from 4 s to 1/4000 s. The sync limit defaults to 1/200 s. Faster shooting speeds remain selectable for ambient exposure, but the calculator withholds flash power recommendations above the limit. High-speed sync (HSS) is outside the scope of the guide-number calculation.

For example, try ISO 400, f/4, 3 m and GN 15–16. If the meter reads 1/4 s, shooting at 1/60 s calls for about 1/8 power. Shooting at 1/4 s requires no extra light for the metered subject.

Intermediate marks default to half stops. A linear midpoint option is available in Equipment. The estimate assumes direct flash and full synchronization.

## Offline use on iPhone

Open the published page in Safari, use Share and choose Add to Home Screen. Open the saved icon online and wait for **Offline ready** before testing airplane mode. To refresh an older copy, reopen it online and wait for **Offline ready** under the new Flash Calculator title.

## Hosting

Serve this repository as a static site with HTTPS. GitHub Pages can publish the root of the main branch. No build step or external libraries are needed.

## Collaborators

- [Stardust3939](https://github.com/Stardust3939) — project owner, camera setup and field requirements.
- ChatGPT and Codex (OpenAI) — AI assistance with exposure calculations, interface design, implementation and testing.

## License

[MIT + No Capture License, MITNC-1.1](LICENSE). This is a source-available license. See the [upstream license project](https://github.com/the-shop/mitnc) for background.
