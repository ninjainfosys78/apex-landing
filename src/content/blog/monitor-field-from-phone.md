---
title: "How to watch your field from your phone with APEX"
description: "See your field with the live camera view, get a notification when APEX detects monkeys, look back at detection history and start the siren from anywhere."
date: 2026-12-28
updated: 2026-12-28
cover: ../../assets/blog/monitor-field-from-phone/cover.jpg
coverAlt: "Rows of planted crops around a village"
credits:
  - file: cover.jpg
    title: "Curving orchard rows with protective netting near Algund - 2026-09-19 - DSC00010"
    author: "Norbert Nagel"
    source: "https://commons.wikimedia.org/wiki/File:Curving_orchard_rows_with_protective_netting_near_Algund_-_2026-09-19_-_DSC00010.jpg"
    licence: CC BY-SA 4.0
    changes: "Resized"
  - file: tending-beds.jpg
    title: "0185Vegetable plantations in Taal, Pulilan, Bulacan 22"
    author: "JFVelasquez Floro"
    source: "https://commons.wikimedia.org/wiki/File:0185Vegetable_plantations_in_Taal,_Pulilan,_Bulacan_22.jpg"
    licence: CC0 1.0
    changes: "Resized"
  - file: after-an-alert.svg
    own: true
tags: [how-to]
takeaways:
  - "The live view, alerts and siren control are all in the mobile app."
  - "The device must be powered and connected for the app to reach it."
  - "A phone call to the device can also start the siren."
faq:
  - q: "Do I need to be near the field to use the app?"
    a: "No. You can check and control the device from anywhere, as long as both your phone and the device are connected."
  - q: "What if the app shows the device as offline?"
    a: "Check power, sunlight on the panel, network signal and SIM service, in that order."
  - q: "Can I watch without a smartphone?"
    a: "The live view, history and notifications are in the mobile app. A simple phone can still call the device's SIM number to sound the siren."
  - q: "Should I watch the live view all day?"
    a: "No. Rely on notifications for events and use short checks to confirm the device and the view are working."
---
You cannot stand in the field all day. There is food to cook, animals to feed, a market to reach and children to collect. The [APEX mobile app](/app) lets you look in when it matters and act without walking there first.

This guide shows what you can see and do from your phone, how to build a routine that takes a few minutes and what to check when the phone shows nothing.

## What the app shows

- Live camera view of the protected area
- A notification when monkeys are detected
- Detection history
- Device status, so you know it is connected

### Live view

The live view shows what the camera sees now. Use it to confirm a notification, to check that nothing has grown across the lens and to see whether the troop has left. It does not show what is behind the camera or hidden in tall crops.

### Notifications

When the pretrained machine learning model identifies a monkey, the device plays your sound and sends a notification. A model can miss animals or mistake something else for one, so open the live view or history before drawing conclusions.

### Detection history

The history lets you look back at events you missed. Over some weeks it can help you see which times of day are busiest. See [using detection history](/blog/use-detection-history).

## What you can do from it

- Turn the siren on or off
- Choose or change the sounds
- Manage the device remotely
- Check device status

![What to do when an alert arrives](../../assets/blog/monitor-field-from-phone/after-an-alert.svg "What to do when an alert arrives")

### Starting the siren by phone call

Calling the device's SIM number also starts the siren. This is useful when someone without the app sees monkeys, or when mobile data on your own phone is poor but calls work. Save the number with a clear name and share it only with people you trust, since a call makes noise for everyone nearby. Read more about the [phone-controlled siren](/blog/phone-controlled-field-siren).

## A short daily routine

![A person tending vegetable beds beside a house](../../assets/blog/monitor-field-from-phone/tending-beds.jpg "A person tending vegetable beds beside a house. Photo: JFVelasquez Floro, CC0 1.0.")

| When | What to check | Time needed |
|---|---|---|
| Morning | Device online, view clear | A minute or two |
| After an alert | Live view, then the crop side | As needed |
| Evening | Read the day's history | A few minutes |
| Weekly | Sound choice, panel and lens | A short visit |

The [daily checks guide](/blog/apex-daily-checks) expands this.

## Sharing the job at home

Decide who receives alerts and who is able to reach the field. It is no use if the only person who sees the notification is hours away and tells nobody. Agree a simple chain: who looks first, who they call and who goes. Older family members may prefer a phone call to an app, so keep the number written down at home.

## What the phone cannot do

Watching from far away has limits.

- It does not show corners outside the camera view.
- It does not repair a torn net or lift fallen fruit.
- It depends on power and a connection at the device.
- It depends on your own phone having battery and signal.
- It cannot promise that monkeys will leave when the siren sounds.

Walk the field often enough to see damage the camera cannot.

## Data and signal

The device needs the internet, through a SIM card or Wi-Fi, for detection and online features. Your phone needs a connection too. Watching live video generally uses more data than reading a notification, on both ends, so keep live checks short if data is limited. Read [mobile data for APEX](/blog/mobile-data-for-apex) and [SIM or Wi-Fi](/blog/sim-or-wifi-for-apex).

## If something is wrong

A device that is offline cannot show the field or send alerts as expected.

1. Check your own phone's connection first.
2. Look at device status in the app.
3. Check that the solar panel is clean and unshaded.
4. Check the SIM service or the Wi-Fi router.
5. Follow the [troubleshooting steps](/blog/apex-troubleshooting).

For specific problems, see [live camera not loading](/blog/live-camera-not-loading) and [alerts not arriving](/blog/monkey-alerts-not-arriving).

## Respect for neighbours and privacy

Point the camera at your own field and the approach to it, not at a neighbour's door, window or yard. Tell people who work there that a camera is in use. If a path crosses the view, say so to those who use it. Tell neighbours before you test the siren.

## Set up your phone so alerts reach you

A notification is only useful if you notice it. After setting up the app, look through these.

- Notifications are allowed for the app in your phone settings.
- Battery saving is not stopping the app from receiving them.
- Phone volume is up in the hours you expect visits.
- The phone is charged before long days away.
- A second adult knows how to open the app and read an alert.

Test it on a quiet day. Ask someone to stand where the camera can see them, open the live view and confirm that the picture is current. To check the siren, turn it on and off from the app after telling the neighbours. Alerts are for monkey detection, so a person walking past is not a test of notifications.

### Reading history without fooling yourself

The history shows what the device detected, not everything that happened. Compare it now and then with what you find on the ground.

| You find | History shows | What it may mean |
|---|---|---|
| Fresh damage | Events at that time | Seen, but the troop stayed or returned |
| Fresh damage | Nothing | Outside the view, missed or device offline |
| No damage | Events | They came and left, or something was mistaken for a monkey |
| No damage | Nothing | A quiet day, if the device was online |

If you often find damage with nothing recorded, read [APEX missing monkeys](/blog/apex-not-detecting-monkeys).

### When you are away overnight or for days

Before you leave, check the panel and lens, confirm the device is online and make sure the SIM service will not lapse. Ask one person near the field to take your calls. Remote control lets you sound a siren, but only someone on the spot can look at a broken branch, a fallen pole or an animal caught in a net.

## Summary

The app shows you the field, tells you when monkeys are detected and lets you control the siren. A call to the device does the siren job without the app. Keep a short daily routine, agree who acts on an alert and still visit the field, because a screen shows only part of it.

Would remote watching suit your land? [Describe your field to us](/contact).
