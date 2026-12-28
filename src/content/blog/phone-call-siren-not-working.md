---
title: "Calling APEX does not start the siren: what to check"
description: "If a call to the device does not sound the siren, confirm the number, your own signal, the device's power and that its SIM still has mobile service."
date: 2026-12-28
updated: 2026-12-28
cover: ../../assets/blog/phone-call-siren-not-working/cover.jpg
coverAlt: "An orange evening sky over rice fields"
credits:
  - file: troop-feeding.jpg
    title: "Rhesus monkey in Budhanilkantha Temple, Nepal-070A7923"
    author: "Bijay Chaurasia"
    source: "https://commons.wikimedia.org/wiki/File:Rhesus_monkey_in_Budhanilkantha_Temple,_Nepal-070A7923.jpg"
    licence: CC BY-SA 4.0
    changes: "Resized"
  - file: call-check-order.svg
    own: true
  - file: cover.jpg
    title: "Colorful sky with orange and pink clouds reflecting in the water of a paddy field at dusk in Don Det Laos"
    author: "Basile Morin"
    source: "https://commons.wikimedia.org/wiki/File:Colorful_sky_with_orange_and_pink_clouds_reflecting_in_the_water_of_a_paddy_field_at_dusk_in_Don_Det_Laos.jpg"
    licence: CC BY-SA 4.0
    changes: "Resized"
tags: [setup]
takeaways:
  - "Confirm you are dialling the device's SIM number from a phone with signal."
  - "If the app works but calling does not, look at the SIM service."
  - "Make a test call regularly so you know it works before you need it."
faq:
  - q: "Do I need the app to use calling?"
    a: "Calling the SIM number is a way to sound the siren without the app."
  - q: "Does calling work on Wi-Fi only?"
    a: "The call needs the SIM, so make sure one with mobile service is in place."
  - q: "Why does the phone ring but no sound plays?"
    a: "The number may be reachable while the sound side is not working, or the number may be wrong. Check the number, then try the siren from the app."
  - q: "Can anyone call the number to start the siren?"
    a: "Treat the number with care and share it only with trusted people, since a call can make noise for the whole neighbourhood."
---
You see monkeys, you ring the device and nothing happens. That is the worst moment to start finding out why.

The call reaches the device over the mobile network, so several things have to work at once: your phone, the network, the device's power, its SIM and its speaker. Checking them in order usually shows where the chain breaks.

## First, deal with the monkeys

If the troop is in the crop now, do not stand there testing. Try the siren from the [mobile app](/app). If that fails too, ask someone nearby to help you make noise from a safe distance. Come back to the fault afterwards.

## The four basic checks

1. You are dialling the device's SIM number.
2. Your phone has signal and can call others.
3. The device has power.
4. The SIM is valid and can receive calls.

![Find where the call fails](../../assets/blog/phone-call-siren-not-working/call-check-order.svg "Find where the call fails")

## Check the number

It sounds obvious, but a saved contact with one wrong digit is easy to miss. SIM cards also get swapped during setup or repair. Read the number from your record of the SIM that is in the device, not from memory. Save it with a clear name, such as "field siren".

### What you hear when you call

The messages you hear differ between networks, so treat this as a guide only.

| What you hear | Possible meaning | What to try |
|---|---|---|
| A message that the number is not in service | Wrong number or lapsed SIM | Confirm the number and SIM service |
| Switched off or unreachable | No power or no signal at the device | Check power and signal |
| Ringing, but no siren | Number reached something else, or a fault | Confirm the number, try the app |
| Call fails at once | Your own phone or balance | Call another number |

## Check the SIM service

A SIM that has not been used or renewed can stop working. Ask your mobile operator whether the number is active and able to receive calls. Check too that it has whatever balance or plan the data connection needs, since detection depends on internet. See [mobile data for APEX](/blog/mobile-data-for-apex) and [SIM or Wi-Fi](/blog/sim-or-wifi-for-apex).

If the device reaches the internet by Wi-Fi, remember that a phone call still travels over the SIM. A working Wi-Fi link does not prove that calling will work.

### Check power and place

APEX is powered by its solar panel. Look for dust, leaves or new shade on the panel, and check device status in the app. Read [panel placement](/blog/solar-panel-placement-for-field-devices).

Signal can differ a few steps apart, especially behind a ridge or wall. If calls get through sometimes and not others, test the signal at the mounting spot with a phone on the same network.

![A troop of monkeys feeding on a paved square](../../assets/blog/phone-call-siren-not-working/troop-feeding.jpg "A troop of monkeys feeding on a paved square. Photo: Bijay Chaurasia, CC BY-SA 4.0.")

## Compare with the app

If the app works but calling does not, look at the SIM service. If neither works, look at power and signal. If both reach the device but there is no sound, the problem is likely on the sound side, so follow [siren not sounding](/blog/siren-not-sounding). If the app shows the device as offline, see [device shows offline](/blog/device-shows-offline).

## Test monthly, and before busy weeks

Make a test call when neighbours will not be disturbed, so that you know it works before you need it. In the ripening weeks, test more often.

- Tell the family and neighbours first
- Call from the phone that will normally be used
- Ask someone near the field to confirm the sound
- Turn the siren off from the app when done
- Write down the date and result

Also test from a second family member's phone, ideally on another network, so that you have a backup if one network is down.

## What to send if you still need help

Note the date and time of the call, the network of your phone, the network of the device SIM, what you heard, whether the app worked and the device status shown. A clear record is much easier to act on than "calling does not work". The general [troubleshooting guide](/blog/apex-troubleshooting) covers related faults.

## Do not rely on one way to respond

Network faults happen. Keep a neighbour's number and agree who can reach the field on foot. The siren is one tool: it may not move every troop, and a call cannot help while the device has no power or signal.

### If the fault comes and goes

Calls that work one day and fail the next are harder to trace. Keep a small log for a fortnight.

| Date and time | Caller's network | What you heard | App showed | Weather |
|---|---|---|---|---|
| Fill in | Fill in | Fill in | Online or offline | Fill in |

Look for a pattern. Failures at the same hour may go with network load or panel shade. Failures only from one phone point to that phone or network. Failures after several cloudy days point towards power, so check that the panel is clean and in open sun. We do not publish a battery backup time, so do not assume how long the device will run without sun.

### Changes that often start the problem

Think back to what happened since the last working test.

- The SIM was moved, replaced or renewed
- The device was remounted or turned
- A new wall, shed or thick growth came between the device and the mast
- The panel was covered during harvest work
- The number saved in a phone was edited

Undo or check the latest change first. If a move caused it, compare signal at the old and new spots before fixing the mount again. The [mounting guide](/blog/where-to-mount-apex-camera) covers choosing a spot with view, sun and signal together.

## After it works again

Make two calls a few minutes apart and confirm the sound each time with someone near the field. Tell everyone who uses the number that it is working, and if the number changed, update it in every phone. A fix that only one family member knows about can fail you the next time.

## Summary

Check the number, your own phone, the SIM service and the device's power, then compare with the app. Test regularly, keep a written note of results and have a second way to respond.

Still no siren after these checks? [Contact us with your notes](/contact).
