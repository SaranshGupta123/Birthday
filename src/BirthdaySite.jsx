import React, { useState, useEffect, useRef } from "react";
import TumSeHi from "./assets/TumSeHi.mp3";

const NAME = "Happy Diva A.K.A Madhurima";
const BIRTHDAY = "2026-07-18T00:00:00";
const DEV_WORD = "opensesame";
const DEV_STORAGE_KEY = "bday_dev_unlocked";

const REASONS = [
  {
    title: "Most trustworthy",
    text: "You're the best and most trustworthy person I've come to know. That's not something I say easily.",
  },
  {
    title: "You push me forward",
    text: "Being around you makes me want to become a better version of myself. You're motivation without even trying to be.",
  },
  {
    title: "Never made me feel small",
    text: "You've never made me feel embarrassed for the things I'm bad at. No judgment, just patience and understanding.",
  },
  {
    title: "Just you",
    text: "The cutest, kindest, and most genuine person. Every little thing about you feels effortlessly comforting.",
  },

  {
    title: "The most innocent soul",
    text: "No matter what life has thrown at you, you've somehow kept a heart that's incredibly pure. That's one of the rarest things about you.",
  },
  {
    title: "A judgment-free world",
    text: "With you, I never have to think twice before speaking. I can say what's on my mind without worrying about being judged.",
  },
  {
    title: "A safe place",
    text: "You feel like a place where I can simply exist. No pretending, no pressure, no fear of saying the wrong thing.",
  },
  {
    title: "No fear of losing you",
    text: "For the first time in a long while, I feel like I don't have to constantly worry about being misunderstood or pushed away.",
  },
  {
    title: "I can be myself",
    text: "Around you, I don't have to wear a mask. I can be weird, serious, emotional, or completely random, and it all somehow feels okay.",
  },
  {
    title: "I can care for you",
    text: "Looking after you never feels like a responsibility. It feels natural, because seeing you happy genuinely makes me happy.",
  },
  {
    title: "Endless conversations",
    text: "You're one of the very few people I can talk to for hours, whether it's something meaningful or complete nonsense.",
  },
  {
    title: "I can tease you",
    text: "You're one of the only people I can joke around with endlessly, knowing you'll understand the affection behind every tease.",
  },
  {
    title: "My safe diary",
    text: "There are things I wouldn't tell anyone else, but somehow telling you feels easy. You make secrets feel safe instead of heavy.",
  },
  {
    title: "No filters needed",
    text: "I can share my thoughts, fears, random ideas, and even the most personal things without feeling like I have to explain myself.",
  },
  {
    title: "Every version of me",
    text: "You've seen me at my best, my worst, my happiest, and my most confused. Somehow, you've never made me feel like I had to be anyone else.",
  },
  {
    title: "More than a title",
    text: "Whether it's as a best friend, a sister, family, or simply my favorite person to talk to, labels don't really matter. What matters is how safe and important you've become to me.",
  },
  {
    title: "Home",
    text: "If comfort had a person, it'd probably be you. Some people feel like places, and you've become one where my heart can finally rest.",
  },
];

// 8 short quotes about her, shown in a 4x2 grid.
const QUOTES = [
  "Some people feel like home. You became one without even trying.",
  "Trust isn't something I give easily. Somehow, you earned it without asking.",
  "You're one of the most genuine people I've ever met.",
  "The world could use a few more hearts like yours.",
  "Your kindness isn't something you show. It's simply who you are.",
  "You remind me that good people still exist.",
  "You make it easy to believe in people again.",
  "Talking to you never feels like work. It feels like peace.",
  "You're one of the few people I never have to pretend around.",
  "With you, silence is never awkward. It's comforting.",
  "You listen to understand, not just to reply.",
  "You make even ordinary conversations memorable.",
  "You've shown me what a safe person feels like.",
  "Somehow, you've made honesty feel effortless.",
  "You never judge. You simply understand.",
  "You make life feel a little lighter.",
  "Your innocence is one of your greatest strengths, never a weakness.",
  "You're proof that a soft heart can still survive in a hard world.",
  "You're the kind of person who makes people feel seen.",
  "Thank you for letting me be completely myself around you.",
  "No masks. No filters. Just me. That's what you've given me.",
  "You make me feel like I belong somewhere.",
  "Life feels calmer when you're around.",
  "You're the kind of person I'd happily spend countless conversations with.",
  "Some people change your life with grand gestures. You changed mine just by being yourself.",
  "Your smile deserves far more reasons to appear.",
  "Thirty years of becoming someone truly special. The best chapters are still ahead.",
  "Never stop being the person you are. The world needs more of you.",
  "You deserve a life that's as gentle as your heart.",
  "Happy people make the world brighter. You deserve to be one of them.",
];
// The video hidden inside the gift wrap. Replace src with your actual video URL/path.
const GIFT_VIDEO = {
  src: "",
  poster: "https://placehold.co/640x360/F4D8E4/5B3A52?text=your+video",
};
const HAPPY_BIRTHDAY_VIDEO = {
  src: "/videos/happy-birthday.mp4",
  poster: "",
};

const HER_MEMORY_VIDEO = {
  src: "/videos/memories.mp4",
  poster: "",
};
// Add real photo URLs here. Use square-ish images for the best crop.
const PHOTOS = [
  {
    src: "https://placehold.co/500x500/F4D8E4/5B3A52?text=photo+1",
    caption: "that one day",
  },
  {
    src: "https://placehold.co/500x500/E8D6F0/5B3A52?text=photo+2",
    caption: "you, mid-laugh",
  },
  {
    src: "https://placehold.co/500x500/FCE7CF/5B3A52?text=photo+3",
    caption: "a good memory",
  },
  {
    src: "https://placehold.co/500x500/D9ECE3/5B3A52?text=photo+4",
    caption: "just us",
  },
];

const LOVE_LETTER = `# Happy Birthday ❤️

I've been thinking about what I wanted to say to you for a long time. Every time I tried, it never felt enough. Some feelings are difficult to put into words, but today I want to try.

This life isn't easy. Everyone has their own battles, but I know you've faced things that I probably can't even imagine. During this past year, you've gone through so much. You've seen things, experienced things, and carried burdens that most people never get to see. Even today, you're still fighting those battles.

I have a difficult past too, but I never want to compare mine with yours. If I had to compare them, maybe my pain is just 1% of what you've been through, or maybe even less. Listening to everything you've shared made me realize how incredibly strong you are. Sometimes I genuinely wonder how you've managed to keep moving forward after everything you've faced. It takes a strength that not everyone has.

One thing I want you to know is that I don't care who you talk to, who you're with, or what people think. What matters to me is that you're okay. I know life still throws problems at you, and I know some days are harder than others.

That's why I just want to tell you this...

Please don't let your past steal every moment of your present.

We can't rewrite yesterday, no matter how much we wish we could. But we can choose to make today a little lighter, a little happier, and create memories that make tomorrow worth looking forward to. And honestly, that's what I want for you. I want to see you smile more. I want you to laugh without overthinking. I want you to enjoy life, even if it's just for a little while.

And if possible...

I want to be someone who gets to enjoy those moments with you.

There have been times when you've been angry with me. Sometimes you've said things that hurt, and sometimes you've pushed me away. But I've never judged you for any of it. I understand that people who carry a lot inside don't always express themselves the way they want to.

I'll never judge you for your emotions.

I'll never judge you for having bad days.

I'll never judge you for being yourself.

I simply want to stay beside you, not because I have to, but because I genuinely want to. If I can make even one difficult day a little easier for you, then that alone would make me happy.

You know, I'm someone who gets attached emotionally. I care deeply about the people I love. I try to forgive people because everyone has a story that others don't know. Maybe that's why meeting you changed something in me.

You're one of the most caring and emotional people I've ever met. Sometimes you remind me of a mother with the way you care. Sometimes you feel like the best friend everyone wishes they had. Sometimes you feel like a sister who silently wants the people around her to be okay before herself.

You have this beautiful habit of caring for others, even when you're struggling yourself.

I just hope that someday you learn to give yourself the same kindness that you give everyone else.

Please don't lose that soft heart of yours.

Please don't stop believing that better days can come.

Please don't think you're alone, even on the days when it feels like the whole world is against you.

You deserve peace.

You deserve happiness.

You deserve people who stay.

And more than anything...

You deserve to smile without carrying yesterday on your shoulders.

Before I finish, I want to make one thing very clear.

This isn't a love letter.

This is love for the person you are.

I'm not proposing to you. I'm not asking you to become my girlfriend. I'm not dreaming about being husband and wife.

I'm simply wishing for your happiness.

If there's anything I want, it's to become someone who can always make you smile.

I don't want to be your relationship partner.

I want to be your partner in laughter.

Your partner in random conversations at 2 AM.

Your partner in stupid jokes.

Your partner in harmless "crimes" like stealing fries from each other's plate, making fun of each other, annoying one another for no reason, taking random pictures, sharing memes, going on unplanned adventures, and creating memories that we'll laugh about years later.

I don't want romance to define us.

I want comfort to define us.

I don't dream about a romantic kiss.

The only kind of affection I wish to give you is the kind that carries warmth, safety, and care. Like the gentle kiss a mother gives her child on the forehead to say, "Everything will be okay." A hug that makes the world feel a little less heavy. A presence that says, "You're not alone."

I don't want to own a place in your life.

I just hope I can earn one.

Not as your husband.

Not as your boyfriend.

But as someone you'll always be able to count on.

A best friend.

A safe place.

A home you can return to whenever life becomes too much.

Years from now, I hope we can still laugh over the same silly things, tease each other without limits, support each other through difficult times, celebrate each other's victories, and remind each other that life is worth living.

If I can become even a small reason behind one genuine smile on your face, then I'll already feel lucky.

So on your birthday, I don't have a fancy gift or perfect words.

I only have one wish.

I hope this year brings you the happiness that the last few years couldn't.

I hope your heart feels lighter.

I hope your worries slowly disappear.

I hope you laugh more than you cry.

I hope life finally starts being a little kinder to you.

And no matter what happens, never forget that you're stronger than you realize, more important than you think, and deeply appreciated by the people whose lives you've touched... including mine.

Just be happy.

Take care of yourself.

Keep smiling.

And if life ever becomes too heavy, remember you'll always have at least one person cheering for your happiness.

Happy Birthday. ❤️
`;

