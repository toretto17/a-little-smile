// Edit this file to personalize the experience. No answers are collected or sent.
window.SMILE_CONTENT = {
  name: 'Chittuu', from: 'Rahul',
  // Confirmed: 4 September 2026, approximately 10 PM India time.
  startedTalkingAt: '2026-09-04T22:00:00+05:30',
  questions: [{
    showCounter: true,
    text: 'It’s been this long since we started talking… I hope you love me a little more now, aur ab toh maan lo ki mera sense of humour tumse better hai! 😌😂',
    playfulNo: true,
    answers: [{ label: 'Haan baba, yes! 😂❤️', reaction: 'Finally! Itni si baat maan ne mein itna time? 😂 Love you, Chittuu. ❤️' }],
    noLabel: 'No chance! 🙄',
    taunts: [
      'Arre, yeh button bhaag kyun raha hai? 😂',
      'Pakad ke dikhao, madam! 😌',
      'The puppy saw nothing. Absolutely nothing. 🐶',
      'It has places to be, apparently. 😂',
      'Bas thoda sa aur cardio! 🏃',
      'This button takes its escape plan very seriously. 😏',
      'Still running. Iske paas unlimited energy hai! 😂',
      'Yeh No kabhi haath nahi aayega, madam! 😌❤️'
    ]
  }, {
    text: 'If I turned into a cute little teddy bear, would you hold me close and cuddle me to sleep? 🧸🥺',
    subtext: 'Because I miss cuddling with you… 😔',
    stationaryChoices: true,
    answers: [
      { label: 'Hell yes! Come here 🧸🤗', reaction: 'Bas, phir decided. Main tumhara teddy bear, aur meri favourite jagah tumhari baahon mein. 🧸❤️' },
      { label: 'I don’t like teddy bears 🙄', stayOnQuestion: true, reactions: [
        'Yaar, itne bhi bure nahi hote teddy bears… 🧸🥺',
        'Aapko meri yaad nahi aati kya? 🥺',
        'Ghrot bharke distance kam kar denge dont worry 🤗',
        'I want to hold you, babyyy. 🤗',
        'Pakka, I won’t irritate you… bas thoda sa cuddle karunga. 🤏😌',
        'Itna sa teddy hoon, thodi si jagah toh de do. 🧸',
        'Achha, tum so jaana. Main chup-chaap paas rahunga. 😴',
        'Teddy ko reject kar diya? Bechara interview ke liye taiyaar hoke aaya tha. 🧸😂',
        'Ek trial cuddle toh banta hai, madam. 🤗'
      ] }
    ]
  }, {
    text: 'Agar main abhi tumhare saamne aa jaun, what would you do first? 👀',
    stationaryChoices: true,
    answers: [
      { label: 'Seedha hug karungi 🤗', reaction: 'Bas, aise hi hold karke rehna… I want to hold you a little longer. 🤗' },
      { label: 'Pehle tumhari taang kheenchungi 😂', reaction: 'Haan, woh toh expected tha. Tum yeh mauka thodi chhodogi! 😂',
        followUp: 'Taang kheenchne ke baad hug toh milega na? 🙄🤗', followUpDelay: 8000 }
    ]
  }, {
    text: 'Do you think you sometimes give savage or rude replies? 👀',
    subtext: 'I know it’s usually because you’re feeling irritated… but sach batao, kabhi-kabhi toh hota hai na? 😏',
    stationaryChoices: true,
    finalRound: true,
    audio: {
      intro: { src: 'assets/audio/kbc-question.mp3', label: 'Last-question announcement' },
      win: { src: 'assets/audio/7-crore-kbc.mp3', label: '7 crore celebration' },
      alternate: { src: 'assets/audio/tune-mere-jaana-male.m4a', label: 'The dramatic reply' }
    },
    answers: [
      { label: 'Meee toh detiii huuuu 😌', winner: true, reaction: 'Honesty ke liye aap jeette hain mera dher saara pyaar! ❤️', winTitle: 'Congrats Chittuuuu, you won! 🎉' },
      { label: 'Chal bc… 😂', alternateAudio: true, reaction: 'Achha ji… ab toh background mein gaana bajega. 😂' }
    ]
  }],
  gallery: {
    // Supplied photos in upload order; music uses the official embedded release.
    // Photo shape: { src: 'assets/gallery/photo-01.jpg', alt: 'Description', caption: '' }
    photos: [
      { src: 'assets/gallery/photo-01.jpg', alt: 'A warm portrait by the window' },
      { src: 'assets/gallery/photo-02.jpg', alt: 'A smile beneath colourful lights' },
      { src: 'assets/gallery/photo-03.jpg', alt: 'A full-length portrait with a bright smile' },
      { src: 'assets/gallery/photo-04.jpg', alt: 'A smiling moment from a video call together' },
      { src: 'assets/gallery/photo-05-upright.jpg', alt: 'A candid smile against the evening sky' }
    ],
    audioSrc: null,
    youtube: { videoId: 'Vug4YLiIsaU', startSeconds: 48.52 },
    songTitle: 'Alfaaz — Hamza Malik & Zain Zohaib',
    secondsPerPhoto: 4.5,
    teaser: 'Picture abhi baaki hai, meri Chittuuu…',
    invitation: 'Aage badhein?',
    memory: 'I remember you once told me to put your story on this song… so here’s a little something for you.',
    reveal: 'Story se kya hi hoga…',
    revealNote: 'I created this whole gallery for you. ❤️'
  },
  finale: {
    button: 'One last thing, Chittuu… 💌',
    title: 'Dear Chittuu,',
    // Lightly polished wording; the supplied song stanzas are unchanged.
    message: [
      "I hope you had a nice day today…",
      "Maybe a little tiring, but hopefully not too bad.",
      "I just wanted to make something that might make you smile, at least a little.",
      "Because seeing you smile lights up my face and makes me even happier.",
      "I know you love me, and sometimes it can be difficult to express. But heyyy… I got you.",
      "You told me that sometimes I might be doing a little too much, and I think you might be right. I’m getting to know you much better now. And like I said, you already met me late, so I want to take care of you and love you in the best, most beautiful way I can.",
      "Sometimes I might overflow a little with love or get carried away doing things for you. I hope you’ll bear with me through all of it.",
      "Because I feel you deserve all the happiness and love in this life. We may be a bit far apart right now, but you’re always in my mind and in my heart—with that smiling face and that “hehehehe” laugh.",
      "I hope this made you smile. I just wanted to tell you…",
      {
            "text": "Every night in my dreams,\nI see you, I feel you.\nThat is how I know you go on",
            "verse": true
      },
      {
            "text": "Far across the distance\nand spaces between us,\nyou have come to show you go on",
            "verse": true
      },
      {
            "text": "Near, far, wherever you are,\nI believe that the heart does go on.",
            "verse": true
      },
      "Love you, Chittuu. Keep smiling. ❤️"
]
  },
  appreciations: [
    { title: 'A little confession', text: 'Making this for you has been a pretty lovely part of my day.' },
    { title: 'Bas aise hi', text: 'Special occasion ka wait kyun? A little extra love can turn up on an ordinary day too.' },
    { title: 'This tiny corner', text: 'Out of all the things I could make, I wanted to make something just for you.' }
  ],
  invitation: 'Next time we talk, you get to pick: a silly conversation, a little catch-up, or absolutely no agenda.',
  letter: [
    'Hey Chittuu,',
    'Koi special occasion nahi hai. I was thinking of you, and I liked the idea of leaving a little surprise in your day.',
    'So here it is: a slightly silly puppy, a few little notes, and me hoping this made you smile.',
    'Whatever kind of day you are having, there is no perfect reaction needed here. Bas, this little corner is for you.'
  ],
  envelopes: [
    { title: 'When you need a laugh', text: 'The puppy would like to clarify that he did all the work. I just handled the typing. Salary negotiations are ongoing.' },
    { title: 'When you want a little company', text: 'Imagine me sitting beside you for a minute. No big speech. Bas, thodi si company.' },
    { title: 'When today feels like a lot', text: 'Aaj sab sort karna zaroori nahi hai. You can pause here for a moment, exactly as you are.' }
  ]
};
