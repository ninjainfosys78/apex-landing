---
title: "AI monkey detection: how a camera spots monkeys"
description: "A plain explanation of AI monkey detection: what the camera sees, how the model recognises a monkey, what happens next and what can affect the result."
date: 2026-12-21
updated: 2026-12-28
cover: ../../assets/blog/ai-monkey-detection-explained/cover.jpg
coverAlt: A rhesus monkey among green plants
credits:
  - file: macaques-resting-together.jpg
    title: "Nepal-rhesus-monkeys"
    author: "Nancy Collins"
    source: "https://commons.wikimedia.org/wiki/File:Nepal-rhesus-monkeys.jpg"
    licence: CC BY-SA 3.0
    changes: "Resized"
  - file: distant-monkey-in-tree.jpg
    title: "Nepal - Kathmandu"
    author: "Nikolaï POSNER"
    source: "https://commons.wikimedia.org/wiki/File:Nepal_-_Kathmandu.jpg"
    licence: Public domain
    changes: "Resized"
  - file: picture-to-decision.svg
    own: true
  - file: cover.jpg
    title: "A mother monkey with her child (monkey's love)"
    author: "Iceshra"
    source: "https://commons.wikimedia.org/wiki/File:A_mother_monkey_with_her_child_(monkey%27s_love).jpg"
    licence: CC BY-SA 4.0
    changes: "Cropped and resized"
tags: [product]
takeaways:
  - "AI detection means software checks the camera picture for monkeys."
  - "The camera can only judge what it can see clearly."
  - "Compare the history with your own notes before you rely on it."
faq:
  - q: "Does AI detection make mistakes?"
    a: "Any detection system can miss a monkey or mistake something else for one. A clear camera view helps."
  - q: "Do I need to watch the live view all day?"
    a: "No. APEX reacts when it detects a monkey and sends a notification."
  - q: "Is AI detection the same as motion detection?"
    a: "No. Motion detection reacts to movement, while APEX uses a model trained to identify monkeys."
  - q: "Do I have to teach the model what a monkey looks like?"
    a: "No. APEX uses a pretrained model, so you set your sounds and placement and it does not need pictures from you."
---
AI detection means software looks at the camera picture and picks out monkeys, so nobody has to watch the screen. The idea sounds complicated, but the parts that matter to a farmer are simple: what the camera sees, what the software decides, and what happens next.

This article explains the recognition itself. It says what a model does, why it sometimes gets things wrong and how you can check its work on your own land. For the steps the APEX device takes after a detection, read [how APEX detects monkeys and responds](/blog/how-apex-detects-monkeys).

## What "AI" means here

Here, AI does not mean a robot that thinks. It means a machine learning model: software that has been shown many example pictures until it can tell what a new picture is likely to contain.

A person learns the same way in daily life. A child who has seen many monkeys can spot one in a tree, even from the back or half hidden. A model also learns patterns of shape and appearance, though it does not understand them as a person does.

APEX uses a pretrained model. That means the learning was done before the device reached your field. You do not need to collect pictures or train anything.

## How a picture becomes a decision

A camera gives a stream of pictures. The model looks at them and asks one narrow question: is there something here that looks like a monkey?

![From camera picture to monkey alert](../../assets/blog/ai-monkey-detection-explained/picture-to-decision.svg "From camera picture to monkey alert")

If the answer is yes, APEX plays your chosen sound, notifies your phone and keeps the event in the detection history. If the answer is no, the device carries on watching and stays quiet.

APEX needs an internet connection, through a SIM card or Wi-Fi, for detection and the online features. A field with no usable signal is a real problem, so test this before choosing a spot.

## Why not a motion sensor?

A simple motion sensor reacts to movement. Branches in the wind, people walking home and grazing animals can all set it off. Recognition aims to react to monkeys in particular.

This matters because of habit. A siren that sounds many times with no monkey there gives monkeys and neighbours a reason to ignore it. The full comparison is in [AI camera or motion sensor](/blog/ai-camera-vs-motion-sensor).

## What can affect detection

Like any camera system, the result depends on what the camera can see. The table lists common troubles and a sensible response to each.

| What gets in the way | Why it matters | What you can do |
|---|---|---|
| Leaves or crops in front | Part or all of the monkey is hidden | Trim growth and re-aim |
| Dirty or wet lens | Detail blurs | Wipe it gently with a soft cloth |
| Strong glare or poor light | Shapes are hard to read | Check the live view at different hours |
| Heavy rain or fog | The picture is less clear | Look more often yourself in bad weather |
| Monkey far away | It fills only a tiny part of the picture | Face the route where they come closer |

![A monkey in a tree above a city](../../assets/blog/ai-monkey-detection-explained/distant-monkey-in-tree.jpg "A monkey in a tree above a city. Photo: Nikolaï POSNER, Public domain.")

A monkey that is small in the picture, like the one above, gives the software very little to work with. We do not publish a camera range, so do not guess one. Look at the live view and judge for yourself what is clear.

## The two kinds of mistake

### A missed monkey

The model says nothing is there when a monkey is. This is the mistake that costs crops. It is more likely when the animal is hidden, very distant or poorly lit, or when it enters from a side the camera does not face.

### A wrong alarm

The model says monkey when it is something else. This costs trust. If you see it happen often, note what was in view each time. A particular object, shadow or animal at one spot may be part of the reason, and turning the camera slightly may help.

## Many monkeys, partly hidden

![A group of rhesus macaques resting with their young](../../assets/blog/ai-monkey-detection-explained/macaques-resting-together.jpg "A group of rhesus macaques resting with their young. Photo: Nancy Collins, CC BY-SA 3.0.")

Monkeys rarely pose one at a time. They sit close together, turn their backs and move behind trunks and stones. The siren only needs the model to identify a monkey, so it does not have to count every animal in a troop. Do not treat the history as a head count. It tells you when detections happened, not how many monkeys came.

## How to help it

- Point the camera where monkeys usually come in.
- Keep a clear strip of view, free of tall or swaying plants close to the lens.
- Wipe the lens now and then, and after rain or dusty days.
- Check the view again when a crop has grown taller.
- Make sure the device stays powered and connected.

The [mounting guide](/blog/where-to-mount-apex-camera) goes further into choosing the spot.

## How to judge it on your field

Do not take any description, including this one, as proof of how it will perform for you. Test it.

1. For two or three weeks, write down every monkey visit you or your family see.
2. Each evening, compare your notes with the detection history.
3. Mark visits that are in your notes but not in the history.
4. Open the live view at those times of day and look for glare, shade or blocked corners.
5. Move or re-aim the device if it misses a route you know.
6. Run the comparison again after the change.

Change one thing at a time. If you move the camera and change the sound on the same day, you cannot tell which made the difference.

## What detection does not do

Detection notices and responds. It does not fence the field, remove food that attracts monkeys or promise that they will leave. Monkeys can get used to a sound, so change it if they stop reacting, and be ready to go to the field when they keep coming back.

## Summary

AI detection is software that checks camera pictures for monkeys and starts a response when it identifies one. It saves you from watching all day, but it sees only what the lens sees and it can be wrong. A clear view, a clean lens, a working connection and your own notes make the biggest difference you can control.

Have a field in mind? [Tell us about it](/contact) and we can talk about whether camera detection suits it.
