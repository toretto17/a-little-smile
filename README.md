# A little smile

A just-because surprise for Chittuu, from Rahul. English and Hinglish, built for phones and desktop. No birthday theme, frameworks, build step, custom analytics, answer collection, or backend. Gallery music uses the official YouTube embedded player.

## Preview

```sh
python3 -m http.server 8900 --bind 127.0.0.1
```

Open http://127.0.0.1:8900.

## Personalize

Edit `content.js`. Question 3 offers a hug or playful teasing. Teasing shows an immediate reply, then adds a follow-up after eight seconds. Changing answers or leaving the question cancels the pending message. The second question is a teddy-bear cuddle question with stationary choices. Repeated No clicks cycle through playful messages without advancing; Yes shows the agreed reply and unlocks Continue. The first question includes a live counter from 4 September 2026 at 10 PM IST. More questions can be added to the array; an empty array skips the quiz gracefully. Each question has `text` and an `answers` array; every answer has `label` and `reaction`. Ordinary questions can have multiple answers. Set `playfulNo: true`, `noLabel`, and a nonempty `taunts` array for a fleeing No button alongside the Yes answer. The two choices begin side by side. Choosing Yes shows the original reply with a brief heart burst, omitted for reduced motion. No stays still until the mouse comes within 32 pixels or a touch/press occurs; it never moves automatically or in response to scrolling. Taunts repeat in a loop; there is no attempt limit. Only Yes reveals the next-step button. Reduced-motion users get stationary teasing. Never put secrets or sensitive personal details in a public repository.

The timer derives elapsed time from the current device clock every second and refreshes when the tab becomes visible. It shows completed days plus hours, minutes and seconds; reloading does not reset it. The explicit IST offset makes the start instant consistent across time zones.

## Hosting

Enable GitHub Pages from branch `main`, folder `/`. Expected address: https://toretto17.github.io/a-little-smile/ (verify the returned Pages URL; account custom domains can change this). This is static hosting: the laptop can be off. No service promises perpetual uptime. Future pushes to main update the site at the same URL. `noindex` and robots.txt discourage indexing; they do not restrict access.

## Final question audio

After question 3, **Last question** reveals question 4 and starts its announcement in the same click. The heading is “Last question for the day”. The admission answer plays the seven-crore celebration, shows the congratulations/love message with a stylized rupee-symbol note shower and no numeric prize amount, and hides answer/navigation buttons for a clean winning screen; the alternate answer plays a short song excerpt and keeps the options available. Audio starts from question/answer clicks with no visible sound buttons, player, or playback labels; if blocked, the quiz still works. The top brand/header and bottom scene label are omitted. Only one cue plays at a time; leaving the scene stops it. Reduced-motion users see the prize card without falling notes.

Sources (downloaded 27 November 2026; community-uploaded clips, not verified official masters):
- Announcement, 5.47 seconds: https://www.myinstants.com/en/instant/kbc-question-60314/
- Celebration, 3.13 seconds: https://www.myinstants.com/en/instant/7-crore-kbc-37552/
- Song cue: a 10.05-second excerpt (17.05–27.10 seconds) from https://ring2mob.com/tune-mere-jana-ringtone-ME, attributed/tagged there to Gajendra Verma. This replaces the unidentified five-second ringtone. The original song/artist is cross-referenced at https://www.youtube.com/watch?v=yecsqyq9O8Q . The excerpt was located with an approximate local speech transcription and given a short fade at each edge; singer identity is based on source attribution, not biometric verification.

Audio is stored locally in `assets/audio/` so playback does not depend on a third-party soundboard being online. Source availability and MP3 validity were checked; listening and mobile-browser playback still need a manual check. The source pages do not establish ownership or licensing rights.

## Before the final share

- Optionally add a photo or voice note that is suitable for public hosting.
- Test the full flow on a phone, including back navigation, keyboard operation and reduced motion.
- Check the live HTTPS URL and link preview.

## Credits

Puppy imagery reused from https://github.com/toretto17/birthday-surprise. Its README attributes puppy photographs to Haberdoedas on Unsplash: https://unsplash.com/photos/a-cute-golden-retriever-puppy-looking-up-AAwWi6ZB6-I and https://unsplash.com/photos/close-up-of-a-golden-retriever-puppy-looking-up-PfF3_rH3AaI . Original source documentation contains differing historical crop descriptions; retained images are the existing repo assets.

## Gallery chapter

After the win audio ends and the note shower finishes, the journey opens “Picture abhi baaki hai, meri Chittuuu…” with “Aage badhein?”. The five supplied photos appear in upload order after the memory and dedication pages. Each arrives after 4.5 seconds and remains in a growing scrapbook. After the final photo and music finish, a separate screen clears the gallery and presents the finale button in the center. Whole photos use `object-fit: contain`; a blurred duplicate fills their backgrounds. Photo metadata is removed and the originals are unchanged. Reveal scrolling stops if the visitor starts scrolling the collection herself; reduced-motion users do not get reveal scrolling or entry animations.

Music uses the official *Alfaaz* release, Hamza Malik & Zain Zohaib: https://www.youtube.com/watch?v=Vug4YLiIsaU . Its embedded player is offscreen and excluded from keyboard/screen-reader navigation, with no visible thumbnail or sound controls. Playback seeks to 48.52 seconds, based on synchronized timing metadata from https://lrclib.net/api/get?artist_name=Hamza%20Malik&track_name=Alfaaz . The 22.5-second sequence starts when music playback starts, pauses on buffering/pausing or a hidden tab, and stops/destroys the player at the end. If autoplay is blocked, tapping a photo retries playback; if the player fails entirely, the photos remain available without music. Actual player availability and playback need a mobile-browser check.

No lyric text is displayed. The fifth image is saved as `photo-05-upright.jpg` with upright pixels, rather than relying on EXIF rotation. No extended song audio is copied into the repository. A supplied audio file can later replace the player by setting `gallery.audioSrc`; the existing Web Audio path prepares from the Aage click and plays during the collection.

## Floral finale

After the gallery and music stop, a dedicated screen displays “Bas, almost done, madam ji…” with the centered **One last thing, Chittuu… 💌** button. No photos or music player remain on that screen. Clicking it opens a standalone floral letter with a few small decorative flowers and a bunny, gentle entry motion, and a reduced-motion fallback. `finale.message` contains Rahul’s lightly polished personal message. The three song stanzas supplied by him are preserved word for word, including their line breaks, and styled in italics. Text is inserted with `textContent`, and decorative flowers are excluded from screen-reader output.

A **Thank you, Rahul** button sits below the full letter, after its closing signature and decoration. It opens an **Always welcome, Chittuuu** closing screen with a small note explaining that the visitor can reload to start again or close the page. There is no reading timer or automatic advance while she reads.

The obsolete letter shortcut and its generic draft letter, appreciation cards, invitation and open-when pages have been removed. The only letter in the active flow is Rahul’s personal floral finale, opened after the gallery.
