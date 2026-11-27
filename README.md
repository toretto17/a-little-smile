# A little smile

A just-because surprise for Chittuu, from Rahul. English and Hinglish, built for phones and desktop. No birthday theme, frameworks, build step, trackers, answer collection, or backend.

## Preview

```sh
python3 -m http.server 8900 --bind 127.0.0.1
```

Open http://127.0.0.1:8900.

## Personalize

Edit `content.js`. Questions are intentionally empty until Rahul supplies them. The site skips the quiz gracefully. The current notes and letter are draft copy, not claims about shared experiences. Each question has `text` and an `answers` array; every answer has `label` and `reaction`. Use at least two answers. Never put secrets or sensitive personal details in a public repository.

## Hosting

Enable GitHub Pages from branch `main`, folder `/`. Expected address: https://toretto17.github.io/a-little-smile/ (verify the returned Pages URL; account custom domains can change this). This is static hosting: the laptop can be off. No service promises perpetual uptime. Future pushes to main update the site at the same URL. `noindex` and robots.txt discourage indexing; they do not restrict access.

## Before the final share

- Add Rahul's questions and answer reactions.
- Replace draft notes with three specific appreciations and the final personal letter.
- Optionally add a photo or voice note that is suitable for public hosting.
- Test the full flow on a phone, including back, skip, replay, keyboard operation and reduced motion.
- Check the live HTTPS URL and link preview.

## Credits

Puppy imagery reused from https://github.com/toretto17/birthday-surprise. Its README attributes puppy photographs to Haberdoedas on Unsplash: https://unsplash.com/photos/a-cute-golden-retriever-puppy-looking-up-AAwWi6ZB6-I and https://unsplash.com/photos/close-up-of-a-golden-retriever-puppy-looking-up-PfF3_rH3AaI . Original source documentation contains differing historical crop descriptions; retained images are the existing repo assets.
