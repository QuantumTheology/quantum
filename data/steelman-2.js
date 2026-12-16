/* QuantumTheology · data/steelman-2.js
   Round two for the Steelman (Part 9), plus six more objections.
   For each objection: their strongest comeback to the first answer, your reply, an honest bottom line,
   one question to test the argument with, and further reading on both sides (all checked to exist).
   Loads after data/steelman.js and adds to it. */
(function () {
  "use strict";
  var Q = window.QT = window.QT || {};
  if (!Q.steelman) return;

  var round2 = [
    { /* 1 evil */
      followup: "“If we can't judge whether God has reasons, then we can't judge that God is good either. Skeptical theism cuts both ways.”",
      reply: "It doesn't. Not seeing a reason for one event is very different from knowing someone's character. A child can't see why a parent allows a painful surgery and still knows the parent loves her, because of everything else the parent has done. Christians know God's character from what He's shown: creation, conscience, and above all the cross, where He suffered for us (Romans 5:8). So the skeptic needs more than “I can't see a reason”; he needs to show there can't be one.",
      verdict: "The logical problem is answered; the evidential problem is the real debate. On the full evidence, it doesn't outweigh the case for God, and it presupposes the objective morality that points to Him (Axiom 9). It still hurts, and an honest answer says so.",
      test: "Ask: is the claim that evil makes God impossible, unlikely, or just hard to accept? Each needs a different answer.",
      reading: ["Alvin Plantinga, God, Freedom, and Evil (1974)", "William L. Rowe, “The Problem of Evil and Some Varieties of Atheism” (1979)", "Michael Rea, The Hiddenness of God (2018), on divine reasons more broadly"] },
    { /* 2 hiddenness */
      followup: "“Freedom doesn't require doubt about whether someone exists. Your wife exists, and you're still free to love her or not.”",
      reply: "True, and the best Christian answer doesn't rest on freedom alone. God's goal is a transformed relationship, not just belief that He exists; demons believe and tremble (James 2:19). Evidence that overwhelms can produce compliance without love. The Bible also shows God's presence as personal, often found in seeking and humility (Jeremiah 29:13). And the argument's key premise, that there are people fully open to God for their whole lives who never find Him, can't actually be checked from the outside; many seekers do find Him, sometimes late in life.",
      verdict: "Strong as a feeling, weaker as an argument: it needs a premise about other people's hearts and God's purposes that no one can verify. The evidence God has given (Axioms 1–3, 17) is real.",
      test: "Ask what kind of evidence would satisfy, and whether it would produce love or only agreement.",
      reading: ["J. L. Schellenberg, Divine Hiddenness and Human Reason (1993)", "Michael Rea, The Hiddenness of God (2018)", "Blaise Pascal, Pensées (1670)"] },
    { /* 3 diversity */
      followup: "“Fine, but if Christianity is true, why is access to it so unequal? Billions never heard.”",
      reply: "Unequal access is a question about God's justice toward those who never heard, not evidence that Christianity is false. Scripture says everyone has the witness of creation and conscience (Romans 1:20; 2:14–15) and that the Judge will do right (Genesis 18:25). It also answers the unequal access with a mission: “go therefore and make disciples of all nations” (Matthew 28:19). And it's on you who have heard.",
      verdict: "Upbringing explains how many people get their beliefs, not which beliefs are true. Christianity welcomes the outsider test because it rests on public, checkable history.",
      test: "Apply one standard to every religion, including yours: what are its earliest sources, and what would prove it false?",
      reading: ["John W. Loftus, The Outsider Test for Faith (2013)", "C. S. Lewis, Mere Christianity (1952)"] },
    { /* 4 animal suffering */
      followup: "“If animals suffered for millions of years before humans, the Fall can't explain it. Why would a good God use predation to make life?”",
      reply: "Christians who accept deep time usually don't say human sin caused all animal death. They hold that creation was made good but unfinished, “subjected to futility… in hope” (Romans 8:20), and that God will renew it (Isaiah 11:6–9). Others suggest a cosmic fall through angelic rebellion, or that animal pain differs greatly from human suffering. A world of stable laws, where life develops and creatures act on their own, may be a great good that has costs.",
      verdict: "Among the hardest questions in theology, with several serious Christian answers and no single agreed one. It's a challenge to how God created, not evidence against a Creator.",
      test: "Separate the science (when animal suffering began) from the theology (whether a Creator could have good reasons).",
      reading: ["Michael J. Murray, Nature Red in Tooth and Claw (2008)", "Christopher Southgate, The Groaning of Creation (2008)", "Charles Darwin, On the Origin of Species (1859)"] },
    { /* 5 science */
      followup: "“‘Why is there something rather than nothing?’ might just have no answer. An unanswered question isn't evidence for God.”",
      reply: "Agreed: a gap isn't evidence. But the case for God isn't a gap. It's that the universe's existence, its beginning, its law-like order and its intelligibility are what you'd expect if there's a rational Creator, and they're unexplained on naturalism. Saying “it's just a brute fact” isn't an explanation; it's giving up on one. We don't accept that about anything else.",
      verdict: "The objection defeats “God of the gaps,” which the site avoids. It doesn't touch the arguments from what we do know (Axioms 1, 2, 4, 21).",
      test: "Ask whether the argument depends on something science hasn't explained yet, or on something science must assume.",
      reading: ["Sean Carroll, The Big Picture (2016)", "Alvin Plantinga, Where the Conflict Really Lies (2011)"] },
    { /* 6 mind-brain */
      followup: "“The pianist analogy just shows dualism is possible. Every piece of evidence tracks the brain, so a soul is an unnecessary extra.”",
      reply: "Correlation is what both views predict, so it can't decide between them. What decides is whether physical processes can explain subjective experience, meaning, and a unified self, and even many naturalist philosophers admit that's unsolved (the “hard problem”). And Christianity doesn't need a floating soul as its hope: it promises bodily resurrection (1 Corinthians 15:42–44), with God preserving the person.",
      verdict: "Neuroscience shows how tightly the mind is tied to the brain. It hasn't shown the mind is nothing but the brain. That question is open, and theism has a natural fit for minds (Axiom 6).",
      test: "Ask: does this evidence show the brain is needed for the mind, or that it is the mind? Those are different claims.",
      reading: ["David Chalmers, The Conscious Mind (1996)", "J. P. Moreland, Consciousness and the Existence of God (2008)", "Patricia Churchland, Brain-Wise (2002)"] },
    { /* 7 OT violence */
      followup: "“Even if it's exaggerated war language, why would God command violence at all, including against children?”",
      reply: "Several things are true together. The language is often hyperbolic (the same peoples remain afterward, Judges 1). The judgment came after centuries of patience against cultures that burned their children (Genesis 15:16; Deuteronomy 12:31). It was limited to one time and place, never a standing command, and Jesus forbids His followers from violence (Matthew 26:52). And children who die are not lost; they're in God's hands. The critic also needs an objective moral standard to call any of this evil (Axiom 9).",
      verdict: "Christian scholars defend more than one reading, and none makes the passages easy. But they don't show the God of the Bible is evil, and they can never justify violence today.",
      test: "Ask which reading is being critiqued, and what the text and history actually say about it.",
      reading: ["Paul Copan, Is God a Moral Monster? (2011)", "Paul Copan and Matthew Flannagan, Did God Really Command Genocide? (2014)", "Wesley Morriston, “Did God Command Genocide?” Philosophia Christi (2009)"] },
    { /* 8 hell */
      followup: "“Why should one short life decide forever? Couldn't a loving God keep trying?”",
      reply: "The Bible's picture is that people become what they choose: C. S. Lewis described hell as God finally saying “thy will be done.” If someone refuses God, forcing them into His presence wouldn't be love. Christians also hold different views on hell's nature (eternal conscious punishment, or final destruction), and both take Jesus' warnings seriously (Matthew 25:46). What's clear is that God doesn't want anyone to perish (2 Peter 3:9) and paid the highest price to prevent it.",
      verdict: "The details are debated among faithful Christians; the reality of judgment isn't. Hold the clear parts firmly and the debated parts humbly.",
      test: "Ask which view of hell the objection targets, and whether Jesus' own words are being engaged.",
      reading: ["C. S. Lewis, The Great Divorce (1945)", "Jerry L. Walls, Hell: The Logic of Damnation (1992)", "Edward Fudge, The Fire That Consumes (1982)"] },
    { /* 9 gospels */
      followup: "“The Gospels are anonymous and decades later. Why treat them as eyewitness testimony?”",
      reply: "You don't need all four to be eyewitness memoirs to make the case. The resurrection argument starts from Paul's undisputed letters and the creed in 1 Corinthians 15, dated by scholars across the spectrum to within a few years of the cross. On the Gospels themselves, no anonymous version of any of them has ever been found; the titles are uniform in every manuscript. Luke says he used eyewitness sources (Luke 1:1–4), and Richard Bauckham has argued in detail that eyewitness testimony stands behind them.",
      verdict: "Minor differences are what independent accounts look like. The core claims are early, consistent, and rest on sources skeptics accept.",
      test: "Separate three questions: when a text was written, how early its traditions are, and whether its events happened.",
      reading: ["Richard Bauckham, Jesus and the Eyewitnesses (2006)", "Craig Blomberg, The Historical Reliability of the Gospels (2nd ed., 2007)", "Bart D. Ehrman, Jesus, Interrupted (2009)"] },
    { /* 10 CSR */
      followup: "“A belief can be undercut if the process that produced it doesn't track truth. Agency detection doesn't track truth.”",
      reply: "That only works if you already know there's no God for the faculty to detect. If God exists, a built-in sense of Him is exactly what we'd expect (Ecclesiastes 3:11; Romans 1:19). And the same reasoning would undercut our moral beliefs and even our trust in reason, which also came from evolution (Axiom 7). The way out is to look at the evidence itself, which is why the case for God here rests on arguments, not instincts.",
      verdict: "The science explains how belief arises; it can't tell us whether God is there. That question is settled by evidence, not by origins.",
      test: "Ask whether the explanation shows a belief is false, or only how people come to hold it.",
      reading: ["Justin L. Barrett, Why Would Anyone Believe in God? (2004)", "Pascal Boyer, Religion Explained (2001)"] }
  ];
  round2.forEach(function (r, i) { if (Q.steelman[i]) Object.assign(Q.steelman[i], r); });

  Q.steelman.push(
    { title: "The appearances were visions or hallucinations", who: "Gerd Lüdemann; Dale Allison (as a serious option)",
      weight: "Serious", ax: 17,
      cas: "Grieving people often report seeing a loved one who has died. Peter, overwhelmed by guilt, may have had a vision; others, primed by his report, had experiences of their own; Paul's conversion experience may have been psychological. Groups can reinforce each other's experiences. This explains the disciples' sincere belief without a miracle.",
      answer: "Grief experiences are real, but they're private and individual, and people who have them don't conclude the person is physically alive and bodily raised. The creed lists appearances to individuals, to the Twelve, to more than 500 at once, and to James, a skeptic, and Paul, an enemy (1 Corinthians 15:5–8). And visions can't explain the empty tomb: the body would still be there to produce.",
      hard: "Allison, a careful scholar, thinks the appearances are real experiences but that history alone can't settle their cause. Don't claim every historian must accept the resurrection; show it's the best explanation.",
      followup: "“Group hallucinations do happen, like crowds seeing the Virgin Mary at Fátima. And maybe the tomb wasn't known.”",
      reply: "At Fátima, people reported different things, and no one in the crowd saw what the children claimed to see. That's the opposite of a group seeing and interacting with the same person on several occasions. The burial story is early (in the 1 Corinthians creed: “he was buried”) and the tomb's location would have been known in Jerusalem, where the preaching started. A hallucination theory has to be stacked with other theories to cover all the facts; the resurrection explains them all at once.",
      verdict: "The strongest naturalistic alternative, and still a poor fit: it explains the experiences of some, but not the variety of witnesses, the skeptics converted, or the empty tomb.",
      test: "List the facts and ask which single explanation covers every one without adding new assumptions.",
      reading: ["N. T. Wright, The Resurrection of the Son of God (2003)", "Michael R. Licona, The Resurrection of Jesus: A New Historiographical Approach (2010)", "Dale C. Allison Jr., The Resurrection of Jesus (2021)", "Gerd Lüdemann, The Resurrection of Jesus (1994)"] },
    { title: "The sources are too late to trust", who: "Bart Ehrman; many critical scholars",
      weight: "Moderate", ax: 43,
      cas: "Mark was likely written around AD 70, the others later, by authors who don't name themselves, for communities with theological agendas. Stories change as they're retold. Forty years is plenty of time for legends to grow, so the Gospels tell us what later Christians believed, not what happened.",
      answer: "Forty years is short by ancient standards: our main sources for Alexander the Great were written about 400 years after him. And the earliest Christian sources are earlier still: Paul's letters from the AD 50s, carrying a creed that goes back to within a few years of the cross (Axiom 43). The core claims (death, burial, resurrection, appearances) are there from the start.",
      hard: "Dating and authorship are debated, and an early date shows early belief, not automatically a true event. The case rests on combining early sources with the best explanation.",
      followup: "“Early belief isn't evidence that the belief is true. Early Christians could have been wrong from the start.”",
      reply: "Right, which is why the argument doesn't stop at “early.” It asks what caused that early belief, held by former skeptics and enemies, and proclaimed in the city where the tomb was. Being early rules out slow legend; the explanation question rules out the alternatives (see the visions objection above and the resurrection guide).",
      verdict: "The “too late” objection fails against Paul and the creed, and it's weak against the Gospels by ancient standards. The debate is about explanation, not dating.",
      test: "Separate the date of a text, the date of the traditions it contains, and the date of the events.",
      reading: ["Richard Bauckham, Jesus and the Eyewitnesses (2006)", "John A. T. Robinson, Redating the New Testament (1976)", "Bart D. Ehrman, Jesus, Interrupted (2009)"] },
    { title: "Miracles are always the least likely explanation", who: "David Hume (1748); Bart Ehrman",
      weight: "Serious", ax: 17,
      cas: "Our experience of nature's regularity is uniform and massive. Testimony to a miracle has to outweigh all of that. It's always more likely that witnesses were mistaken, exaggerated, or lied than that the laws of nature were broken. So no historical evidence could ever establish a miracle.",
      answer: "That assumes what it needs to prove: if there's a God, a miracle isn't a violation of anything but an act of the One who made the laws, and it isn't improbable at all when God has a reason to act. So the probability of a resurrection depends on whether God exists, which is why the arguments for God come first (Axioms 1–3, 9).",
      hard: "The burden of proof for a miracle really is higher than for ordinary events. Meet it; don't wave it away.",
      followup: "“Even if God exists, miracles are rare. Any particular miracle claim is still probably false.”",
      reply: "Most miracle claims probably are false, and Christians should be skeptical too. But a rare event can still be well evidenced, and this one has a unique context: a man who claimed to be God, predicted His death and vindication, and whose followers changed history because of what they said they saw. The philosopher of science John Earman, who isn't writing as a Christian apologist, wrote a whole book arguing that Hume's argument fails. Probability theory doesn't rule out strong evidence overcoming a low starting probability.",
      verdict: "Hume's argument works only if you assume there's no God. Once God is possible, the question becomes the evidence, and that's where Christianity is willing to be tested.",
      test: "Ask whether the critic rules out miracles by definition, or weighs the evidence for one.",
      reading: ["David Hume, An Enquiry Concerning Human Understanding, Section 10 (1748)", "John Earman, Hume's Abject Failure (2000)", "Craig S. Keener, Miracles (2011)", "Timothy and Lydia McGrew, “The Argument from Miracles,” in The Blackwell Companion to Natural Theology (2009)"] },
    { title: "Using the Bible to prove the Bible is circular", who: "A common objection",
      weight: "Moderate", ax: 15,
      cas: "Christians say the Bible is God's word because the Bible says so. The Qur'an and the Book of Mormon claim divine authority too. A book can't prove itself by claiming to be true.",
      answer: "Agreed, and that's not the argument. The case goes the other way: the Bible's books are treated as historical sources, tested like any others (Axioms 15, 36–43). They show Jesus rose from the dead. And then Jesus, vindicated by God, affirmed the Hebrew Scriptures (Matthew 5:17–18) and commissioned the apostles whose teaching became the New Testament (John 14:26).",
      hard: "Showing the Gospels are good history isn't the same as showing every book is inspired. That second step depends on the authority of Jesus, which depends on the resurrection.",
      followup: "“You still need the Bible to know what Jesus said about the Bible.”",
      reply: "You need the Bible as a historical source, the same way you need Tacitus to know what Tacitus reported. That's not circular; it's how all ancient history works. The circle would only exist if the first step assumed inspiration. It doesn't.",
      verdict: "A fair criticism of bad apologetics, not of the actual case. History first, then the resurrection, then Jesus' authority, then Scripture.",
      test: "Remove “because the Bible says so” from the argument. If it still stands, it isn't circular.",
      reading: ["Michael J. Kruger, Canon Revisited (2012)", "Bruce M. Metzger, The Canon of the New Testament (1987)", "Bart D. Ehrman, Misquoting Jesus (2005)"] },
    { title: "Prophecy is just hindsight", who: "Jewish and skeptical critics",
      weight: "Moderate", ax: 19,
      cas: "Many “prophecies” are vague poems about something else, read back into Jesus' life. The Gospel writers knew the texts and could shape their stories to match them. A prophecy proves nothing if the fulfillment is only reported by the people who wanted it fulfilled.",
      answer: "Some popular prophecy lists are weak and should be dropped. But the strongest cases don't depend on Gospel writers shaping events: Isaiah 53, found complete in the Dead Sea Isaiah scroll from before Jesus, describes a servant who is rejected, dies for others' sins and then lives; the crucifixion is confirmed by non-Christian sources; and the Temple's destruction in AD 70 ended the sacrificial system, as Daniel 9:26 and Hebrews describe.",
      hard: "Many Old Testament passages are “typology” (patterns) rather than direct predictions, and the Gospels use both. Know which is which.",
      followup: "“Isaiah 53 is about Israel, not the Messiah. Jews read it that way.”",
      reply: "That's one Jewish reading, mostly from the medieval period on. Ancient Jewish sources read it messianically too, like the Targum's “my servant the Messiah” (Isaiah 52:13). And the servant suffers for the people's sins and is “cut off” though he did no violence (53:8–9), which is hard to fit to the nation that Isaiah calls sinful elsewhere (1:4).",
      verdict: "Prophecy works as part of the cumulative case, not as a standalone knockout. Isaiah 53 and Daniel 9 are the strongest; lead with them.",
      test: "For each prophecy, ask: when was it written, what did it mean then, how specific is it, and is the fulfillment independently confirmed?",
      reading: ["R. T. France, Jesus and the Old Testament (1971)", "Michael L. Brown, Answering Jewish Objections to Jesus, vol. 3 (2003)", "John J. Collins, The Scepter and the Star (1995)"] },
    { title: "Every religion has religious experiences", who: "William James (in part); J. L. Schellenberg",
      weight: "Moderate", ax: 34,
      cas: "Muslims, Hindus, Mormons and Christians all report powerful experiences confirming their faith. They can't all be right. So religious experience is unreliable as evidence for any particular religion.",
      answer: "Conflicting reports show experiences need testing, not that none are real. Witnesses to a car crash disagree on details, but there was still a crash. And the shared core, that there's a transcendent reality people encounter, fits theism well (Axiom 34). The question of which religion is true is settled by public evidence, especially the resurrection.",
      hard: "Personal experience is strong evidence for the one who has it, but weak public evidence for anyone else. Don't lead with it in a debate.",
      followup: "“Then your own experience of God counts for nothing in an argument.”",
      reply: "It counts as testimony, which is real evidence, but it isn't the foundation. William Alston argued that religious experience can justify belief the same way sense perception does, unless there are reasons to doubt it. In a debate, the public evidence carries the argument; your experience explains why it matters to you.",
      verdict: "A good reason not to rely on feelings in a debate. It doesn't show Christian experience is false, and Christianity doesn't rest on it.",
      test: "Ask what the experience shows at minimum, and what independent reasons support the interpretation added to it.",
      reading: ["William P. Alston, Perceiving God (1991)", "William James, The Varieties of Religious Experience (1902)"] }
  );
})();