const HEART_NOTE = [
  "Maybe other people see you as just a friend. I understand that. But when I think about who you've become in my life, one word never feels enough. Sometimes you feel like my best friend. Sometimes like a teacher who unknowingly taught me lessons I never learned anywhere else. Sometimes, with the way you care, you remind me of a mother. And sometimes... you're simply the safest person I've ever known.",

  "In just these past few weeks, you've taught me more than you probably realize. You've shown me what patience looks like. What kindness feels like. What it means to listen without judging someone. You've reminded me that intelligence isn't just about being smart. It's also about understanding people, being gentle when someone is struggling, and knowing how to make others feel safe.",

  "I honestly don't think I've ever met someone quite like you. You're emotional without being weak. Strong without needing to prove it. Intelligent without making anyone else feel small. You somehow manage to care deeply, stay patient, make people laugh, solve problems, and still carry your own burdens quietly. That's incredibly rare.",

  "Maybe this feels so special because our friendship is still new. Maybe that's why every conversation feels exciting and every memory feels bigger than it should. But a part of me genuinely hopes this feeling doesn't fade with time. I hope months and years from now we can still laugh at the same silly jokes, annoy each other for no reason, and find comfort in simply talking the way we do today.",

  "You didn't just give me your trust. You gave me something much bigger than that. You gave me the confidence to trust someone again. You made me believe that genuine friendships still exist. You made me feel like I didn't have to pretend to be anyone else. That's one of the greatest gifts anyone has ever given me.",

  "I've cried because I was scared of losing you. I've cried because I saw how much pain you've carried. I've cried because seeing you happy somehow made me emotional too. That surprised even me. Your happiness started feeling personal, and I realized that sometimes caring about someone means celebrating their smiles just as much as standing beside them during their tears.",

  "If anyone ever asks me what you mean to me, I still don't think I'll have a perfect answer. You're more than a title could ever explain. You're someone who changed the way I look at friendship, trust, kindness, and people. Whatever life calls this bond, I just hope we never lose it.",
];

const MOMENTS = [
  {
    date: "23 June 2026",
    title: "The Day Everything Started",
    text: `I still remember that random day when I joined your voice channel. Honestly, I was using a girl's fake account, and everyone there genuinely believed I was a girl. You were one of the few people who had little doubts here and there, but even then, you never treated me differently.

That day felt strangely comforting. The way you talked, your kindness, your patience, and how naturally sweet you were made me want to stay longer. (And honestly, you still talk just as sweet today.)

After that conversation, I found myself looking forward to talking to you every single day. Somehow, one conversation turned into daily conversations, and before I even realized it, not a single day passed without us talking.

There were moments when I genuinely tried to distance myself because I was scared of getting too attached. I even told you that maybe we should keep some distance. But every single time I tried, my heart refused to let me walk away. I cried more than once because I knew I was getting attached to someone who had become incredibly important to me.

Then one day, something happened that I'll never forget. You trusted me enough to share your phone number, even though you rarely shared it with people from Discord. That single moment meant far more to me than you probably realize. It wasn't just a number. It was trust.

Thank you for trusting me. Thank you for unknowingly becoming one of the safest people in my life.`,
  },

  {
    date: "27 June 2026",
    title: "When I Finally Told You the Truth",
    text: `This was probably one of the moments I was most nervous about.

I finally gathered enough courage to tell you that I wasn't actually a girl. I was a boy.

I was honestly expecting everything to change. I thought maybe you'd stop talking to me, feel betrayed, or simply disappear like many people do.

But you didn't.

Instead, you simply accepted me for who I really was.

I still remember how you got ready for our video call, even doing your makeup before joining. We laughed so much that day, talked for hours, and shared so many random stories. For the first time in a long time, I felt completely accepted without having to pretend to be someone else.

The fake account had a story behind it, a past friendship that ended while trying to help other people build their careers. Carrying that account also meant carrying those memories.

But somehow, after talking to you, those memories didn't hurt as much anymore.

That day reminded me that people can love honesty more than perfection, and you became one of those people for me.`,
  },

  {
    date: "2 July 2026",
    title: "The Night You Stayed",
    text: `This was the first time you ever heard me cry.

You immediately came to my DM call without hesitation and simply stayed there with me.

People might think I was crying because someone from my past left my life.

But that wasn't the real reason.

The truth was that I had finally met someone with an incredibly beautiful heart. Someone genuinely kind, patient, caring, and understanding.

And that scared me.

I was scared because I didn't want to lose someone like you.

You listened to me, comforted me, stayed with me, and slowly made me smile again without making me feel judged for crying.

That night made me realize something important.

I wasn't becoming attached because I was lonely.

I was becoming attached because you made me feel safe.

Thank you for staying that night.`,
  },
  {
    date: "Around 5 July 2026",
    title: "You Stood Beside Me",
    text: `There are moments when people quietly walk away because standing beside someone feels inconvenient.

You weren't one of those people.

Around the beginning of July, when everything regarding my moderation and my image was becoming complicated, you stood beside me instead of stepping away. You even took over my account for a while just to help sort things out properly. You spoke in the staff chat, explained things that I couldn't explain as well myself, and genuinely tried to protect both my reputation and the trust people had in me.

You didn't have to do any of that.


It would've been much easier to simply say, "It's your problem."

But you didn't.

You chose to help.

I still remember you telling me that I should ask Niharika for the money. Honestly, I already felt that maybe she would never return it, but you still encouraged me to stand up for myself instead of quietly accepting the loss. You even spoke to her yourself and tried to help in every way you could.

That wasn't really about the money.

It was about knowing someone was willing to stand beside me when things became difficult.

Moments like these don't happen every day.

They remind me that real support isn't shown only during happy times. It's shown when things get messy, confusing, or unfair, and someone still chooses not to leave.

Thank you for believing in me, defending me when I couldn't defend myself properly, and reminding me that I didn't have to face everything alone.

That meant far more to me than I can ever put into words.`,
  },

  {
    date: "The Everyday Moments",
    title: "Our Little World",
    text: `Not every memory needs a special date.

Some of my favorite moments are simply the ordinary ones.

Spending hours together in voice calls.

Talking late into the night.

Teasing each other nonstop.

Using kissing emojis just to annoy each other.

Laughing until our stomachs hurt.

Roasting each other without ever meaning to hurt one another.

Sharing our personal problems without hesitation.

Never feeling awkward.

Never running out of things to talk about.

Never getting tired of each other's company.

Those ordinary moments slowly became the happiest part of my everyday life.`,
  },

  {
    date: "The Day You Opened Your Heart",
    title: "Understanding Your Pain",
    text: `During one of our server meetings, you suddenly became emotional.

You cried while talking about your past.

Listening to everything you had been through genuinely broke my heart.

I wished I could go back in time and protect the version of you that had to experience all those painful moments.

I couldn't change your past.

But from that day onward, I silently made a promise to myself.

If I couldn't erase your pain, then maybe I could at least become one more reason for you to smile.

You deserve so much more happiness than life has given you.

And I truly hope one day life becomes as kind to you as you've always been to everyone else.`,
  },

  {
    date: "The Trust We Built",
    title: "Thank You for Trusting Me",
    text: `Over time, you trusted me with things that weren't just ordinary information.

Your photos.

Your address.

Your email.

Your personal stories.

Your worries.

Your happiness.

The little details about your life that people usually keep private.

Every time you shared something personal, it reminded me how much trust you had in me.

And honestly...

That made me feel incredibly important.

Not because I wanted to know those things.

But because you chose me to know them.

Thank you for making me someone you could trust.

I'll always value that more than you know.`,
  },

  {
    date: "The Hello Kitty Surprise",
    title: "Your Smile Was My Gift",
    text: `One of my favorite memories will always be giving you the Hello Kitty gifts, flowers, and the little surprises.

Watching your reaction made me happier than I expected.

Seeing your excitement, your smile, and how genuinely happy you were made every bit of effort worth it.

I don't think you realize this...

But your happiness became my happiness.

If I could keep giving you little reasons to smile forever, I'd happily do it without thinking twice.`,
  },

  {
    date: "Only 25 Days",
    title: "And Yet... It Feels Like So Much More",
    text: `When I look back, it's surprising.

It's only been around twenty-five days.

Just twenty-five.

And yet we've laughed together, cried together, trusted each other, teased each other, stayed on endless calls, shared our lives, our problems, our happiness, our random thoughts, our secrets, and created memories that many people don't make even after months or years.

Sometimes it honestly feels like we've known each other for much longer.

Maybe that's what happens when two people genuinely enjoy each other's company.

I don't know what the future holds.

But I genuinely hope this is only the beginning.

Because there are still countless conversations to have...

More laughs to share...

More memories to create...

More birthdays to celebrate...

And hopefully, many more years of having you in my life. ❤️`,
  },
];


