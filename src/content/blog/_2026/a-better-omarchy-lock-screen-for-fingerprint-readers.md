---
title: "A Better Omarchy Lock Screen for Fingerprint Readers"
description: "Visual cues for the Omarchy lock screen and polkit prompt when unlocking with a fingerprint reader."
pubDatetime: "2026-12-08"
ogImage: a-better-omarchy-lock-screen-for-fingerprint-readers.png
ogImageAlt: "Fingerprint icon on a purple background"
draft: true
---

As a longtime Mac user, I got accustomed to unlocking my computer with the touch of a finger. This was a must-have when I chose the [Lenovo X1 Carbon](https://www.lenovo.com/us/en/p/laptops/thinkpad/thinkpadx1/thinkpad-x1-carbon-gen-13-aura-edition-14-inch-intel/len101t0114) as my main Omarchy computer.

The great thing is that my fingerprint reader works out of the box with Omarchy. The not so great thing is that my fingerprint gets recognized "most of the time".

With the current version of Omarchy (4.6), there is no visual feedback when a fingerprint is not recognized as there is with a wrong password. Was the fingerprint reader not ready? Did it not recognize my finger? Who knows!

That's why I submitted [a PR](https://github.com/omacom/omarchy/pull/22292) to the Omarchy repo to add some cues when unlocking the computer with a fingerprint.

The fingerprint icon stays hidden when the reader is not yet ready to scan the finger.

When the fingerprint is not recognized, the field shakes as it does for a wrong password. No error message or change of color. It's a small and simple visual cue.

The missing error message is on purpose. The fingerprint service reports an unknown finger and a scan it couldn't use in the same way, so a "fingerprint not recognized" message would sometimes be wrong.

<figure class="no-border">

![Omarchy lock screen password field: the fingerprint icon fades in when the reader is ready, then the field shakes on a rejected fingerprint](omarchy-lock-fingerprint-shake.gif)

<figcaption>The icon appears once the reader is ready, and the field shakes on a rejected fingerprint.</figcaption>
</figure>

The polkit authentication dialog shakes the same way. The difference is that its fingerprint icon is never hidden: it stays greyed out whenever the reader is not ready.

The PR is not merged yet. If you want to try it today, you can point your agent to [PR #22292](https://github.com/omacom/omarchy/pull/22292) and ask it to clone the Omarchy lock and polkit plugins with `omarchy plugin clone`, then apply the content of the PR to the clones.

Keep in mind that a cloned plugin no longer receives Omarchy updates, so remove the clones once the PR ships.
