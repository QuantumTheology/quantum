/* Debate Q&A part 8: gaps filled across every category, written to the same rule as the rest:
   answer the strongest version of the objection, and say plainly where a question is genuinely hard. */
(function () {
  var Q = window.QT = window.QT || {};
  Q.qa = Q.qa || [];
  function q(c, o, f, a, b, k, x) { Q.qa.push({ c: c, q: o, f: f, a: a, b: b, k: k || "", x: x || 0 }); }

  /* ---------- SCIENCE ---------- */
  q("sci", "“We could be living in a computer simulation.”", "Moving the Question Back",
    "Then our universe was designed by a mind. A simulation needs a programmer with intelligence and purpose, so the hypothesis grants the design inference instead of escaping it.",
    "Nick Bostrom's simulation argument (2003) is a probability argument about future civilizations, not evidence that we're simulated. Even if it were true, the programmer's world would still need explaining: why does anything exist at all (Axiom 1)? You've moved the question back a level, not answered it.",
    "simulation hypothesis bostrom matrix computer programmer", 0);
  q("sci", "“Near-death experiences are just a dying brain.”", "Honest limits",
    "Many may be. The case for Christianity doesn't rest on near-death experiences; it rests on the resurrection (Axiom 17). Use NDEs carefully: they're interesting, not proof.",
    "Research is mixed. Sam Parnia's AWARE study (2014) found one cardiac-arrest patient whose description of events in the room could be checked, but that's far too few cases for a conclusion. And “the dying brain did it” still has to explain how a brain produces conscious experience in the first place (Axiom 6).",
    "near death experience nde dying brain afterlife parnia aware", 0);

  /* ---------- GOD & LOGIC ---------- */
  q("god", "“If God is good, why did He create Satan?”", "False Cause",
    "God didn't create a devil. He created a good angel with free will, who chose to rebel. Evil came from the misuse of a good gift, not from God's design.",
    "Real love and loyalty require the real possibility of refusing. Scripture shows the rebellion was defeated: Jesus came “that through death he might destroy the one who has the power of death, that is, the devil” (Hebrews 2:14; Colossians 2:15). God allowed the rebellion only as far as He would overcome it.",
    "satan devil lucifer why create fallen angel", 0);
  q("god", "“If God made everything, then He made evil.”", "Category Error",
    "Evil isn't a thing that was made. It's a lack or twisting of something good, like rust on a car or a hole in a sock (Augustine called it privatio boni, the privation of good). God made good things; creatures with freedom twisted them.",
    "Cruelty is a twisting of strength, lies a twisting of speech, lust a twisting of love. Evil is parasitic: it can only exist by feeding on good. That's why calling anything truly evil quietly assumes a standard of good (Axiom 9).",
    "god made evil author of evil augustine privation", 0);

  /* ---------- MORALITY & EVIL ---------- */
  q("mor", "“The Bible makes a rape victim marry her rapist (Deuteronomy 22:28–29).”", "Context Neglect",
    "Read the verses just before it. Forcing a betrothed woman is a capital crime for the man alone; the law compares her to a murder victim and says she has done nothing wrong (22:25–27). Verses 28–29 use a different verb, and many scholars read them as seduction, matching Exodus 22:16–17.",
    "In Exodus 22:17 the father can refuse the marriage outright, and the man still pays. In a culture where an unmarried woman who'd lost her virginity faced poverty and shame, the law put the burden on the man: he had to pay, provide for her for life, and could never divorce her. Some scholars do read it as rape; even then, the law protected her future, it didn't punish her. Handle this one carefully and kindly.",
    "deuteronomy 22 rape marry rapist virgin law", 0);
  q("mor", "“God drowned the whole world in a flood, children too.”", "Moral Reversal",
    "God is the giver of life and the only one with the right to decide when it ends; every human dies, and the question is whether God has that authority. Genesis describes a world “filled with violence” (6:11), and God waited while Noah warned it (1 Peter 3:20; 2 Peter 2:5).",
    "This is a hard passage, and it should feel heavy. But the critic needs an objective standard to call it wrong (Axiom 9). And children who die are not lost; they're in the hands of a God who loves them more than we do (see the question on babies who die). The flood also points forward: God later takes judgment on Himself at the cross.",
    "noah flood genocide drowned children global flood judgment", 0);
  q("mor", "“Jesus cursed a fig tree for not having fruit out of season. That's petty.”", "Context Neglect",
    "It was an acted parable. Mark places it around Jesus clearing the Temple (Mark 11:12–21): a tree with leaves but no fruit pictures a Temple full of activity but empty of what God wanted.",
    "The prophets used figs the same way: “there are no figs on the fig tree… what I gave them has passed away” (Jeremiah 8:13; Micah 7:1). Fig trees in leaf normally carry early green figs, so the leaves advertised fruit that wasn't there. It was a sign of judgment on hypocrisy, not a tantrum.",
    "fig tree cursed mark 11 petty jesus angry", 0);

  /* ---------- BIBLE & HISTORY ---------- */
  q("bib", "“Mark, the earliest Gospel, ends at 16:8 with no resurrection appearances.”", "Argument from Silence",
    "Mark still announces the resurrection: “He has risen; he is not here… he is going before you to Galilee. There you will see him” (16:6–7). Jesus predicts it three times in Mark (8:31; 9:31; 10:34).",
    "Most scholars agree Mark 16:9–20 was added later, and good Bibles say so. But the appearances don't depend on Mark's ending: Paul's creed, written down before Mark, lists them (1 Corinthians 15:3–8; Axiom 43).",
    "mark 16:8 ending longer ending appearances earliest gospel", 0);
  q("bib", "“Paul never mentions an empty tomb.”", "Argument from Silence",
    "He does in substance: Jesus “was buried” and “was raised on the third day” (1 Corinthians 15:4). For a first-century Jew, buried and then raised means the body left the grave.",
    "Paul's whole argument in 1 Corinthians 15 is about bodies: what is sown is raised (15:42–44), and Christ “will transform our lowly body to be like his glorious body” (Philippians 3:21). A resurrection that left the body in the tomb wasn't a category Paul or his audience had.",
    "paul empty tomb silent buried raised 1 corinthians 15", 0);
  q("bib", "“The Gospels just copy Homer.” (Dennis MacDonald)", "False Analogy",
    "Very few New Testament scholars accept it. The parallels are general (journeys, meals, storms at sea) and could be drawn between almost any two stories.",
    "Karl Olav Sandnes' review in the Journal of Biblical Literature (2005) showed the method can't tell real imitation from coincidence. The Gospels' names (Axiom 37), places and Jewish setting fit first-century Palestine, not Greek epic.",
    "homer mimesis odyssey macdonald gospels copy greek", 0);
  q("bib", "“Matthew's saints rising from their tombs (27:52–53) proves the Gospels are legends.”", "Hasty Generalization",
    "It's one of the hardest passages in the Gospels, and Christian scholars disagree on whether to read it literally or as apocalyptic imagery (Michael Licona suggested the second in 2010).",
    "Either way, the case for the resurrection doesn't rest on this detail. It rests on facts accepted across the scholarly spectrum: Jesus' death by crucifixion, the appearances, and the conversions of Paul and James (Axiom 17). One hard verse doesn't erase the core.",
    "matthew 27 52 saints rise zombie tombs earthquake", 0);
  q("bib", "“Ezekiel said Tyre would never be rebuilt (26:14), but Tyre is a city today.”", "Context Neglect",
    "Ezekiel says “many nations” would come against Tyre like waves (26:3), starting with Nebuchadnezzar (26:7). In 332 BC Alexander the Great scraped the ruins of the old mainland city into the sea to build a causeway to the island.",
    "Be honest about the hard part: Nebuchadnezzar's 13-year siege didn't take the island city, and Ezekiel himself says so (29:17–20), which shows he wasn't hiding problems. Tyre as an independent sea power never rose again; a later town on the site doesn't undo that. Use this as a discussion, not a knockout.",
    "tyre ezekiel 26 prophecy failed rebuilt alexander", 0);

  /* ---------- JESUS ---------- */
  q("jes", "“Jesus' own family thought He was out of His mind (Mark 3:21).”", "Genetic Fallacy",
    "Yes, and that's a sign of honesty: no one inventing a story would make the hero's family doubt him (Axiom 36). His brothers didn't believe in Him (John 7:5).",
    "Then something changed. His brother James became a leader of the Jerusalem church (Galatians 1:19; Acts 15) and was executed for his faith around AD 62 (Josephus, Antiquities 20.200). Paul says the risen Jesus appeared to James (1 Corinthians 15:7). Skeptic to martyr is a big turn.",
    "jesus family crazy brothers james mark 3:21 unbelief", 0);
  q("jes", "“Jesus' miracles were just tricks or faith healing.”", "Ad Hoc",
    "Even His opponents agreed He did unusual deeds; they just explained them differently. The Talmud says Jesus “practiced sorcery” (b. Sanhedrin 43a), and Josephus calls Him “a doer of startling deeds.”",
    "Many critical scholars, such as John P. Meier (A Marginal Jew, vol. 2), conclude that Jesus did things His contemporaries saw as healings and exorcisms. Whether they were truly from God depends on whether God exists (Axioms 1–3) and on the resurrection, His greatest sign (Axiom 17).",
    "miracles tricks faith healing magic sorcery talmud", 0);

  /* ---------- ISLAM ---------- */
  q("isl", "“Jesus foretold Muhammad by name: ‘Ahmad’ (Qur'an 61:6).”", "Begging the Question",
    "No Gospel manuscript mentions Ahmad. The claim reads John's “Paraclete” (helper) as periklytos (“praised one”), but no Greek manuscript has that word.",
    "John describes the Helper as “the Spirit of truth,” whom the world “neither sees nor knows,” who will “be with you forever” and “dwell in you” (John 14:16–17), and Jesus says He'll come “not many days from now” (Acts 1:5). Muhammad came six centuries later, was seen by all, and died.",
    "ahmad paraclete periklytos john 14 muhammad prophesied 61:6", 0);
  q("isl", "“The Qur'an's stories of Jesus' childhood are pure revelation.”", "Ignoring Sources",
    "Some match earlier non-biblical legends. Jesus giving life to clay birds (Qur'an 3:49; 5:110) is in the Infancy Gospel of Thomas from the 2nd century, and Mary under a palm tree (19:23–25) parallels the Gospel of Pseudo-Matthew.",
    "Jesus speaking from the cradle (19:29–33) also appears in the Syriac infancy-gospel tradition. These stories circulated in the region before Islam. A revelation from God wouldn't need to echo legends written long after Jesus, while skipping what the earliest sources record.",
    "infancy gospel thomas clay birds cradle palm tree quran sources", 0);
  q("isl", "“Muhammad split the moon (54:1), so he worked miracles too.”", "Special Pleading",
    "In the Qur'an, when people ask Muhammad for signs, he says signs are with God alone and he is “only a clear warner” (29:50; 17:90–93). Commentators disagree on whether 54:1 describes a past event or the end times.",
    "No record outside Islamic tradition notes the moon splitting, and the detailed hadith accounts are in collections compiled about two centuries later. Compare Jesus: His miracles are reported within decades and conceded by His opponents (b. Sanhedrin 43a).",
    "split moon 54:1 muhammad miracles signs", 0);

  /* ---------- OTHER RELIGIONS ---------- */
  q("rel", "“Latter-day Saints and Christians believe in the same Jesus.”", "Equivocation",
    "Same name, different person. LDS teaching describes Jesus as the firstborn spirit child of Heavenly Father, so all people, including Lucifer, are His spirit siblings. The Bible's Jesus is eternal God, who created all things, angels included (John 1:3; Colossians 1:16).",
    "Paul warned about “another Jesus” (2 Corinthians 11:4). Ask kindly: was Jesus always God, or did He become a god? The answer shows whether you're talking about the same person.",
    "mormon lds same jesus spirit brother lucifer", 0);
  q("rel", "“Reincarnation is in the Bible: John the Baptist was Elijah (Matthew 11:14).”", "Context Neglect",
    "John came “in the spirit and power of Elijah” (Luke 1:17), and when asked, he said plainly that he was not Elijah (John 1:21).",
    "Elijah never died (2 Kings 2:11), so he couldn't be reborn, and he appears as himself at the Transfiguration (Matthew 17:3). The Bible says “it is appointed for man to die once, and after that comes judgment” (Hebrews 9:27).",
    "reincarnation bible john baptist elijah matthew 11:14", 0);

  /* ---------- CHURCH ---------- */
  q("chu", "“Mary is the Mother of God, so she belongs above everyone.”", "Equivocation",
    "Christians rightly call Mary “Mother of God” (Theotokos, Council of Ephesus, 431), because her Son is God. The title is about who Jesus is, not about raising Mary above others.",
    "Elizabeth called her blessed (Luke 1:42), and all generations should (1:48). But when a woman praised Jesus' mother, He answered, “Blessed rather are those who hear the word of God and keep it!” (Luke 11:27–28). Honor her the way Scripture does: as the model of trust (1:38).",
    "mother of god theotokos ephesus mary honor", 0);

  /* ---------- CONTRADICTIONS ---------- */
  q("con", "“Matthew has Jesus riding two animals at once (21:7).”", "Misreading",
    "Matthew says the disciples brought a donkey and her colt, put their cloaks “on them,” and Jesus sat “on them”: on the cloaks, on the colt. An unbroken colt would naturally be led with its mother beside it.",
    "Zechariah 9:9 uses Hebrew parallelism, naming one animal twice. Matthew mentions both animals because both were there, which an eyewitness would remember. Mark, Luke and John mention only the one Jesus rode.",
    "matthew 21 two donkeys colt zechariah 9:9 riding", 0);
  q("con", "“Three days and three nights (Matthew 12:40) can't fit Friday to Sunday.”", "Anachronism",
    "Jews counted any part of a day as a whole day. The Jerusalem Talmud records the rule: a day and a night make one unit, and part of it counts as the whole (y. Shabbat 9:3).",
    "Esther shows the same idiom: she fasts “three days, night or day,” and goes to the king “on the third day” (Esther 4:16; 5:1). The Gospels themselves use “on the third day” and “after three days” interchangeably (Matthew 16:21; Mark 8:31).",
    "three days three nights friday sunday jonah matthew 12:40", 0);

  /* ---------- HARD QUESTIONS ---------- */
  q("hard", "“Have I committed the unforgivable sin?”", "Fear and assurance",
    "Jesus said “all sins will be forgiven the children of man” (Mark 3:28). His warning was about people who, seeing the Spirit's work in Him, called it Satanic (3:29–30): a settled, hardened rejection. If you're worried you've done it, that worry is a sign your heart isn't hardened.",
    "The door is open as long as you're willing to come: “whoever comes to me I will never cast out” (John 6:37). Confess and trust Christ (1 John 1:9). If this fear keeps coming back, talk with a pastor; it's common, and you don't have to carry it alone.",
    "unforgivable sin unpardonable blasphemy holy spirit", 0);
  q("hard", "“How do I talk about my faith without being pushy?”", "Gentleness and respect",
    "Ask questions and listen first. Peter says to be ready with an answer, but “with gentleness and respect” (1 Peter 3:15), and Paul says to let your speech be “gracious, seasoned with salt” (Colossians 4:6).",
    "Two questions from Greg Koukl's Tactics help: “What do you mean by that?” and “How did you come to that conclusion?” Share your own story, admit what you don't know, and never make winning the argument the goal. Prayer and patience do more than pressure.",
    "share faith evangelism pushy talk friends witness", 0);
})();
