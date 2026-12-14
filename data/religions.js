/* QuantumTheology · data/religions.js
   "Every Major Religion, Tested": ranked points for each tradition.
   Each point: [strength, title, the point, "their reply and yours"].
   Strength: "strong" (lead with this), "medium" (good support), "contested" (handle with care).
   Rules for adding points: quote their own sources accurately, state their best reply fairly,
   and never mock people. Argue against ideas, not against neighbors. */
(function () {
  "use strict";
  var Q = window.QT = window.QT || {};

  Q.religions = [
    {
      id: "catholic", name: "Roman Catholicism", short: "Catholicism",
      believe: "Salvation comes through Christ, received through the Church's sacraments, with grace and cooperating works increasing justification. The Pope, as Peter's successor, leads the Church, and Scripture and Sacred Tradition, interpreted by the Magisterium, together form the rule of faith.",
      common: "The Trinity, the full deity and humanity of Christ, the virgin birth, the bodily resurrection, and the inspiration of Scripture. Catholics are often the bravest defenders of life and of objective morality. Argue the doctrines, and respect the people.",
      points: [
        ["strong", "Faith alone, or anathema?",
          "The Council of Trent declared: “If anyone says that the ungodly is justified by faith alone… let him be anathema” (Session 6, Canon 9), and taught that good works increase justification (Canon 24). Paul teaches the opposite: God “justifies the ungodly” who “does not work but believes” (Romans 4:5); “by grace you have been saved through faith… not a result of works” (Ephesians 2:8–9); “a person is not justified by works of the law but through faith in Jesus Christ” (Galatians 2:16).",
          "“James 2:24 says we're justified by works and not by faith alone.” James answers a different question: what real faith looks like. He points to Abraham offering Isaac (Genesis 22), decades after God had already counted him righteous for believing (Genesis 15:6). Works show that faith is alive (James 2:18); they don't earn the verdict. Paul and James agree: saving faith is never alone, but it alone receives the gift."],
        ["strong", "A sacrifice that was “once for all”",
          "Hebrews says Christ offered Himself “once for all” (7:27; 10:10), that He doesn't “offer himself repeatedly” (9:25), and that “by a single offering he has perfected for all time those who are being sanctified… there is no longer any offering for sin” (10:14, 18). The Catechism calls the Mass a true sacrifice offered for the sins of the living and the dead (CCC 1367, 1371).",
          "“The Mass doesn't repeat Calvary; it re-presents the one sacrifice.” But Hebrews' whole argument is that a finished sacrifice is not offered again in any form: the old priests stood daily, Christ “sat down” (10:11–12). If the work is finished and “there is no longer any offering for sin,” a continuing propitiatory offering has no place."],
        ["strong", "The Marian dogmas came 1,800+ years late",
          "The Immaculate Conception (1854) and the Assumption (1950) are binding dogmas, yet neither appears in Scripture. Bernard of Clairvaux opposed the feast of the Immaculate Conception (Letter 174), Thomas Aquinas taught Mary was sanctified after conception (Summa III, q. 27, a. 2), and around AD 377 Epiphanius wrote that no one knows how Mary's life ended (Panarion 78.11). The earliest Assumption stories are 5th-century apocryphal “Transitus” texts.",
          "“Kecharitomene (‘full of grace’) shows she was sinless, and Mary is the new Ark.” The same verb root describes all believers in Ephesians 1:6 (“grace he freely bestowed on us”). Typology can illustrate; it can't create a dogma that Catholics must believe to be in full communion. When the Church's greatest saints denied it, it wasn't “always believed.”"],
        ["strong", "Rome's earliest history doesn't show a pope",
          "Matthew 16 never mentions successors or Rome. Peter calls himself a “fellow elder” (1 Peter 5:1). Paul publicly corrected Peter (Galatians 2:11), and James gave the ruling at the Jerusalem council (Acts 15:13–21). Even Catholic historian Eamon Duffy writes that Rome seems to have been led by a group of elders, with no single ruling bishop, for decades after the apostles.",
          "“In Aramaic, Peter and ‘rock’ are the same word (kepha), and Isaiah 22 gives the keys an office with successors.” Grant that Peter is the rock: the text still says nothing about Roman bishops inheriting a universal, infallible office. The Eastern churches, just as ancient, never accepted Rome's jurisdiction. That's the real question."],
        ["medium", "An infallible office that taught heresy",
          "Pope Honorius I endorsed the Monothelite heresy in official letters, and the Third Council of Constantinople (681) condemned him by name, confirmed by Pope Leo II. Papal infallibility was only defined in 1870 (Vatican I).",
          "“Honorius never spoke ex cathedra.” Then the definition of infallibility is narrow enough that almost nothing qualifies: Catholic theologians disagree on how many statements have ever met it. An authority whose protected statements can't be clearly identified can't settle disputes the way it claims to."],
        ["medium", "Purgatory and indulgences",
          "The Catechism still teaches purgatory (CCC 1030–1032) and indulgences that remit temporal punishment (CCC 1471), granted most recently for the 2025 Jubilee. Scripture says “there is therefore now no condemnation for those who are in Christ Jesus” (Romans 8:1), the thief went to paradise “today” (Luke 23:43), and to be away from the body is to be “at home with the Lord” (2 Corinthians 5:8).",
          "“2 Maccabees 12 shows prayer for the dead, and 1 Corinthians 3:15 describes being saved ‘through fire.’” 1 Corinthians 3 is about testing teachers' work, not purging the believer's sins. And in 2 Maccabees 12:40 the dead soldiers wore idol amulets: idolatry is a mortal sin, which by Catholic teaching means hell, not purgatory. The proof text proves too much."],
        ["medium", "Praying to the dead",
          "Scripture names “one mediator between God and men, the man Christ Jesus” (1 Timothy 2:5), invites us to come boldly to God's throne ourselves (Hebrews 4:16), and forbids consulting the dead (Deuteronomy 18:10–11). There isn't a single prayer to a departed saint anywhere in the Bible.",
          "“It's like asking a friend to pray for you; God is God of the living (Mark 12:27).” Asking a living friend is commanded and needs no special power. Asking Mary assumes she hears millions of silent prayers in every language at once, an ability Scripture gives only to God (1 Kings 8:39). Why go through anyone when Jesus says “come to me” (Matthew 11:28)?"],
        ["medium", "Tradition that grows",
          "Jesus rebuked leaders who made void the word of God by their tradition (Mark 7:8–13), and the Bereans were praised for testing even Paul by Scripture (Acts 17:11). Scripture alone is called God-breathed and able to equip completely (2 Timothy 3:16–17).",
          "“Paul says hold to the traditions, by word or by letter (2 Thessalonians 2:15), and the Church gave you the Bible.” Paul's spoken teaching was the same gospel he wrote down; no one can name a single apostolic oral teaching that isn't in Scripture. And Israel didn't create the Old Testament; it received it (Romans 3:2). The church recognized the books God had already given."],
        ["contested", "The extra books",
          "Trent made Tobit, Judith, 1–2 Maccabees and others binding Scripture in 1546. The Jews who received the Old Testament never counted them (Romans 3:2), Jesus and the apostles never quote them as Scripture, Jerome distinguished them from the canon, and 2 Maccabees' author apologizes in case his work is “poorly done” (15:38).",
          "“They were in the Septuagint, Councils at Hippo and Carthage listed them, and Florence (1442) did too.” They were valued and read, but not universally counted as Scripture: Jerome, Athanasius and Cardinal Cajetan (Luther's own opponent) all set them apart. Handle this one calmly; it's a real historical debate."]
      ]
    },
    {
      id: "orthodox", name: "Eastern Orthodoxy", short: "Orthodoxy",
      believe: "The one Church of the seven ecumenical councils, preserving apostolic Tradition, the sacraments and the veneration of icons. Salvation is theosis: being united with God's life over a lifetime of grace and participation.",
      common: "The Nicene Creed, the Trinity, the full deity and humanity of Christ, His bodily resurrection, and deep reverence for Scripture and worship. Orthodox Christians have kept the faith through centuries of persecution.",
      points: [
        ["strong", "Icons and the second commandment",
          "The Second Council of Nicaea (787) required the veneration of icons and anathematized those who refuse. God's law says, “You shall not make for yourself a carved image… You shall not bow down to them” (Exodus 20:4–5), and no apostle or early Christian writing in the first centuries commands bowing to images.",
          "“We venerate (proskynesis), we don't worship (latreia), and the Incarnation made God visible (John of Damascus).” The commandment forbids bowing to images, not only worshiping them. Israel's golden calf was meant to represent the LORD (Exodus 32:4–5), and it was still idolatry. Christ's coming makes God known through Him, not through paint."],
        ["medium", "Tradition as a second authority",
          "Orthodoxy treats Holy Tradition, including councils and liturgy, as the setting in which Scripture must be read. But the councils themselves appealed to Scripture as the final word, and Jesus measured all tradition by God's written word (Mark 7:13).",
          "“Scripture is part of Tradition, not above it.” Then who corrects Tradition when it drifts? The church has needed reform before (Revelation 2–3). Only a fixed, God-breathed standard can do that (2 Timothy 3:16)."],
        ["medium", "Praying to saints and to Mary",
          "Liturgies address Mary as “Most Holy Theotokos, save us.” Scripture gives that title and role to God alone: “there is salvation in no one else” (Acts 4:12).",
          "“‘Save us’ means intercede for us.” Then say that, because the words matter. The pattern of Scripture is prayer to God through Christ, never to departed believers (see the Catholic point on praying to the dead)."],
        ["contested", "One true Church, many disputes",
          "Orthodoxy claims to be the one undivided Church, yet its own patriarchates are in open schism (Moscow broke communion with Constantinople in 2018 over Ukraine). If unity under one visible structure proves the true Church, this fails the test it sets.",
          "“Administrative disputes don't change shared faith.” Agreed, and that's the Protestant point: unity is in the gospel, not in one visible structure. Use this gently; every church has divisions."]
      ]
    },
    {
      id: "lds", name: "Latter-day Saints (Mormonism)", short: "Latter-day Saints",
      believe: "After a Great Apostasy, God restored the true church through Joseph Smith, who translated the Book of Mormon from golden plates. God the Father has a body of flesh and bones, and faithful humans can progress toward exaltation, becoming like God.",
      common: "Strong families, moral seriousness, service, and love for Jesus by name. Many Latter-day Saints are kind, sincere people who know their Bibles well. Ask questions with respect, and listen.",
      points: [
        ["strong", "The Book of Mormon has no archaeology",
          "It describes millions of people, great cities, wars, coins, horses, chariots, steel and wheat in the ancient Americas. No Nephite city, coin, inscription or battlefield has ever been found, while the Bible's places (Jerusalem, Pool of Siloam, Pilate, Caiaphas) keep turning up. The church's own 2014 essay “Book of Mormon and DNA Studies” grants that Native Americans' ancestry is mainly East Asian.",
          "“Absence of evidence isn't evidence of absence, and the events may have covered a small area.” When a book describes whole civilizations, absence of every trace is evidence. The “small area” theory is a retreat from what Joseph Smith and church leaders taught for 150 years."],
        ["strong", "The Book of Abraham papyri were found",
          "Joseph Smith said he translated the Book of Abraham from Egyptian papyri. Fragments were rediscovered in 1967, and Egyptologists, including Latter-day Saint scholars, identify them as an ordinary funerary text (the Breathing Permit of Hor) from the last centuries BC. The church's 2014 essay admits the characters don't mention Abraham.",
          "“The papyri may have been a catalyst for revelation, not a literal source.” Then Joseph Smith was wrong about what he was doing, since he said it was a translation. This is a direct, checkable test of his gift, and it failed."],
        ["strong", "A God who was once a man",
          "Joseph Smith taught that “God himself was once as we are now” (King Follett discourse, 1844), and Lorenzo Snow summed up: “As man now is, God once was.” The Bible says God is “from everlasting to everlasting” (Psalm 90:2), “not a man” (Numbers 23:19), and “before me no god was formed, nor shall there be any after me” (Isaiah 43:10).",
          "“The church today says little about that teaching (Gospel Topics: ‘Becoming Like God’).” It was taught by two church presidents and never repudiated. And either God has always been God (Axiom 11) or there's an infinite chain of gods with no first cause (Axiom 2)."],
        ["medium", "Revelations that reversed",
          "Plural marriage was declared an everlasting covenant (Doctrine and Covenants 132), then ended in 1890 under federal pressure. The priesthood ban on Black members was taught as God's will, then lifted in 1978, and the church's essay “Race and the Priesthood” now disavows the old explanations. God's word doesn't change with politics (Isaiah 40:8).",
          "“Revelation is ongoing; God gives what people are ready for.” Then earlier prophets taught as eternal truth what the church now calls wrong. That's the very test of a prophet (Deuteronomy 18:22)."],
        ["medium", "Several versions of the First Vision",
          "The church's foundational event exists in several accounts written years apart. The earliest in Joseph's own hand (1832) describes the Lord appearing; the official 1838 version has two personages, the Father and the Son. The church's essay acknowledges the differences.",
          "“Different accounts emphasize different details, like the Gospels.” The Gospels agree on who was present at the empty tomb's core events. Whether God the Father appeared in bodily form is the doctrine the vision is used to prove."],
        ["medium", "The “most correct book” was corrected",
          "Joseph Smith called the Book of Mormon “the most correct of any book on earth,” yet thousands of changes were made, including doctrinal ones: 1 Nephi 11:18 originally called Mary “the mother of God” and was changed in 1837 to “the mother of the Son of God.”",
          "“Most changes are spelling and grammar.” Most are, but the ones about who Jesus is aren't. If it was translated word for word by the gift of God, why did its theology need editing?"],
        ["medium", "The Great Apostasy contradicts Jesus",
          "The church's claim depends on the true church disappearing after the apostles. Jesus promised “the gates of hell shall not prevail against it” (Matthew 16:18) and to be with His disciples “always, to the end of the age” (Matthew 28:20). And early Christian writings show continuous belief in one eternal God.",
          "“Amos 8:11 and 2 Thessalonians 2:3 predicted an apostasy.” They describe falling away by some, not the disappearance of the whole church for 1,700 years, which would make Jesus' promise fail."]
      ]
    },
    {
      id: "jw", name: "Jehovah's Witnesses", short: "Jehovah's Witnesses",
      believe: "Jehovah alone is God. Jesus is His first creation, identified with Michael the archangel, and the holy spirit is God's active force. The Governing Body in Warwick, New York is God's channel for understanding the Bible.",
      common: "Respect for the Bible, moral seriousness, courage in sharing beliefs, and refusing to give ultimate loyalty to the state. Witnesses are often the best-prepared people at your door. Be ready, patient and kind.",
      points: [
        ["strong", "Predictions that failed",
          "The Watch Tower pointed to 1914 for the end of the present world system, taught that “millions now living will never die” and that Abraham, Isaac and Jacob would return in 1925 (a house, Beth Sarim, was later built in San Diego for their return), and published strong hints about 1975. None came true. Deuteronomy 18:22: if the prophet's word does not come to pass, “the LORD has not spoken.”",
          "“They're imperfect men, and the light gets brighter (Proverbs 4:18).” Proverbs 4:18 describes a righteous life, not changing dates. An organization that claims to be God's only channel can't also be excused as merely mistaken when its predictions fail."],
        ["strong", "The Holy Spirit is a person",
          "Lying to the Holy Spirit is lying to God (Acts 5:3–4). The Spirit speaks and gives commands (Acts 13:2), can be grieved (Ephesians 4:30), teaches (John 14:26), and has a will (1 Corinthians 12:11). A force can't be lied to, grieved, or speak.",
          "“The Bible also personifies wisdom and sin.” Personification is a figure of speech in poetry. Acts 13:2 is narrative: “The Holy Spirit said, ‘Set apart for me Barnabas and Saul.’” A force doesn't say “me.”"],
        ["strong", "Jesus is not an angel",
          "Hebrews 1 sets the Son against all angels: “To which of the angels did God ever say, ‘You are my Son’?” (1:5), and God commands “let all God's angels worship him” (1:6). Angels refuse worship (Revelation 22:8–9); Jesus accepts it (Matthew 14:33; John 20:28).",
          "“Michael means ‘who is like God,’ and 1 Thessalonians 4:16 says Jesus comes with an archangel's voice.” Coming “with the voice of an archangel” no more makes Jesus an archangel than coming “with the trumpet of God” makes Him a trumpet."],
        ["strong", "The New World Translation's changes",
          "The NWT renders John 1:1 “the Word was a god” and adds the word “other” to Colossians 1:16–17 and 1:20 (“all other things”), though it isn't in the Greek. Without it, Jesus created “all things,” so He can't be a created thing.",
          "“The translation reflects the meaning.” It reflects the doctrine. Almost all Greek scholars reject “a god” in John 1:1, and the NWT doesn't apply its own rule to verses like John 1:6 and 1:18."],
        ["medium", "Two classes of salvation",
          "Witnesses teach that only 144,000 go to heaven and the “great crowd” lives on earth. But Revelation 7:9 places the great multitude “standing before the throne,” and 19:1 puts it “in heaven.” The New Testament offers every believer the same hope (Ephesians 4:4).",
          "“‘Before the throne’ can mean in God's view.” Revelation 19:1 says plainly that the voice of the great multitude is “in heaven.”"],
        ["contested", "The blood transfusion ban",
          "Acts 15:29 tells Gentile believers to abstain from eating blood, a table-fellowship command. A transfusion isn't eating, and Jesus taught that saving life is lawful even on the Sabbath (Mark 3:4). People have died because of this rule.",
          "“Abstain means abstain in any form.” Then Witnesses should refuse blood fractions too, but the organization now allows many of them. Raise this with compassion; families have suffered real loss."]
      ]
    },
    {
      id: "judaism", name: "Judaism", short: "Judaism",
      believe: "One God made a covenant with Israel and gave the Torah, written and oral. The Messiah is a human king yet to come who will rebuild the Temple, gather Israel and bring world peace. Righteousness comes through faithfulness to the covenant, repentance and good deeds.",
      common: "Everything. Jesus, Mary and every apostle were Jews, the Scriptures came through Israel (Romans 9:4–5), and Christians worship the God of Abraham, Isaac and Jacob. Never blame Jewish people for Jesus' death. He laid down His life (John 10:18), and the sins of all of us put Him there.",
      points: [
        ["strong", "The Messiah's deadline in Daniel 9",
          "Daniel 9:26 says an “anointed one” will be “cut off” and afterward “the people of the prince who is to come shall destroy the city and the sanctuary.” The Second Temple fell in AD 70. On this reading, the Messiah had to come and die before then.",
          "“Daniel's ‘anointed one’ is a priest or king of that era, not the Messiah.” The prophecy concerns the end of sin and the anointing of a most holy one (9:24), which no ancient priest fulfilled. Present it carefully: the dating of the 70 weeks is debated."],
        ["strong", "A rabbi who accepted the resurrection",
          "Orthodox Jewish scholar Pinchas Lapide concluded in <i>The Resurrection of Jesus: A Jewish Perspective</i> (1983) that the resurrection was a historical event, though he didn't accept Jesus as Messiah. The evidence (Axioms 17, 42) is strong enough that a serious Jewish scholar granted it.",
          "“Lapide still didn't believe Jesus was the Messiah.” Exactly the point to press gently: if God raised Him, what did God mean by it? Jesus' claims (Mark 14:61–64) were the reason He was condemned."],
        ["medium", "Who is the servant of Isaiah 53?",
          "The servant is innocent (“he had done no violence,” 53:9), suffers silently (53:7), and is struck “for the transgression of my people” (53:8), that is, for Israel. Elsewhere Isaiah calls Israel “a people laden with iniquity” (1:4). Ancient Jewish sources like Targum Jonathan read the passage messianically.",
          "“The servant is Israel, as Isaiah 49:3 says.” In 49:5–6 the servant restores Israel, so he's distinct from the nation. The Israel reading is old (Origen knew it), but so is the messianic one."],
        ["medium", "Atonement without a Temple",
          "Leviticus 17:11 says “it is the blood that makes atonement.” The Temple has been gone for nearly 2,000 years, and with it the Day of Atonement sacrifice the Torah commands (Leviticus 16).",
          "“Prayer and repentance now take the place of sacrifice (Hosea 14:2).” Repentance was always required alongside sacrifice, not instead of it. Christians say God provided the final sacrifice just before the Temple fell (Hebrews 9:11–12)."],
        ["contested", "The pierced one of Zechariah 12:10",
          "God says: “They will look on me, on him whom they have pierced, and they shall mourn for him.” The speaker is God, yet the one pierced is mourned as a person, which fits God taking on flesh.",
          "“The Hebrew can be read ‘they will look to me concerning him whom they pierced.’” That's a fair reading, so use this as support, not as your lead."]
      ]
    },
    {
      id: "hinduism", name: "Hinduism", short: "Hinduism",
      believe: "A family of traditions rather than one creed. Common threads include Brahman as ultimate reality, karma, rebirth (samsara) and liberation (moksha). Schools disagree on whether the self is identical to Brahman (Advaita) or distinct from God (Dvaita, Vishishtadvaita).",
      common: "A deep sense that the material world isn't all there is, devotion to God (bhakti), serious moral discipline, and hospitality. Ask which tradition your friend follows before you argue.",
      points: [
        ["strong", "Who is deluded, if all is Brahman?",
          "Advaita says the world of many things is maya, an illusion over the one reality, Brahman. But if Brahman alone exists and is pure consciousness, who is deceived? Brahman can't be ignorant, and nothing else exists to be ignorant. The great Hindu teacher Ramanuja pressed exactly this objection against Advaita.",
          "“Maya is indescribable, neither real nor unreal.” Calling the problem indescribable is not solving it. Ramanuja's own answer was that God and souls are really distinct, which is much closer to the Bible."],
        ["strong", "Karma and rebirth have no beginning",
          "Every birth is caused by the karma of a previous life, so samsara has no first life: an actual infinite chain of past lives. That runs into the problem of an infinite past (Axiom 2), and it never explains why the whole cycle exists at all (Axiom 1).",
          "“Samsara is beginningless (anadi); that's the teaching.” A beginningless chain doesn't explain itself, however long it is. Every link still depends on the one before."],
        ["medium", "Who keeps the moral ledger?",
          "Karma is described as a moral law that rewards and punishes perfectly across lifetimes. Laws describe; they don't judge. A perfect moral accounting needs a mind that knows every motive, which points to a personal God (Axiom 9).",
          "“Ishvara (God) administers karma in theistic schools.” Then you agree a personal God is needed. The next question is whether that God forgives, or only keeps accounts."],
        ["medium", "Suffering as deserved",
          "Strict karma implies that a child born into suffering earned it in a past life, which critics, including some Hindu reformers, say blames victims. The gospel says suffering isn't always punishment (John 9:2–3), and God Himself suffers with and for us.",
          "“Karma isn't punishment, just cause and effect.” For the person suffering, cause and effect with no grace is still a verdict they can't appeal."],
        ["medium", "Avatars without history",
          "Krishna's and Rama's stories come from epics and Puranas composed over centuries, with no datable eyewitness sources. Jesus' life is anchored in datable history: Pilate, Caiaphas, Tacitus, Josephus, and letters written within decades (Axiom 41).",
          "“Spiritual truth doesn't need historical proof.” Then the claims can't be checked. Christianity stakes itself on an event anyone can investigate (1 Corinthians 15:14)."],
        ["contested", "Contradictory schools",
          "Advaita says the self is Brahman; Dvaita says the self is eternally distinct from God. Both can't be true (law of non-contradiction).",
          "“All paths lead to the same truth.” Paths that contradict on what's at the end can't all arrive there. Be gentle here: many Hindus hold this view sincerely."]
      ]
    },
    {
      id: "buddhism", name: "Buddhism", short: "Buddhism",
      believe: "Life is marked by suffering (dukkha), caused by craving. Ending craving ends suffering (nirvana), through the Eightfold Path. There is no permanent self (anatta), and most schools see no Creator God.",
      common: "Honesty about suffering, compassion, self-control and mindfulness. Buddhists often live their ethics with real discipline. Start from the problem you agree on: something is wrong with us.",
      points: [
        ["strong", "No self, yet rebirth?",
          "Buddhism teaches there's no permanent self, yet that karma carries over into rebirth and someone can reach nirvana. If no self continues, who is reborn, who reaps the karma, and who is liberated?",
          "“It's like a flame passed from candle to candle (Milindapanha), a continuous causal stream.” Then the one who suffers the consequences isn't the one who acted. Why should I care what happens to the next flame? Moral responsibility needs a continuing person."],
        ["strong", "Silence on the biggest question",
          "The Buddha set aside questions about the origin and eternity of the universe as unanswerable (the avyakata). But whether anything exists necessarily (Axiom 1) and whether the universe began (Axiom 2) decide whether there's a Creator to answer to.",
          "“Those questions don't help end suffering.” If there's a Creator who made us and offers forgiveness, it's the most helpful answer there is."],
        ["medium", "Karma without a judge",
          "Buddhist karma works with moral precision across lifetimes with no mind behind it. An impersonal process can't weigh intentions; only a person can (Axiom 9).",
          "“Karma is natural law, like gravity.” Gravity doesn't care about motives. Karma, as taught, does. Moral law without a moral mind is unexplained."],
        ["medium", "The sources are late",
          "The Pali Canon was passed on orally and first written down in Sri Lanka around the 1st century BC, roughly three to four centuries after the Buddha. Paul's letters were written about 20–25 years after Jesus, with a creed from within a few years (Axiom 43).",
          "“Oral tradition was carefully memorized.” Granted, but three or four centuries is a long time for teaching and legend to grow. The New Testament is much closer to the events."],
        ["medium", "No one to forgive",
          "Buddhism offers a path of self-effort to escape suffering, but no forgiveness, because there's no one to forgive. Christianity offers grace from a personal God who carries the cost Himself (Axiom 20).",
          "“Pure Land Buddhism teaches reliance on Amida Buddha's grace.” True, and it shows the human longing for grace from outside ourselves. Jesus is a historical person who actually died and rose; Amida is a figure of devotion."]
      ]
    },
    {
      id: "sikhism", name: "Sikhism", short: "Sikhism",
      believe: "One formless, eternal Creator (Waheguru), revealed through ten Gurus beginning with Guru Nanak (1469–1539) and the scripture Guru Granth Sahib. God never takes human form. Liberation comes through God's grace (nadar), remembering His Name, honest work and service.",
      common: "One Creator God, the equality of all people, honest work, generosity and courage. Sikh hospitality (langar) is a model for any church. Talk about grace: Sikhs believe in it too.",
      points: [
        ["strong", "God can't become a man, yet He did",
          "Sikh teaching holds that God is ajuni, never born. But the best historical evidence (Axioms 17, 42, 43) shows that Jesus claimed divine authority and was raised from the dead. A teaching from nearly 1,500 years later can't overrule first-century evidence.",
          "“God is beyond form; incarnation would limit Him.” Becoming man doesn't shrink God, any more than an author writing himself into the story stops being the author (John 1:14)."],
        ["medium", "Grace and karma together",
          "Sikhism teaches both karma and grace (nadar). If God forgives by grace, what happens to justice: are wrongs simply dismissed? The cross shows how God can be both just and the one who justifies (Romans 3:26).",
          "“God's grace is beyond our understanding.” The gospel explains it: the debt is paid, not ignored."],
        ["medium", "Rebirth's infinite past",
          "Sikhism accepts the cycle of rebirth. Like Hinduism and Buddhism, it faces the problem of a beginningless chain of lives (Axiom 2).",
          "“God created the cycle.” Then the cycle had a beginning, so ask when, and what each soul was before its first life."]
      ]
    },
    {
      id: "bahai", name: "Bahá'í Faith", short: "Bahá'í",
      believe: "One God has sent a series of Manifestations, including Abraham, Moses, Buddha, Jesus, Muhammad, the Báb and Bahá'u'lláh (1817–1892), each bringing teaching for their age. All religions are one in origin and purpose.",
      common: "Belief in one God, the unity and equality of all people, education, and peace. Bahá'ís are often gentle, thoughtful conversation partners.",
      points: [
        ["strong", "The Manifestations contradict each other",
          "If Jesus and Muhammad were both Manifestations of God, they can't contradict on facts. But the Gospels say Jesus died and rose; the Qur'an says He wasn't crucified (4:157). The Qur'an calls Muhammad the “seal of the prophets” (33:40), and Bahá'u'lláh came after him.",
          "“The messages are spiritually one; the differences are about the age.” Whether Jesus died on a cross isn't a teaching adapted to an age. It's a historical fact, and only one side can be right."],
        ["strong", "The resurrection reinterpreted",
          "Bahá'í teaching (‘Abdu'l-Bahá) reads Christ's resurrection as spiritual, not bodily. The earliest sources say the tomb was empty and the risen Jesus ate and was touched (Luke 24:39–43; 1 Corinthians 15:3–8).",
          "“The disciples experienced Christ's spirit living on.” A spiritual experience wouldn't explain the empty tomb, or why Paul insists on a body that was raised (1 Corinthians 15:42–44)."],
        ["medium", "All religions are one?",
          "Hinduism's many gods or impersonal Brahman, Buddhism's no-Creator, Islam's single-person God and Christianity's Trinity can't all be the same truth (Axiom 45).",
          "“Each is a partial view of the same reality.” Then Bahá'u'lláh's view is just one more partial view. If his is the corrective, it isn't one with the others after all."],
        ["contested", "Who decides the next Manifestation?",
          "Bahá'u'lláh taught no new Manifestation would come for at least 1,000 years. Jesus said He was the final word: “He who has seen me has seen the Father” (John 14:9), and warned against later figures claiming to be Him (Matthew 24:23–26).",
          "“Every Manifestation is ‘the return’ of the earlier ones.” Jesus said He would return personally and visibly (Acts 1:11), not through someone else."]
      ]
    },
    {
      id: "newage", name: "New Age & Pantheism", short: "New Age",
      believe: "God is everything, or an impersonal energy within everything. You are divine, consciousness creates reality, and spiritual growth comes through awareness, energy work, manifestation and many teachers.",
      common: "A hunger for meaning beyond materialism, respect for nature, and a sense that consciousness matters. Those are good instincts, so point them toward the Creator they come from.",
      points: [
        ["strong", "If all is God, evil is God",
          "If everything is divine, then cruelty, disease and abuse are divine too. Pantheism can't call anything truly evil (Axiom 49).",
          "“Evil is an illusion or a lack of awareness.” Tell that to a victim. Our deepest moral certainty is that some things are really wrong, and a God who is everything can't stand against anything."],
        ["strong", "“You create your reality”",
          "If thoughts create reality, then children with cancer and victims of genocide created theirs. That's both false and cruel. Reality pushes back regardless of what we believe.",
          "“It's about your mindset, not literally everything.” Then it's ordinary advice about attitude, not a spiritual law."],
        ["medium", "An impersonal God can't love",
          "Energy or a universal consciousness can't know you, love you or forgive you. Love needs a person, and the Bible's God is personal and eternally loving (Axiom 13).",
          "“The universe loves you.” Then the universe is a person. You're one step from theism."],
        ["medium", "Custom spirituality isn't evidence",
          "Choosing beliefs because they feel right is a preference, not truth. The universe's beginning, its fine-tuning and the resurrection are claims you can check (Axioms 2, 3, 17).",
          "“My truth works for me.” Truth isn't ‘yours’ or ‘mine’; it's what's real. A belief can feel good and still be false."]
      ]
    },
    {
      id: "scientology", name: "Scientology", short: "Scientology",
      believe: "Founded by L. Ron Hubbard in the 1950s. People are immortal spiritual beings (thetans) who have forgotten their nature. Auditing removes past traumas (engrams), and higher levels (Operating Thetan) reveal confidential teaching.",
      common: "A desire to be free from the past and to improve. Many members join because they're hurting. Show the free grace they haven't found.",
      points: [
        ["strong", "Pay to learn the truth",
          "Advancing through the levels costs large sums, and the core teachings of the upper levels are kept secret until you get there. Jesus taught openly (John 18:20), and the gospel is free: “you received without paying; give without pay” (Matthew 10:8).",
          "“Courses cost money like any education.” Salvation can't be a product. If the truth about your soul is behind a paywall, it isn't good news for the poor (Luke 4:18)."],
        ["strong", "Claims without evidence",
          "Dianetics claimed auditing could cure physical and mental illness. Those claims were never shown to work under controlled testing, and parts of Hubbard's official biography, such as his war record, are contradicted by public records.",
          "“Members experience real results.” Feeling better after counseling is common in any setting. That doesn't confirm thetans, engrams or past lives billions of years ago."],
        ["medium", "Saved by your own effort",
          "Scientology's path is self-improvement through auditing and training. Scripture says we can't fix ourselves: we need rescue (Ephesians 2:8–9; Axiom 20).",
          "“We help people help themselves.” The deepest problem isn't trauma we can clear, but guilt before a holy God, which only forgiveness removes."]
      ]
    },
    {
      id: "deism", name: "Deism", short: "Deism",
      believe: "A Creator made the universe and its laws, then stepped back. Reason, not revelation, is how we know Him. Miracles and divine intervention don't happen.",
      common: "Deists accept that the universe needs a Creator (Axioms 1–3) and that reason matters. That's most of the way there.",
      points: [
        ["strong", "A God who creates can act",
          "If God created the universe from nothing (the biggest miracle there is), raising a man from the dead is a small thing. Ruling out miracles after granting creation is inconsistent.",
          "“God doesn't interfere with His perfect laws.” Laws describe how nature normally runs. They don't stop the Lawgiver from acting, any more than a novel's rules stop its author."],
        ["strong", "The resurrection evidence",
          "Deism rejects revelation without examining it. The historical case for Jesus' resurrection (Axioms 17, 18, 42, 43) is the test of whether God has spoken.",
          "“Miracles are always the least likely explanation (Hume).” That assumes there's no God who could act, which a deist already denies. Judge the evidence on its merits."],
        ["medium", "Why make persons and stay silent?",
          "A Creator who made personal beings with moral awareness and a longing for meaning, then never communicated, would be stranger than one who spoke. Personal creators communicate.",
          "“Nature is His communication.” Nature tells us God exists (Romans 1:20). It can't tell us whether He forgives."]
      ]
    },
    {
      id: "hebrew", name: "Hebrew Israelites", short: "Hebrew Israelites",
      believe: "A varied movement, not one church, holding that Black Americans (and in many camps, Hispanic and Native American peoples) are the biblical twelve tribes of Israel, scattered by the slave trade as punishment (Deuteronomy 28). Many “One West” camps, such as Israel United in Christ, teach that salvation is for Israel, that the law must be kept, and that Jesus was a Black Israelite. Many deny the Trinity. Beliefs differ a lot from camp to camp, so ask before you assume.",
      common: "The Bible's authority, the Old Testament's importance, a high view of God's law, and the truth that Africans are part of the biblical story: Cush, the Ethiopian official (Acts 8), and “Simeon who was called Niger” in the church at Antioch (Acts 13:1). Many are drawn by real anger at real injustice; take that seriously.",
      points: [
        ["strong", "Salvation is for every nation",
          "God promised Abraham that “in you all the families of the earth shall be blessed” (Genesis 12:3). The Servant is “a light for the nations, that my salvation may reach to the end of the earth” (Isaiah 49:6). Jesus sent His disciples to “all nations” (Matthew 28:19), Peter learned that “God shows no partiality, but in every nation anyone who fears him… is acceptable” (Acts 10:34–35), and heaven holds people “from every nation, from all tribes and peoples and languages” (Revelation 7:9).",
          "“‘All nations’ means the twelve tribes scattered among the nations.” Acts 10 is about Cornelius, an Italian centurion, a Gentile: the whole chapter's point is that God accepts non-Israelites. Galatians 3:28–29 says anyone in Christ is Abraham's offspring, whatever their ancestry."],
        ["strong", "Deuteronomy 28:68 says Egypt, not America",
          "The verse says the LORD will bring Israel “back in ships to Egypt,” where they'll offer themselves as slaves “but there will be no buyer.” The Atlantic slave trade went to the Americas, and enslaved Africans were bought, by the millions. After Jerusalem fell in AD 70, Josephus records captives sent to labor in Egypt (Jewish War 6.418).",
          "“Egypt is a symbol for bondage, and the curses fit Black history.” The curses of Deuteronomy 28 describe what happens to a covenant people who break the covenant; sadly, much of it fits many peoples' suffering. Fitting a pattern isn't proof of ancestry, and the text names a place."],
        ["strong", "Ancestry doesn't save anyone",
          "John the Baptist warned Israelites who leaned on their lineage: “do not presume to say to yourselves, ‘We have Abraham as our father,’ for I tell you, God is able from these stones to raise up children for Abraham” (Matthew 3:9). Paul says “not all who are descended from Israel belong to Israel” (Romans 9:6). Whoever is right about ancestry, salvation is by faith in Christ (John 3:16; Ephesians 2:8–9).",
          "“We're not saved by race but by keeping the law as Israel.” Then the law condemns everyone, because no one keeps it (Galatians 3:10–11; Romans 3:20). Christ is the only way for any tribe (John 14:6)."],
        ["medium", "Revelation 1:14–15 is about glory, not race",
          "John sees the risen Christ with hair “white like wool, as white as snow” and feet “like burnished bronze, refined in a furnace” (Revelation 1:14–15). Wool and snow describe color (white), and the bronze is glowing from a furnace, like Daniel's vision of a heavenly figure (Daniel 10:6). The vision shows majesty, not ethnicity.",
          "“Wool means kinky hair, and bronze means dark skin.” Then the same verse makes His hair white. As a first-century Judean, Jesus likely had the olive-to-brown complexion common in the region, but the New Testament never describes His appearance, because it never mattered to the gospel."],
        ["medium", "Edom isn't Europe",
          "Many camps teach that white people are Esau or Edom. But Edom was south of the Dead Sea, and the Edomites (Idumeans) were absorbed into the Jewish people after John Hyrcanus conquered them around 125 BC (Josephus, Antiquities 13.257–258). King Herod was an Idumean. There's no historical link between Edom and Europe.",
          "“The Bible's prophecies against Edom are about Rome and Europe.” Later Jewish writers did use Edom as a code word for Rome, centuries after the Bible. A symbol in later commentary isn't the Bible's own identification."],
        ["contested", "Who is Jesus?",
          "Some camps deny that Jesus is God or teach that He's only Israel's Messiah. Scripture calls Him God (John 1:1; 20:28; Titus 2:13) and the Savior of the world (1 John 4:14). Camps differ widely here, so ask what they believe first."
          , "“Jesus is the Son of God, not God.” Jesus claimed what only God can claim (Mark 2:5–7; John 8:58), and the Jews of His day understood it that way (John 5:18; 10:33). Ask them what they make of those verses."]
      ]
    },
    {
      id: "oneness", name: "Oneness Pentecostalism", short: "Oneness Pentecostal",
      believe: "God is one Person, not three: the Father, Son and Holy Spirit are titles or manifestations of the one God, who is Jesus. The largest group, the United Pentecostal Church International (UPCI), teaches that the new birth is repentance, water baptism “in the name of Jesus” (Acts 2:38), and receiving the Holy Spirit with the initial sign of speaking in tongues.",
      common: "Jesus is fully God (many Christians are less clear on this than Oneness believers are). Scripture is God's inspired word, Jesus rose bodily, holiness matters, and prayer is serious. Their zeal is often admirable.",
      points: [
        ["strong", "The Son speaks to the Father",
          "At Jesus' baptism, the Son comes up from the water, the Spirit descends like a dove, and the Father speaks from heaven: “This is my beloved Son” (Matthew 3:16–17). Jesus prays to the Father for “the glory that I had with you before the world existed” (John 17:5). “With you” before creation means two Persons in a relationship, before the incarnation.",
          "“That's the human nature praying to the divine nature.” But John 17:5 is about glory the Son had before the world existed, before there was a human nature. And natures don't talk; persons do."],
        ["strong", "“The Word was with God”",
          "John 1:1 says the Word was God and was “with God,” and 1:18 calls Jesus “the only God, who is at the Father's side.” 1 John 2:1 says “we have an advocate with the Father, Jesus Christ.” An advocate with someone is not that same someone.",
          "“The Word was the plan in God's mind, which became the Son at Bethlehem.” John 1:3 says “all things were made through him,” and 1:14 says the Word “became flesh.” A plan doesn't create anything or become a man."],
        ["strong", "Tongues aren't required to be saved",
          "Paul asks, “Do all speak with tongues?” (1 Corinthians 12:30), and the Greek grammar expects the answer no. Salvation is by grace through faith (Ephesians 2:8–9; Romans 10:9). The thief on the cross was promised paradise with no baptism and no tongues (Luke 23:43).",
          "“Acts shows the pattern: everyone who received the Spirit spoke in tongues.” Acts describes several cases; it doesn't say tongues happened every time (see Acts 8:17; 9:17–18). And description isn't command. The letters, which teach doctrine, never make tongues a requirement."],
        ["medium", "The name in baptism",
          "Jesus commanded baptism “in the name of the Father and of the Son and of the Holy Spirit” (Matthew 28:19). “In the name of Jesus” in Acts means by His authority, as in Acts 4:7. The Didache, from around AD 100, baptizes with the threefold name (7.1).",
          "“Matthew 28:19 says ‘name,’ singular, and the name is Jesus.” One name shared by three is exactly the Trinitarian point. And if the formula's exact words saved you, then the words Jesus Himself gave would be the right ones."],
        ["medium", "Cornelius received the Spirit before baptism",
          "In Acts 10:44–48, the Holy Spirit fell on Cornelius' household while Peter was still preaching, and they were baptized afterward. If water baptism in Jesus' name were part of the new birth, the Spirit wouldn't have come first.",
          "“That was a special case to show Gentiles were included.” Granted, it was special. But God gave the Spirit to people who weren't yet baptized, which shows baptism isn't the moment of salvation."],
        ["contested", "Modalism was weighed and rejected early",
          "Early writers like Tertullian (Against Praxeas, about AD 213) argued against teachers who said the Father Himself was born and suffered. Church history isn't Scripture, so use it as support, not proof.",
          "“The Trinity came from later councils, not the Bible.” The word came later; the pattern is in the New Testament (2 Corinthians 13:14; Matthew 28:19). Tertullian's debate shows Christians were already reading Scripture this way before Nicaea."]
      ]
    },
    {
      id: "christsci", name: "Christian Science", short: "Christian Science",
      believe: "Founded by Mary Baker Eddy, whose book Science and Health with Key to the Scriptures (1875) is read alongside the Bible. It teaches that God is infinite Mind and good, that true reality is spiritual, and that sin, sickness and death belong to a false material sense to be corrected through prayer. Jesus is honored as the one who showed the Christ, the divine idea, most fully.",
      common: "God is good and all-powerful, prayer matters, Jesus is the great example, and Scripture is read seriously. Christian Scientists are often kind, thoughtful people who've seen something real in prayer.",
      points: [
        ["strong", "The risen Jesus had flesh and bones",
          "Science and Health teaches: “There is no life, truth, intelligence, nor substance in matter” (p. 468). But the risen Jesus said, “See my hands and my feet… a spirit does not have flesh and bones as you see that I have,” and then ate fish in front of them (Luke 24:39–43). Christianity is about God taking on real flesh (John 1:14), not escaping it.",
          "“Jesus appeared in a form the disciples could understand.” He insisted on being touched precisely to show He wasn't a spirit or an appearance. If matter is unreal, the incarnation and resurrection are unreal too, and 1 John 4:2–3 says denying Christ came in the flesh is a serious error."],
        ["strong", "The cross was not a symbol",
          "Mrs. Eddy wrote that Jesus' “material blood” was no more able to cleanse from sin when shed on the cross than when it flowed in His veins (Science and Health 25). Scripture says the opposite: “without the shedding of blood there is no forgiveness of sins” (Hebrews 9:22), and we're “justified by his blood” (Romans 5:9).",
          "“The atonement is our at-one-ment with God through living as Jesus did.” Following Jesus' example is good, but it can't pay a debt we've already run up (Axiom 47). The New Testament says His death did what our efforts can't (1 Peter 2:24)."],
        ["medium", "Sickness is real, and so is medicine",
          "Jesus healed, but He also said “those who are well have no need of a physician, but those who are sick” (Matthew 9:12), and Luke was “the beloved physician” (Colossians 4:14). Paul told Timothy to take wine for his stomach (1 Timothy 5:23). Children have died after parents relied on prayer alone for treatable illnesses, which is why many places changed their laws.",
          "“Members are free to choose medical care.” Many do, and say so. But if sickness is a false belief, medicine treats an illusion. A teaching that discourages proven help can't be harmless."],
        ["medium", "A new revelation in 1875?",
          "Mrs. Eddy presented Christian Science as the final revelation of Truth. Before founding it, she was a patient of the mental healer Phineas Quimby (1862–1865), and scholars still debate how much she drew from him. Jude 3 speaks of the faith “once for all delivered to the saints.”",
          "“It's not new; it's the original Christianity Jesus practiced.” Then it should match the earliest Christian sources, which proclaim a bodily death for sins and a bodily resurrection (1 Corinthians 15:3–8)."],
        ["contested", "If evil is unreal, why fight it?",
          "If sin and death are only false beliefs, then cruelty and grief aren't truly real. That's hard to say to someone who's suffering. The Bible treats evil as real and wrong, and death as an enemy that Christ defeats (1 Corinthians 15:26).",
          "“Evil is real to the material senses, but not to God.” Then God doesn't see what His people suffer. Scripture says the opposite: He sees and hears (Exodus 3:7). Use this one gently."]
      ]
    },
    {
      id: "rasta", name: "Rastafari", short: "Rastafari",
      believe: "A movement that arose in Jamaica in the 1930s after Ras Tafari Makonnen was crowned Haile Selassie I, Emperor of Ethiopia, in 1930. Many Rastas regard him as Jah (God) incarnate and the returned Christ; others see him as a prophet. Beliefs vary widely, with no central authority. Themes include Africa (Zion) versus Babylon (oppressive Western society), and the divine presence in all people (“I and I”).",
      common: "The Bible, especially the Old Testament, a deep longing for justice and freedom from oppression, and honor for Ethiopia's ancient Christian faith. Rastas often know Scripture well.",
      points: [
        ["strong", "Haile Selassie died in 1975",
          "Haile Selassie was deposed in 1974 and died on August 27, 1975, in custody. Many Rastas responded that God can't die, so the reports must be false; others say his spirit lives on. Jesus died publicly and rose bodily, seen by many (1 Corinthians 15:3–8); Selassie's remains were found in 1992 and given a funeral in Addis Ababa in 2000.",
          "“Jah lives: the man was only a manifestation.” Then the man Haile Selassie wasn't God. Jesus' claim was different: the same Jesus who died is the one who rose (Luke 24:39)."],
        ["strong", "Haile Selassie worshiped Jesus",
          "The Emperor was a devout Ethiopian Orthodox Christian who prayed to Christ as God, and he never claimed to be God himself. The Ethiopian Orthodox Church he belonged to confesses the Trinity and Christ's deity.",
          "“His humility proves his divinity.” Humility doesn't make someone God, and Selassie himself pointed beyond himself to Christ. The best way to honor him is to worship the One he worshiped."],
        ["medium", "Everyone is divine?",
          "The idea that Jah is in all people (“I and I”) blurs the line between Creator and creature. Scripture says God made us in His image (Genesis 1:27), not as pieces of God, and that pride in being like God was the first temptation (Genesis 3:5).",
          "“It means unity with God and each other.” Unity is real, but it comes through Christ joining us to God (John 17:21), not by us being God."],
        ["medium", "Zion, Babylon and real hope",
          "Rastafari rightly names oppression as evil. The Bible goes further: Babylon falls (Revelation 18), and the true Zion is a city God builds where He wipes every tear away (Revelation 21:2–4), open to people from every nation (Revelation 7:9).",
          "“Africa is Zion.” Africa is part of God's story and has one of the oldest churches on earth. The biblical hope is bigger than any one land: a renewed creation under the risen King."]
      ]
    },
    {
      id: "taoism", name: "Taoism (Daoism)", short: "Taoism",
      believe: "Rooted in the Tao Te Ching (attributed to Laozi) and the Zhuangzi. The Tao (the Way) is the nameless source and pattern of all things, beyond words. Wisdom is living in harmony with it through simplicity, humility and wu wei (effortless action). Opposites like yin and yang balance each other. Religious Taoism adds rituals, deities and practices aimed at long life and immortality.",
      common: "Humility, simplicity, gentleness, the limits of human words before ultimate reality, and wonder at the order of nature. Christians can learn from Taoism's patience and restraint (Philippians 4:5).",
      points: [
        ["strong", "An impersonal Way can't love you",
          "The Tao isn't a person: it doesn't know, choose or love. But persons exist, and love is the deepest thing we know. Something impersonal can't explain persons (Axiom 48), and it can't ground real moral obligation (Axiom 9). The Bible's God is the Way in person: Jesus said “I am the way, and the truth, and the life” (John 14:6).",
          "“The Tao is beyond personal and impersonal.” Then nothing can be said about it, including that it's beyond those categories. Christianity agrees God is beyond full understanding but says He has made Himself known (John 1:18)."],
        ["strong", "Good isn't half of a balance",
          "If yin and yang are complementary opposites, then good needs evil to balance it. But the deepest moral conviction we have is that some evils, like cruelty to a child, shouldn't exist at all. In the Bible, good existed before evil, and evil will end (Revelation 21:4).",
          "“Yin and yang aren't good and evil, just complementary forces like light and dark.” Agreed for many teachers, and that's fair. Then the Tao gives no account of moral evil, which is the problem every person faces."],
        ["medium", "The Way that can be spoken",
          "The Tao Te Ching opens: the Tao that can be spoken of is not the eternal Tao. Yet the book spends 81 chapters speaking about it. Christianity says the eternal Word became flesh and spoke plainly (John 1:14; Hebrews 1:1–2).",
          "“Words point toward it without capturing it.” Fair. But then we need the Way to show itself. Christianity claims exactly that happened in history."],
        ["medium", "History and the founder",
          "Scholars debate whether Laozi was a historical person, and the Tao Te Ching is usually dated to around the 4th century BC, likely compiled from several sources. Jesus is anchored in datable history (Axiom 41).",
          "“Truth doesn't depend on who said it.” True. But claims about the ultimate nature of reality need some way to be checked. The resurrection is a public, testable claim (1 Corinthians 15:14)."]
      ]
    },
    {
      id: "shinto", name: "Shinto", short: "Shinto",
      believe: "Japan's native tradition, centered on the kami: spirits or sacred powers present in nature, ancestors, places and great people. It focuses on purity, gratitude and ritual at shrines more than on doctrine. The earliest written myths are in the Kojiki (712) and Nihon Shoki (720). Many Japanese practice Shinto alongside Buddhism.",
      common: "Gratitude, reverence, respect for family and nature, the beauty of creation, and the sense that the world is full of meaning. Start by sharing wonder at creation (Psalm 19:1).",
      points: [
        ["strong", "Who made the first kami?",
          "In the Kojiki, the first kami appear out of a primordial chaos; there's no creator of everything. That leaves the biggest question unanswered: why is there anything at all (Axiom 1), and why did the universe begin (Axiom 2)?",
          "“Shinto isn't about origins; it's about living rightly now.” That's how many practitioners see it. But living rightly needs to know what's real, and who we answer to."],
        ["strong", "The Emperor renounced divinity",
          "Before 1945, State Shinto taught that the Emperor was divine. On January 1, 1946, Emperor Hirohito's “Humanity Declaration” rejected the idea that he was a living god. A divine status that can be renounced by statement wasn't divinity.",
          "“That was State Shinto, not shrine Shinto.” True, and that distinction matters. It still shows the danger of calling a human divine, which the Bible forbids (Acts 12:21–23)."],
        ["medium", "Purity versus guilt",
          "Shinto purification (harae, misogi) washes away defilement. But our deepest problem isn't dirt; it's guilt before a holy God, which washing can't remove. Jesus said what defiles comes from the heart (Mark 7:20–23), and only His blood cleanses it (1 John 1:7).",
          "“Shinto doesn't teach sin like Christianity does.” Exactly, and that's the question to ask: if conscience accuses us (Axiom 10), who can forgive?"],
        ["medium", "Many kami, one Creator",
          "Nature is beautiful and powerful, but it is made, not divine. Paul says people “worshiped and served the creature rather than the Creator” (Romans 1:25). The Creator behind the mountains and seas is personal and can be known (Acts 17:24–27).",
          "“Kami aren't gods like the Western idea; they're sacred presences.” Then honor the One who made them. Gratitude for creation naturally looks for Someone to thank."]
      ]
    },
    {
      id: "jainism", name: "Jainism", short: "Jainism",
      believe: "An ancient Indian tradition shaped by Mahavira (6th–5th century BC), the 24th tirthankara (“ford-maker”). There's no creator God; the universe is eternal. Souls are bound by karma, understood as subtle matter, and are freed by strict non-violence (ahimsa), truthfulness, non-attachment and self-discipline, until the soul reaches liberation (moksha).",
      common: "Deep respect for life, honesty, self-control, and the seriousness of moral action. Jains often live out non-violence more faithfully than many Christians live out love.",
      points: [
        ["strong", "An eternal universe meets the evidence",
          "Jainism teaches the universe has no beginning. But evidence from physics and philosophy points to a beginning (Axiom 2), and even an eternal universe would still need an explanation for why it exists (Axiom 1).",
          "“Cycles of time explain it: the universe rises and declines forever.” An infinite chain of cycles still doesn't explain itself, and it runs into the problem of an actual infinite past."],
        ["strong", "Who can be good enough?",
          "Liberation depends on burning off karma through extreme discipline; Jain monks may spend lifetimes trying, and most people never reach it. The gospel offers what discipline can't: “by grace you have been saved through faith. And this is not your own doing; it is the gift of God” (Ephesians 2:8).",
          "“Self-effort is more honest than grace.” Honesty about ourselves is exactly why we need grace: no one keeps their own standards, let alone a perfect one (Romans 3:23; Axiom 47)."],
        ["medium", "Many-sidedness, applied to itself",
          "Jainism's anekantavada teaches that reality has many sides and no single view captures it all. That's wise as humility. But Jainism also holds firm claims: karma is real, souls are eternal, there's no Creator. Those can't just be one side among many.",
          "“Many-sidedness is about humility, not denying truth.” Agreed. Then we can weigh claims by evidence, including the resurrection (Axiom 17)."],
        ["medium", "Legendary tirthankaras",
          "Of the 24 tirthankaras, scholars generally treat only the last two, Parshvanatha and Mahavira, as historical. The earlier ones are described with lifespans and heights far beyond history. Christianity rests on a datable person (Axiom 41).",
          "“The earlier ones are spiritual history.” Then the claims can't be checked. The question is which teacher actually overcame death."]
      ]
    },
    {
      id: "zoro", name: "Zoroastrianism", short: "Zoroastrianism",
      believe: "Founded by the prophet Zarathustra (Zoroaster), whose dates are uncertain (estimates range widely, often around 1500–1000 BC or later). It worships Ahura Mazda, the Wise Lord, opposed by the destructive spirit Angra Mainyu. Humans choose between truth (asha) and the lie through good thoughts, good words and good deeds, and history ends with judgment, renewal and the defeat of evil.",
      common: "One supreme, wise and good God; the reality of evil and moral choice; final judgment and the renewal of the world. Cyrus the Great, praised in Isaiah 44–45, ruled the Persian empire where it was practiced, and the Magi of Matthew 2 likely came from that world.",
      points: [
        ["strong", "“Judaism and Christianity copied Zoroastrianism”",
          "This claim goes around online, but the evidence for the direction of borrowing is weak. Zarathustra's dates are uncertain, the Avesta was passed on orally and written down only in the Sasanian era (centuries after Christ), and the oldest manuscripts are from the 13th century. Detailed Zoroastrian teaching on resurrection comes from even later texts like the Bundahishn.",
          "“Ideas like resurrection appear in Judaism only after the exile in Persia.” Some scholars argue for Persian influence; others dispute it. Either way, resurrection hope is already in Isaiah 26:19 and Daniel 12:2, and shared ideas don't show copying. Christianity rests on an event, not an idea."],
        ["strong", "Good thoughts, words and deeds can't erase a debt",
          "Zoroastrian ethics weighs a person's good and bad deeds at judgment. But good deeds later don't cancel wrongs done before (Axiom 47). The gospel says the debt was paid by God Himself (Colossians 2:13–14).",
          "“Weighing deeds is just.” It is, and that's the problem: on a just scale, everyone falls short (Romans 3:23). Justice and mercy meet only at the cross (Romans 3:26)."],
        ["medium", "Two powers, or one sovereign God?",
          "If the destructive spirit is independent of Ahura Mazda, then God isn't sovereign over all, and evil has its own power. The Bible's God is sovereign over everything, and evil is a rebellion within His creation, not a rival god (Isaiah 45:7; Colossians 1:16).",
          "“Ahura Mazda will defeat evil in the end.” Then he's greater, and evil isn't his equal. The question is how he defeats it; Christianity's answer is the cross and the empty tomb."],
        ["contested", "Zarathustra's history",
          "Because the dates and sources are so uncertain, little can be known about Zarathustra's life. That's not a criticism of the tradition, but it does make its founder's claims hard to test, unlike the early sources for Jesus (Axioms 41, 43).",
          "“Oral tradition preserved the Gathas faithfully.” The Gathas' archaic language is real evidence of age. But a prophet's words, however old, aren't the same as public evidence that God raised someone from the dead."]
      ]
    }

  ];
})();
