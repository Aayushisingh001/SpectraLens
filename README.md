# SpectraLens

[![Release](https://img.shields.io/github/v/release/Aayushisingh001/SpectraLens)](https://github.com/Aayushisingh001/SpectraLens/releases/latest)
[![CodeQL](https://github.com/Aayushisingh001/SpectraLens/actions/workflows/codeql.yml/badge.svg)](https://github.com/Aayushisingh001/SpectraLens/actions/workflows/codeql.yml)
[![License](https://img.shields.io/github/license/Aayushisingh001/SpectraLens)](LICENSE)
[![Live App](https://img.shields.io/badge/Live-App-8B5CF6)](https://aayushisingh001.github.io/SpectraLens/)
![PWA](https://img.shields.io/badge/PWA-Supported-blue)
Educational optics and spectroscopy laboratory. Enable GitHub Pages from Settings > Pages > main / root. Open the deployed site in Chrome to install after the service worker loads.


Features: wavelength calculations, illustrative waves, selected emission lines, identification quiz, local journal and JSON export. No backend or external runtime dependencies. Offline after initial caching.

## Scientific scope
Frequency = c / wavelength; photon energy = h f. Exact SI constants from https://physics.nist.gov/cuu/Constants/. Selected rounded emission wavelengths are standard illustrative reference values; independently check against https://physics.nist.gov/asd before scientific use. Colours, wave geometry and line intensities are not calibrated. No measured data or accuracy claims.


## Tests and Security

- Run `node test.cjs` for local unit testing.
- Automated browser tests run through GitHub Actions.
- Advanced CodeQL analysis covers JavaScript and GitHub Actions.
- Security reporting guidelines are available in SECURITY.md.
