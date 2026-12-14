# Self-hosted LexVuIP fonts

These are the Latin-subset variable WOFF2 builds of the same Google Fonts used by the site before switching to `next/font/local`. Both families are loaded from `src/app/layout.js`; its `--font-sans` and `--font-serif` variables remain unchanged.

- `manrope-latin.woff2`: Manrope 300–700, normal; Google Fonts Manrope v23, https://fonts.gstatic.com/s/manrope/v23/xn7gYHE41ni1AdIRggexSvfedN4.woff2
- `playfair-display-latin.woff2`: Playfair Display 400–700, normal; Google Fonts Playfair Display v40, https://fonts.gstatic.com/s/playfairdisplay/v40/nuFiD-vYSZviVYUb_rj3ij__anPXDTzYgEM86xQ.woff2
- `playfair-display-italic-latin.woff2`: Playfair Display 400–700, italic; Google Fonts Playfair Display v40, https://fonts.gstatic.com/s/playfairdisplay/v40/nuFkD-vYSZviVYUb_rj3ij__anPXDTnogkk7yRZrPA.woff2

Downloaded from Google's CSS API with variable weight ranges and a Chrome user-agent. The matching upstream SIL Open Font License notices are in `OFL-Manrope.txt` and `OFL-PlayfairDisplay.txt` (Google Fonts repositories `ofl/manrope` and `ofl/playfairdisplay`). The previous `next/font/google` setup also requested only the Latin subset; add other subsets separately if site copy later needs them.
