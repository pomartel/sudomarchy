---
title: "A Better Lock Screen for Fingerprint Readers"
description: "Visual cues for the Omarchy lock screen and polkit prompt when unlocking with a fingerprint reader."
pubDatetime: "2026-12-08"
draft: true
---

As a long time Mac user, i got acustomed to unlocking my computer with the touch of a finger. This was a must-have when I chose the Lenovo X1 Carbon as my main Omarchy computer.

The great thing is that my fingerprint reader works out of the box with Omarchy. The not so great thing is that my fingerprint gets recognized "most of the time".

With the current version of Omarchy (4.6), there is no visual feedback when a fingerprint is not recognized as there is with a wrong password. Was the fingerprint reader not ready? Did it not recognize my finger? Who knows!

That's why I submitted a PR to the Omarchy repo to add some cues when unlocking the computer with a fingerprint.

The fingerprint icon stays hidden when the reader is not yet ready to scan the finger.

When the fingerprint is not recognized, the field shakes as it does for a wrong password. No error message or change of color. It's a small and simple visual cue.


[animated gif]

The polkit (sudo) works just the same, except that the fingerprint icon is greyed out until the fingerprint reader is  ready.

If you want to try it today, you can point your agent to the PR #22292 and ask it to clone and modify the Omarchy lock and polkit services with the content of the PR.
