# Sound and cover video

`birdsong.mp3`: the invitation's background sound, a soft 60-second loop: one blackbird singing a
short phrase every few seconds, with near-quiet in between.

- Source: "Dartington, Devon, UK - soundcamp2015 dartington river blackbird two" by TonyW (radio aporee),
  https://archive.org/details/aporee_27781_32014
- Licence: Public Domain Mark 1.0, https://creativecommons.org/publicdomain/mark/1.0/
  No attribution is required; this note is kept as a courtesy.
- Edit: 0:16 to 1:19 of the original; only the blackbird's range kept (1.1 to 4.4 kHz), which
  drops the river hum, a passing rumble and the busier birds behind it; the gaps between phrases
  turned down by 12 dB; the last 3 seconds blended into the start so it loops without a jump;
  peaks at -12 dBFS so it stays quiet; 96 kbps MP3.
- Not used, kept as an alternative: a robin with the sea in the distance, Public Domain Mark,
  https://archive.org/details/aporee_44991_51120

`palm-garden-slow.mp4`: the app's palm-garden cover video (assets/palm-zoom-theme-CXFg41UQ.mp4)
re-timed to 70% speed. In-between frames are made by motion interpolation (ffmpeg minterpolate,
30 fps), so the slower camera move stays smooth instead of stuttering. Used through
`cover_video_url` in invitation-config.js.
