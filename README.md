# Flash-Calculator

A manual flash calculator for film and digital cameras. It combines an ambient meter reading with a guide number and flash-to-subject distance to suggest one of 13 power settings. Each shutter speed also shows an estimated background exposure in EV.

[Open the calculator](https://stardust3939.github.io/Flash-Calculator/)

## Taking a reading

1. Set the ISO. With the flash off, meter your subject and enter both the metered aperture and the metered shutter speed.
2. Choose your shooting shutter and aperture. **Same** follows the metered aperture. Choose any aperture from f/1.2 to f/32 to shoot at a different setting without metering again. Keep the ISO and ambient lighting unchanged.
3. Enter both distances in meters from the flash. For a subject 3 m away and a wall 3 m behind it, use 3 m and 6 m. Clear the background field if the flash cannot reach the background.
4. In Equipment, select the full-power guide number in meters at ISO 100 for the current flash beam. The default is GN 15–16. Choose Custom GN to enter another rating.
5. Set your camera’s single-burst sync limit, then match the highlighted mark on your flash.

Both shutter menus include 44 speeds from 4 s to 1/4000 s. The sync limit defaults to 1/200 s. Faster shooting speeds remain selectable for ambient exposure, but the calculator withholds flash power recommendations above the limit. High-speed sync (HSS) is outside the scope of the guide-number calculation.

For example, try ISO 400, f/4, 3 m and GN 15–16. If the meter reads 1/4 s, shooting at 1/60 s calls for about 1/8 power. Shooting at 1/4 s requires no extra light for the metered subject.

Intermediate marks default to half stops. A linear midpoint option is available in Equipment. The estimate assumes direct flash and full synchronization.

## Reading the background estimate

**BG EV** is the estimated background exposure relative to the same normal exposure target as the subject. A value of −2 EV means a quarter of the target exposure. The default assumes equal ambient brightness. If the background differs, open **Background light** and enter its metered shutter speed at the same metered aperture and ISO.

Each row uses the actual suggested dial setting, even at minimum or maximum power. For GN 15–16, the table uses GN 15.5 while the main display shows the range. Tapping a dial mark lets you preview its effect on both readings. Ambient light is the only contribution above sync or when flash is off.

The calculator scales each ambient exposure by the ratio of shooting time to metered time and the square of the metered f-number divided by the shooting f-number. It then adds direct flash at the appropriate distance before taking the base-two logarithm. The model assumes comparable surface reflectance, even flash coverage and no obstructions.

For example, at ISO 400 and GN 15–16, meter 2 s at f/2.8 and shoot at 1/100 s with the subject at 3 m and the wall at 6 m. At f/2.8, the suggested 1/16 power gives about −2.20 EV on the wall. At f/4, the suggested half step between 1/8 and 1/4 gives about −1.75 EV. Differences in the rounded flash output affect both exposures.

## Offline use on iPhone

Open the published page in Safari, use Share and choose Add to Home Screen. Open the saved icon online and wait for **Offline ready** before testing airplane mode. To refresh an older copy, reopen it online and wait for **Offline ready** with the new background controls visible.

## Hosting

Serve this repository as a static site with HTTPS. GitHub Pages can publish the root of the main branch. No build step or external libraries are needed.

## Collaborators

- [Stardust3939](https://github.com/Stardust3939) — project owner, camera setup and field requirements.
- ChatGPT and Codex (OpenAI) — AI assistance with exposure calculations, interface design, implementation and testing.

## License

[MIT + No Capture License, MITNC-1.1](LICENSE). This is a source-available license. See the [upstream license project](https://github.com/the-shop/mitnc) for background.
