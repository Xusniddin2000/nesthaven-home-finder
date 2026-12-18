# Project architecture
- Keep the existing React/Vite single-page app and BrowserRouter paths; presentation work must not replace its data or authentication behaviour.
- Use next-themes with a root ThemeProvider wrapping all content, including toasters, because the entire interface must share the light/dark palette.
- Keep city background playback in a shared presentation component, with a poster and reduced-motion support, so homepage and auth stay consistent.
