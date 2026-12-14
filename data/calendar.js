/* QuantumTheology · data/calendar.js
   A 30-day TikTok plan. Each day links to a card on the site; the "Script" button builds the
   full script from that card. "rel:<id>" means the lead point for that religion. */
(function () {
  "use strict";
  var Q = window.QT = window.QT || {};
  Q.calendarWeeks = [
    "Week 1 · Does God exist?",
    "Week 2 · Who is Jesus?",
    "Week 3 · Answering the big objections",
    "Week 4 · Other worldviews",
    "Days 29–30 · Honesty and the invitation"
  ];
  Q.calendar = [
    { w: 0, ref: "axiom-1", hook: "Why is there something instead of nothing?", screen: "Everything that could NOT exist needs a reason." },
    { w: 0, ref: "axiom-2", hook: "Did the universe have a beginning? Here's what the evidence says.", screen: "Whatever begins has a cause." },
    { w: 0, ref: "axiom-3", hook: "The universe is set up for life on a knife's edge.", screen: "Fine-tuning: chance, necessity or design?" },
    { w: 0, ref: "axiom-9", hook: "Is anything really wrong, or just something you don't like?", screen: "No God → no real right and wrong?" },
    { w: 0, ref: "axiom-6", hook: "Science can map your brain. Can it explain what it's like to be you?", screen: "Consciousness: the hard problem" },
    { w: 0, ref: "axiom-7", hook: "If your brain evolved just to survive, why trust it with the truth?", screen: "Atheism saws off the branch it sits on" },
    { w: 0, ref: "axiom-4", hook: "“The law of gravity made the universe.” Let's think about that.", screen: "Laws describe. They don't create." },
    { w: 1, ref: "axiom-41", hook: "Did Jesus even exist? Here's what historians say.", screen: "Non-Christian sources on Jesus" },
    { w: 1, ref: "axiom-17", hook: "Three facts almost every historian accepts about Jesus' death.", screen: "Explain these without a resurrection" },
    { w: 1, ref: "axiom-42", hook: "No one in the first century would invent this.", screen: "A crucified Messiah?" },
    { w: 1, ref: "axiom-43", hook: "The earliest Christian creed is dated within a few years of the cross.", screen: "1 Corinthians 15:3–8" },
    { w: 1, ref: "axiom-16", hook: "“Jesus never claimed to be God.” Read Mark 14.", screen: "Jesus' own claims" },
    { w: 1, ref: "axiom-36", hook: "Details no one making it up would ever include.", screen: "The criterion of embarrassment" },
    { w: 1, ref: "q-180", hook: "“The disciples stole the body.” Does that actually work?", screen: "Liars make poor martyrs" },
    { w: 2, ref: "q-31", hook: "“Well, who created God?”", screen: "Only things that begin need a cause" },
    { w: 2, ref: "q-59", hook: "If God is good, why is there so much suffering?", screen: "The hardest question, answered honestly" },
    { w: 2, ref: "q-94", hook: "“There are 400,000 variants in the New Testament.”", screen: "What that number really means" },
    { w: 2, ref: "q-22", hook: "“Science is the only way to know anything.” Is that claim scientific?", screen: "Self-refuting in one sentence" },
    { w: 2, ref: "q-15", hook: "Does evolution disprove God?", screen: "How vs. why" },
    { w: 2, ref: "q-64", hook: "Is hell unfair?", screen: "Justice, choice and the cross" },
    { w: 2, ref: "q-44", hook: "“Faith means believing without evidence.” Not in the Bible.", screen: "Faith = trust based on evidence" },
    { w: 3, ref: "islam-1", hook: "The question every Muslim should think about.", screen: "The Islamic Dilemma" },
    { w: 3, ref: "q-213", hook: "The Qur'an says Jesus wasn't crucified. Historians say otherwise.", screen: "600 years later vs. eyewitness-era sources" },
    { w: 3, ref: "rel:catholic", hook: "A respectful question for my Catholic friends.", screen: "Grace or works?" },
    { w: 3, ref: "rel:lds", hook: "What Latter-day Saints believe about God, in their own words.", screen: "Same words, different meanings" },
    { w: 3, ref: "rel:jw", hook: "Who made “all things”? Read John 1:3.", screen: "Jesus: created or Creator?" },
    { w: 3, ref: "q-220", hook: "“All religions teach the same thing.” Do they?", screen: "They can't all be true" },
    { w: 3, ref: "q-241", hook: "“Saying Jesus is the only way is arrogant.”", screen: "Truth isn't arrogance" },
    { w: 4, ref: "steel-1", hook: "The strongest argument against Christianity, and my honest answer.", screen: "Steelman: the problem of evil" },
    { w: 4, ref: "axiom-20", hook: "If you've watched this whole series, this one's for you.", screen: "What to do with Jesus" }
  ];
})();
