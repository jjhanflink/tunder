# Tunder — Swipe-Based Spotify Playlist Organizer

**Live App:** [jjhanflink.github.io/tunder](https://jjhanflink.github.io/tunder/)

Tunder is a zero-build, client-side web application for triaging large Spotify playlists, Liked Songs, and genre searches into one or more destination playlists using swipe gestures and keyboard shortcuts.

## Features

- **OAuth 2.0 PKCE + Web Playback SDK:** Browser-only Spotify authentication with full-track audio playback for Premium accounts and an offline Demo Mode.
- **Multi-Target Triage & Duplicate Guard:** Swipe right (`→`) to add tracks to multiple playlists at once, swipe left (`←`) to skip without deleting, or swipe up (`↑`) to save borderline tracks to an **Unsure** pile.
- **Tunder Folders & Queue Controls:** Organize playlists into nested folders locally, jump to any starting song, and change queue order (`Top → Bottom`, `Bottom → Top`, `Shuffle`, `Artist`, `Title`, `Year`) mid-session.
- **Universal Undo & Cloud Sync:** Undo both UI actions and live Spotify additions (`Ctrl+Z` / `Cmd+Z`) and sync progress across devices via Supabase or JSON backup.

## Disclaimer

Tunder is an independent personal project and is not affiliated with, endorsed by, or sponsored by Spotify.
