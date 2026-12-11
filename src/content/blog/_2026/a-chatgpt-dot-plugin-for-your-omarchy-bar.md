---
title: "A ChatGPT Dot Plugin for Your Omarchy Bar"
description: "Chat with your ChatGPT Dot from the Omarchy bar, and dictate to it from anywhere with a Hyprland shortcut."
pubDatetime: "2026-12-11"
draft: true
heroImage: a-chatgpt-dot-plugin-for-your-omarchy-bar.png
heroImagePosition: "top"
heroImageAlt: "The Dot Companion panel open under the Omarchy bar, with the Dot's avatar above a conversation"
ogImage: a-chatgpt-dot-plugin-for-your-omarchy-bar.png
---

My little Dot is named "Dac". This is short for "D'accord" in French, which could be translated as "OK" or "Sure". It has really grown on me over the last few months. So much so that I wanted to give it its own little home in my Omarchy bar.

The plugin panel looks and works just like the phone app. It's a chat window where you can send text, files, images or take a screenshot. The killer feature is that you can assign a Hyprland shortcut to dictate to your Dot from anywhere. The reply opens in the panel or as a system notification.

Here is what it looks like: first a question asked out loud, then one typed in the panel.

<video controls playsinline preload="metadata" style="width: 100%; border-radius: 12px;">
  <source src="/assets/video/2026/a-chatgpt-dot-plugin-for-your-omarchy-bar/demo.mp4" type="video/mp4" />
  Your browser does not support the video tag.
</video>

To install the plugin:

```sh
omarchy plugin add https://github.com/pomartel/omarchy-dot-companion.git --enable
```

Then add a dictation shortcut to `~/.config/hypr/bindings.lua`:

```lua file=~/.config/hypr/bindings.lua
o.bind("SUPER + period", "Dictate to the Dot", "omarchy-shell pomartel.dot-companion dictate")
```

Press it once to start talking and again to send. If the panel is open, the text lands in the message box so you can review it first.

One thing to keep in mind: the plugin is not made or endorsed by OpenAI. It uses the same private interface as the ChatGPT web app, which can change without notice. There is no guarantee that this will keep working in the future.

If you want to bring your Dot companion to Omarchy, give [the plugin](https://github.com/pomartel/omarchy-dot-companion) a try. PRs are welcome!
