# Flash-Calculator

Flash exposure calculator for Nikon FM2 and FM2n film cameras. The calculator combines an ambient meter reading with a direct flash guide number to suggest one of 13 manual power settings.

[Open the calculator](https://stardust3939.github.io/Flash-Calculator/)

## Taking a reading

1. Set the film speed and aperture. Meter the subject with the flash off.
2. Enter the metered shutter speed, the shutter speed you want to use and the flash-to-subject distance in meters.
3. Set the full-power guide number for ISO 100 in meters at the flash head’s current zoom. Match the highlighted mark on your flash.

For example, try ISO 400, f/4, 3 m and GN 15–16. If the meter reads 1/4 s, shooting at 1/60 s calls for about 1/8 power. Shooting at 1/4 s requires no extra light for the metered subject.

Intermediate marks default to half stops. A linear midpoint option is available in Equipment. The estimate assumes direct flash and full synchronization.

## Offline use on iPhone

Open the published page in Safari, use Share and choose Add to Home Screen. Open the saved icon online and wait for **Offline ready** before testing airplane mode.

## Hosting

Serve this repository as a static site with HTTPS. GitHub Pages can publish the root of the main branch. No build step or external libraries are needed.

## Collaborators

- [Stardust3939](https://github.com/Stardust3939) — project owner, camera setup and field requirements.
- ChatGPT and Codex (OpenAI) — AI assistance with exposure calculations, interface design, implementation and testing.

## License

[MIT + No Capture License, MITNC-1.1](LICENSE). This is a source-available license. See the [upstream license project](https://github.com/the-shop/mitnc) for background.
