---
title: "Dot Companion: Your ChatGPT Dot on Omarchy"
description: "Chat with your ChatGPT Dot from the Omarchy bar, and dictate to it from anywhere with a Hyprland shortcut."
pubDatetime: "2026-12-15"
heroImage: a-chatgpt-dot-plugin-for-your-omarchy-bar.png
heroImageLight: a-chatgpt-dot-plugin-for-your-omarchy-bar-light.png
heroImagePosition: "top"
heroImageAlt: "Dot Companion: your ChatGPT Dot, on the Omarchy bar. Its panel is open under the bar, with the Dot's pet above a conversation and a reply on its way"
ogImage: a-chatgpt-dot-plugin-for-your-omarchy-bar.png
---

My little Dot is called Dac, short for *d’accord*, the French equivalent of “OK” or “sure.” It’s really grown on me over the last few months. So much so that I decided to give it a little home in my Omarchy bar.

The plugin panel looks and works just like the phone app. It's a chat window where you can send text, files, images or take a screenshot.

**The killer feature is that you can assign a Hyprland shortcut to call your Dot or dictate from anywhere.** The reply opens in the panel or as a system notification.

Here’s a little demo. I dictate “Give me a color for the sun,” then type “And for the sky?” in the panel.

<video controls playsinline preload="metadata" poster="/assets/video/2026/a-chatgpt-dot-plugin-for-your-omarchy-bar/poster.jpg" style="width: 100%; border-radius: 12px;">
  <source src="/assets/video/2026/a-chatgpt-dot-plugin-for-your-omarchy-bar/demo.mp4" type="video/mp4" />
  Your browser does not support the video tag.
</video>

You’ll need a ChatGPT account with a Dot and [Codex](https://developers.openai.com/codex/cli) signed in with that same account. For voice input, you’ll also need to set up dictation in Omarchy under **Setup → Defaults → Dictation**.

To install [the plugin](https://plugins.omarchy.org/plugin.html?id=pomartel.dot-companion):

```sh
omarchy plugin add https://github.com/pomartel/omarchy-dot-companion.git --enable
```

One thing to keep in mind: the plugin is not made or endorsed by OpenAI. It uses the same private interface as the ChatGPT web app, which can change without notice. There is no guarantee that this will keep working in the future.

If you want to bring your Dot companion to Omarchy, give the plugin a try. [PRs are welcome!](https://github.com/pomartel/omarchy-dot-companion)
