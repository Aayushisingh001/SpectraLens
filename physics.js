const physics = {
  calculate(nm) {
    if (!Number.isFinite(nm) || nm <= 0)
      throw new RangeError("Positive wavelength required");
    const f = 299792458 / (nm * 1e-9);
    return { f, ev: (6.62607015e-34 * f) / 1.602176634e-19 };
  },
  lines: {
    Hydrogen: [410.2, 434.0, 486.1, 656.3],
    Sodium: [589.0, 589.6],
    Helium: [447.1, 501.6, 587.6, 667.8, 706.5],
  },
};
if (typeof module !== "undefined") module.exports = physics;
