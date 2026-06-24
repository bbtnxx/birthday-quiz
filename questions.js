const quizQuestions = [
    {
        question: "What's my actual zodiac sign?",
        options: ["Leo", "Cancer", "Gemini", "Aries"],
        correct: 1,
        successMsg: "You remembered! I'm touched. Or concerned. Either way, correct! 🦀",
        failMsg: "Do you even know when my birthday is? You're literally AT my birthday party right now."
    },
    {
        question: "What do I do for a living?",
        options: ["Professional overthinker", "Work in banking/fintech", "Instagram influencer", "I sell NFTs to my grandma"],
        correct: 1,
        successMsg: "Correct! Yes, banking. No, I can't get you a loan. Stop asking.",
        failMsg: "We've talked about my job literally hundreds of times... or maybe you were just nodding?"
    },
    {
        question: "How do I react when someone says 'it's a quick fix'?",
        options: ["I believe them every time", "Eye twitch + deep sigh", "I start writing a 40-page spec", "I quit on the spot"],
        correct: 2,
        successMsg: "You know me well. 'Quick fix' is my trigger phrase. Right next to 'let's circle back.'",
        failMsg: "If you knew me at all, you'd know there's no such thing as a 'quick fix' in my world."
    },
    {
        question: "What's my go-to comfort food?",
        options: ["Khinkali", "Pizza", "My own tears", "Whatever's in the fridge at 2am"],
        correct: 0,
        successMsg: "Khinkali supremacy! If you eat it wrong, we can't be friends. That's the rule.",
        failMsg: "How dare you. Khinkali is the answer to everything. Heartbreak? Khinkali. Bad day? Khinkali."
    },
    {
        question: "What time do I actually start being productive?",
        options: ["6 AM like a psychopath", "Around 10-11 AM", "After lunch, maybe", "Bold of you to assume I'm ever productive"],
        correct: 1,
        successMsg: "Correct. Before 10 AM I'm just a decorative item with a coffee cup.",
        failMsg: "Morning person? Me? The sun and I have an agreement — we don't bother each other before 10."
    },
    {
        question: "How many browser tabs do I usually have open?",
        options: ["A civilized 5-10", "20-30, organized chaos", "50+, my laptop hates me", "I use Internet Explorer with 1 tab"],
        correct: 2,
        successMsg: "My RAM is crying and so is my laptop fan. But I NEED all those tabs.",
        failMsg: "50+ tabs is not a problem, it's a lifestyle. Each tab is a different version of me procrastinating."
    },
    {
        question: "What's my hidden talent?",
        options: ["I can sleep anywhere, anytime", "I can argue about anything for hours", "I can turn any task into a spreadsheet", "All of the above, honestly"],
        correct: 3,
        successMsg: "You know me too well. I'm a triple threat of napping, arguing, and spreadsheeting.",
        failMsg: "The correct answer was ALL of them. I'm a man of many useless talents."
    },
    {
        question: "What would I do if I won the lottery?",
        options: ["Buy a private island", "Invest it all responsibly", "Still show up to work Monday and complain", "Build an app that nobody asked for"],
        correct: 2,
        successMsg: "Correct! I'd complain about traffic on Monday morning like nothing happened.",
        failMsg: "You think money would stop me from complaining? That's the one thing I do for free."
    },
    {
        question: "What's my most used phrase?",
        options: ["'Let me think about it'", "'That's not in the spec'", "'I'll do it tomorrow'", "'It depends'"],
        correct: 3,
        successMsg: "'It depends' — the universal answer to everything. Works in tech, life, and relationships.",
        failMsg: "The answer is ALWAYS 'it depends.' What's for dinner? It depends. Meaning of life? It depends."
    },
    {
        question: "How do I handle stress?",
        options: ["Meditation and yoga", "Aggressive reorganizing of my desk", "I don't handle it, it handles me", "I open a new Google Doc and make a plan"],
        correct: 2,
        successMsg: "Stress and I have a toxic relationship. It won't leave and I've stopped fighting it.",
        failMsg: "Meditation? Me? I can't even sit still for 30 seconds without checking my phone."
    },
    {
        question: "What's my biggest pet peeve?",
        options: ["People who chew loudly", "Meetings that could've been emails", "When WiFi is slow", "People who say 'ASAP'"],
        correct: 1,
        successMsg: "THAT MEETING COULD HAVE BEEN AN EMAIL. I have this thought 47 times a week.",
        failMsg: "While all of these annoy me, nothing quite hits like a 1-hour meeting to discuss... nothing."
    },
    {
        question: "If I were a programming language, which one would I be?",
        options: ["Python — clean and logical", "JavaScript — chaotic but gets the job done", "Java — verbose and corporate", "HTML — technically not even a language"],
        correct: 1,
        successMsg: "JavaScript. Messy, unpredictable, somehow everywhere, and people have opinions about me.",
        failMsg: "I'm clearly JavaScript — undefined behavior but somehow the whole world runs on me."
    },
    {
        question: "What's my relationship with mornings?",
        options: ["I love waking up early!", "We have a restraining order", "I wake up angry and it takes 2 coffees to fix", "I'm technically nocturnal"],
        correct: 2,
        successMsg: "Two coffees minimum before I can form human sentences. Don't talk to me before that.",
        failMsg: "Me and mornings? We're enemies. My alarm clock is the most hated object in my house."
    },
    {
        question: "What's my karaoke song?",
        options: ["Bohemian Rhapsody (full dramatic version)", "I refuse to do karaoke", "Something Georgian that'll make everyone cry", "I just rap over any beat"],
        correct: 2,
        successMsg: "A Georgian song that'll make everyone emotional even if they don't understand a word. That's the move.",
        failMsg: "You think I'd pass up a chance to make everyone emotional with a Georgian classic? Never."
    },
    {
        question: "How do I react to compliments?",
        options: ["I say 'thank you' like a normal person", "Awkward deflection and subject change", "I compliment them back 10x harder", "Error 404: social skills not found"],
        correct: 1,
        successMsg: "Correct! 'Oh this shirt? It's old. Anyway, did you see the game?' — every time.",
        failMsg: "Accept a compliment gracefully? In THIS economy? I'd rather change the subject to weather."
    },
    {
        question: "What's my spirit animal?",
        options: ["A cat (independent, judgy)", "A golden retriever (friendly, chaotic)", "A sloth (professional relaxer)", "A raccoon (nocturnal, eats trash, surprisingly smart)"],
        correct: 3,
        successMsg: "Raccoon energy. Awake at 3am, eating questionable food, but somehow surviving. That's me.",
        failMsg: "I'm 100% raccoon. Up at weird hours, will fight for food, looks cute but is feral inside."
    },
    {
        question: "What do I do when I can't sleep?",
        options: ["Count sheep like a sane person", "Scroll through my phone for 3 hours", "Overthink every decision I've made since 2015", "Rearrange furniture at 2am"],
        correct: 2,
        successMsg: "At 3am: 'Remember that thing you said in 2017?' — my brain, every single night.",
        failMsg: "My brain at night turns into an unsolicited documentary about my life choices. No off button."
    },
    {
        question: "What's my love language?",
        options: ["Sending memes at 1am", "Acts of sarcasm", "Sharing food (but not khinkali)", "Making fun of you (affectionately)"],
        correct: 0,
        successMsg: "If I send you a meme at 1am, that means I love you. That's the highest honor I can bestow.",
        failMsg: "The meme at 1am IS the love language. If you're not receiving memes, we need to talk."
    },
    {
        question: "What's my biggest flex?",
        options: ["My cooking skills", "My ability to procrastinate and still deliver", "My music taste", "My extremely humble personality"],
        correct: 1,
        successMsg: "Deadline in 2 hours? That's when the magic happens. Panic is my productivity tool.",
        failMsg: "I procrastinate like it's an Olympic sport and somehow still make it work. That's talent."
    },
    {
        question: "What would the title of my autobiography be?",
        options: ["'It Depends: A Memoir'", "'I'll Start Monday'", "'Google It: The Story of a Man Who Knew Nothing But Figured It Out'", "'404: Life Not Found'"],
        correct: 0,
        successMsg: "It Depends: A Memoir. Chapter 1: It Depends. Chapter 2: See Chapter 1. The End.",
        failMsg: "The correct answer was 'It Depends.' Because what else would it be? ...it depends."
    }
];

const successMessages = [
    "Look at you, actually paying attention! 🎯",
    "Someone's been studying! (Or stalking. Either way, correct.) ✅",
    "Nailed it! You might actually know me! 🔥",
    "Correct! I'm starting to think we're actually friends! 💜",
    "YES! Finally someone gets me! 🙌",
    "Right answer! You earned yourself an extra slice of cake! 🍰",
    "Big brain energy right there! 🧠",
    "You KNOW me know me! 💯"
];

const failMessages = [
    "Wrong! And here I thought we were close... 😢",
    "Nope! Have we even met? Seriously questioning our friendship. 🤔",
    "WRONG. I'm not mad, just disappointed. Like my parents. 😤",
    "Incorrect! Maybe you're thinking of someone else? 👀",
    "That's... not even close. Do you need a minute? 💀",
    "Wrong answer! I'll remember this. At 3am. While overthinking. 😒",
    "NOPE. Our friendship just lost 10 XP. 📉",
    "Absolutely not! Were you even trying? 🫠"
];
