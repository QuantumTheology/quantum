/* "Admitted by the other side": statements from atheist, agnostic, non-religious or hostile sources that support a premise.
   q: true = commonly cited wording; false = paraphrase. Always check the original before quoting in a formal debate. */
(function () {
  var Q = window.QT = window.QT || {};
  function c(ax, who, role, q, text, src, use) { (Q.concessions = Q.concessions || []).push({ ax: ax, who: who, role: role, q: q, text: text, src: src, use: use }); }

  c(2, "Alexander Vilenkin", "Cosmologist, co-author of the BGV theorem", true,
    "Cosmologists can no longer hide behind the possibility of a past-eternal universe.",
    "Many Worlds in One (2006)",
    "The man who co-proved the theorem says it closes the eternal-universe escape hatch.");
  c(2, "Stephen Hawking", "Physicist, atheist", true,
    "Almost everyone now believes that the universe, and time itself, had a beginning at the big bang.",
    "Hawking & Penrose, The Nature of Space and Time (1996)",
    "A beginning isn't a religious claim. It was the mainstream view of an atheist physicist.");
  c(3, "Fred Hoyle", "Astronomer, long-time atheist, never a Christian", true,
    "A common sense interpretation of the facts suggests that a superintellect has monkeyed with physics, as well as with chemistry and biology.",
    "Engineering and Science (1981)",
    "The scientist who coined “Big Bang”, and who never became a Christian, still saw design in the numbers.");
  c(3, "Martin Rees", "Astronomer Royal, not religious", false,
    "Argues that six physical numbers must be tuned within narrow limits for a universe that can contain life, and prefers a multiverse to explain it.",
    "Just Six Numbers (1999)",
    "He grants the tuning is real. The only dispute is the explanation, and his is unobserved.");
  c(3, "Leonard Susskind", "String theorist, not religious", false,
    "Treats the fine-tuning of the cosmological constant as a real puzzle that demands an explanation, and proposes the string landscape as his answer.",
    "The Cosmic Landscape (2005)",
    "Even the multiverse's champion admits the tuning is what needs explaining.");
  c(4, "Eugene Wigner", "Nobel laureate in physics", true,
    "The miracle of the appropriateness of the language of mathematics for the formulation of the laws of physics is a wonderful gift which we neither understand nor deserve.",
    "“The Unreasonable Effectiveness of Mathematics in the Natural Sciences” (1960)",
    "The fit between math and nature is a recognized mystery, not a Christian invention.");
  c(4, "Stephen Hawking", "Physicist, atheist", true,
    "What is it that breathes fire into the equations and makes a universe for them to describe?",
    "A Brief History of Time (1988)",
    "Equations describe. They don't create. Hawking asked the question himself.");
  c(5, "Richard Dawkins", "Biologist, atheist", true,
    "Biology is the study of complicated things that give the appearance of having been designed for a purpose.",
    "The Blind Watchmaker (1986)",
    "The most famous atheist alive grants that life looks designed. The question is whether looks deceive.");
  c(5, "Francis Crick", "Co-discoverer of DNA's structure, atheist", true,
    "Biologists must constantly keep in mind that what they see was not designed, but rather evolved.",
    "What Mad Pursuit (1988)",
    "If you have to keep reminding yourself it isn't designed, it's because it looks designed.");
  c(5, "Francis Crick", "Co-discoverer of DNA's structure, atheist", false,
    "Wrote that, with what we knew, the origin of life appeared almost to be a miracle, given how many conditions had to be met to get it going.",
    "Life Itself (1981)",
    "He proposed aliens seeded life because the unguided origin was so hard to explain.");
  c(6, "Thomas Nagel", "Philosopher, atheist", false,
    "Titled his book “Why the Materialist Neo-Darwinian Conception of Nature Is Almost Certainly False,” arguing that materialism can't account for consciousness, reason and value.",
    "Mind and Cosmos (2012)",
    "A leading atheist philosopher says materialism can't explain the mind.");
  c(6, "David Chalmers", "Philosopher of mind, not religious", false,
    "Named the “hard problem”: explaining why physical processing is accompanied by conscious experience at all, which he argues physical explanation alone doesn't solve.",
    "“Facing Up to the Problem of Consciousness” (1995)",
    "The term the whole field uses comes from a non-religious philosopher.");
  c(7, "Charles Darwin", "Naturalist, agnostic by then", true,
    "With me the horrid doubt always arises whether the convictions of man's mind, which has been developed from the mind of the lower animals, are of any value or at all trustworthy.",
    "Letter to William Graham (3 July 1881)",
    "Darwin himself raised the reliability problem that Plantinga later formalized.");
  c(7, "Patricia Churchland", "Philosopher, materialist", false,
    "Argued that the main job of a nervous system is getting the body where it needs to go to survive, and that truth comes a distant second.",
    "Journal of Philosophy (1987)",
    "A materialist concedes evolution selects for survival, not truth.");
  c(9, "J.L. Mackie", "Philosopher, atheist", false,
    "Argued that objective moral values would be so strange (“queer”) on atheism that they would be unlikely to exist without a God to create them, so he concluded they don't exist.",
    "Ethics: Inventing Right and Wrong (1977); The Miracle of Theism (1982)",
    "The atheist's own logic: no God, no objective morals. So which do you give up?");
  c(9, "Michael Ruse & E.O. Wilson", "Philosopher and biologist, non-religious", true,
    "Ethics as we understand it is an illusion fobbed off on us by our genes to get us to cooperate.",
    "“The Evolution of Ethics,” New Scientist (1985)",
    "On naturalism, morality isn't real, it's a useful trick. Most people can't live with that.");
  c(9, "Richard Dawkins", "Biologist, atheist", true,
    "The universe we observe has precisely the properties we should expect if there is, at bottom, no design, no purpose, no evil and no good, nothing but blind, pitiless indifference.",
    "River Out of Eden (1995)",
    "Then calling anything evil, including God, borrows a standard atheism just denied.");
  c(12, "William Rowe", "Philosopher, atheist", false,
    "Wrote that no one had succeeded in showing that the existence of evil is logically inconsistent with the existence of God.",
    "“The Problem of Evil and Some Varieties of Atheism” (1979)",
    "The leading atheist on evil conceded the logical version fails. Only the emotional and evidential versions remain.");
  c(15, "Bart Ehrman", "New Testament scholar, agnostic", false,
    "Has acknowledged that the essential Christian beliefs are not affected by the textual variants in the New Testament manuscripts.",
    "Misquoting Jesus (2005), paperback edition",
    "The most famous critic of the text grants that no core doctrine depends on a disputed reading.");
  c(16, "Bart Ehrman", "New Testament scholar, agnostic", false,
    "Wrote a whole book arguing that Jesus certainly existed, and that virtually every expert in the field agrees.",
    "Did Jesus Exist? (2012)",
    "“Jesus never existed” isn't skepticism. It's a fringe view even skeptics reject.");
  c(17, "John Dominic Crossan", "Skeptical historical-Jesus scholar", true,
    "That he was crucified is as sure as anything historical can ever be.",
    "Jesus: A Revolutionary Biography (1994)",
    "Use this against the Qur'an's denial of the crucifixion (4:157).");
  c(17, "Gerd Lüdemann", "New Testament scholar, atheist", true,
    "It may be taken as historically certain that Peter and the disciples had experiences after Jesus' death in which Jesus appeared to them as the risen Christ.",
    "What Really Happened to Jesus (1995)",
    "An atheist scholar grants the appearances happened. Now ask for the best explanation.");
  c(17, "E.P. Sanders", "Historian of early Judaism and Christianity", true,
    "That Jesus' followers (and later Paul) had resurrection experiences is, in my judgment, a fact. What the reality was that gave rise to the experiences I do not know.",
    "The Historical Figure of Jesus (1993)",
    "The experiences are a fact. The debate is only about what caused them.");
  c(18, "Tacitus", "Roman historian, openly hostile to Christians", false,
    "Records that “Christus” was executed under Pontius Pilate, and that Nero tortured and killed a “vast multitude” of Christians after the fire of Rome.",
    "Annals 15.44 (about AD 116)",
    "A hostile witness confirms the execution and the persecution. He had no reason to help the church.");
  c(18, "Josephus", "Jewish historian, not a Christian", false,
    "Records the stoning of “the brother of Jesus, who was called Christ, whose name was James.”",
    "Antiquities 20.9.1 (about AD 93)",
    "The skeptic brother turned leader died for it, and a non-Christian wrote it down.");
})();
