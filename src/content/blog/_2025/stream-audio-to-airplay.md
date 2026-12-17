---
title: "Stream Audio to AirPlay Devices"
description: "A guide on how to stream audio from Omarchy to AirPlay speakers like Sonos or HomePod."
pubDatetime: "2025-12-19"
modDatetime: 2026-12-17
heroImage: stream-audio-to-airplay.png
heroImageAlt: "Wiremix TUI showing Sonos speakers"
---

_Update (2026-12-17): Step 2 now uses the config file that ships with PipeWire. I also added notes on other AirPlay devices and missing speakers._

_Update (2026-10-01): The restart command and audio controls below have been updated for Omarchy Quattro. The header image shows the older Wiremix interface._

My Thinkpad X1 laptop speakers sound terrible and so I wanted to be able to stream audio to my Sonos speaker that stands on my desk next to my computer. This works out of the box on Omarchy with Spotify Connect but I wanted to make it work not just for music but for general usage as well like watching Youtube videos.

I found this [helpful procedure](https://wiki.archlinux.org/title/PipeWire#Streaming_audio_to_an_AirPlay_receiver) on the ArchWiki and I got it to work pretty easily following these simple steps.

## 1. Install the pipewire-zeroconf package

It enables automatic discovery and connection of audio and video devices on a local network using Zeroconf protocols. I'm not sure what it means either but trust me, you need it!

```bash
sudo pacman -S pipewire-zeroconf
```

## 2. Load the RAOP Discover module

PipeWire already ships with the config file you need. You just have to copy it to `/etc/pipewire/pipewire.conf.d/` or `~/.config/pipewire/pipewire.conf.d/`. Personally, I prefer to put things in my home config directory and back it up with [YADM](https://yadm.io/):

```bash
mkdir -p ~/.config/pipewire/pipewire.conf.d
cp /usr/share/pipewire/pipewire.conf.avail/50-raop.conf ~/.config/pipewire/pipewire.conf.d/
```

If you followed an earlier version of this post, your existing `raop-discover.conf` does the same thing. Keep one or the other, not both.

## 3. Open up firewall ports for incoming traffic

Now I only use Sonos devices and I haven't tried this config with other devices such as HomePods. But for Sonos, you do need to open up some ports for incoming UDP traffic. That's the main reason why I haven't submitted a PR to Omarchy for this. Someone else did though: [this open PR](https://github.com/omacom/omarchy/pull/9221) would add AirPlay output to Omarchy, and its author reports that the same setup works with HomePods, Apple TVs and a Denon receiver.

```bash
sudo ufw allow 6001/udp comment "Stream to AirPlay"
sudo ufw allow 6002/udp comment "Stream to AirPlay"
```

## 4. Restart audio

Finally, restart the audio services for the changes to take effect. Quattro's audio restart command handles PipeWire and WirePlumber:

```bash
omarchy restart audio
```

Now click the speaker icon in the top bar or press **SUPER + CTRL + A** to open Quattro's Audio panel. Look for your AirPlay speakers among the available audio outputs and select the one you want to use.

If a speaker disappears from the list after an interrupted session, run `omarchy restart audio` again to bring it back.
