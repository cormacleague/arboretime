# Arboretime

[Open Arboretime](https://arboretime.cormacleague.com/) · [Cormac League](https://www.cormacleague.com/)

A focus timer with a rotating pixel-art bonsai and a soundscape generated in your browser.

Tap the tree name and select one of nine illustrated gardens while your timer continues. Each garden remembers its mix and seasonal scales.

## Three southwestern gardens

- **California fan palm** (*Washingtonia filifera*) pairs a spring and waterfall with a Cahuilla kish-inspired shelter and a chuckwalla. The thatched dome takes inspiration from the Agua Caliente Band’s [illustrated guide](https://www.aguacaliente.org/documents/OurStory-20.pdf).
- **One-seed juniper** (*Juniperus monosperma*) overlooks a dry wash and stepped homes inspired by Hopi mesa villages. Watch the pinyon jay fly over the rooftops.
- **Fremont cottonwood** (*Populus fremontii*) shades a stream near a Diné hogan-inspired home. Floating spring seeds give way to summer green, autumn gold, and bare branches in winter.

These are stylized, imagined scenes. The original browser synth scores explore water, wood, and open space.

## Torrey Pine and Redwood

Visit the green-roofed Santa Rosa Island ranch for surf and plucked strings, or settle into the redwood lodge with low bowed tones and a crackling hearth. Choose Winter for Christmas lights on the trees and buildings. Tap a lit window to toggle them. Each garden saves its season.

## Ocotillo

Bring monsoon rain to the butterfly-roof house to see scarlet flowers, green leaves, and pool ripples. The summer mix pairs electric keys with syncopated bass.

## Japanese Maple

Start in autumn beside a temple stream. Tap a paper lantern to toggle warm flickering light and bells. The maple plays slow arpeggios with soft, sustained chords.

## Joshua Tree

Tap the sky to choose Dawn, Day, Dusk, Night, Cycle, or Focus. Cycle repeats every 12 minutes. In Pomodoro and Combined, Focus takes one interval from dawn to night and brings back dawn during the break. Open History → About for a short guide. Rotate the garden with headphones on to hear a coupe pass the Googie station on Route 62 in stereo. Mix highway noise, synth steel, wind, rain, seasonal wildlife, and neon bells. Look for a roadrunner, jackrabbit, raven, or coyote as the seasons change.

## Sakura

Drag the garden to orbit, pinch to zoom, or focus the garden and use the arrow and plus/minus keys. Tap the season to cycle through spring blossoms, summer fireflies, autumn leaves, and winter snowfall. Listen for the uguisu, frog, cricket, and winter bird.

Tap a building for slowly changing chords and the planter for a sustained drone. The bottom pair of pixel icons controls these layers independently in each garden.

Sound starts muted. Use **Sounds** to mix the layers or **Gardener** to adjust tempo, tuning, effects, and instrument voices. Each season remembers its scale.

## Radio and Drift

Open the radio beside the Gardener to tune to 16-bit, Lo-fi, Analog, Ambient, Acoustic, or CRT. Original returns to the garden's own voice. Unlink visuals to choose a separate look.

Tap a sound name to edit its voice or texture, effects, and movement. Lock a layer to protect it from dice. The mixer can roll one layer or the full mix and save presets. Gardener controls the score, including 14 scales, swing, seed, and master effects. Free Drift evolves continuously. Focus Drift follows the timer and settles during breaks.

Tap the tree name and choose **Surprise me** for a temporary tree, season, station, and mix. Tap **Go back** to return or save the mix in Sounds before leaving. **Change garden after each break** uses the next garden's own settings and skips the current tree.

## Clocks

- **Pomodoro** alternates focus and break intervals.
- **Chess Plus** tracks one named task at a time. Tap another task to switch.
- **Combined** credits time to each task while the focus interval continues.

History and settings stay in local browser storage. Export a CSV from History to keep a copy. A locked phone can suspend audio.

## Run locally

Serve this folder with `python3 -m http.server 8000` and open [localhost](http://localhost:8000/). No dependencies or build step are required.

The garden uses Canvas and the sound engine uses Web Audio. The app runs independently of the personal website.
