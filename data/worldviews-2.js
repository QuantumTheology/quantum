/* Worldviews part 2: the groups answered elsewhere on the site, added to the Six Gates,
   the Elimination Matrix and the stress-test. Loads after worldviews.js, reasons.js,
   comebacks.js and worldview-tests.js. Rule: describe each group's teaching accurately,
   say what it gets right, and place it at the gate where it actually differs. */
(function () {
  var Q = window.QT = window.QT || {};
  if (!Q.worldviews) return;

  /* ---------- Gates: name the new groups where each gate presses them ---------- */
  var G = {};
  (Q.gates || []).forEach(function (g) { G[g.n] = g; });
  if (G[2]) G[2].out = "Eliminates: polytheism, Shinto, Wicca, Kemetic revival, Mormon plurality of gods, the Nation of Islam, Zoroastrian and Gnostic dualism.";
  if (G[3]) G[3].out = "Eliminates: pantheism, Advaita Hinduism, New Age “we are all God,” Christian Science's “matter is unreal.”";
  if (G[4]) G[4].out = "Presses: Islam, Judaism, Deism, Jehovah's Witnesses, Sikhism, Oneness Pentecostalism, Iglesia ni Cristo, Christadelphians.";
  if (G[5]) G[5].out = "Eliminates: Deism, Judaism, Islam, Bahá'í, pluralism, Unitarian Universalism, Scientology, Rastafari, devotional Hinduism, Sikhism's lack of atonement.";
  if (G[6]) G[6].out = "Presses groups that share the creed but differ on the gospel or on authority: Roman Catholic and Orthodox sacramental salvation and Tradition, Adventist prophetic authority, the prosperity gospel, progressive Christianity, Hebrew Israelite law-keeping, and any works-based “Christianity.”";

  /* ---------- New worldview cards ---------- */
  var add = [
    { cat: "Many gods", name: "Kemetic &amp; African Traditional Spirituality", g: 2, ax: "1, 11, 44",
      text: "Modern Kemetic revival reconstructs the worship of ancient Egypt's gods (Ra, Isis, Osiris, Ma'at) and often adds ancestor veneration. Many finite gods, each with a part of the world, can't be the one uncaused Creator. And the movement is largely a 20th-century reconstruction, not an unbroken tradition.",
      reply: "“Christianity stole everything from Egypt.” Shared moral rules show up everywhere (Romans 2:14–15); the core of Israel's faith, one God with no image who acts in history, has no Egyptian source." },
    { cat: "God is everything", name: "Christian Science", g: 3, ax: "2, 6, 12, 17",
      text: "Mary Baker Eddy's <em>Science and Health</em> (1875) teaches that God is All-in-all, Mind, and that matter, sin, sickness and death are unreal. But Genesis 1 calls the material world created and good, and the universe began (Axiom 2). If suffering is an illusion, whose mind is deceived? And Eddy wrote that Jesus' material blood was no more effective to cleanse from sin when it was shed than when it flowed in His veins, which denies the atonement the New Testament teaches.",
      reply: "“Healing proves it works.” People of every faith report healings; that doesn't prove sickness isn't real. Christian Scientists still die, as Jesus did, bodily." },
    { cat: "One Lord, many paths", name: "Devotional Hinduism (Vaishnava, Shaiva)", g: 5, ax: "10, 17, 20, 44",
      text: "Many devoted Hindus worship one supreme, personal Lord, such as Krishna (as in the Hare Krishna movement) or Shiva, and Christians can honor that longing (Acts 17:27). But the avatar stories are mythic, not historical records with early sources, karma and rebirth remain with no one to pay the moral debt, and grace (bhakti) without atonement leaves justice unanswered.",
      reply: "“Krishna is an avatar like Jesus.” Avatars appear again and again in mythic time; Jesus is a dated person with early sources, and He rose once for all (Axioms 17, 41)." },
    { cat: "New messiah", name: "Rastafari", g: 5, ax: "15, 17, 44",
      text: "Rastafari, which began in Jamaica in the 1930s, honors Ethiopia's Emperor Haile Selassie I (crowned 1930) as Jah, God incarnate or the returned Messiah. But Selassie was a devout Ethiopian Orthodox Christian who worshiped Jesus Christ, and he died in 1975. The New Testament's Messiah is the one who died and rose, and promised to return visibly (Acts 1:11).",
      reply: "“His Majesty didn't die; he disappeared.” His remains were found and buried in 2000 in Addis Ababa. And he himself pointed to Christ, not to himself." },
    { cat: "One god, no Trinity", name: "Oneness Pentecostalism", g: 4, ax: "13, 14, 16",
      text: "Oneness believers rightly confess that Jesus is fully God. But they teach God is one person who appears as Father, Son and Spirit in turn. The Gospels show the Son praying to the Father, sharing glory with Him before the world (John 17:5), and counting Himself and the Father as two witnesses (John 8:17–18). Many Oneness churches also require baptism in Jesus' name only and speaking in tongues for salvation.",
      reply: "“Jesus prayed in His human nature.” That explains His prayers, but not glory shared with the Father before creation, before His human nature existed." },
    { cat: "One god, no Trinity", name: "Iglesia ni Cristo", g: 4, ax: "14, 16, 18",
      text: "Founded in the Philippines by Felix Manalo (registered 1914), it teaches that Jesus is a man, not God, that Manalo is the angel from the east in Revelation 7:2, and that only its members are saved. But the New Testament calls Jesus God (John 1:1; 20:28; Titus 2:13), and Jesus promised His church would never be overcome (Matthew 16:18), so it didn't need re-establishing 1,800 years later.",
      reply: "“The Father is the only true God (John 17:3).” The same chapter has Jesus sharing the Father's glory before the world existed (17:5)." },
    { cat: "Shares the creed", name: "Roman Catholicism", g: 6, ax: "15, 20, 44, 47",
      text: "Catholics confess the Trinity, Jesus' deity, His death and bodily resurrection, which Christians gladly affirm. The difference is at Gate 6: salvation through the sacraments with faith formed by works, Tradition and the Magisterium as authority beside Scripture, and later dogmas such as papal infallibility (1870), the Immaculate Conception (1854) and the Assumption (1950), which the early church didn't teach.",
      reply: "“The Church gave you the Bible.” The church recognized books that were already used as Scripture; and Catholics and Orthodox, each claiming the one true Tradition, disagree with each other." },
    { cat: "Shares the creed", name: "Eastern Orthodoxy", g: 6, ax: "15, 20, 44",
      text: "The Orthodox share the creed of the early councils, and many Christians admire their worship and their martyrs. The difference is authority and the means of salvation: Holy Tradition and the councils as authority alongside Scripture, salvation through the sacramental life of the Church, and icon veneration made binding in 787. Scripture says to test every tradition by God's word (Mark 7:8–9; Acts 17:11).",
      reply: "“We are the original, unchanged Church.” Being old isn't the same as being apostolic, and the Orthodox disagree with Rome, which makes the same claim, on the Creed, the papacy and purgatory." },
    { cat: "Shares the creed", name: "Seventh-day Adventism", g: 6, ax: "15, 19, 20",
      text: "Adventists are Trinitarian and teach salvation by grace, and many are model Christians. The difference is authority: their Fundamental Beliefs say Ellen G. White's writings “speak with prophetic authority” (before 2015 they called them “a continuing and authoritative source of truth”), and the investigative judgment came from reinterpreting a failed prediction of Christ's return on October 22, 1844. Hebrews says Christ entered the heavenly sanctuary once for all at His ascension (9:12, 24).",
      reply: "“The Bible is our only creed.” Then Ellen White's 1844 teaching has to stand on Scripture alone, and Hebrews 6:19–20 and 9:12 place Christ behind the veil already." },
    { cat: "Another gospel", name: "Word of Faith / Prosperity Gospel", g: 6, ax: "12, 20, 47",
      text: "Most of its teachers affirm the Trinity and the resurrection. But they turn faith into a force that brings health and wealth through positive confession, and some call believers “little gods.” Jesus had nowhere to lay His head (Matthew 8:20), Paul left Trophimus sick (2 Timothy 4:20), and Paul warns about those who think godliness is a means of gain (1 Timothy 6:5–10).",
      reply: "“3 John 2 says God wants you to prosper.” It's a greeting, like “I hope you're well,” not a promise of wealth." },
    { cat: "No God", name: "Satanism (Church of Satan, Satanic Temple)", g: 1, ax: "6, 9, 33",
      text: "The main modern Satanist groups don't believe in a literal Satan: the Church of Satan (Anton LaVey, 1966) is atheistic and makes the self supreme, and the Satanic Temple (2013) is nontheistic and activist. So they face every problem atheism faces, plus one more: if nothing is objectively right, their tenets about compassion and justice have no binding force.",
      reply: "“Satan is a symbol of rebellion against tyranny.” In Scripture he's a liar and murderer who enslaves (John 8:44); Jesus is the one who sets people free (John 8:36)." },
    { cat: "Many gods", name: "Nation of Islam", g: 2, ax: "1, 11, 44",
      text: "Teaches that Allah appeared in the person of W. D. Fard (around 1930) and that the original Black man is God, with white people created by a scientist named Yakub. A God who is a man, or many men, isn't the uncaused Creator. Mainstream Islam rejects these teachings too, and in 1975 most of the movement followed Warith Deen Mohammed into Sunni Islam.",
      reply: "“Christianity is the slave master's religion.” Slaveholders twisted it; Black Christians, abolitionists and the civil rights movement used it to fight back, and Christianity was in Africa before Europe." },
    { cat: "Dualism", name: "Gnosticism (ancient and revived)", g: 2, ax: "11, 12, 44",
      text: "Teaches a hidden true God above an ignorant creator god who made the material world, a prison the soul escapes through secret knowledge. Two divine powers, one of them flawed, can't both be ultimate; the material world is good (Genesis 1:31); and the Gnostic texts date from the 2nd century onward, after the apostolic writings.",
      reply: "“The church suppressed the real gospels.” The four Gospels were accepted by the mid-2nd century, before the church had any power. The Gnostic texts were rejected because they were late." },
    { cat: "One god, no Trinity", name: "Christadelphians", g: 4, ax: "13, 14, 16",
      text: "Teaches that Jesus didn't exist before His birth, that the Holy Spirit is God's power, and that the devil is a personification of sin. But Jesus shared the Father's glory before the world existed (John 17:5), came down from heaven (John 6:38), and all things were created through Him (Colossians 1:16).",
      reply: "“The glory existed only in God's plan.” Jesus says He had it “with” the Father; and all things were made through Him (John 1:3), which requires that He existed." },
    { cat: "All paths", name: "Unitarian Universalism", g: 5, ax: "8, 9, 45",
      text: "Formed in 1961, with no required creed: members may be Christian, Buddhist, atheist or pagan. But contradictory beliefs, such as whether Jesus rose, can't all be true, and the worth of every person that UU rightly defends needs a foundation that “no view is true” can't supply.",
      reply: "“We value the search, not the answer.” A search assumes there's something true to find." },
    { cat: "Revised faith", name: "Progressive Christianity", g: 6, ax: "15, 17, 43",
      text: "Keeps Christian language but treats Scripture as a human record to be edited by modern values, and some leaders (John Shelby Spong, Marcus Borg) treat the resurrection as a metaphor. Those who deny the bodily resurrection don't even pass Gate 5: “if Christ has not been raised, your faith is futile” (1 Corinthians 15:17). Jesus said Scripture cannot be broken (John 10:35).",
      reply: "“We follow Jesus' teaching, not doctrines.” His teaching included His death and resurrection (Mark 8:31) and His definition of marriage from Genesis (Matthew 19:4–6)." },
    { cat: "Another gospel", name: "Hebrew Israelites", g: 6, ax: "20, 44, 45",
      text: "A family of movements teaching that Black people, Native Americans and Latinos are the true descendants of Israel, and that salvation comes through keeping the Law and belonging to Israel. Some camps also deny the Trinity or say other peoples can't be saved. But the apostles ruled that Gentile believers don't have to keep the Law of Moses (Acts 15), and salvation reaches “every nation, tribe, people and language” (Revelation 7:9).",
      reply: "“Deuteronomy 28:68 is the slave ships.” The verse says “to Egypt,” and Josephus records Jewish captives sent to Egypt after AD 70 (Jewish War 6.418)." }
  ];
  var winIdx = Q.worldviews.length;
  for (var i = 0; i < Q.worldviews.length; i++) if (Q.worldviews[i].win) { winIdx = i; break; }
  /* Keep the matrix readable: each new view goes after the last view in its category, or, for a new category, just before the winner. */
  add.forEach(function (w) {
    var at = winIdx;
    for (var j = 0; j < winIdx; j++) if (Q.worldviews[j].cat === w.cat) at = j + 1;
    Q.worldviews.splice(at, 0, w);
    winIdx++;
  });

  /* ---------- The winner includes many denominations ---------- */
  Q.worldviews.forEach(function (x) {
    if (x.win && x.text.indexOf("Baptist") === -1) x.text += " This includes Bible-believing Baptists, Methodists, Presbyterians, Lutherans, Anglicans, Pentecostals and nondenominational churches: their disagreements over baptism, predestination, spiritual gifts and the end times are in-house debates among people who share the gospel (see Christian Debates in the Q&amp;A).";
  });

  /* ---------- Why each fails ---------- */
  var R = Q.reasons = Q.reasons || {};
  R["Kemetic &amp; African Traditional Spirituality"] = [
    ["Many gods can't be the Creator", "Gods who each rule part of nature are part of the world they rule.", "1, 11"],
    ["A modern reconstruction", "The revival rebuilds an ancient religion that died out; it isn't an unbroken revelation.", "44"],
    ["Ancestors can't save", "Honoring ancestors is good, but they share our moral debt.", "20, 47"]
  ];
  R["Christian Science"] = [
    ["Matter isn't an illusion", "The universe began and is studied by science; calling it unreal contradicts both Genesis and physics.", "2, 21"],
    ["Who is deceived?", "If only Mind is real and it is perfect, the error of believing in sickness has no place to happen.", "6, 8"],
    ["Denies the atonement", "Scripture says Christ's shed blood cleanses from sin (1 John 1:7; Hebrews 9:22).", "17, 20"],
    ["Suffering is real", "Calling evil unreal doesn't explain it; the cross faces it.", "12, 49"]
  ];
  R["Devotional Hinduism (Vaishnava, Shaiva)"] = [
    ["Mythic, not historical", "The avatar stories have no early sources like the Gospels.", "41, 44"],
    ["Karma has no payer", "Rebirth recycles the debt; no one pays it.", "10, 47"],
    ["Grace without justice", "Mercy that ignores wrong isn't justice; the cross holds both.", "12, 20"]
  ];
  R["Rastafari"] = [
    ["Its Messiah died", "Haile Selassie died in 1975 and his remains were buried in 2000.", "17, 46"],
    ["He worshiped Christ", "Selassie was a devout Ethiopian Orthodox Christian.", "16"],
    ["Late, not early", "A 20th-century claim can't replace the 1st-century evidence about Jesus.", "44"]
  ];
  R["Oneness Pentecostalism"] = [
    ["The Son speaks to the Father", "Prayer, shared glory before creation, and two witnesses need two persons.", "13, 14"],
    ["Love needs another", "God was love before creation only if there was someone to love.", "13"],
    ["Adds conditions to grace", "Requiring a formula and tongues goes beyond what Scripture requires.", "20"]
  ];
  R["Iglesia ni Cristo"] = [
    ["Jesus is called God", "John 1:1, 20:28 and Titus 2:13 say what INC denies.", "16"],
    ["The church never vanished", "Jesus promised it would not be overcome (Matthew 16:18).", "18"],
    ["Salvation by membership", "Salvation is in Christ alone, not an organization (Acts 4:12).", "20"]
  ];
  R["Roman Catholicism"] = [
    ["Grace plus merit", "Faith formed by works and sacramental merit add to Christ's finished work.", "20, 47"],
    ["Tradition beside Scripture", "Tradition has to be tested by Scripture, not set beside it (Mark 7:8–9).", "15"],
    ["Late dogmas", "Papal infallibility, the Immaculate Conception and the Assumption weren't taught by the early church.", "44"],
    ["Tradition can't settle it", "Rome and the Orthodox both claim the one Tradition and disagree.", "45"]
  ];
  R["Eastern Orthodoxy"] = [
    ["Tradition beside Scripture", "Every tradition must be tested by God's word (Acts 17:11).", "15"],
    ["Icons made binding late", "Icon veneration was settled in 787, after real opposition in the church.", "44"],
    ["Salvation as a process through the Church", "Scripture gives full acceptance through faith in Christ (Romans 5:1; 8:1).", "20"]
  ];
  R["Seventh-day Adventism"] = [
    ["A prophet beside Scripture", "Ellen White's writings are said to speak with prophetic authority.", "15"],
    ["Built on a failed date", "The investigative judgment reinterprets the failed 1844 prediction.", "19"],
    ["Christ's work is finished", "He entered the heavenly sanctuary at His ascension (Hebrews 9:12).", "20"]
  ];
  R["Word of Faith / Prosperity Gospel"] = [
    ["Faith isn't a force", "Faith trusts God's will; it doesn't command it (James 4:15).", "20"],
    ["Suffering isn't failure", "Faithful apostles were poor, sick and persecuted.", "12, 49"],
    ["Gain as godliness", "Paul warns directly against it (1 Timothy 6:5–10).", "47"]
  ];
  R["Hebrew Israelites"] = [
    ["Salvation isn't by bloodline", "God's people are those who belong to Christ (Galatians 3:28–29).", "20, 45"],
    ["The Law isn't the way of salvation", "The apostles decided this in Acts 15.", "20, 47"],
    ["Prophecy misapplied", "Deuteronomy 28 fits Israel's own history, including AD 70.", "44"]
  ];

  /* ---------- What they'll say ---------- */
  var C = Q.comebacks = Q.comebacks || {};
  function w(name, b, t) { C[name] = { b: b, t: t || [] }; }
  w("Kemetic &amp; African Traditional Spirituality", [
    ["Christianity is the white man's religion that enslaved us.", "Christianity was in Africa before most of Europe: the Ethiopian official (Acts 8), the church of Alexandria, Augustine and Cyprian of North Africa, and the Christian kingdom of Aksum around AD 330."],
    ["Moses copied Akhenaten's one god.", "Akhenaten's Aten was the sun disk, worshiped through the pharaoh. The Torah forbids sun worship (Deuteronomy 4:19)."]
  ], [["Long lists of “copied” parallels.", "Pick one and check the source and date. Most parallels are loose or come from late sources."]]);
  w("Christian Science", [
    ["Sickness is an error of mortal mind.", "Jesus treated sickness as real and healed it; He didn't call it unreal. And He Himself died a real death and rose bodily (Luke 24:39)."],
    ["God is Mind, so matter can't exist.", "God made the material world and called it good (Genesis 1:31), and the Son became flesh (John 1:14)."]
  ], [["Redefining Christian words.", "Ask what they mean by sin, death and atonement before you argue."]]);
  w("Devotional Hinduism (Vaishnava, Shaiva)", [
    ["All paths lead to the same Lord.", "Paths that disagree on whether Jesus died and rose can't all be right (Axiom 45)."],
    ["Bhakti is grace, just like Christianity.", "Bhakti offers mercy; the gospel shows how mercy and justice meet, because the debt is paid (Romans 3:26)."]
  ], [["Absorbing Jesus as one more avatar.", "Accept the honor, then show Jesus' own claim to be the only way (John 14:6)."]]);
  w("Rastafari", [
    ["Selassie is the Lion of Judah (Revelation 5:5).", "Revelation's Lion is the Lamb who was slain and is worthy because He was killed and ransomed people (5:5–9). That's Jesus."],
    ["Babylon corrupted Christianity.", "Then go back to the earliest sources. They point to Jesus, crucified and risen, not to a 20th-century emperor."]
  ], [["Mixing politics and faith.", "Honor the longing for justice and dignity; show that Christ gives both."]]);
  w("Oneness Pentecostalism", [
    ["The Trinity is three gods.", "Trinitarians confess one God. The question is whether the Father and Son are one person; the Gospels show they speak to each other."],
    ["Acts always baptizes in Jesus' name.", "Acts describes baptism by Jesus' authority; Jesus Himself gave the words in Matthew 28:19, and the Didache uses them around AD 100."]
  ], [["Questioning your salvation.", "Point to Ephesians 1:13: believers are sealed with the Spirit when they believe."]]);
  w("Iglesia ni Cristo", [
    ["Manalo is the angel from the east.", "Revelation 7:2 describes an angel, and “the east” isn't the Philippines."],
    ["Only INC members are saved.", "Salvation is in Jesus' name (Acts 4:12) and by faith in Him (John 3:16), not by church membership."]
  ], [["Asking for one verse saying “Jesus is God.”", "Give John 20:28, Titus 2:13 and Hebrews 1:8, one at a time."]]);
  w("Roman Catholicism", [
    ["James 2:24 says not by faith alone.", "James means faith shown to be genuine before people; Paul means acceptance before God (Romans 3:28; 4:2–3)."],
    ["Peter was the first pope.", "Matthew 18:18 gives the same binding and loosing to all the apostles, and Pope Gregory the Great rejected the title “universal bishop.”"]
  ], [["Appealing to 2,000 years of history.", "Agree that history matters, then show where the early church disagrees with later dogma."]]);
  w("Eastern Orthodoxy", [
    ["You're kissing a photo of your loved one, so why not an icon?", "Exodus 20:5 forbids bowing to images, and Peter and the angel refused bows of honor (Acts 10:26; Revelation 22:9)."],
    ["Protestants are divided; we're united.", "Moscow broke communion with Constantinople in 2018, and four churches boycotted the 2016 Council of Crete."]
  ], [["Deep historical and liturgical knowledge.", "Don't fake it. Concede what's true and keep returning to Scripture as the test."]]);
  w("Seventh-day Adventism", [
    ["The Sabbath is in the Ten Commandments.", "The New Testament repeats the other nine but leaves days to conscience (Romans 14:5) and calls the Sabbath a shadow of Christ (Colossians 2:16–17)."],
    ["Ellen White agrees with the Bible.", "Where she agrees, the authority is the Bible's. Where she adds, as on 1844, test her by it."]
  ], [["Moving quickly to prophecy charts.", "Ask how they know 1844 is right when Miller's 1844 prediction failed."]]);
  w("Word of Faith / Prosperity Gospel", [
    ["By His stripes we are healed.", "Paul left Trophimus sick and God told Paul His grace was sufficient (2 Corinthians 12:9). Healing is God's gift, not a debt."],
    ["Name it and claim it: words have power.", "James 4:13–15 says to say “if the Lord wills.” Faith submits to God; it doesn't command Him."]
  ], [["Testimonies of sudden wealth.", "Ask about the people who gave and didn't get rich. Their faith wasn't the problem."]]);
  w("Hebrew Israelites", [
    ["You're an Edomite, so you can't be saved.", "The Edomites were absorbed into the Jewish people around 125 BC, and Revelation 7:9 has every nation before the throne."],
    ["Jesus is Yahusha, and Jesus is pagan.", "His Greek name Iēsous is the same form the Septuagint uses for Joshua; it has nothing to do with Zeus."]
  ], [["Loud, rapid-fire street preaching.", "Stay calm, ask one question at a time, and acknowledge real historical injustice."]]);


  R["Satanism (Church of Satan, Satanic Temple)"] = [
    ["Atheism's debts", "No explanation for existence, mind or reason.", "1, 6, 7"],
    ["Ethics without a ground", "Compassion and justice can't be binding if nothing is objectively right.", "9"],
    ["Self as god", "Putting the self first gives no reason to care for others.", "33"]
  ];
  R["Nation of Islam"] = [
    ["A man isn't the Creator", "A God who appeared as a man in Detroit isn't the uncaused source of the universe.", "1, 11"],
    ["Rejected by Islam itself", "Mainstream Islam says God never becomes a man and Muhammad was the last prophet.", "45"],
    ["One human family", "God made all peoples from one ancestor (Acts 17:26).", "9, 30"]
  ];
  R["Gnosticism (ancient and revived)"] = [
    ["Two gods can't both be ultimate", "A flawed creator under a higher God isn't the Creator.", "11"],
    ["Creation is good", "Matter isn't a prison; God made it and called it good.", "12"],
    ["Late texts", "Gnostic writings come after the apostolic ones.", "44"]
  ];
  R["Christadelphians"] = [
    ["Jesus existed before creation", "He shared the Father's glory before the world (John 17:5).", "16"],
    ["The Creator is the Son", "All things were made through Him (Colossians 1:16).", "14, 16"],
    ["Love before creation", "God was love before He made anyone.", "13"]
  ];
  R["Unitarian Universalism"] = [
    ["Contradictions can't all be true", "Jesus rose or didn't; both can't be true.", "45"],
    ["Worth needs a foundation", "Human dignity needs more than preference.", "9, 30"],
    ["“No creed” is a creed", "It's a claim about truth that excludes others.", "8"]
  ];
  R["Progressive Christianity"] = [
    ["Denies what the apostles staked their lives on", "The resurrection was preached as a public event.", "17, 43"],
    ["The reader becomes the authority", "Editing Scripture by modern values leaves nothing that can correct us.", "15"],
    ["Late revisions", "Its revisions come 1,900 years after the sources.", "44"]
  ];
  w("Satanism (Church of Satan, Satanic Temple)", [
    ["We're just atheists with a symbol.", "Then every argument for God applies, and you've chosen the Bible's figure of deception as your emblem."],
    ["Religion causes harm; we fight it.", "Where Christians have done harm, they broke Jesus' commands. Jesus commanded love of enemies."]
  ], [["Provocation for attention.", "Stay calm and answer the argument, not the shock."]]);
  w("Nation of Islam", [
    ["Black people are the original people of God.", "All peoples come from one ancestor and bear God's image (Genesis 1:27; Acts 17:26)."],
    ["Christianity was used to enslave us.", "And it was used to free people: abolitionists and the civil rights movement drew on Scripture."]
  ], [["Shifting to injustice when theology is questioned.", "Acknowledge the injustice fully, then return to who God is."]]);
  w("Gnosticism (ancient and revived)", [
    ["The Gospel of Thomas is as old as the Gospels.", "Most scholars date it to the 2nd century; a minority argue some sayings are earlier. It has no narrative of Jesus' death and resurrection."],
    ["Secret knowledge frees the soul.", "Jesus taught openly (John 18:20) and offered salvation to everyone, not an elite."]
  ], [["Appealing to “suppressed” texts.", "Ask for dates and sources. The four Gospels are earlier."]]);
  w("Christadelphians", [
    ["Preexistence is a pagan Greek idea.", "John's Gospel and Paul's letters teach it in Jewish terms (John 1:1; Philippians 2:6)."],
    ["Satan is just our own sin.", "Jesus spoke with Satan in the wilderness and called him a murderer from the beginning (John 8:44)."]
  ], [["Careful Bible study habits.", "Match them: read John 1, 6, 8 and 17 slowly together."]]);
  w("Unitarian Universalism", [
    ["All religions are paths up the same mountain.", "Paths that contradict at the summit can't all arrive there (Axiom 45)."],
    ["We focus on deeds, not creeds.", "Deeds need a reason they're good. That's a belief."]
  ], [["Kindness and openness.", "Be equally kind, and ask what they believe about Jesus' resurrection."]]);
  w("Progressive Christianity", [
    ["The Bible was written by fallible people.", "Jesus treated Scripture as God's word (John 10:35). If He's Lord, His view of Scripture matters."],
    ["We're just following love.", "Love in the Bible is defined by God, including His commands (John 14:15)."]
  ], [["Using Christian words with new meanings.", "Ask directly: did Jesus' body leave the tomb?"]]);

  /* ---------- Stress-tests for the new groups ---------- */
  function step(t, ax, q, ask, x, back) { return { t: t, ax: ax, q: q, ask: ask, x: x, back: back }; }
  Q.stressExtra = (Q.stressExtra || []).concat([
    { id: "orthodoxy", name: "Eastern Orthodoxy", gate: 6, ax: [15, 20, 44, 45],
      intro: "You confess the Trinity, Christ's deity and His resurrection, the faith of the early councils. Christians share all of that. The questions are about authority and the gospel.",
      steps: [
        step("Which Tradition?", [45], ["Follow the ancient Tradition"], "If Tradition is the guide, why do Rome and Constantinople disagree on the Creed and the papacy?",
          "Both claim the one unbroken apostolic Tradition, and each rejects the other's. Something both accept as inspired has to be the test, and that's Scripture.",
          [["Rome left the Church in 1054.", "Rome says the same about you. You need a standard outside both traditions to decide."]]),
        step("Which councils?", [44], ["guided by the ecumenical councils"], "How do you know which councils are ecumenical?",
          "The Council of Hieria (754) called itself ecumenical and condemned icons; Nicaea II (787) reversed it. Reception is only known afterward.",
          [["The Spirit guides the Church to receive the true ones.", "Hieria's bishops believed that too. A test you can apply at the time is Scripture."]]),
        step("Icons", [44], ["Icons go back", "Icons are just pictures"], "Where does Scripture tell God's people to bow before images?",
          "Exodus 20:5 forbids bowing to images. Icon veneration was made binding in 787, after a long dispute inside the church.",
          [["It's respect, not worship.", "Peter and the angel refused bows of respect (Acts 10:26; Revelation 22:9)."]]),
        step("Assurance", [20], ["Salvation needs faith plus works"], "Can I know I'm accepted by God now?",
          "Romans 5:1 and 8:1 say those who believe are justified and not condemned, now.",
          [["Salvation is a journey (theosis).", "Growth is a journey; acceptance is a gift received by faith."]])
      ],
      best: ["“We are the original Church, unchanged since the apostles.”", "Being old isn't the same as being apostolic. The test the apostles gave is the gospel itself (Galatians 1:8–9)."],
      fair: "Many Orthodox believers have suffered for Christ under persecution. Be respectful, concede what's true, and keep Scripture at the center." },

    { id: "oneness", name: "Oneness Pentecostalism", gate: 4, ax: [13, 14, 16],
      intro: "You confess that Jesus is fully God and take holiness seriously. The question is whether God is one person or three.",
      steps: [
        step("The Son speaks to the Father", [14], ["no Trinity. Jesus is the Father"], "If the Son and the Father are one person, who is Jesus talking to?",
          "Jesus prays to the Father and speaks of glory He shared with Him before the world existed (John 17:5).",
          [["He prayed as a man.", "His humanity began at the incarnation; the shared glory was before creation."]]),
        step("Two witnesses", [14], ["no Trinity. Jesus is the Father"], "How can one person be two witnesses?",
          "In John 8:17–18 Jesus counts Himself and the Father as the two witnesses the Law requires.",
          [["It's one God in two roles.", "Then there's one witness, and Jesus' argument fails."]]),
        step("Baptism", [20], ["in the name of Jesus"], "Can obeying Jesus' own words in Matthew 28:19 be wrong?",
          "Jesus commanded baptism in the name of the Father, the Son and the Holy Spirit; the Didache (around AD 100) used the same words.",
          [["Acts always says Jesus' name.", "Acts describes baptism by His authority, with varying wording, never a formula that makes others invalid."]]),
        step("Tongues", [20], ["speak in tongues to prove"], "Do all speak in tongues?",
          "Paul expects the answer no (1 Corinthians 12:30), and believers are sealed with the Spirit when they believe (Ephesians 1:13).",
          [["Acts shows tongues each time.", "In three key moments marking new groups, not as a test for every believer."]])
      ],
      best: ["“The Trinity is three gods.”", "Trinitarians confess one God. The question is whether the Father and Son are distinct persons, and the Gospels show them speaking to each other."],
      fair: "Oneness believers are often zealous and devoted to Jesus. Agree warmly that He is God, then open John 17 together." },

    { id: "hebrewisrael", name: "Hebrew Israelites", gate: 6, ax: [20, 44, 45],
      intro: "You take the Bible and Israel's history seriously, and you name real injustice. The questions are about who God's people are and how anyone is saved.",
      steps: [
        step("The ships", [44], ["Black Americans are the real Israelites"], "Where does Deuteronomy 28:68 say the ships go?",
          "“To Egypt.” Josephus records Jewish captives sent to labor in Egypt after AD 70 (Jewish War 6.418).",
          [["The other curses fit Black history.", "Many peoples have suffered exile and slavery; matching suffering to verses isn't evidence of ancestry."]]),
        step("Edom", [45], ["Edomites"], "What happened to the Edomites?",
          "John Hyrcanus conquered them around 125 BC and they were absorbed into the Jewish people (Josephus, Antiquities 13.257). Herod was one of them.",
          [["Obadiah says Esau will be destroyed.", "It was: Edom vanished as a nation. It doesn't describe anyone living today."]]),
        step("The Law", [20], ["fringes"], "What did the apostles decide about Gentiles and the Law?",
          "Acts 15 decided Gentile believers don't have to keep the Law of Moses to be saved; we're saved by grace (15:11).",
          [["Jesus said not one jot would pass.", "Until all is accomplished; He accomplished it, and His apostles taught accordingly."]])
      ],
      best: ["“Salvation is only for Israel.”", "Isaiah 49:6 makes the Servant a light for the nations, and Revelation 7:9 has every nation before the throne."],
      fair: "Acknowledge the real evils of slavery and racism first. The disagreement is about the text, not about whether injustice happened." },

    { id: "adventism", name: "Seventh-day Adventism", gate: 6, ax: [15, 19, 20],
      intro: "You're Trinitarian, you believe in salvation by grace, and you take Scripture seriously. The questions are about 1844 and Ellen White's authority.",
      steps: [
        step("1844", [19], ["Most Holy Place"], "Where did the investigative judgment come from?",
          "From reinterpreting William Miller's failed prediction that Christ would return on October 22, 1844.",
          [["Daniel 8:14 points to 1844.", "That's Miller's calculation, the one that already failed. Hebrews 9:12 puts Christ in the sanctuary at His ascension."]]),
        step("Ellen White", [15], ["Ellen G. White"], "Is she an authority beside Scripture?",
          "Adventist beliefs say her writings speak with prophetic authority, and studies found she borrowed heavily without credit.",
          [["Prophets can use sources (Luke 1:1–4).", "Luke said so openly and didn't claim visions. Test her by Scripture (Isaiah 8:20)."]]),
        step("The Sabbath", [20], ["Sabbath is Saturday"], "Does the New Testament require Saturday worship?",
          "Paul calls the Sabbath a shadow of Christ (Colossians 2:16–17) and leaves days to conscience (Romans 14:5).",
          [["Sunday will be the mark of the beast.", "Revelation 13 never mentions Sunday."]])
      ],
      best: ["“The Bible is our only creed.”", "Then let 1844 and the Sabbath stand or fall on Scripture alone, without Ellen White's authority."],
      fair: "Adventists are known for their health ministries, schools and kindness. Affirm the shared gospel, then discuss authority." },

    { id: "inc", name: "Iglesia ni Cristo", gate: 4, ax: [14, 16, 18],
      intro: "You take Scripture and church discipline seriously. The questions are who Jesus is and whether the church ever disappeared.",
      steps: [
        step("Who is Jesus?", [16], ["Jesus is not God. He"], "What did Thomas call Jesus?",
          "“My Lord and my God” (John 20:28), and Jesus accepted it. Titus 2:13 and Hebrews 1:8 say the same.",
          [["The Father is the only true God (John 17:3).", "In the same prayer Jesus shares the Father's glory before the world existed (17:5)."]]),
        step("The angel from the east", [18], ["Felix Manalo"], "Is Revelation 7:2 about a man in the Philippines?",
          "It describes an angel sealing God's servants; “the rising of the sun” means the east in general.",
          [["Isaiah 43:5 says from the east.", "Isaiah lists east, west, north and south: all directions."]]),
        step("The church that never failed", [18], ["Felix Manalo"], "Did Jesus' church vanish for 1,800 years?",
          "Jesus promised the gates of hell would not prevail against it (Matthew 16:18) and that He'd be with it always (28:20).",
          [["There was a great apostasy.", "Some fell away; the church didn't disappear, and the faith was delivered once for all (Jude 3)."]])
      ],
      best: ["“Only INC members will be saved.”", "Salvation is in Jesus' name (Acts 4:12) and through faith in Him (John 3:16), not membership in any organization."],
      fair: "INC members are often disciplined and devoted. Read John 1 and John 20 slowly with them." },

    { id: "christsci", name: "Christian Science", gate: 3, ax: [2, 6, 12, 17],
      intro: "You seek healing and trust God's goodness. The questions are whether matter, suffering and Christ's death are real.",
      steps: [
        step("Is matter real?", [2], ["If God is good"], "If only Mind is real, why does the universe have a beginning that science can measure?",
          "Genesis calls the material world created and good, and the universe began (Axiom 2).",
          [["Matter is an error of mortal mind.", "Then whose mind is in error, if God is All and perfect?"]]),
        step("Is suffering real?", [12], ["natural evil"], "Did Jesus treat sickness as an illusion?",
          "He treated it as real and healed it, and He wept at a real death (John 11:35).",
          [["Healing proves the teaching.", "People of every faith report healings; that doesn't make sickness unreal."]]),
        step("Did Jesus really die?", [17], ["how could God die"], "What did His shed blood do?",
          "Scripture says His blood cleanses us from all sin (1 John 1:7), and He rose bodily, with flesh and bones (Luke 24:39).",
          [["The blood was a symbol.", "Hebrews 9:22 says without the shedding of blood there's no forgiveness."]])
      ],
      best: ["“Sin, sickness and death are unreal.”", "Then the cross was unnecessary. The New Testament says Christ really died for real sin and really rose."],
      fair: "Christian Scientists are often gentle and hopeful. Start with Jesus' bodily resurrection, which matters to both of you." },

    { id: "rastafari", name: "Rastafari", gate: 5, ax: [15, 17, 44],
      intro: "You long for justice, dignity and freedom from oppression, and you read the Bible. The question is who the Messiah is.",
      steps: [
        step("Selassie's own faith", [16], ["just a good moral teacher"], "Whom did Haile Selassie worship?",
          "He was a devout Ethiopian Orthodox Christian who worshiped Jesus Christ.",
          [["He didn't need to claim it.", "A Messiah who points away from himself to Christ is telling you who the Messiah is."]]),
        step("Death and resurrection", [17], ["resurrection claims too"], "What happened when each died?",
          "Selassie died in 1975 and his remains were buried in 2000. Jesus' tomb was empty and His followers saw Him alive.",
          [["He disappeared and lives on.", "His remains were found. The test is the same for every messiah: did he rise?"]]),
        step("Africa and the faith", [44], ["white man's religion"], "Is Christianity foreign to Africa?",
          "Christianity reached Ethiopia early: the Ethiopian official (Acts 8) and the kingdom of Aksum, Christian by about AD 330.",
          [["Babylon corrupted it.", "Then go to the earliest sources. They point to Jesus."]])
      ],
      best: ["“Selassie is the Lion of Judah.”", "Revelation's Lion is the Lamb who was slain (5:5–9). That's Jesus."],
      fair: "Honor the longing for justice and dignity; Christ gives both, and Ethiopia's ancient church is part of that story." },

    { id: "prosperity", name: "Word of Faith / Prosperity Gospel", gate: 6, ax: [12, 20, 47],
      intro: "You believe God is good and powerful and wants to bless His people. The question is whether faith is a force that guarantees health and wealth.",
      steps: [
        step("Little gods?", [11], ["little gods"], "Does Psalm 82:6 make believers gods?",
          "Psalm 82 rebukes unjust judges and says they'll die like men (82:7).",
          [["Jesus quoted it (John 10:34).", "To answer a charge of blasphemy, not to make believers divine."]]),
        step("Healing", [12], ["By His stripes"], "Did the apostles always get healed?",
          "Paul left Trophimus sick (2 Timothy 4:20), and God told Paul His grace was sufficient (2 Corinthians 12:9).",
          [["They lacked faith.", "Paul's faith wasn't the problem."]]),
        step("Wealth", [47], ["Pastors get rich"], "Is godliness a means of gain?",
          "Paul warns against exactly that (1 Timothy 6:5–10), and Jesus had nowhere to lay His head (Matthew 8:20).",
          [["3 John 2 says prosper.", "It's a letter greeting, not a promise."]])
      ],
      best: ["“God wants you rich and healthy.”", "God gives good gifts, but the gospel's promise is Christ Himself, and Paul learned contentment in want (Philippians 4:11–13)."],
      fair: "Many in these churches love Jesus sincerely and have been hurt by false promises. Be gentle and point to Christ." }
  ]);
})();
