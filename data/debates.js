/* QuantumTheology · data/debates.js
   Famous debates: what each side argued, what landed, and what to learn.
   Dates and venues checked against the organizers' and participants' own sites. */
(function () {
  "use strict";
  var Q = window.QT = window.QT || {};
  Q.debates = [
    { title: "Does God Exist?", a: "William Lane Craig", b: "Christopher Hitchens",
      when: "April 4, 2009 · Biola University, La Mirada, California",
      sideA: "Craig gave two contentions: there are no good arguments for atheism, and there are good arguments for theism. He laid out five: the cosmological and Kalam arguments, fine-tuning, the moral argument, the resurrection, and the experience of God. Then he challenged Hitchens to refute them.",
      sideB: "Hitchens attacked religion's moral record and the God of the Bible, argued that religion is man-made, and said the burden is on the believer, since you can't prove a negative.",
      landed: "Craig's structure: name your arguments, number them, and track which ones go unanswered. In his closing, Craig pointed out that Hitchens hadn't taken on the five arguments directly.",
      learn: "Attacks on religion aren't arguments that God doesn't exist. When someone criticizes Christians, acknowledge what's fair, then bring it back to the question on the table." },
    { title: "Is There Historical Evidence for the Resurrection of Jesus?", a: "William Lane Craig", b: "Bart Ehrman",
      when: "March 28, 2006 · College of the Holy Cross, Worcester, Massachusetts",
      sideA: "Craig argued from four facts: Jesus' burial, the empty tomb, the post-mortem appearances, and the disciples' sudden belief in the resurrection. He said the bodily resurrection is the best explanation of those facts, and challenged Ehrman's claim that historians can never conclude a miracle happened.",
      sideB: "Ehrman argued that miracles are by definition the least probable events, so a historian can never say one is the most probable explanation. He also pointed to differences among the Gospel accounts.",
      landed: "Craig's key distinction: the facts are mostly uncontroversial; the debate is over the best explanation. Ehrman's strongest point was about historical method, not the facts.",
      learn: "Separate the evidence from the explanation (Axiom 17). Ask: if God exists, is a resurrection really improbable? The answer depends on whether God exists, which is why Axioms 1–3 come first." },
    { title: "Is Good from God?", a: "William Lane Craig", b: "Sam Harris",
      when: "April 7, 2011 · University of Notre Dame, Indiana",
      sideA: "Craig argued that if God exists, there's a sound foundation for objective moral values and duties, and if God doesn't exist, there isn't. He argued that Harris's view defines “good” as the well-being of creatures without justifying why that's what good means.",
      sideB: "Harris argued that morality is about the well-being of conscious creatures, which science can study, so we don't need God for objective morality. He spent much of his time criticizing biblical morality and the doctrine of hell.",
      landed: "Craig pressed the is–ought gap: describing what promotes well-being doesn't tell us why we're obligated to promote it. Harris's critiques of hell and Old Testament ethics drew strong audience reactions.",
      learn: "Atheists can believe in objective morality, and often do. Ask what grounds it (Axiom 9). And be ready for the problem-of-evil turn; see the steelman section." },
    { title: "The God Delusion Debate", a: "John Lennox", b: "Richard Dawkins",
      when: "October 3, 2007 · Alys Stephens Center, University of Alabama at Birmingham",
      sideA: "Lennox argued that science's success depends on the universe being rationally intelligible, which points to a rational Creator, and that explaining how something works doesn't rule out an agent behind it (a car's engine doesn't rule out Henry Ford).",
      sideB: "Dawkins argued that God is a complex being who would need explaining (“who designed the designer?”), that evolution explains biology's appearance of design, and that faith is belief without evidence.",
      landed: "Lennox's mechanism-versus-agency distinction. At the end, Dawkins was reported as saying Lennox had made “some sort of a case for a deistic God,” while still calling God very unlikely.",
      learn: "Getting from “a Creator exists” to Christianity needs the historical case for the resurrection. Have both ready, and know which one you're arguing." },
    { title: "God and Cosmology", a: "William Lane Craig", b: "Sean Carroll",
      when: "February 21, 2014 · Greer-Heard Forum, New Orleans Baptist Theological Seminary",
      sideA: "Craig argued from the Kalam cosmological argument, using the BGV theorem for a beginning, and from fine-tuning.",
      sideB: "Carroll, a cosmologist, argued that “cause” isn't a fundamental concept in physics, that BGV applies to classical spacetime and doesn't settle what quantum gravity allows, that there are models without a beginning, and that theism isn't a well-defined, predictive model.",
      landed: "Many viewers, including Christians, judged this one of Craig's toughest debates. Carroll's precision about what BGV does and doesn't show forced the debate onto careful ground.",
      learn: "State the science precisely, as Part 5 and Axiom 2 now do: BGV covers classical spacetime. Lead with the philosophical points (why anything exists, why laws apply at all) that don't depend on one theorem." },
    { title: "The Crucifixion and the Death of Jesus", a: "James White", b: "Shabir Ally",
      when: "October 19, 2007 · Seattle, Washington",
      sideA: "White argued that the New Testament consistently teaches Jesus' death on the cross as a sacrifice for sin, from the earliest sources onward, and that the Qur'an's denial (4:157) comes six centuries later.",
      sideB: "Ally argued that the sacrificial understanding of Jesus' death comes from later, more developed layers of the Gospel tradition, and drew on critical scholarship to question key passages.",
      landed: "The dating of sources. Paul's letters and the 1 Corinthians 15 creed show the death-for-sins belief within a few years of the cross.",
      learn: "Against the Qur'an's account, the crucifixion is your strongest ground: it's accepted by nearly all historians, including skeptics (Axiom 44). Know the early creed by heart." }
  ];
})();
