/* QuantumTheology · data/prep.js
   Debate prep sheet profiles. Each opponent gets: what they'll claim, your lead points
   (card ids on this site), the objections you'll most likely hear (Q&A numbers), and verses to have ready.
   For the 12 traditions in Part 8, "core" and "lead" come from data/religions.js automatically. */
(function () {
  "use strict";
  var Q = window.QT = window.QT || {};
  Q.prep = [
    { id: "atheist", name: "Atheist",
      core: ["There's no good evidence for God, so the default is unbelief.", "Science explains the world without needing God.", "So much evil and suffering makes a good God unlikely."],
      lead: ["axiom-1", "axiom-2", "axiom-9", "axiom-17"],
      qa: [31, 39, 59, 85, 22, 24],
      verses: ["Romans 1:20", "Psalm 19:1", "1 Corinthians 15:3–8", "1 Peter 3:15"],
      tip: "Ask what they'd count as evidence before you give any. Then keep the debate on the question (does God exist?), not on the behavior of Christians." },
    { id: "agnostic", name: "Agnostic / skeptic",
      core: ["We can't really know whether God exists.", "The burden of proof is on the one making the claim.", "Extraordinary claims need extraordinary evidence."],
      lead: ["axiom-3", "axiom-17", "axiom-50"],
      qa: [39, 46, 47, 44, 38, 45],
      verses: ["Acts 17:26–27", "Jeremiah 29:13", "John 20:30–31", "Luke 1:1–4"],
      tip: "Agnostics often feel stuck, not hostile. Ask what would help them move, and offer to look at one piece of evidence together." },
    { id: "bible", name: "Bible skeptic",
      core: ["The Bible was changed and mistranslated over time.", "The Gospels contradict each other and were written too late.", "Jesus may not have existed, or the story copies pagan myths."],
      lead: ["axiom-15", "axiom-41", "axiom-43"],
      qa: [93, 94, 95, 97, 99, 151],
      verses: ["Luke 1:1–4", "2 Peter 1:16", "1 Corinthians 15:3–8", "John 19:35"],
      tip: "Separate textual questions (what was written) from historical ones (did it happen). Most skeptics mix them, and each has its own answer." },
    { id: "muslim", name: "Muslim",
      core: ["God is one, and the Trinity is shirk (associating partners with God).", "Jesus was a great prophet, but not God, and he wasn't crucified (Qur'an 4:157).", "The Bible was corrupted; the Qur'an is God's final, preserved word."],
      lead: ["islam-1", "islam-2", "islam-3"],
      qa: [206, 211, 212, 213, 280, 218],
      verses: ["John 1:1", "John 8:58", "Mark 14:61–62", "1 Corinthians 15:3–4", "Galatians 1:8"],
      tip: "Show respect for their reverence for God and Jesus. Ask what the Qur'an says about the Torah and Gospel (5:47) before you say anything about the Bible." },
    { id: "catholic", qa: [243, 244, 245, 247, 250], verses: ["Ephesians 2:8–9", "Romans 3:28", "1 Timothy 2:5", "Hebrews 10:10–14", "Galatians 2:16"],
      tip: "Catholics are fellow Trinitarians who confess Christ's deity and resurrection. Make the debate about grace and authority, never about whether they love Jesus." },
    { id: "orthodox", qa: [268, 250, 265, 266, 255], verses: ["Hebrews 10:14", "Mark 7:8", "Romans 5:1", "1 Timothy 2:5"],
      tip: "Orthodox believers value the early Church. Meet them there: show what the earliest Fathers said about Scripture's authority." },
    { id: "lds", qa: [229, 269, 270, 271, 272], verses: ["Isaiah 43:10", "Isaiah 44:6–8", "Galatians 1:8", "John 1:1", "Ephesians 2:8–9"],
      tip: "Define your terms first. Words like “God,” “Jesus,” “salvation” and “grace” mean different things in Latter-day Saint teaching." },
    { id: "jw", qa: [231, 232, 273, 274, 275], verses: ["John 1:1–3", "John 8:58", "John 20:28", "Colossians 2:9", "Hebrews 1:8"],
      tip: "Use their own Bible where you can, and stay on one verse at a time. Ask who John 1:3 says made “all things.”" },
    { id: "judaism", qa: [233, 234, 235, 279, 197], verses: ["Isaiah 53:3–6", "Daniel 9:24–26", "Micah 5:2", "Zechariah 12:10", "Psalm 110:1"],
      tip: "Jesus and the apostles were Jewish, and the Hebrew Scriptures are shared ground. Read the texts together rather than telling them what their Bible means." },
    { id: "hinduism", qa: [222, 223, 277, 220, 239], verses: ["Hebrews 9:27", "Isaiah 45:5", "John 14:6", "Acts 4:12"],
      tip: "Hinduism is many traditions, not one. Ask which they follow before assuming what they believe." },
    { id: "buddhism", qa: [224, 225, 278, 223, 220], verses: ["John 14:6", "Matthew 11:28", "Romans 8:18", "Revelation 21:4"],
      tip: "Many Buddhists care most about ending suffering. Start there: Christianity says suffering is real and that God entered it." },
    { id: "sikhism", qa: [239, 220, 221, 241, 187], verses: ["John 14:6", "Ephesians 2:8–9", "John 1:14", "Galatians 2:16"],
      tip: "Sikhs share belief in one Creator. The key difference is whether God became a man and how we're made right with Him." },
    { id: "bahai", qa: [236, 220, 221, 241, 184], verses: ["Galatians 1:8", "Hebrews 1:1–2", "Jude 3", "John 14:6"],
      tip: "Bahá'ís value unity. Ask how religions that contradict each other on Jesus' death can all come from the same God." },
    { id: "newage", qa: [226, 227, 228, 222, 25], verses: ["Deuteronomy 18:10–12", "Isaiah 47:13–14", "Jeremiah 17:9", "John 14:6"],
      tip: "Many people here are seeking real spiritual experience. Affirm the search, then ask what makes a spiritual claim true." },
    { id: "scientology", qa: [220, 226, 55, 223, 241], verses: ["Ephesians 2:8–9", "Hebrews 9:27", "John 8:32", "Titus 3:5"],
      tip: "Be gentle. Former members often carry real hurt, and what's taught changes with the level someone has reached." },
    { id: "deism", qa: [23, 38, 46, 180, 183], verses: ["Acts 17:24–27", "Hebrews 1:1–2", "John 1:18", "1 Corinthians 15:14"],
      tip: "Deists already accept a Creator. The question is whether He has spoken and acted, so go straight to the resurrection." }
  ];
})();
