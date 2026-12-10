# deadline-line — outside backends

Tiered backlog of every outside source or service this project talks to (rule: every project with outside sources keeps this file).
Status: live · planned · idea. Account/plan: what it needs. Caveats: rights/terms. Token: the credential the call needs (name the vault item or the kind, never a value). Token-less by: a route that needs no credential, or "unclear".

| tier | backend | what for | account / plan | caveats | status | Token | Token-less by |
|---|---|---|---|---|---|---|---|
| real API | AssemblyAI Universal-Streaming (speech-to-text, v3 WebSocket; temporary-token route) | live speech-to-text of the call | AssemblyAI account (plan unclear) | unclear | live | `ASSEMBLYAI_API_KEY` (env or platform secret) | no |
| real API | Wyoming TTS server (own host, `TTS_WYOMING`) | spoken replies | own host | own homelab service | live | unclear | unclear |

## Where this came from

- AssemblyAI: `README.md:7`, `README.md:20`, `README.md:42`, `src/aai.js:3`, `src/aai.js:22-24`, `src/handlers.js:13`, `src/handlers.js:88-89`, `public/index.html:43`
- Wyoming TTS: `README.md:20`

Skeleton written 2026-12-10 from the repo's own files only; unclear cells are for the owner.
