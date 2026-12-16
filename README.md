# SpectraLens
Educational optics and spectroscopy laboratory. Enable GitHub Pages from Settings > Pages > main / root. Open the deployed site in Chrome to install after the service worker loads.


Features: wavelength calculations, illustrative waves, selected emission lines, identification quiz, local journal and JSON export. No backend or external runtime dependencies. Offline after initial caching.

## Scientific scope
Frequency = c / wavelength; photon energy = h f. Exact SI constants from https://physics.nist.gov/cuu/Constants/. Selected rounded emission wavelengths are standard illustrative reference values; independently check against https://physics.nist.gov/asd before scientific use. Colours, wave geometry and line intensities are not calibrated. No measured data or accuracy claims.

## Tests
Run `node test.cjs`. Browser checks are configured in GitHub Actions; results must be checked after upload. Enable CodeQL default setup in repository security settings. 
Automated security analysis is configured through GitHub CodeQL.
