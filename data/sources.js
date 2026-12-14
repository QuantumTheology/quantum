/* QuantumTheology · data/sources.js
   Bibliography for the whole site, grouped by topic.
   Each entry: [author, title, publication details, what the site uses it for, optional link].
   Only add a link when it points to the source itself on a stable site. */
(function () {
  "use strict";
  var Q = window.QT = window.QT || {};
  Q.sources = [
    { group: "Cosmology and the beginning", items: [
      ["Arvind Borde, Alan Guth & Alexander Vilenkin", "Inflationary Spacetimes Are Incomplete in Past Directions", "Physical Review Letters 90 (2003)", "The BGV theorem (Axiom 2)", "https://arxiv.org/abs/gr-qc/0110012"],
      ["Audrey Mithani & Alexander Vilenkin", "Did the Universe Have a Beginning?", "arXiv preprint (2012)", "Why proposed escapes from a beginning fail (Part 5)", "https://arxiv.org/abs/1204.4658"],
      ["Alexander Vilenkin", "Many Worlds in One", "Hill and Wang (2006)", "“No escape” from a cosmic beginning (Admitted)"],
      ["Stephen Hawking & Roger Penrose", "The Nature of Space and Time", "Princeton University Press (1996)", "Time began at the Big Bang (Admitted)"],
      ["Stephen Hawking & Leonard Mlodinow", "The Grand Design", "Bantam (2010)", "The universe “will create itself from nothing” (Q&A)"],
      ["Roger Penrose", "The Emperor's New Mind", "Oxford University Press (1989)", "The low-entropy beginning, 1 in 10^(10^123) (Axiom 3)"]
    ]},
    { group: "Fine-tuning", items: [
      ["Martin Rees", "Just Six Numbers", "Basic Books (1999)", "Six constants that must be just right (Axiom 3)"],
      ["Leonard Susskind", "The Cosmic Landscape", "Little, Brown (2005)", "A physicist who grants the tuning and proposes a multiverse"],
      ["Fred Hoyle", "The Universe: Past and Present Reflections", "Engineering and Science 45 (1981)", "“A superintellect has monkeyed with physics” (Axiom 24)"]
    ]},
    { group: "Life, information and the mind", items: [
      ["Stephen J. Freeland & Laurence D. Hurst", "The Genetic Code Is One in a Million", "Journal of Molecular Evolution 47 (1998)", "The code is optimized against errors (Axiom 25)"],
      ["Douglas Axe", "Estimating the Prevalence of Protein Sequences Adopting Functional Enzyme Folds", "Journal of Molecular Biology 341 (2004)", "How rare functional proteins are, a disputed estimate (Axiom 26)"],
      ["Steven A. Benner", "Paradoxes in the Origin of Life", "Origins of Life and Evolution of Biospheres 44 (2014)", "The “asphalt” problem in prebiotic chemistry"],
      ["Francis Crick", "What Mad Pursuit", "Basic Books (1988)", "Biologists must remember that what they see wasn't designed (Admitted)"],
      ["Charles Darwin", "Letter to Asa Gray, April 3, 1860", "Darwin Correspondence Project", "“The thought of the eye made me cold all over” (Admitted)"],
      ["David Chalmers", "Facing Up to the Problem of Consciousness", "Journal of Consciousness Studies 2 (1995)", "The hard problem (Axiom 6)"],
      ["Thomas Nagel", "Mind and Cosmos", "Oxford University Press (2012)", "An atheist argues materialism can't explain mind (Axiom 6, Admitted)"],
      ["Alvin Plantinga", "Where the Conflict Really Lies", "Oxford University Press (2011)", "The evolutionary argument against naturalism (Axiom 7)"],
      ["Patricia Churchland", "Epistemology in the Age of Neuroscience", "Journal of Philosophy 84 (1987)", "“Truth, whatever that is, definitely takes the hindmost” (Axiom 7)"],
      ["Keith Frankish", "Illusionism as a Theory of Consciousness", "Journal of Consciousness Studies 23 (2016)", "The illusionist view (glossary)"],
      ["Sam Harris", "Free Will", "Free Press (2012)", "Free will as an illusion on naturalism (Axiom 28)"]
    ]},
    { group: "Morality and evil", items: [
      ["J. L. Mackie", "Ethics: Inventing Right and Wrong", "Penguin (1977)", "Objective values would be “queer” (Admitted)"],
      ["J. L. Mackie", "The Miracle of Theism", "Oxford University Press (1982)", "Objective values would make God more likely (Admitted)"],
      ["Michael Ruse & E. O. Wilson", "The Evolution of Ethics", "New Scientist 108 (1985)", "Ethics as an illusion “fobbed off on us by our genes” (Admitted)"],
      ["Richard Dawkins", "River Out of Eden", "Basic Books (1995)", "“No design, no purpose, no evil, no good” (Admitted)"],
      ["Erik Wielenberg", "Robust Ethics", "Oxford University Press (2014)", "The best secular moral realism, answered in Axiom 9"],
      ["David Bourget & David Chalmers", "PhilPapers Survey 2020", "PhilPapers (2020)", "About 62% of philosophers accept or lean toward moral realism (Axiom 29)", "https://survey2020.philpeople.org/"],
      ["Alvin Plantinga", "God, Freedom, and Evil", "Harper & Row (1974)", "The free will defense (Axiom 12)"],
      ["William Rowe", "The Problem of Evil and Some Varieties of Atheism", "American Philosophical Quarterly 16 (1979)", "An atheist grants the logical problem fails (Admitted)"],
      ["Paul Copan", "Is God a Moral Monster?", "Baker (2011)", "Old Testament ethics in context (Q&A)"],
      ["Bertrand Russell", "A Free Man's Worship", "Independent Review (1903)", "“Unyielding despair” (Axiom 33)"],
      ["Albert Camus", "The Myth of Sisyphus", "Gallimard (1942)", "Suicide as the one serious philosophical problem (Axiom 33)"]
    ]},
    { group: "Jesus and the resurrection", items: [
      ["Tacitus", "Annals 15.44", "c. AD 116", "Christ executed under Pilate (Axiom 41)"],
      ["Flavius Josephus", "Antiquities of the Jews 18.63–64; 20.200", "c. AD 93", "Jesus and His brother James (Axiom 41)"],
      ["Pliny the Younger", "Letters 10.96", "c. AD 112", "Christians singing to Christ “as to a god” (Axiom 16)"],
      ["Suetonius", "Life of Claudius 25.4", "c. AD 121", "Jews expelled from Rome over “Chrestus”"],
      ["Lucian of Samosata", "The Passing of Peregrinus", "c. AD 165", "A pagan mocks Christians for worshiping the crucified man"],
      ["E. P. Sanders", "The Historical Figure of Jesus", "Penguin (1993)", "The disciples' resurrection experiences are a fact (Admitted)"],
      ["John Dominic Crossan", "Jesus: A Revolutionary Biography", "HarperCollins (1994)", "The crucifixion is as sure as anything historical (Admitted)"],
      ["Gerd Lüdemann", "What Really Happened to Jesus", "Westminster John Knox (1995)", "The appearances as historical experiences (Admitted)"],
      ["Bart D. Ehrman", "Misquoting Jesus", "HarperOne (2005)", "No core doctrine rests on a disputed reading (Admitted)"],
      ["Bruce Metzger & Bart D. Ehrman", "The Text of the New Testament", "Oxford University Press (4th ed., 2005)", "Manuscripts and textual criticism (Axiom 15)"],
      ["Gary Habermas & Michael Licona", "The Case for the Resurrection of Jesus", "Kregel (2004)", "The minimal facts approach (Axiom 17)"],
      ["Michael Licona", "The Resurrection of Jesus: A New Historiographical Approach", "IVP Academic (2010)", "Historical method and the resurrection"],
      ["N. T. Wright", "The Resurrection of the Son of God", "Fortress (2003)", "Why the early church believed in a bodily resurrection"],
      ["Richard Bauckham", "Jesus and the Eyewitnesses", "Eerdmans (2006)", "The Gospels and eyewitness testimony (Axiom 37)"],
      ["Tal Ilan", "Lexicon of Jewish Names in Late Antiquity, Part I", "Mohr Siebeck (2002)", "Name frequencies that match the Gospels (Axiom 37)"],
      ["Colin Hemer", "The Book of Acts in the Setting of Hellenistic History", "Mohr Siebeck (1989)", "Luke's accuracy in Acts (Axiom 38)"],
      ["Rodney Stark", "The Rise of Christianity", "Princeton University Press (1996)", "How the early church grew (Axiom 18)"],
      ["Pinchas Lapide", "The Resurrection of Jesus: A Jewish Perspective", "Augsburg (1983)", "An Orthodox Jewish scholar accepts the resurrection as history (Part 8)"],
      ["William D. Edwards, Wesley J. Gabel & Floyd E. Hosmer", "On the Physical Death of Jesus Christ", "JAMA 255 (1986)", "Medical analysis of the crucifixion (Q&A)"]
    ]},
    { group: "Church history and Catholicism", items: [
      ["Council of Trent", "Decree on Justification (Session 6)", "1547", "Canons 9, 11, 24 on faith alone (Part 8)"],
      ["Catholic Church", "Catechism of the Catholic Church", "2nd ed. (1997)", "The Mass, purgatory and indulgences (Part 8)", "https://www.vatican.va/archive/ENG0015/_INDEX.HTM"],
      ["First Vatican Council", "Pastor Aeternus", "1870", "Papal infallibility defined"],
      ["Pope Pius IX", "Ineffabilis Deus", "1854", "The Immaculate Conception defined"],
      ["Pope Pius XII", "Munificentissimus Deus", "1950", "The Assumption defined"],
      ["Third Council of Constantinople", "Acts and condemnation of Honorius", "681", "A pope condemned for heresy (Part 8)"],
      ["Second Council of Nicaea", "Definition on icons", "787", "Icon veneration made binding (Part 8)"],
      ["Thomas Aquinas", "Summa Theologiae III, q. 27, a. 2", "c. 1270", "Mary sanctified after conception (Part 8)"],
      ["Bernard of Clairvaux", "Letter 174, to the Canons of Lyon", "c. 1140", "Opposed the feast of the Immaculate Conception (Part 8)"],
      ["Epiphanius of Salamis", "Panarion 78.11", "c. AD 377", "No one knows how Mary's life ended (Part 8)"],
      ["Eamon Duffy", "Saints and Sinners: A History of the Popes", "Yale University Press (1997)", "Rome's early leadership by elders (Part 8)"],
      ["G. K. Chesterton", "Orthodoxy", "John Lane (1908)", "Original sin as the provable doctrine (Axiom 20)"],
      ["C. S. Lewis", "Mere Christianity; The Problem of Pain", "Geoffrey Bles (1952; 1940)", "The trilemma; hell “locked on the inside”"],
      ["Charles Phillips & Alan Axelrod", "Encyclopedia of Wars", "Facts on File (2004)", "Only about 7% of wars were mainly religious (Q&A)"]
    ]},
    { group: "Other religions", items: [
      ["The Qur'an", "Sahih International and other translations", "", "Every Qur'an reference on the site", "https://quran.com/"],
      ["Muhammad al-Bukhari", "Sahih al-Bukhari", "9th century", "Hadith references (Part 7)", "https://sunnah.com/bukhari"],
      ["Muhammad ibn Jarir al-Tabari", "History of the Prophets and Kings", "10th century", "The Satanic Verses report (glossary)"],
      ["The Church of Jesus Christ of Latter-day Saints", "Gospel Topics Essays (Book of Abraham, DNA, First Vision, Race and the Priesthood, Becoming Like God, Plural Marriage)", "2013–2014", "The church's own statements (Part 8)"],
      ["Joseph Smith", "King Follett Discourse", "1844", "“God himself was once as we are now” (Part 8)"],
      ["Joseph F. Rutherford", "Millions Now Living Will Never Die", "Watch Tower (1920)", "The failed 1925 prediction (Part 8)"],
      ["Ramanuja", "Sri Bhashya", "12th century", "A Hindu critique of Advaita's maya (Part 8)"],
      ["Milindapanha (Questions of King Milinda)", "Pali text", "c. 1st century BC", "The chariot and flame analogies for no-self (Part 8)"],
      ["Nicolas Notovitch", "The Unknown Life of Jesus Christ", "1894", "The “Jesus in India” claim, later exposed (Q&A)"],
      ["Shawn Carlson", "A Double-Blind Test of Astrology", "Nature 318 (1985)", "Astrology fails a controlled test (Q&A)"],
      ["Ian Stevenson", "Twenty Cases Suggestive of Reincarnation", "University Press of Virginia (1966)", "Past-life reports (Q&A)"]
    ]},
    { group: "Scripture texts used by the reader", items: [
      ["King James Version", "Public domain", "1611/1769", "Built-in reader", "https://bible-api.com/"],
      ["World English Bible", "Public domain", "2000", "Built-in reader", "https://bible-api.com/"],
      ["English Standard Version", "Crossway", "2001/2016", "Quoted in most arguments; loads with your own key", "https://api.esv.org/"],
      ["Bible Gateway", "Every reference link", "", "Verse links throughout the site", "https://www.biblegateway.com/"],
      ["Sefaria", "Talmud and Jewish texts", "", "Talmud references", "https://www.sefaria.org/"]
    ]}
  ];
})();
