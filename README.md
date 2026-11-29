# Bangladesh Road Simulator — prototype

This is a free, browser-based 3D prototype designed to run on Android and iPhone.

## Run locally
Serve this folder from a local web server (ES modules do not work reliably from file://).
The Three.js library is loaded from jsDelivr, so an internet connection is needed.

## Free hosting
1. Create a public GitHub repository.
2. Upload all files in this folder.
3. In repository Settings → Pages, deploy from the `main` branch / root.
4. Open the published HTTPS URL on Android Chrome or iPhone Safari.
5. On iPhone: Safari Share → Add to Home Screen.
   On Android: Chrome menu → Install app / Add to Home screen.

## Current prototype
- 3D road and simple rural scenery
- Touch steering, accelerator and brake
- Bus / car switch
- Speed display

## Next development milestones
1. Replace the sample road with correctly attributed OpenStreetMap road data for a selected Bangladesh route.
2. Improve vehicle models, camera, suspension, engine audio and traffic.
3. Add route selection, passenger stops, day/night and weather.
4. Optimize graphics and memory for mid-range phones.

## Important
This is an early prototype, not a finished simulator and not yet a geographically accurate Bangladesh map. OpenStreetMap data must be attributed and its ODbL terms followed when integrated. A browser/PWA build is the practical free cross-platform route; native iOS App Store publishing has separate Apple requirements.
