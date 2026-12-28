# Arboretime

[Open Arboretime](https://arboretime-bonsai.wintryden513.chatgpt.site/) · [Cormac League](https://www.cormacleague.com/)

A focus timer with a rotating pixel-art bonsai and a soundscape generated in your browser.

## Try Sakura

Drag the garden to orbit, pinch to zoom, or focus the garden and use the arrow and plus/minus keys. Tap the season to cycle through spring blossoms, summer fireflies, autumn leaves, and winter snowfall. Listen for the uguisu, frog, cricket, and winter bird.

Sound starts muted. Use **Sounds** to mix the layers or **Gardener** to adjust tempo, tuning, effects, and instrument voices. Each season remembers its scale.

## Clocks

- **Pomodoro** alternates focus and break intervals.
- **Chess Plus** tracks one named task at a time. Tap another task to switch.
- **Combined** credits time to each task while the focus interval continues.

History and settings stay in local browser storage. Export a CSV from History to keep a copy. A locked phone can suspend audio.

## Run locally

Serve this folder with `python3 -m http.server 8000` and open [localhost](http://localhost:8000/). No dependencies or build step are required.

The garden uses Canvas and the sound engine uses Web Audio. The app runs independently of the personal website.
