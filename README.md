# Flash-Calculator

A manual flash calculator for film and digital cameras. It combines an ambient meter reading with a guide number and flash-to-subject distance to suggest one of 13 power settings. Override the suggestion to hold a manual power level and compare subject and background EV across shutter speeds.

[Open the calculator](https://stardust3939.github.io/Flash-Calculator/)

## Taking a reading

1. Set the ISO. With the flash off, meter your subject and enter both the metered aperture and the metered shutter speed.
2. Choose your shooting shutter and aperture. **Same** follows the metered aperture. Choose any aperture from f/1.2 to f/32 to shoot at a different setting without metering again. Keep the ISO and ambient lighting unchanged.
3. Enter both distances in meters from the flash. For a subject 3 m away and a wall 3 m behind it, use 3 m and 6 m. Clear the background field if the flash cannot reach the background.
4. In Equipment, select the full-power guide number in meters at ISO 100 for the current flash beam. The default is GN 15–16. Choose Custom GN to enter another rating.
5. Select your camera dial and flash sync limit in Exposure settings.

## Camera dial and flash sync

**Nikon FM2n** is the default. It uses a 1/250 s sync limit and the following 13 numbered shutter positions in seconds.

1, 1/2, 1/4, 1/8, 1/15, 1/30, 1/60, 1/125, 1/250, 1/500, 1/1000, 1/2000, 1/4000.

The original **Nikon FM2** preset adds X200 and defaults to 1/200 s sync. Both Nikon menus include 2 s and 4 s as hand-timed Bulb exposures. The dial marking 2 means 1/2 s. See [Nikon’s FM2 manual, page 18](https://cdn-10.nikon-cdn.com/pdf/manuals/archive/FM2.pdf#page=18) and [Nikon’s account of the two models](https://imaging.nikon.com/imaging/information/chronicle/cousins13-e/index.html).

For another camera, choose **Full stops** or **All speeds** and set the single-burst sync limit. All speeds includes 44 choices from 4 s through 1/4000 s. Switching dials keeps external meter readings and indicates any change to an unsupported shooting speed. Above sync, exposure estimates include only ambient light. The calculator does not model high-speed sync.

## Choosing flash power

Tap a mark or use the flash power menu to hold any of the 13 settings. **Off** shows ambient exposure. Changes to shutter, aperture, distance, camera or ISO retain the manual setting and update the suggestion separately. **Use suggested** restores automatic recommendations. **Reset** returns to the starting example.

For example, try ISO 400, f/4, 3 m and GN 15–16. If the meter reads 1/4 s, shooting at 1/60 s calls for about 1/8 power. Shooting at 1/4 s requires no extra light for the metered subject.

Intermediate marks default to half stops. A linear midpoint option is available in Equipment. The estimate assumes direct flash and full synchronization.

## Comparing subject and background EV

**BG EV** is the estimated background exposure relative to the same normal exposure target as the subject. A value of −2 EV means a quarter of the target exposure. The default assumes equal ambient brightness. If the background differs, open **Background light** and enter its metered shutter speed at the same metered aperture and ISO.

The two EV columns use the selected power, or the individual suggestion for each shutter speed when following the calculator. For GN 15–16, the table uses GN 15.5 while the main display shows both endpoints. The percentage below each shutter time is the ambient exposure relative to the subject target. The percentage below the dial is the required power in suggested mode or the chosen power in manual mode. The light bar shows the relative shares of ambient and flash light on the subject.

The calculator scales each ambient exposure by the ratio of shooting time to metered time and the square of the metered f-number divided by the shooting f-number. It then adds direct flash at the appropriate distance before taking the base-two logarithm. The model assumes comparable surface reflectance, even flash coverage and no obstructions.

For example, in **All speeds** at ISO 400 and GN 15–16, meter 2 s at f/2.8 and shoot at 1/100 s with the subject at 3 m and the wall at 6 m. At f/2.8, the suggested 1/16 power gives about −2.20 EV on the wall. At f/4, the suggested half step between 1/8 and 1/4 gives about −1.75 EV. Differences in the rounded flash output affect both exposures.

## Offline use on iPhone

Open the published page in Safari, use Share and choose Add to Home Screen. Open the saved icon online and wait for **Offline ready** before testing airplane mode. To refresh an older copy, reopen it online and wait for **Offline ready** with the Flash power setting menu visible.

## Hosting

Serve this repository as a static site with HTTPS. GitHub Pages can publish the root of the main branch. No build step or external libraries are needed.

## Collaborators

- [Stardust3939](https://github.com/Stardust3939) — project owner, camera setup and field requirements.
- ChatGPT and Codex (OpenAI) — AI assistance with exposure calculations, interface design, implementation and testing.

## License

[MIT + No Capture License, MITNC-1.1](LICENSE). This is a source-available license. See the [upstream license project](https://github.com/the-shop/mitnc) for background.