function useCountdown(target) {
  const [time, setTime] = useState({ d: 0, h: 0, m: 0, s: 0, done: false });
  useEffect(() => {
    const tick = () => {
      const diff = new Date(target).getTime() - Date.now();
      if (diff <= 0) {
        setTime({ d: 0, h: 0, m: 0, s: 0, done: true });
        return;
      }
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      setTime({ d, h, m, s, done: false });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [target]);
  return time;
}

function useDevUnlock() {
  const [unlocked, setUnlocked] = useState(false);
  const [justUnlocked, setJustUnlocked] = useState(false);
  const bufferRef = useRef("");

  useEffect(() => {
    try {
      if (localStorage.getItem(DEV_STORAGE_KEY) === "1") {
        setUnlocked(true);
      }
    } catch (e) {}
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (unlocked) return;
      if (e.key.length === 1) {
        bufferRef.current = (bufferRef.current + e.key.toLowerCase()).slice(
          -DEV_WORD.length,
        );
        if (bufferRef.current === DEV_WORD) {
          setUnlocked(true);
          setJustUnlocked(true);
          try {
            localStorage.setItem(DEV_STORAGE_KEY, "1");
          } catch (e) {}
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [unlocked]);

  const lock = () => {
    setUnlocked(false);
    setJustUnlocked(false);
    try {
      localStorage.removeItem(DEV_STORAGE_KEY);
    } catch (e) {}
  };

  return { unlocked, justUnlocked, lock };
}

// Reads device tilt (gyroscope) on mobile to drift falling petals sideways.
// On iOS this requires a user gesture to request permission, so we expose `requestTilt`.
function useDeviceTilt() {
  const [tiltX, setTiltX] = useState(0);
  const [supported, setSupported] = useState(false);
  const [needsPermission, setNeedsPermission] = useState(false);

  useEffect(() => {
    if (typeof DeviceOrientationEvent === "undefined") return;
    setSupported(true);
    if (typeof DeviceOrientationEvent.requestPermission === "function") {
      setNeedsPermission(true);
    } else {
      // Android / non-iOS: no explicit permission needed, just attach.
      const handler = (e) => {
        if (e.gamma == null) return;
        const clamped = Math.max(-45, Math.min(45, e.gamma));
        setTiltX(clamped * 1.6);
      };
      window.addEventListener("deviceorientation", handler);
      return () => window.removeEventListener("deviceorientation", handler);
    }
  }, []);

  const requestTilt = () => {
    if (typeof DeviceOrientationEvent.requestPermission !== "function") return;
    DeviceOrientationEvent.requestPermission()
      .then((res) => {
        if (res === "granted") {
          setNeedsPermission(false);
          const handler = (e) => {
            if (e.gamma == null) return;
            const clamped = Math.max(-45, Math.min(45, e.gamma));
            setTiltX(clamped * 1.6);
          };
          window.addEventListener("deviceorientation", handler);
        }
      })
      .catch(() => {});
  };

  return { tiltX, supported, needsPermission, requestTilt };
}

// Listens to the microphone and reports a 0-1 "blow strength" based on volume.
// Falls back gracefully — caller should always provide a tap/click alternative.
function useMicBlow(onBlowDetected) {
  const [micState, setMicState] = useState("idle"); // idle | requesting | active | denied
  const streamRef = useRef(null);
  const rafRef = useRef(null);
  const cooldownRef = useRef(false);

  const start = async () => {
    if (micState === "active" || micState === "requesting") return;
    setMicState("requesting");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioCtx();
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 512;
      source.connect(analyser);
      const data = new Uint8Array(analyser.frequencyBinCount);

      setMicState("active");

      const loop = () => {
        analyser.getByteFrequencyData(data);
        const avg = data.reduce((a, b) => a + b, 0) / data.length;
        if (avg > 55 && !cooldownRef.current) {
          cooldownRef.current = true;
          onBlowDetected();
          setTimeout(() => {
            cooldownRef.current = false;
          }, 700);
        }
        rafRef.current = requestAnimationFrame(loop);
      };
      loop();
    } catch (e) {
      setMicState("denied");
    }
  };

  const stop = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((tr) => tr.stop());
    }
    setMicState("idle");
  };

  useEffect(() => stop, []);

  return { micState, start, stop };
}

function Petal({ delay, left, duration, drift, size, tiltX }) {
  return (
    <div
      className="petal"
      style={{
        left: `${left}%`,
        animationDelay: `${delay}s`,
        animationDuration: `${duration}s`,
        "--drift": `${drift + tiltX}px`,
        width: size,
        height: size * 0.8,
      }}
    >
      <svg viewBox="0 0 20 16" width="100%" height="100%">
        <path
          d="M10 0 C14 0 20 4 20 8 C20 12 14 16 10 16 C6 16 0 12 0 8 C0 4 6 0 10 0 Z"
          fill="#E8769B"
          opacity="0.55"
        />
      </svg>
    </div>
  );
}

function Ribbon() {
  return (
    <svg
      className="ribbon-svg"
      viewBox="0 0 600 140"
      preserveAspectRatio="xMidYMid meet"
    >
      <path
        className="ribbon-path"
        d="M10 70 C 80 10, 160 130, 230 70 C 300 10, 380 130, 450 70 C 510 20, 560 70, 590 70"
        fill="none"
        stroke="#E8769B"
        strokeWidth="6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function Flower({ style, size = 46 }) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className="flower-bloom"
      style={style}
    >
      <g>
        {[0, 60, 120, 180, 240, 300].map((rot) => (
          <ellipse
            key={rot}
            cx="50"
            cy="28"
            rx="13"
            ry="22"
            fill="#F4A8C3"
            transform={`rotate(${rot} 50 50)`}
          />
        ))}
        <circle cx="50" cy="50" r="12" fill="#F2C879" />
      </g>
    </svg>
  );
}

function FloatingEmoji({ emoji, left, delay, duration, size }) {
  return (
    <span
      className="emoji-float"
      style={{
        left: `${left}%`,
        animationDelay: `${delay}s`,
        animationDuration: `${duration}s`,
        fontSize: size,
      }}
    >
      {emoji}
    </span>
  );
}

function Envelope({ open, teased, onOpen }) {
  return (
    <div
      className={`envelope ${open ? "open" : ""} ${teased ? "teased" : ""}`}
      onClick={!open ? onOpen : undefined}
      role="button"
      tabIndex={0}
      aria-label="Open letter"
      onKeyDown={(e) => {
        if (!open && (e.key === "Enter" || e.key === " ")) onOpen();
      }}
    >
      <div className="envelope-back" />
      <div className="envelope-letter-peek">
        <div className="letter-card-mini">
          <span className="letter-seal-mini">♡</span>
        </div>
      </div>
      <div className="envelope-flap" />
      <div className="envelope-front" />
      <div className="envelope-seal">♡</div>
      {!open && (
        <p className="envelope-hint">
          {teased ? "so close... tap again" : "tap to open"}
        </p>
      )}
    </div>
  );
}

function Cake({ litCandles, onBlow }) {
  const candles = [0, 1, 2, 3, 4];
  return (
    <div className="cake-wrap">
      <div className="candles-row">
        {candles.map((i) => (
          <button
            key={i}
            className={`candle ${litCandles.includes(i) ? "lit" : "out"}`}
            onClick={() => onBlow(i)}
            aria-label={
              litCandles.includes(i) ? "Blow out candle" : "Candle out"
            }
          >
            {litCandles.includes(i) && (
              <span className="flame">
                <span className="flame-inner" />
              </span>
            )}
            <span className="candle-stick" />
          </button>
        ))}
      </div>
      <div className="cake-body">
        <div className="cake-tier cake-tier-top">
          <span className="drip" />
          <span className="drip" />
          <span className="drip" />
        </div>
        <div className="cake-tier cake-tier-bottom">
          <span className="sprinkle" />
          <span className="sprinkle" />
          <span className="sprinkle" />
          <span className="sprinkle" />
          <span className="sprinkle" />
          <span className="sprinkle" />
        </div>
        <div className="cake-plate" />
      </div>
    </div>
  );
}

const BALLOON_COLORS = ["#E8769B", "#D8C8F2", "#F2C879", "#F4A8C3", "#A8D8C8"];

function Balloon({ id, left, delay, duration, popped, onPop, color }) {
  if (popped) return null;
  return (
    <button
      className="balloon"
      style={{
        left: `${left}%`,
        animationDelay: `${delay}s`,
        animationDuration: `${duration}s`,
      }}
      onClick={() => onPop(id)}
      aria-label="Pop balloon"
    >
      <svg viewBox="0 0 60 76" width="44" height="56">
        <ellipse cx="30" cy="30" rx="28" ry="30" fill={color} />
        <ellipse cx="20" cy="18" rx="7" ry="10" fill="#ffffff55" />
        <path d="M30 60 L26 68 L34 68 Z" fill={color} />
        <line
          x1="30"
          y1="68"
          x2="30"
          y2="76"
          stroke="#C9A8B8"
          strokeWidth="1.5"
        />
      </svg>
    </button>
  );
}

export default function App() {
  const t = useCountdown(BIRTHDAY);
  const { unlocked, justUnlocked, lock } = useDevUnlock();
  const [musicOn, setMusicOn] = useState(true);
  const audioRef = useRef(null);
  const [flipped, setFlipped] = useState({});
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    console.log(audioRef.current);

    if (!audioRef.current) return;

    audioRef.current
      .play()
      .then(() => console.log("Playing"))
      .catch((err) => console.log("Play failed:", err));
  }, []);
  

  useEffect(() => {
    if (!audioRef.current) return;

    audioRef.current.loop = true;
    audioRef.current.volume = 0.5;

    audioRef.current
      .play()
      .then(() => {
        setMusicOn(true);
      })
      .catch(() => {
        setMusicOn(false);
      });
  }, []);
  useEffect(() => {
    const startMusic = () => {
      if (!audioRef.current) return;

      if (audioRef.current.paused) {
        audioRef.current
          .play()
          .then(() => {
            setMusicOn(true);
          })
          .catch(() => {});
      }

      window.removeEventListener("click", startMusic);
      window.removeEventListener("touchstart", startMusic);
    };

    window.addEventListener("click", startMusic);
    window.addEventListener("touchstart", startMusic);

    return () => {
      window.removeEventListener("click", startMusic);
      window.removeEventListener("touchstart", startMusic);
    };
  }, []);

  useEffect(() => {
    const id = setTimeout(() => setEntered(true), 150);
    return () => clearTimeout(id);
  }, []);

const toggleMusic = () => {
  if (!audioRef.current) return;

  if (audioRef.current.paused) {
    audioRef.current.play().then(() => {
      setMusicOn(true);
    });
  } else {
    audioRef.current.pause();
    setMusicOn(false);
  }
};

  const toggleFlip = (i) => setFlipped((f) => ({ ...f, [i]: !f[i] }));
  const [letterOpen, setLetterOpen] = useState(false);
  const [lightbox, setLightbox] = useState(null);
  const [giftUnwrapped, setGiftUnwrapped] = useState(false);
  const [giftPlaying, setGiftPlaying] = useState(false);
  const giftVideoRef = useRef(null);

  // Birthday Video
  const [birthdayVideoOpened, setBirthdayVideoOpened] = useState(false);
  const [birthdayVideoTeased, setBirthdayVideoTeased] = useState(false);
  const birthdayVideoRef = useRef(null);

  // Memory Video
  const [memoryOpened, setMemoryOpened] = useState(false);
  const [memoryTeased, setMemoryTeased] = useState(false);
  const memoryVideoRef = useRef(null);
  const jingleRef = useRef(null);
  const jingleFiredRef = useRef(false);
  const [litCandles, setLitCandles] = useState([0, 1, 2, 3, 4]);
  const allBlownOut = litCandles.length === 0;

  // ---- Device tilt for falling petals ----
  const {
    tiltX,
    supported: tiltSupported,
    needsPermission: tiltNeedsPermission,
    requestTilt,
  } = useDeviceTilt();

  // ---- Mic-based candle blowing ----
  const blowOneCandle = () => {
    setLitCandles((prev) => {
      if (prev.length === 0) return prev;
      return prev.slice(0, -1);
    });
  };
  const { micState, start: startMic } = useMicBlow(blowOneCandle);

  const blowCandle = (i) => {
    setLitCandles((prev) => prev.filter((c) => c !== i));
  };
  const relightCandles = () => setLitCandles([0, 1, 2, 3, 4]);

  const playGiftVideo = () => {
    setGiftPlaying(true);
    if (giftVideoRef.current) {
      giftVideoRef.current.play().catch(() => {});
    }
  };

  // ---- Teasing card flip: card runs away 2-3 times (random per card) before it'll let you open it ----
  const CARD_TEASE_LINES = [
    "nuh uh, not yet 😏",
    "catch me first",
    "almost! try again",
    "patience...",
    "nope, missed me",
    "okay fine, one more try",
    "so close though",
    "you'll have to want it more than that",
    "third time's the charm, maybe",
    "still not falling for it",
    "you're persistent, I like that",
    "fine, FINE. last one, promise",
  ];
  const [teaseStage, setTeaseStage] = useState({}); // i -> 0 idle | n times dodged so far
  const [teaseLimit, setTeaseLimit] = useState({}); // i -> required dodges (2 or 3), set on first click
  const [cardOffset, setCardOffset] = useState({}); // i -> { x, y, rot }
  const [cardTeaseLine, setCardTeaseLine] = useState({}); // i -> string

  const handleCardClick = (i) => {
    if (flipped[i]) {
      toggleFlip(i);
      return;
    }
    const stage = teaseStage[i] || 0;
    const limit = teaseLimit[i] ?? (Math.random() < 0.5 ? 2 : 3);
    if (teaseLimit[i] === undefined) {
      setTeaseLimit((s) => ({ ...s, [i]: limit }));
    }
    if (stage < limit) {
      const x = (Math.random() - 0.5) * 140;
      const y = (Math.random() - 0.5) * 70 - 10;
      const rot = (Math.random() - 0.5) * 24;
      setCardOffset((s) => ({ ...s, [i]: { x, y, rot } }));
      setCardTeaseLine((s) => ({
        ...s,
        [i]:
          stage === limit - 1
            ? "fine, FINE. last one, promise"
            : CARD_TEASE_LINES[
                Math.floor(Math.random() * (CARD_TEASE_LINES.length - 1))
              ],
      }));
      setTeaseStage((s) => ({ ...s, [i]: stage + 1 }));
      setTimeout(() => {
        setCardOffset((s) => ({ ...s, [i]: { x: 0, y: 0, rot: 0 } }));
      }, 480);
      return;
    }
    setCardOffset((s) => ({ ...s, [i]: { x: 0, y: 0, rot: 0 } }));
    toggleFlip(i);
  };

  // ---- Teasing photo open: photo dodges once before the lightbox opens ----
  const [photoTease, setPhotoTease] = useState({});
  const handlePhotoClick = (i, p) => {
    if (photoTease[i]) {
      setLightbox(p);
      return;
    }
    setPhotoTease((s) => ({ ...s, [i]: true }));
    setTimeout(() => {
      setPhotoTease((s) => ({ ...s, [i]: false }));
    }, 550);
  };

  // ---- Teasing gift unwrap: requires two taps, first one jiggles + teases ----
  const [giftTeased, setGiftTeased] = useState(false);
  const handleGiftClick = () => {
    if (!giftTeased) {
      setGiftTeased(true);
      setTimeout(() => setGiftTeased(false), 900);
      return;
    }
    setGiftUnwrapped(true);
  };
  const handleBirthdayVideo = () => {
    if (!birthdayVideoTeased) {
      setBirthdayVideoTeased(true);
      setTimeout(() => setBirthdayVideoTeased(false), 900);
      return;
    }

    setBirthdayVideoOpened(true);

    setTimeout(() => {
      birthdayVideoRef.current?.play().catch(() => {});
    }, 100);
  };

  const handleMemoryVideo = () => {
    if (!memoryTeased) {
      setMemoryTeased(true);
      setTimeout(() => setMemoryTeased(false), 900);
      return;
    }

    setMemoryOpened(true);

    setTimeout(() => {
      memoryVideoRef.current?.play().catch(() => {});
    }, 100);
  };

  // ---- Teasing envelope: peeks, then needs a second click to fully open ----
  const [envelopeTeased, setEnvelopeTeased] = useState(false);
  const handleEnvelopeOpen = () => {
    if (!envelopeTeased) {
      setEnvelopeTeased(true);
      setTimeout(() => setEnvelopeTeased(false), 800);
      return;
    }
    setLetterOpen(true);
  };

  // ---- Popping balloons rising from the bottom ----
  const TEASE_LINES = [
    "nice try 😏",
    "caught you clicking",
    "tickles!",
    "again? okay fine",
    "pop goes the balloon",
    "you found a secret-ish thing",
    "keep popping, I dare you",
    "hehe that one tickled",
  ];
  const POP_EMOJIS = ["💗", "✨", "🎈", "🌸", "💌", "😄", "🤍", "🎉"];
  const [balloons, setBalloons] = useState(() =>
    Array.from({ length: 7 }, (_, i) => ({
      id: i,
      left: 8 + ((i * 13) % 84),
      delay: i * 2.4,
      duration: 16 + (i % 4) * 3,
      color: BALLOON_COLORS[i % BALLOON_COLORS.length],
      popped: false,
    })),
  );
  const [popFx, setPopFx] = useState([]); // { id, type, content, x, y }
  const popAudioRef = useRef(null);

  const popBalloon = (id) => {
    setBalloons((prev) =>
      prev.map((b) => (b.id === id ? { ...b, popped: true } : b)),
    );
    const roll = Math.random();
    const fxId = Date.now() + Math.random();
    let fx;
    if (roll < 0.34) {
      fx = {
        id: fxId,
        type: "emoji",
        content: POP_EMOJIS[Math.floor(Math.random() * POP_EMOJIS.length)],
      };
    } else if (roll < 0.67) {
      fx = {
        id: fxId,
        type: "text",
        content: TEASE_LINES[Math.floor(Math.random() * TEASE_LINES.length)],
      };
    } else {
      fx = { id: fxId, type: "sound" };
      if (popAudioRef.current) {
        popAudioRef.current.currentTime = 0;
        popAudioRef.current.play().catch(() => {});
      }
    }
    setPopFx((prev) => [...prev, fx]);
    setTimeout(() => {
      setPopFx((prev) => prev.filter((f) => f.id !== fxId));
    }, 1400);

    // Respawn this balloon after a pause so the layer never fully empties.
    setTimeout(
      () => {
        setBalloons((prev) =>
          prev.map((b) =>
            b.id === id
              ? {
                  ...b,
                  popped: false,
                  left: 8 + Math.random() * 84,
                  delay: 0,
                  duration: 16 + Math.random() * 10,
                }
              : b,
          ),
        );
      },
      3000 + Math.random() * 2000,
    );
  };

  useEffect(() => {
    if ((unlocked || t.done) && !jingleFiredRef.current) {
      jingleFiredRef.current = true;
      if (jingleRef.current) {
        jingleRef.current.currentTime = 0;
        jingleRef.current.play().catch(() => {});
      }
    }
  }, [unlocked, t.done]);

  const emojiBurst = ["💗", "💌", "✨", "💕", "🌸"];
  const floatingEmojis = letterOpen
    ? Array.from({ length: 16 }, (_, i) => ({
        emoji: emojiBurst[i % emojiBurst.length],
        left: (i * 23) % 100,
        delay: i * 0.18,
        duration: 6 + (i % 4),
        size: 16 + (i % 3) * 6,
      }))
    : [];

  const petals = Array.from({ length: 14 }, (_, i) => ({
    delay: i * 1.3,
    left: (i * 37) % 100,
    duration: 14 + (i % 5) * 2,
    drift: (i % 2 === 0 ? 1 : -1) * (20 + (i % 4) * 10),
    size: 16 + (i % 3) * 6,
  }));

  return (
    <div className="page">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..700;1,9..144,400..600&family=Quicksand:wght@400;500;600;700&display=swap');

        * { box-sizing: border-box; }

        .page {
          position: relative;
          min-height: 100vh;
          background: linear-gradient(180deg, #FFF6EE 0%, #FFEAF1 45%, #F6E9FA 100%);
          font-family: 'Quicksand', sans-serif;
          color: #5B3A52;
          overflow-x: hidden;
        }

        .petal-layer {
          position: fixed;
          inset: 0;
          pointer-events: none;
          z-index: 5;
          overflow: hidden;
        }

        .petal {
          position: absolute;
          top: -40px;
          animation-name: fall;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
        }

        @keyframes fall {
          0% { transform: translateY(-5vh) translateX(0) rotate(0deg); opacity: 0; }
          8% { opacity: 0.8; }
          100% { transform: translateY(105vh) translateX(var(--drift)) rotate(340deg); opacity: 0.2; }
        }

        .music-btn {
          position: fixed;
          top: 18px;
          right: 18px;
          z-index: 20;
          width: 46px;
          height: 46px;
          border-radius: 50%;
          border: 1.5px solid #E8769B;
          background: #FFF6EEcc;
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          font-size: 18px;
          transition: transform 0.2s ease;
        }
        .music-btn:hover { transform: scale(1.08); }

        .hero {
          position: relative;
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 2rem 1.5rem;
          z-index: 2;
        }

        .ribbon-wrap {
          width: min(560px, 90vw);
          opacity: 0;
          transform: translateY(-16px);
          transition: opacity 1.1s ease, transform 1.1s ease;
        }
        .page.in .ribbon-wrap { opacity: 1; transform: translateY(0); }

        .ribbon-svg { width: 100%; height: auto; display: block; }
        .ribbon-path {
          stroke-dasharray: 900;
          stroke-dashoffset: 900;
          animation: draw 1.8s ease forwards;
          animation-delay: 0.2s;
        }
        .page.in .ribbon-path { animation-play-state: running; }
        @keyframes draw { to { stroke-dashoffset: 0; } }

        .eyebrow {
          font-size: 0.85rem;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #C46685;
          margin: 1.6rem 0 0.6rem;
          opacity: 0;
          animation: rise 0.9s ease forwards;
          animation-delay: 0.9s;
        }

        .headline {
          font-family: 'Fraunces', serif;
          font-weight: 500;
          font-size: clamp(2.6rem, 8vw, 4.6rem);
          line-height: 1.05;
          margin: 0;
          color: #5B3A52;
          opacity: 0;
          animation: rise 1s ease forwards;
          animation-delay: 1.1s;
        }
        .headline em {
          font-style: italic;
          color: #E8769B;
        }

        .subhead {
          max-width: 480px;
          margin: 1.4rem auto 0;
          font-size: 1.08rem;
          line-height: 1.6;
          color: #7A5468;
          opacity: 0;
          animation: rise 1s ease forwards;
          animation-delay: 1.35s;
        }

        @keyframes rise {
          from { opacity: 0; transform: translateY(14px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .flower-row {
          display: flex;
          gap: 0.4rem;
          margin-top: 2.2rem;
          opacity: 0;
          animation: rise 1s ease forwards;
          animation-delay: 1.6s;
        }

        .flower-bloom {
          transform-origin: 50% 70%;
          animation: bloom 1.1s cubic-bezier(0.34, 1.56, 0.64, 1) backwards;
        }

        @keyframes bloom {
          from { transform: scale(0) rotate(-30deg); opacity: 0; }
          to { transform: scale(1) rotate(0deg); opacity: 1; }
        }

        .scroll-hint {
          position: absolute;
          bottom: 2rem;
          font-size: 0.8rem;
          color: #C49AB3;
          opacity: 0;
          animation: rise 1s ease forwards, bob 2.4s ease-in-out infinite 3s;
          animation-delay: 2.1s;
          letter-spacing: 0.05em;
        }
        @keyframes bob {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(6px); }
        }

        section {
          position: relative;
          z-index: 2;
          padding: 5rem 1.5rem;
          max-width: 900px;
          margin: 0 auto;
        }

        .section-eyebrow {
          text-align: center;
          font-size: 0.8rem;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: #C46685;
          margin-bottom: 0.6rem;
        }

        .section-title {
          text-align: center;
          font-family: 'Fraunces', serif;
          font-weight: 500;
          font-size: clamp(1.9rem, 5vw, 2.6rem);
          margin: 0 0 0.6rem;
          color: #5B3A52;
        }

        .section-sub {
          text-align: center;
          color: #7A5468;
          max-width: 460px;
          margin: 0 auto 2.8rem;
          font-size: 1rem;
          line-height: 1.6;
        }

        .countdown-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 0.9rem;
          max-width: 480px;
          margin: 0 auto;
        }

        .count-card {
          background: #FFFFFFb3;
          border: 1px solid #F4C8D9;
          border-radius: 18px;
          padding: 1.1rem 0.4rem;
          text-align: center;
        }

        .count-num {
          font-family: 'Fraunces', serif;
          font-size: clamp(1.8rem, 5vw, 2.4rem);
          font-weight: 600;
          color: #E8769B;
          display: block;
          font-variant-numeric: tabular-nums;
        }

        .count-label {
          font-size: 0.72rem;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #9A7088;
          margin-top: 0.2rem;
          display: block;
        }

        .arrived-banner {
          text-align: center;
          font-family: 'Fraunces', serif;
          font-style: italic;
          font-size: 1.4rem;
          color: #E8769B;
          margin-top: 1rem;
        }

        .garden {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 1.1rem;
        }

        .card-flip {
          perspective: 1200px;
          height: 190px;
          cursor: pointer;
        }

        .card-inner {
          position: relative;
          width: 100%;
          height: 100%;
          transition: transform 0.6s cubic-bezier(0.4, 0.2, 0.2, 1);
          transform-style: preserve-3d;
        }

        .card-flip.flipped .card-inner { transform: rotateY(180deg); }

        .card-face {
          position: absolute;
          inset: 0;
          backface-visibility: hidden;
          border-radius: 20px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 1.4rem;
        }

        .card-front {
          background: linear-gradient(160deg, #FDEFF4, #F6E6F7);
          border: 1px solid #F0CBDD;
        }

        .card-front .num {
          font-family: 'Fraunces', serif;
          font-style: italic;
          color: #D9A6BE;
          font-size: 0.85rem;
          margin-bottom: 0.5rem;
        }

        .card-front .title {
          font-family: 'Fraunces', serif;
          font-size: 1.25rem;
          color: #5B3A52;
        }

        .card-front .tap {
          margin-top: 0.7rem;
          font-size: 0.72rem;
          color: #B97E97;
          letter-spacing: 0.04em;
        }

        .card-back {
          background: #E8769B;
          color: #FFF6EE;
          transform: rotateY(180deg);
          font-size: 0.95rem;
          line-height: 1.55;
        }

        .closing {
          text-align: center;
          padding-bottom: 7rem;
        }

        .closing-card {
          background: #FFFFFFb3;
          border: 1px solid #F4C8D9;
          border-radius: 24px;
          padding: 3rem 2rem;
          max-width: 540px;
          margin: 0 auto;
        }

        .closing-mark {
          font-family: 'Fraunces', serif;
          font-style: italic;
          font-size: 1.5rem;
          color: #E8769B;
          margin-bottom: 1rem;
        }

        .closing-text {
          font-size: 1.05rem;
          line-height: 1.75;
          color: #6B4759;
          max-width: 420px;
          margin: 0 auto;
        }

        .closing-sign {
          margin-top: 1.6rem;
          font-family: 'Fraunces', serif;
          font-size: 1.1rem;
          color: #5B3A52;
        }

        .heart-divider {
          display: flex;
          justify-content: center;
          margin: 0 0 2.6rem;
          color: #E8aac0;
          font-size: 1.1rem;
          letter-spacing: 0.6rem;
        }

        .locked-note {
          text-align: center;
          padding-top: 0;
          padding-bottom: 4rem;
        }
        .locked-note p {
          font-size: 0.95rem;
          color: #B07E94;
          font-style: italic;
        }

        .dev-badge {
          position: fixed;
          bottom: 16px;
          left: 16px;
          z-index: 30;
          display: flex;
          align-items: center;
          gap: 8px;
          background: #5B3A52;
          color: #FFF6EE;
          padding: 6px 10px;
          border-radius: 999px;
          font-size: 0.72rem;
          letter-spacing: 0.04em;
        }
        .dev-badge button {
          background: transparent;
          border: 1px solid #FFF6EE88;
          color: #FFF6EE;
          border-radius: 999px;
          font-size: 0.68rem;
          padding: 2px 8px;
          cursor: pointer;
        }
        .dev-badge button:hover { background: #FFF6EE22; }

        .unlock-toast {
          position: fixed;
          top: 18px;
          left: 50%;
          transform: translateX(-50%);
          z-index: 30;
          background: #5B3A52;
          color: #FFF6EE;
          padding: 8px 16px;
          border-radius: 999px;
          font-size: 0.8rem;
          animation: toastIn 0.4s ease forwards, toastOut 0.4s ease forwards 2.6s;
        }
        @keyframes toastIn { from { opacity: 0; transform: translate(-50%, -10px); } to { opacity: 1; transform: translate(-50%, 0); } }
        @keyframes toastOut { to { opacity: 0; } }

        .photo-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
          gap: 1rem;
        }

        .photo-tile {
          position: relative;
          border: none;
          background: none;
          padding: 0;
          cursor: pointer;
          border-radius: 16px;
          overflow: hidden;
          aspect-ratio: 1 / 1;
          box-shadow: 0 6px 18px -8px rgba(91, 58, 82, 0.35);
          transition: transform 0.25s ease;
        }
        .photo-tile:hover { transform: translateY(-4px) rotate(-0.5deg); }

        .photo-tile img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .photo-caption {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          padding: 0.5rem 0.6rem;
          font-size: 0.72rem;
          color: #FFF6EE;
          background: linear-gradient(to top, rgba(91,58,82,0.75), transparent);
          text-align: left;
        }

        .lightbox {
          position: fixed;
          inset: 0;
          z-index: 50;
          background: rgba(40, 22, 36, 0.82);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 0.8rem;
          padding: 2rem;
          cursor: zoom-out;
          animation: fadeIn 0.25s ease;
        }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }

        .lightbox img {
          max-width: min(540px, 90vw);
          max-height: 70vh;
          object-fit: contain;
          border-radius: 14px;
          box-shadow: 0 20px 50px -10px rgba(0,0,0,0.5);
        }

        .lightbox p {
          color: #FFE8F0;
          font-family: 'Fraunces', serif;
          font-style: italic;
        }

        .lightbox-close {
          position: absolute;
          top: 22px;
          right: 22px;
          background: #FFFFFF22;
          border: 1px solid #FFFFFF55;
          color: #fff;
          width: 38px;
          height: 38px;
          border-radius: 50%;
          cursor: pointer;
          font-size: 16px;
        }

        .letter-stage {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2rem;
  width: 100%;
}

        .envelope {
          position: relative;
          width: min(280px, 80vw);
          height: 180px;
          cursor: pointer;
          transition: opacity 0.5s ease, transform 0.5s ease;
        }
        .envelope.open {
          opacity: 0;
          transform: scale(0.92) translateY(10px);
          pointer-events: none;
          position: absolute;
        }

        .envelope-back,
        .envelope-front {
          position: absolute;
          inset: 0;
          border-radius: 10px;
        }
        .envelope-back {
          background: linear-gradient(160deg, #F3C9DA, #E9B6CE);
          z-index: 1;
        }
        .envelope-front {
          background: linear-gradient(160deg, #F8D9E6, #F0C2D6);
          clip-path: polygon(0 100%, 50% 45%, 100% 100%);
          z-index: 3;
          border-bottom-left-radius: 10px;
          border-bottom-right-radius: 10px;
        }

        .envelope-letter-peek {
          position: absolute;
          left: 50%;
          top: 14px;
          width: 78%;
          height: 60%;
          transform: translateX(-50%);
          z-index: 2;
          transition: top 0.4s ease;
        }
        .envelope:hover .envelope-letter-peek { top: 0px; }

        .letter-card-mini {
          width: 100%;
          height: 100%;
          background: #FFFBF6;
          border-radius: 6px;
          border: 1px solid #F0CBDD;
          display: flex;
          align-items: flex-start;
          justify-content: center;
          padding-top: 10px;
          box-shadow: 0 4px 10px -4px rgba(91,58,82,0.25);
        }
        .letter-seal-mini { color: #E8769B; font-size: 1.1rem; }

        .envelope-flap {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 50%;
          background: linear-gradient(160deg, #F0BFD3, #E8aac0);
          clip-path: polygon(0 0, 100% 0, 50% 100%);
          z-index: 4;
          transform-origin: top center;
        }

        .envelope-seal {
          position: absolute;
          left: 50%;
          top: 40%;
          transform: translate(-50%, -50%);
          z-index: 5;
          width: 38px;
          height: 38px;
          border-radius: 50%;
          background: #E8769B;
          color: #FFF6EE;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.1rem;
          box-shadow: 0 3px 8px -2px rgba(91,58,82,0.5);
          transition: transform 0.25s ease;
        }
        .envelope:hover .envelope-seal { transform: translate(-50%, -50%) scale(1.1); }

        .envelope-hint {
          position: absolute;
          bottom: -1.8rem;
          left: 0;
          right: 0;
          text-align: center;
          font-size: 0.78rem;
          color: #B07E94;
          letter-spacing: 0.04em;
        }

        .letter-paper {
  width: min(900px, 95vw);
  min-height: 2200px; /* Taller paper */
  background: #FFFBF6;
  border: 1px solid #F0CBDD;
  border-radius: 18px;
  padding: 0 2rem;
  box-shadow: 0 18px 40px -12px rgba(91, 58, 82, 0.3);
  position: relative;
  overflow: hidden;
  opacity: 0;
  max-height: 0;
  transition:
    max-height 0.8s ease,
    opacity 0.5s ease,
    padding 0.8s ease;
}

       .letter-paper.show {
  max-height: 8000px; /* Increase this a lot */
  opacity: 1;
  padding-top: 2.4rem;
  padding-bottom: 2.4rem;
}

        .letter-emoji-layer {
          position: absolute;
          inset: 0;
          pointer-events: none;
          overflow: hidden;
        }

        .emoji-float {
          position: absolute;
          bottom: -10%;
          animation-name: emojiRise;
          animation-timing-function: ease-in;
          animation-fill-mode: forwards;
        }
        @keyframes emojiRise {
          0% { transform: translateY(0) scale(0.6); opacity: 0; }
          15% { opacity: 1; }
          100% { transform: translateY(-340px) scale(1.1); opacity: 0; }
        }

        .letter-greeting {
          font-family: 'Fraunces', serif;
          font-style: italic;
          font-size: 2rem;
          color: #E8769B;
          margin: 0 0 1.2rem;
          position: relative;
          z-index: 2;
        }

        .letter-para {
          font-size: 1.05rem;
          line-height: 1.8;
          color: #5B3A52;
          margin: 0 0 1rem;
          opacity: 0;
          transform: translateY(8px);
          animation: letterRise 0.7s ease forwards;
          position: relative;
          z-index: 2;
        }
        @keyframes letterRise { to { opacity: 1; transform: translateY(0); } }

        .letter-sign {
          margin-top: 1.4rem;
          font-family: 'Fraunces', serif;
          font-style: italic;
          font-size: 0.95rem;
          color: #B07E94;
          position: relative;
          z-index: 2;
        }

        .moments-list {
          display: flex;
          flex-direction: column;
          gap: 3.2rem;
        }

        .moment-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2rem;
          align-items: center;
        }

        .moment-row.reverse {
          direction: rtl;
        }
        .moment-row.reverse > * {
          direction: ltr;
        }

        .moment-row.text-only {
          grid-template-columns: 1fr;
          max-width: 560px;
          margin: 0 auto;
          text-align: center;
        }

        .moment-photo {
          border-radius: 18px;
          overflow: hidden;
          aspect-ratio: 4 / 3;
          box-shadow: 0 12px 30px -10px rgba(91, 58, 82, 0.35);
        }

        .moment-photo img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .moment-text {
          display: flex;
          flex-direction: column;
        }

        .moment-row.text-only .moment-text {
          align-items: center;
        }

        .moment-date {
          font-size: 0.72rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #C46685;
          margin-bottom: 0.4rem;
        }

        .moment-title {
          font-family: 'Fraunces', serif;
          font-size: 1.4rem;
          color: #5B3A52;
          margin: 0 0 0.6rem;
        }

        .moment-body {
          font-size: 0.98rem;
          line-height: 1.7;
          color: #6B4759;
          margin: 0;
        }

        @media (max-width: 720px) {
          .moment-row,
          .moment-row.reverse {
            grid-template-columns: 1fr;
            direction: ltr;
            text-align: center;
          }
          .moment-row .moment-text {
            align-items: center;
          }
        }

        .heart-note-card {
          max-width: 620px;
          margin: 0 auto;
          background: linear-gradient(170deg, #FFFBF7, #FDF1F5);
          border: 1px solid #F0CBDD;
          border-radius: 22px;
          padding: 2.8rem 2.2rem;
          box-shadow: 0 16px 36px -14px rgba(91, 58, 82, 0.28);
        }

        .heart-note-para {
          font-size: 1.02rem;
          line-height: 1.85;
          color: #5B3A52;
          margin: 0 0 1.3rem;
          opacity: 0;
          transform: translateY(6px);
          animation: heartRise 0.9s ease forwards;
        }
        .heart-note-para:last-of-type { margin-bottom: 0; }

        @keyframes heartRise {
          to { opacity: 1; transform: translateY(0); }
        }

        .heart-note-divider {
          text-align: center;
          color: #E8aac0;
          font-size: 1.1rem;
          margin: 1.8rem 0 1.4rem;
        }

        .heart-note-final {
          text-align: center;
          font-family: 'Fraunces', serif;
          font-style: italic;
          font-size: 1.15rem;
          color: #E8769B;
          line-height: 1.6;
          margin: 0;
        }

        .quotes-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          grid-template-rows: repeat(2, auto);
          gap: 0.9rem;
        }

        .quote-tile {
          background: linear-gradient(160deg, #FDEFF4, #F6E6F7);
          border: 1px solid #F0CBDD;
          border-radius: 16px;
          padding: 1.3rem 1rem;
          text-align: left;
          min-height: 130px;
          display: flex;
          flex-direction: column;
        }

        .quote-mark {
          font-family: 'Fraunces', serif;
          font-size: 1.8rem;
          color: #E8aac0;
          line-height: 1;
          margin-bottom: 0.3rem;
        }

        .quote-text {
          font-size: 0.92rem;
          line-height: 1.5;
          color: #5B3A52;
          margin: 0;
        }

        @media (max-width: 760px) {
          .quotes-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 460px) {
          .quotes-grid { grid-template-columns: 1fr; }
        }

        /* Cake */
        .cake-wrap {
          display: flex;
          flex-direction: column;
          align-items: center;
          margin: 0 auto;
          width: fit-content;
        }

        .candles-row {
          display: flex;
          gap: 18px;
          margin-bottom: -6px;
          z-index: 2;
        }

        .candle {
          background: none;
          border: none;
          cursor: pointer;
          width: 14px;
          height: 60px;
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: flex-end;
          padding: 0;
        }

        .candle-stick {
          display: block;
          width: 10px;
          height: 38px;
          background: repeating-linear-gradient(45deg, #F2C879, #F2C879 4px, #FFE6A8 4px, #FFE6A8 8px);
          border-radius: 3px;
        }

        .flame {
          position: absolute;
          top: -16px;
          width: 14px;
          height: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .flame-inner {
          width: 10px;
          height: 16px;
          background: radial-gradient(circle at 50% 70%, #FFF3B0, #F4A23A 70%, #E8769B 100%);
          border-radius: 50% 50% 50% 50% / 60% 60% 40% 40%;
          animation: flicker 1.6s ease-in-out infinite;
          transform-origin: bottom center;
        }
        @keyframes flicker {
          0%, 100% { transform: scaleY(1) rotate(-2deg); }
          50% { transform: scaleY(1.12) rotate(2deg); }
        }

        .candle.out .candle-stick { opacity: 0.6; }

        .cake-body {
          position: relative;
          width: 220px;
        }

        .cake-tier {
          position: relative;
          border-radius: 10px;
          z-index: 1;
        }

        .cake-tier-top {
          width: 150px;
          height: 50px;
          margin: 0 auto;
          background: linear-gradient(160deg, #FBD8E6, #F4B9D2);
          border: 1px solid #F0a8c4;
        }

        .cake-tier-bottom {
          width: 220px;
          height: 70px;
          margin-top: -4px;
          background: linear-gradient(160deg, #FCE9D8, #F6D2AE);
          border: 1px solid #F0c195;
        }

        .drip {
          position: absolute;
          bottom: -8px;
          width: 14px;
          height: 14px;
          background: #FBD8E6;
          border-radius: 0 0 50% 50%;
        }
        .drip:nth-of-type(1) { left: 12%; }
        .drip:nth-of-type(2) { left: 46%; }
        .drip:nth-of-type(3) { left: 78%; }

        .sprinkle {
          position: absolute;
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #E8769B;
          top: 14px;
        }
        .sprinkle:nth-of-type(1) { left: 10%; background: #E8769B; }
        .sprinkle:nth-of-type(2) { left: 26%; background: #D8C8F2; top: 28px; }
        .sprinkle:nth-of-type(3) { left: 42%; background: #F2C879; }
        .sprinkle:nth-of-type(4) { left: 58%; background: #E8769B; top: 26px; }
        .sprinkle:nth-of-type(5) { left: 74%; background: #D8C8F2; }
        .sprinkle:nth-of-type(6) { left: 88%; background: #F2C879; top: 24px; }

        .cake-plate {
          width: 250px;
          height: 14px;
          margin: 0 auto;
          background: #F0CBDD;
          border-radius: 50%;
          margin-top: 2px;
        }

        .cake-replay {
          text-align: center;
          margin-top: 1.6rem;
        }
        .cake-replay button {
          background: none;
          border: 1px solid #E8769B;
          color: #E8769B;
          padding: 0.5rem 1.1rem;
          border-radius: 999px;
          font-family: 'Quicksand', sans-serif;
          font-size: 0.85rem;
          cursor: pointer;
        }
        .cake-replay button:hover { background: #FDEFF4; }

        /* Gift box */
        .gift-stage {
          display: flex;
          justify-content: center;
        }

        .gift-box {
          position: relative;
          width: 180px;
          height: 150px;
          background: none;
          border: none;
          cursor: pointer;
          padding: 0;
        }

        .gift-lid {
          position: absolute;
          top: 0;
          left: -6px;
          right: -6px;
          height: 36px;
          background: linear-gradient(160deg, #E8aac0, #DD8AA8);
          border-radius: 6px;
        }

        .gift-base {
          position: absolute;
          top: 34px;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(160deg, #F4C2D6, #E8aac0);
          border-radius: 4px;
        }

        .gift-ribbon-v {
          position: absolute;
          top: 0;
          bottom: 0;
          left: 50%;
          width: 18px;
          transform: translateX(-50%);
          background: #F2C879;
        }

        .gift-ribbon-h {
          position: absolute;
          top: 14px;
          left: -6px;
          right: -6px;
          height: 18px;
          background: #F2C879;
        }

        .gift-bow {
          position: absolute;
          top: -22px;
          left: 50%;
          transform: translateX(-50%);
          font-size: 1.8rem;
        }

        .gift-hint {
          position: absolute;
          bottom: -1.8rem;
          left: 0;
          right: 0;
          text-align: center;
          font-size: 0.78rem;
          color: #B07E94;
        }

        .gift-box:hover .gift-lid {
          transform: translateY(-3px) rotate(-1deg);
        }

        .gift-video-card {
          width: min(560px, 92vw);
          border-radius: 18px;
          overflow: hidden;
          box-shadow: 0 16px 36px -14px rgba(91, 58, 82, 0.3);
          animation: fadeIn 0.5s ease;
        }

        .gift-video-cover {
          position: relative;
        }
        .gift-video-cover img {
          width: 100%;
          display: block;
        }
        .gift-play-btn {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 64px;
          height: 64px;
          border-radius: 50%;
          background: #E8769Bdd;
          color: #fff;
          border: none;
          font-size: 1.4rem;
          cursor: pointer;
        }
        .gift-play-btn:hover { background: #E8769B; }

        .gift-video {
          width: 100%;
          display: block;
          background: #000;
        }

        /* ---------- Edge-to-edge fill ---------- */
        .page {
          width: 100%;
        }
        section, header.hero {
          width: 100%;
        }
        section > * {
          position: relative;
          z-index: 2;
        }

        /* ---------- Balloons ---------- */
        .balloon-layer {
          position: fixed;
          inset: 0;
          z-index: 6;
          overflow: hidden;
          pointer-events: none;
        }

        .balloon {
          position: absolute;
          bottom: -90px;
          background: none;
          border: none;
          cursor: pointer;
          pointer-events: auto;
          animation-name: balloonRise;
          animation-timing-function: ease-in-out;
          animation-iteration-count: infinite;
          filter: drop-shadow(0 6px 10px rgba(91,58,82,0.25));
          transition: transform 0.15s ease;
        }
        .balloon:hover { transform: scale(1.08); }
        .balloon:active { transform: scale(0.85); }

        @keyframes balloonRise {
          0% { transform: translateY(0) translateX(0) rotate(-3deg); opacity: 0; }
          6% { opacity: 0.95; }
          50% { transform: translateY(-55vh) translateX(18px) rotate(3deg); }
          94% { opacity: 0.95; }
          100% { transform: translateY(-110vh) translateX(-12px) rotate(-3deg); opacity: 0; }
        }

        .pop-fx {
          position: fixed;
          left: 50%;
          bottom: 18%;
          transform: translateX(-50%);
          z-index: 40;
          pointer-events: none;
          animation: popFxRise 1.4s ease forwards;
        }
        @keyframes popFxRise {
          0% { opacity: 0; transform: translate(-50%, 10px) scale(0.7); }
          15% { opacity: 1; transform: translate(-50%, 0) scale(1.1); }
          80% { opacity: 1; }
          100% { opacity: 0; transform: translate(-50%, -40px) scale(1); }
        }
        .pop-fx-emoji { font-size: 2.4rem; }
        .pop-fx-text {
          display: inline-block;
          background: #5B3A52;
          color: #FFF6EE;
          padding: 0.5rem 1rem;
          border-radius: 999px;
          font-size: 0.85rem;
          white-space: nowrap;
        }

        .tilt-btn {
          position: fixed;
          bottom: 16px;
          right: 16px;
          z-index: 20;
          background: #5B3A52;
          color: #FFF6EE;
          border: none;
          padding: 0.6rem 1rem;
          border-radius: 999px;
          font-size: 0.78rem;
          font-family: 'Quicksand', sans-serif;
          cursor: pointer;
          box-shadow: 0 6px 16px -6px rgba(91,58,82,0.5);
        }

        .mic-denied-note {
          position: fixed;
          bottom: 16px;
          left: 50%;
          transform: translateX(-50%);
          z-index: 20;
          background: #5B3A52;
          color: #FFF6EE;
          padding: 0.5rem 1rem;
          border-radius: 999px;
          font-size: 0.78rem;
        }

        .mic-cta {
          display: flex;
          justify-content: center;
          margin-bottom: 1.6rem;
        }
        .mic-btn {
          background: linear-gradient(160deg, #F4A8C3, #E8769B);
          color: #fff;
          border: none;
          padding: 0.7rem 1.3rem;
          border-radius: 999px;
          font-family: 'Quicksand', sans-serif;
          font-weight: 600;
          font-size: 0.9rem;
          cursor: pointer;
          box-shadow: 0 8px 18px -8px rgba(232,118,155,0.6);
          animation: micPulse 2s ease-in-out infinite;
        }
        @keyframes micPulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.04); }
        }

        /* ---------- Teasing animations ---------- */
        .card-slot {
          position: relative;
        }

        .card-flip {
          transition: transform 0.45s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        .card-flip.teased .card-inner {
          animation: cardSquash 0.45s ease;
        }
        @keyframes cardSquash {
          0% { transform: rotateY(0deg) scale(1); }
          30% { transform: rotateY(8deg) scale(0.92, 1.08) rotate(-3deg); }
          55% { transform: rotateY(-6deg) scale(1.06, 0.94) rotate(3deg); }
          100% { transform: rotateY(0deg) scale(1) rotate(0deg); }
        }

        .photo-tile.dodging {
          animation: photoDodge 0.55s ease;
        }
        @keyframes photoDodge {
          0% { transform: translateX(0) rotate(0deg); }
          25% { transform: translateX(40px) rotate(4deg); }
          50% { transform: translateX(-30px) rotate(-3deg); }
          75% { transform: translateX(14px) rotate(2deg); }
          100% { transform: translateX(0) rotate(0deg); }
        }

        .gift-box.teased {
          animation: giftJiggle 0.6s ease;
        }
        @keyframes giftJiggle {
          0%, 100% { transform: rotate(0deg) scale(1); }
          20% { transform: rotate(-4deg) scale(1.03); }
          40% { transform: rotate(4deg) scale(1.03); }
          60% { transform: rotate(-3deg) scale(1.02); }
          80% { transform: rotate(3deg) scale(1.01); }
        }

        .envelope.teased {
          animation: envelopeShiver 0.5s ease;
        }
        @keyframes envelopeShiver {
          0%, 100% { transform: translateX(0) rotate(0deg); }
          20% { transform: translateX(-6px) rotate(-2deg); }
          40% { transform: translateX(6px) rotate(2deg); }
          60% { transform: translateX(-4px) rotate(-1deg); }
          80% { transform: translateX(4px) rotate(1deg); }
        }
        .envelope.teased .envelope-seal {
          animation: sealPulse 0.5s ease;
        }
        @keyframes sealPulse {
          0%, 100% { transform: translate(-50%, -50%) scale(1); }
          50% { transform: translate(-50%, -50%) scale(1.25); }
        }

        @media (max-width: 480px) {
          .countdown-grid { gap: 0.5rem; }
          .count-card { padding: 0.8rem 0.2rem; border-radius: 14px; }
          section { padding: 3.5rem 1.2rem; }
        }
      `}</style>

      <div className="petal-layer">
        {petals.map((p, i) => (
          <Petal key={i} {...p} tiltX={tiltX} />
        ))}
      </div>

      <div className="balloon-layer">
        {balloons.map((b) => (
          <Balloon key={b.id} {...b} onPop={popBalloon} />
        ))}
        {popFx.map((fx) => (
          <span key={fx.id} className="pop-fx">
            {fx.type === "emoji" && (
              <span className="pop-fx-emoji">{fx.content}</span>
            )}
            {fx.type === "text" && (
              <span className="pop-fx-text">{fx.content}</span>
            )}
            {fx.type === "sound" && <span className="pop-fx-emoji">🔊</span>}
          </span>
        ))}
      </div>

      <audio ref={popAudioRef}>
        <source
          src="https://cdn.pixabay.com/download/audio/2022/03/10/audio_d6c5b3ad5a.mp3"
          type="audio/mpeg"
        />
      </audio>

      {tiltSupported && tiltNeedsPermission && (
        <button className="tilt-btn" onClick={requestTilt}>
          tilt your phone for flower magic ✨
        </button>
      )}

      {micState === "denied" && (
        <div className="mic-denied-note">
          mic blocked — just tap the flames instead 🕯️
        </div>
      )}

      <button
        className="music-btn"
        onClick={toggleMusic}
        aria-label={musicOn ? "Pause music" : "Play music"}
        title={musicOn ? "Pause music" : "Play music"}
      >
        {musicOn ? "♪" : "♫"}
      </button>

      <audio ref={audioRef} src={TumSeHi} preload="auto" loop />

      {/* Plays once automatically the moment dev mode unlocks OR the countdown hits zero. */}
      <audio ref={jingleRef}>
        <source
          src="https://cdn.pixabay.com/download/audio/2022/03/27/audio_8a0e2f7c8b.mp3"
          type="audio/mpeg"
        />
      </audio>

      {justUnlocked && (
        <div className="unlock-toast">
          dev mode unlocked — full page visible
        </div>
      )}

      <div
        className={`page ${entered ? "in" : ""}`}
        style={{ background: "transparent", minHeight: "auto" }}
      >
        <header className="hero">
          <div className="ribbon-wrap">
            <Ribbon />
          </div>
          <p className="eyebrow">A little something for</p>
          <h1 className="headline">
            {NAME}'s <em>birthday</em>
          </h1>
          <p className="subhead">
            Some birthdays celebrate another year. This one celebrates every
            moment you chose to keep moving forward, even when life wasn't kind.
            May your 30s bring peace where there was pain, confidence where
            there was doubt, and joy that stays a little longer each day. Happy
            Birthday, Madhurima.
          </p>
          <div className="flower-row">
            {[0, 1, 2].map((i) => (
              <Flower
                key={i}
                style={{ animationDelay: `${1.9 + i * 0.18}s` }}
              />
            ))}
          </div>
          <span className="scroll-hint">scroll down ↓</span>
        </header>

        <section id="countdown">
          <p className="section-eyebrow">Almost time</p>
          <h2 className="section-title">Counting down to July 18</h2>
          <p className="section-sub">
            Every second on this clock is one second closer to celebrating you.
          </p>
          {t.done ? (
            <p className="arrived-banner">
              It's here. Happy birthday, {NAME}! 🎂
            </p>
          ) : (
            <div className="countdown-grid">
              <div className="count-card">
                <span className="count-num">{t.d}</span>
                <span className="count-label">days</span>
              </div>
              <div className="count-card">
                <span className="count-num">
                  {String(t.h).padStart(2, "0")}
                </span>
                <span className="count-label">hours</span>
              </div>
              <div className="count-card">
                <span className="count-num">
                  {String(t.m).padStart(2, "0")}
                </span>
                <span className="count-label">mins</span>
              </div>
              <div className="count-card">
                <span className="count-num">
                  {String(t.s).padStart(2, "0")}
                </span>
                <span className="count-label">secs</span>
              </div>
            </div>
          )}
        </section>

        {(unlocked || t.done) && (
          <>
            <section id="reasons">
              <p className="section-eyebrow">A short, incomplete list</p>
              <h2 className="section-title">Reasons you're kind of the best</h2>
              <p className="section-sub">
                Tap a card to open it. It might run away first.
              </p>
              <div className="garden">
                {REASONS.map((r, i) => {
                  const off = cardOffset[i] || { x: 0, y: 0, rot: 0 };
                  const stage = teaseStage[i] || 0;
                  const limit = teaseLimit[i] ?? 0;
                  const isTeased =
                    stage > 0 && stage < (limit || Infinity) && !flipped[i];
                  return (
                    <div className="card-slot" key={i}>
                      <div
                        className={`card-flip ${flipped[i] ? "flipped" : ""} ${
                          isTeased ? "teased" : ""
                        }`}
                        style={{
                          transform: `translate(${off.x}px, ${off.y}px) rotate(${off.rot}deg)`,
                        }}
                        onClick={() => handleCardClick(i)}
                      >
                        <div className="card-inner">
                          <div className="card-face card-front">
                            <span className="num">
                              {String(i + 1).padStart(2, "0")}
                            </span>
                            <span className="title">{r.title}</span>
                            <span className="tap">
                              {isTeased
                                ? cardTeaseLine[i] || "one more tap..."
                                : "tap to open"}
                            </span>
                          </div>
                          <div className="card-face card-back">{r.text}</div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            <section id="quotes">
              <p className="section-eyebrow">In a few words</p>
              <h2 className="section-title">Things I think about you</h2>
              <div className="quotes-grid">
                {QUOTES.map((q, i) => (
                  <div className="quote-tile" key={i}>
                    <span className="quote-mark">"</span>
                    <p className="quote-text">{q}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* <section id="gallery">
              <p className="section-eyebrow">Some keepsakes</p>
              <h2 className="section-title">A few of my favorite frames</h2>
              <p className="section-sub">
                Click any photo to look closer. It might dodge you once.
              </p>
              <div className="photo-grid">
                {PHOTOS.map((p, i) => (
                  <button
                    key={i}
                    className={`photo-tile ${photoTease[i] ? "dodging" : ""}`}
                    onClick={() => handlePhotoClick(i, p)}
                    aria-label={`Open photo: ${p.caption}`}
                  >
                    <img src={p.src} alt={p.caption} loading="lazy" />
                    <span className="photo-caption">
                      {photoTease[i] ? "not so fast 😏" : p.caption}
                    </span>
                  </button>
                ))}
              </div>
            </section> */}

            <section id="moments">
              <p className="section-eyebrow">Little chapters</p>
              <h2 className="section-title">A few special moments</h2>
              <p className="section-sub">
                Some of the ones I keep coming back to.
              </p>
              <div className="moments-list">
                {MOMENTS.map((m, i) => (
                  <div
                    className={`moment-row ${i % 2 === 1 ? "reverse" : ""} ${!m.photo ? "text-only" : ""}`}
                    key={i}
                  >
                    {m.photo && (
                      <div className="moment-photo">
                        <img src={m.photo} alt={m.title} loading="lazy" />
                      </div>
                    )}
                    <div className="moment-text">
                      <span className="moment-date">{m.date}</span>
                      <h3 className="moment-title">{m.title}</h3>
                      <p className="moment-body">{m.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section id="cake">
              <p className="section-eyebrow">Make a wish</p>
              <h2 className="section-title">Blow out the candles</h2>
              <p className="section-sub">
                {allBlownOut
                  ? "Wish made. Hope it comes true. 🎉"
                  : micState === "active"
                    ? "Listening... go ahead, blow! 🌬️"
                    : "Blow into your mic for real, or just tap a flame."}
              </p>
              {!allBlownOut && micState !== "active" && (
                <div className="mic-cta">
                  <button className="mic-btn" onClick={startMic}>
                    {micState === "requesting"
                      ? "asking for mic…"
                      : "🎤 try blowing for real"}
                  </button>
                </div>
              )}
              <Cake litCandles={litCandles} onBlow={blowCandle} />
              {allBlownOut && (
                <div className="cake-replay">
                  <button onClick={relightCandles}>relight candles</button>
                </div>
              )}
            </section>

            {/* ================= YOUR BIRTHDAY MESSAGE ================= */}

            <section id="birthday-video">
              <p className="section-eyebrow">A message from me</p>

              <h2 className="section-title">Happy Birthday, Diva ❤️</h2>

              <p className="section-sub">
                Before you continue, I wanted you to hear these words directly
                from me.
              </p>

              <div className="gift-stage">
                {!birthdayVideoOpened ? (
                  <button
                    className={`gift-box ${birthdayVideoTeased ? "teased" : ""}`}
                    onClick={handleBirthdayVideo}
                  >
                    <span className="gift-lid" />
                    <span className="gift-base" />
                    <span className="gift-ribbon-v" />
                    <span className="gift-ribbon-h" />
                    <span className="gift-bow">🎀</span>

                    <span className="gift-hint">
                      {birthdayVideoTeased
                        ? "One more tap ❤️"
                        : "Open my birthday message"}
                    </span>
                  </button>
                ) : (
                  <div className="gift-video-card">
                    <video
                      ref={birthdayVideoRef}
                      src={HAPPY_BIRTHDAY_VIDEO.src}
                      poster={HAPPY_BIRTHDAY_VIDEO.poster}
                      controls
                      playsInline
                      preload="metadata"
                      style={{
                        width: "100%",
                        maxWidth: "700px",
                        height: "auto",
                        borderRadius: "18px",
                        display: "block",
                        margin: "0 auto",
                      }}
                    />
                  </div>
                )}
              </div>
            </section>

            {/* ================= HER MEMORY FILM ================= */}

            <section id="memory-film">
              <p className="section-eyebrow">For You</p>

              <h2 className="section-title">Your Little Movie 🎬</h2>

              <p className="section-sub">
                A collection of moments, memories, smiles and everything that
                makes you... you.
              </p>

              <div className="gift-stage">
                {!memoryOpened ? (
                  <button
                    className={`gift-box ${memoryTeased ? "teased" : ""}`}
                    onClick={handleMemoryVideo}
                  >
                    <span className="gift-lid" />
                    <span className="gift-base" />
                    <span className="gift-ribbon-v" />
                    <span className="gift-ribbon-h" />
                    <span className="gift-bow">🎁</span>

                    <span className="gift-hint">
                      {memoryTeased
                        ? "Almost there ✨"
                        : "Open your little movie"}
                    </span>
                  </button>
                ) : (
                  <div className="gift-video-card">
                    <video
                      ref={memoryVideoRef}
                      src={HER_MEMORY_VIDEO.src}
                      poster={HER_MEMORY_VIDEO.poster}
                      controls
                      playsInline
                      preload="metadata"
                      style={{
                        width: "100%",
                        maxWidth: "700px",
                        height: "auto",
                        maxHeight: "80vh",
                        objectFit: "contain",
                        borderRadius: "18px",
                        display: "block",
                        margin: "0 auto",
                      }}
                    />
                  </div>
                )}
              </div>
            </section>

            <section id="letter">
              <p className="section-eyebrow">One more thing</p>
              <h2 className="section-title">Something I've wanted to say</h2>
              <p className="section-sub">
                {letterOpen
                  ? ""
                  : envelopeTeased
                    ? "Almost... go on, tap it again."
                    : "This one's a little different. Open it when you're ready."}
              </p>
              <div className="letter-stage">
                <Envelope
                  open={letterOpen}
                  teased={envelopeTeased}
                  onOpen={handleEnvelopeOpen}
                />
                <div className={`letter-paper ${letterOpen ? "show" : ""}`}>
                  <div className="letter-emoji-layer">
                    {floatingEmojis.map((f, i) => (
                      <FloatingEmoji key={i} {...f} />
                    ))}
                  </div>
                  <p className="letter-greeting">Dear {NAME},</p>
                  {LOVE_LETTER.split("\n\n").map((para, i) => (
                    <p
                      className="letter-para"
                      key={i}
                      style={{ animationDelay: `${0.4 + i * 0.35}s` }}
                    >
                      {para}
                    </p>
                  ))}
                  <p className="letter-sign">
                    — yours, always a little nervous about this one 🤍
                  </p>
                </div>
              </div>
            </section>

            <section id="heart-note">
              <p className="section-eyebrow">No filter, just this</p>
              <h2 className="section-title">What I actually mean</h2>
              <p className="section-sub">
                Not a confession this time. Just me, being honest.
              </p>
              <div className="heart-note-card">
                {HEART_NOTE.map((para, i) => (
                  <p
                    className="heart-note-para"
                    key={i}
                    style={{ animationDelay: `${0.15 + i * 0.5}s` }}
                  >
                    {para}
                  </p>
                ))}
                <div className="heart-note-divider">♡</div>
                <p className="heart-note-final">
                  Status doesn't matter to me. You do. Whatever this is, I just
                  don't want us to lose it.
                </p>
              </div>
            </section>

            <section className="closing">
              <div className="heart-divider">· · ·</div>
              <div className="closing-card">
                <p className="closing-mark">last thing</p>
                <p className="closing-text">
                  I hope this year hands you everything you deserve and a little
                  more than you expect. Thank you for being the kind of friend
                  that makes ordinary days feel lighter. Here's to you, {NAME}.
                </p>
                <p className="closing-sign">Happy birthday 🎈</p>
              </div>
            </section>
          </>
        )}

        {lightbox && (
          <div className="lightbox" onClick={() => setLightbox(null)}>
            <img src={lightbox.src} alt={lightbox.caption} />
            <p>{lightbox.caption}</p>
            <button
              className="lightbox-close"
              onClick={() => setLightbox(null)}
              aria-label="Close"
            >
              ✕
            </button>
          </div>
        )}

        {!unlocked && !t.done && (
          <section className="locked-note">
            <p>The rest unlocks on July 18. Come back then 🌸</p>
          </section>
        )}
      </div>

      {unlocked && !t.done && (
        <div className="dev-badge">
          <span>dev mode</span>
          <button onClick={lock} aria-label="Exit dev mode">
            exit
          </button>
        </div>
      )}
    </div>
  );
}
