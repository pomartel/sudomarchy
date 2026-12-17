---
title: "How to Switch to Omarchy and Keep Your Apple Services"
description: "How I use iMessage, Reminders, Photos and my iPhone camera on Omarchy and with my AI agent, without a Mac."
pubDatetime: "2026-12-17"
draft: true
ogImage: apple-services-blueferry.png
ogImageAlt: "BlueFerry on Omarchy: an iMessage conversation next to the open bar panel with two unread messages"
---

After 15+ years of using a Mac and an iPhone, I am knee-deep in the Apple ecosystem. I never saw this as an issue until I ditched my Mac to go full-time [Omarchy](https://omarchy.org). Apple services are notorious for working only on Apple hardware, so I had to do some gymnastics to make them available on Omarchy and to my AI agent.

Below is how I use each Apple service on Omarchy and, where it makes sense, with [my AI agent](/posts/a-chatgpt-dot-plugin-for-your-omarchy-bar). Note that I didn't want to buy and configure a Mac Mini to act as a server. This would probably be the most reliable solution for full compatibility, but it adds the overhead of managing yet another machine, and I already have enough of those!

## iMessage

This was the trickiest of them all! Almost all solutions require a Mac acting as a relay for your messages. I recently discovered [BlueFerry](https://github.com/erikwb/blueferry), which makes your messages available on Linux. The main drawback is that your iPhone needs to be connected through Bluetooth. Since my phone is always in my pocket and auto-connects to the computer, this is really not much of an issue.

BlueFerry has a nice little [bar plugin](https://github.com/erikwb/omarchy-blueferry) and its own CLI, so your agent can send and receive messages on your behalf. I also created my own little quick message window around it to text my most frequent contacts.

![BlueFerry's message window next to its open bar panel, which lists unread messages with quick reply fields.](apple-services-blueferry.png)

<figcaption>BlueFerry and its bar plugin, with made-up conversations.</figcaption>

## Reminders and todos

I mostly switched to [Todoist](https://www.todoist.com) and [Carmine's plugin](https://github.com/crmne/omatasks) for my todos, but I still use iCloud Reminders for the convenience of Siri. Apple provides a decent but limited and slow [web app](https://www.icloud.com/reminders) for it.

I use the [pyicloud](https://github.com/timlaing/pyicloud) CLI, which relies on the same private API as the web app, so my agent can manage my reminders. I haven't needed a bar plugin yet, but that would surely be possible.

![The OmaTasks panel open under the Omarchy bar, listing today's Todoist tasks.](apple-services-omatasks.png)

<figcaption>Carmine's OmaTasks plugin for Todoist.</figcaption>

## Photos

Apple also provides a decent [web app for Photos](https://www.icloud.com/photos). It "just works" for my needs, but most of the time I use my phone to manage and view my photos.

If you want something more native, [Jankees van Woezik](https://x.com/jankeesvw) made a great [iCloud Photos app for Omarchy](https://github.com/jankeesvw/omarchy-icloud-photos) you should try. It shows the last month of your library, not the whole thing.

![Omarchy iCloud Photos showing a grid of recent pictures grouped by day.](apple-services-icloud-photos.jpg)

<figcaption>Jankees' iCloud Photos app for Omarchy.</figcaption>

## Continuity Camera

Let's face it, laptop cameras are pretty shitty. And I don't make enough conference calls to justify buying and setting up a dedicated camera. Fortunately, the best camera I own is also right there in my pocket, and I can use it with Omarchy.

For that, you need the free [DroidCam app](https://apps.apple.com/us/app/droidcam-wireless-webcam/id1510258102) installed on the iPhone. There is also a [DroidCam Linux client](https://droidcam.app/linux/) you can install, but the UI is limited and not quite polished. So I made [my own plugin](https://github.com/pomartel/omarchy-iphone-webcam). Connect the iPhone to the computer through USB, open the DroidCam app on the iPhone, and the camera preview opens automatically in the Omarchy bar.

![My iPhone webcam plugin showing a live preview with lens, zoom, focus, light and microphone controls.](apple-services-iphone-webcam.png)

<figcaption>My iPhone webcam plugin. Simulated video call with an AI-generated portrait.</figcaption>

## AirDrop

To send files between my iPhone and my computer, I replaced AirDrop with [Tailscale](https://tailscale.com) and its [Taildrop](https://tailscale.com/docs/features/taildrop) feature. On the iPhone, I pick Tailscale in the share sheet and choose my computer. The file lands in my Downloads folder and Omarchy shows a notification.

You can install Tailscale from the Omarchy menu under **Install → Service → Tailscale**, which also sets up receiving files. You'll need the Tailscale app on your iPhone and **Send Files** turned on in your Tailscale settings. The main limitation is that Taildrop only works between your own devices, so you can't use it to send a file to a friend.

## All the other stuff...

I was never a big user of Notes and quickly switched to [Obsidian](https://obsidian.md). I also use Gmail and Google Calendar, so emails and calendars weren't an issue for me switching to Omarchy. If you use Apple's Notes, Mail or Calendar, the [pyicloud](https://github.com/timlaing/pyicloud) CLI mentioned above can be an interesting solution.

And if you have AirPlay speakers, I also wrote about [how to stream audio to them from Omarchy](/posts/stream-audio-to-airplay).

What else keeps you from making the switch to Omarchy full-time? How have you replaced or adapted the Apple services you use every day to fit your Omarchy and AI workflows?
