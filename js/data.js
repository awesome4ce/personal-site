/* =====================================================================
   ALL SITE CONTENT LIVES HERE. Edit this file, push, done.
   Anything marked  // PLACEHOLDER  is filler — replace it with your own.
   Images: drop files into /photos and reference them like "photos/x.jpg".
   Leave img: "" to show a styled placeholder tile instead.
   ===================================================================== */

window.SITE = {
  name: "Ethan Seung",
  updated: "December 2026", // shown in the footer; bump it when you change things
  eyebrow: "Stanford · Data Science · Problem-Solving Junkie",
  headshot: "photos/headshot.jpg",
  babyPhoto: "photos/baby.jpg", // shows on the S♥ card ("then")
  email: "eseung@stanford.edu",
  linkedin: "https://www.linkedin.com/in/ethan-seung",
  resume: "assets/resume.pdf?v=20261209",
  beli: "https://beliapp.co/app/ethanseung",

  /* ---------------- ABOUT ---------------- */
  intro: [
    "I call myself a problem-solving junkie. I love finding an edge, from chess and poker to the sports analytics I did in high school, and now in investing.",
    "It's the same game at every table: work out what the price already assumes, find where it's wrong, and know what would prove me wrong before I bet.",
    "The rest of the time I'm on a bike, on a mountain, or ordering the strangest thing on the menu.",
  ],
  now: [
    "Getting one more century cycling ride in",
    "Evaluating stock pitches and voting on allocations for the Stanford Blyth Fund",
    "Tishman Speyer acquisitions internship, New York, summer 2027",
  ],

  /* ---------------- WORK ---------------- */
  education: {
    school: "Stanford University",
    logo: "stanford.edu",
    degree: "B.S. Data Science, Concentration in Quantitative Finance",
    dates: "Expected Jun. 2029",
    details: [
      "GPA: 3.97 / 4.00",
      "Coursework: Probability Theory, Statistical Inference, Linear Algebra & Matrix Theory, Economic Analysis I",
      "Stanford Blyth Fund — Analyst",
      "Stanford Real Estate Association — VP, Corporate and Industry Partnerships",
      "Stanford Cycling Club · Stanford Ski Club",
    ],
  },
  experience: [
    {
      company: "Tishman Speyer",
      blurb: "Joining the Acquisitions team in New York for summer 2027.",
      logo: "tishmanspeyer.com", // company website, used to show its logo
      role: "Incoming Acquisitions Summer Analyst",
      location: "New York, NY",
      dates: "Jun. – Aug. 2027",
      bullets: [],
    },
    {
      company: "Stanford Blyth Fund",
      blurb: "Evaluate member stock pitches and vote on allocations for the fund's $300K long-only portfolio.",
      logo: "stanford.edu",
      role: "Analyst",
      location: "Stanford, CA",
      dates: "Oct. 2025 – Present",
      bullets: [
        "Evaluate member stock pitches and vote on allocations for the fund’s $300K long-only portfolio",
        "Completed fund training workshops in equity research, valuation, and stock pitching",
      ],
    },
    {
      company: "ACORE Capital",
      blurb: "Underwrote 56 prospective deals (~$8B), modeling cash flows from T-12s and rent rolls and sizing loans to LTV, debt yield, and DSCR. Supported two loans through IC approval and closing. Built an AI-agent council that reviews third-party reports and flags diligence issues.",
      logo: "acorecapital.com", // company website, used to show its logo
      logoPad: true, // shrink the logo a bit inside its tile instead of filling it
      role: "Summer Analyst, Private Credit",
      location: "Los Angeles, CA",
      dates: "Jun. – Aug. 2026",
      bullets: [
        "Underwrote 56 prospective deals (~$8B) across data center, industrial, multifamily, retail, self-storage, hotel, and office",
        "Modeled cash flows from T-12s and rent rolls, sizing loans to LTV, debt yield, and DSCR through broker Q&A",
        "Supported 2 of these loans through IC approval and closing, drafting quote sheets and IC memo sections",
        "Built an AI-agent council that reviews third-party reports (appraisal, PCA, Phase I) and flags issues in due diligence",
      ],
    },
    {
      company: "Bregal Sagemount",
      blurb: "Sourced six bootstrapped software companies, assessed their business models against the fund's criteria, and presented the target list to the partners. Eight-week partner-led curriculum in diligence, valuation, and LBO modeling.",
      logo: "sagemount.com", // company website, used to show its logo
      role: "Spring Analyst, Private Equity",
      location: "Palo Alto, CA",
      dates: "Apr. – May 2026",
      bullets: [
        "Sourced and assessed the business models of 6 bootstrapped software companies against the fund’s investment criteria; presented the target list to partners at the firm",
        "Completed an 8-week partner-led curriculum in diligence, valuation, and LBO modeling",
      ],
    },
    {
      company: "Los Angeles Rams",
      blurb: "Ran regressions on college and NFL play-by-play data to find what predicts running-back success. College yards after contact on receptions was the strongest predictor of NFL rushing efficiency.",
      logo: "therams.com", // company website, used to show its logo
      role: "Summer Data Analyst",
      location: "Los Angeles, CA",
      dates: "Jul. – Aug. 2024",
      bullets: [
        "Ran regression and correlation analyses on college and NFL play-by-play data to identify predictors of running-back pro performance and draft-round value",
        "Found college yards-after-contact on receptions was the strongest predictor of NFL rushing efficiency",
      ],
    },
    {
      company: "Cimulate (acquired by Salesforce, 2026)",
      blurb: "Built memory tagging for the company's LLM system and benchmarked new models, cutting compute costs by ~60%. Cimulate was acquired by Salesforce in 2026.",
      logo: "cimulate.ai", // company website, used to show its logo
      logoPad: true,
      role: "AI Engineering Intern",
      location: "Los Angeles, CA",
      dates: "Jun. – Jul. 2024",
      bullets: ["Built memory-tagging for the LLM system and benchmarked new models, cutting compute costs ~60%"],
    },
  ],
  // ---- Work page: the story + one card per stop. `learned` is my own one-line takeaway (optional).
  work: {
    story: "It started at the chess board and the poker table: figure out what the other side believes, find where they're wrong, and only bet when the odds are yours. Since then: a sports model that finished first of 216 teams, private credit deals rebuilt from the rent rolls up instead of from the sponsor's numbers, and now stock pitches at the Blyth Fund.",
    cards: [
      { id: "blyth", date: "Since Oct. 2025", short: "Blyth Fund", tag: "Public equities", company: "Stanford Blyth Fund", logo: "stanford.edu", role: "Analyst", when: "Now",
        stat: "$300K", statLabel: "long-only portfolio",
        line: "Evaluate member stock pitches and vote on how the fund's $300K long-only portfolio is allocated. Trained in equity research, valuation, and stock pitching through the fund's workshops.",
        learned: "" },
      { id: "acore", date: "Summer 2026", short: "ACORE", tag: "Private credit", company: "ACORE Capital", logo: "acorecapital.com", logoPad: true, role: "Summer Analyst, Private Credit", when: "2026",
        stat: "56 deals", statLabel: "~$8B underwritten",
        line: "Built each deal's cash flow from T-12s and rent rolls across seven property types, sized loans to LTV, debt yield, and DSCR through broker Q&A, and supported two loans through IC approval and closing. Also built an AI-agent council that flags issues in third-party diligence reports.",
        learned: "" },
      { id: "sagemount", date: "Spring 2026", short: "Sagemount", tag: "Private equity", company: "Bregal Sagemount", logo: "sagemount.com", role: "Spring Analyst, Private Equity", when: "2026",
        stat: "6 targets", statLabel: "sourced and pitched to partners",
        line: "Sourced bootstrapped software companies, assessed their business models against the fund's criteria, and presented the target list to the partners.",
        learned: "" },
      { id: "wharton", date: "2024", short: "Wharton", tag: "Sports analytics", company: "Wharton Data Science Competition", logo: "wharton.upenn.edu", role: "Team lead", when: "2024",
        stat: "#1 of 216", statLabel: "teams",
        line: "Led a four-person team building a Whole-History Rating model to quantify soccer team strength and price head-to-head win probabilities. Judged by ESPN, Susquehanna (SIG), and StatsBomb.",
        learned: "" },
      { id: "cimulate", date: "Summer 2024", short: "Cimulate", tag: "AI", company: "Cimulate", logo: "cimulate.ai", logoPad: true, role: "AI Engineering Intern", when: "2024",
        stat: "~60%", statLabel: "less compute",
        line: "Cut LLM compute costs by integrating and benchmarking new models, and built memory tags for the LLM's memory system. Founded by MIT professor Vivek Farias; acquired by Salesforce in 2026.",
        learned: "" },
      { id: "rams", date: "Summer 2024", short: "Rams", tag: "Sports analytics", company: "Los Angeles Rams", logo: "therams.com", role: "Summer Data Analyst", when: "2024",
        stat: "#1", statLabel: "predictor: yards after contact",
        line: "Ran regressions on college and NFL play-by-play data to find which college stats predict running-back success. The answer was college yards after contact on receptions, the strongest predictor of NFL rushing efficiency.",
        learned: "" },
    ],
    next: { id: "tishman", short: "Tishman Speyer", tag: "Next", company: "Tishman Speyer", logo: "tishmanspeyer.com", role: "Incoming Acquisitions Summer Analyst", when: "2027", date: "Summer 2027", stat: "Up next", statLabel: "Acquisitions, New York", line: "Joining the Acquisitions team in New York.", learned: "" },
  },
  // ---- Leadership & professional development (shown on the Work page, below the roles)
  leadership: [
    { name: "Stanford Real Estate Association", role: "VP, Corporate and Industry Partnerships", when: "Sep. 2026 – Present",
      line: "Leads relationships with real estate equity, lending, and advisory firms, and organizes office visits and recruiting events (like TPG Real Estate) that connect members with people in the industry." },
    { name: "Wharton Sports Analytics Journal", role: "Published author (2×)", when: "2024",
      line: "“Calculating Win Probabilities of Any Matchup of Soccer Teams” (Special Edition, 2024) and “Evaluating the Impact of NFL Special Teams on Winning” (Spring 2024)." },
  ],
  awards: [
    { title: "Wharton Data Science Competition — 2024 Winner", detail: "#1 of 216 teams; led a four-person team predicting soccer match outcomes" },
    { title: "Wharton Sports Analytics Journal — Published Author (2×)", detail: "“Calculating Win Probabilities of Any Matchup of Soccer Teams” (Special Ed. 2024) · “Evaluating the Impact of NFL Special Teams on Winning” (Spring 2024)" },
  ],
  skills: ["Python", "R", "C++", "Java", "Excel", "PowerPoint"],

  /* ---------------- PLAY ---------------- */
  // Two featured century rides. `profile` = rough elevation samples (any units),
  // used to draw the little elevation line. Replace with real numbers later.
  rides: [
    {
      name: "Around the Bay",
      date: "Apr. 4, 2026",
      miles: 138.2,
      elevation: "4,147 ft",
      where: "A full loop of the SF Bay",
      note: "Longest ride I've ever done: 8h20m of moving time, about 5,000 calories burned, and 10 Gatorades plus 3,000 calories eaten along the way.",
      profile: [6, 10, 14, 9, 18, 26, 20, 12, 30, 22, 14, 10, 16, 24, 15, 8, 12, 18, 10, 6],
      photos: ["photos/ride-bay-loop-map.jpg"],
    },
    {
      name: "Page Mill to Santa Cruz",
      date: "Oct. 5, 2025",
      miles: 113.2,
      elevation: "8,173 ft",
      where: "West Old La Honda, the coast, Santa Cruz",
      note: "Ate so much wind: headwind half the ride, including 2h21m straight. Still PR'd Upper West Old La Honda and went 10th all-time on Page Mill → Santa Cruz.",
      profile: [30, 55, 82, 60, 35, 12, 6, 10, 8, 14, 9, 20, 48, 78, 95, 70, 52, 34, 22, 15],
      photos: ["photos/ride-santa-cruz-map.jpg"],
    },
  ],
  // Extra riding photos shown under the two centuries.
  bikePhotos: [
    { img: "photos/bike-sunset.jpg", caption: "Golden hour on the climb" },
    { img: "photos/bike-red-jersey.jpg", caption: "Spring in the hills" },
    { img: "photos/bike-group-ride.jpg", caption: "Group ride" },
  ],
  ski: {
    sub: "Stanford Ski Club",
    text: "Tree runs, deep powder, boot-packing for the good stuff, and the occasional total whiteout on the chairlift.", // edit me
    photos: [
      { img: "photos/ski-powder.jpg", caption: "Powder day" },
      { img: "photos/ski-kiss.jpg", caption: "", alt: "Kissing my skis in the trees" },
      { img: "photos/ski-chairlift-fog.jpg", caption: "Visibility: zero" },
      { img: "photos/ski-bootpack.jpg", caption: "Boot-packing up" },
    ],
  },
  volleyball: {
    sub: "Varsity & Club · 2019–2025",
    text: "Six years of Harvard-Westlake varsity and club volleyball, usually the one in the red jersey diving for digs. Now it's mostly beach games.", // edit me
    photos: [
      { img: "photos/vb-dig.jpg", caption: "Harvard-Westlake varsity" },
      { img: "photos/vb-beach.jpg", caption: "Beach days" },
      { img: "photos/vb-dive.jpg", caption: "", alt: "Diving for a dig during a match" },
      { img: "photos/vb-team-ucsb.jpg", caption: "Tournament at UCSB (red jersey)" },
    ],
  },
  hobbies: [],
  travel: [
    // Captions are guesses from the photos. Fix any that are off.
    { place: "Lake Lucerne", region: "Switzerland", img: "photos/swiss-sunset-swim.jpg" },
    { place: "Yosemite", region: "Half Dome in snow", img: "photos/yosemite-half-dome.jpg" },
    { place: "Switzerland", region: "Mountain railway", img: "photos/swiss-train.jpg" },
    { place: "Yosemite", region: "Horsetail Fall", img: "photos/yosemite-firefall.jpg" },
    { place: "Bürgenstock", region: "Switzerland", img: "photos/swiss-lake.jpg" },
    { place: "Jungfrau", region: "Switzerland", img: "photos/swiss-lake-reflection.jpg" },
    { place: "Half Moon Bay", region: "", img: "photos/coast-sea-cave.jpg" },
    { place: "Wengen", region: "Switzerland", img: "photos/swiss-hillside.jpg" },
  ],

  /* ---------------- EATS (Beli-style) ---------------- */
  // score is out of 10 like Beli. Sorted automatically, highest first.
  // Bottom of my Beli list. `rank` is where it sits on my list.
  eatsWorst: [
    { rank: 185, name: "Spontini", city: "Milan, Italy", cuisine: "Pizza, Italian", score: 3.9 },
    { rank: 186, name: "MJ Sushi", city: "Palo Alto, CA", cuisine: "Japanese, Sushi", score: 3.8 },
    { rank: 187, name: "La Note", city: "Berkeley, CA", cuisine: "Breakfast, French", score: 3.7 },
    { rank: 188, name: "Restaurant Hermitage", city: "Lucerne, Switzerland", cuisine: "Swiss, International", score: 3.5 },
    { rank: 189, name: "Blue Plate Oysterette", city: "Santa Monica, CA", cuisine: "Bar, Seafood", score: 3.4 },
    { rank: 190, name: "Osteria Il Pozzo", city: "Menaggio, Italy", cuisine: "Italian", score: 2.3 },
    { rank: 191, name: "Lecker Asia", city: "Lauterbrunnen, Switzerland", cuisine: "Japanese", score: 1.2 },
  ],
  eats: [
    // From my Beli "Been" list. Add `order: "..."` to any spot to show what to get.
    { name: "J'ai la patate", city: "Hokkaido, Japan", cuisine: "French, Japanese", score: 10.0 },
    { name: "The Brothers Sushi", city: "Santa Monica, CA", cuisine: "Sushi", score: 10.0 },
    { name: "SANGHYUN", city: "Seoul, South Korea", cuisine: "Omakase", score: 9.9 },
    { name: "Kuni Sushi", city: "Sapporo, Japan", cuisine: "Omakase", score: 9.9 },
    { name: "Ristorante L'Escale", city: "Tremezzina, Italy", cuisine: "Italian, Wine Bar", score: 9.9 },
    { name: "Farmshop", city: "Brentwood, CA", cuisine: "American", score: 9.8 },
    { name: "Matu Kai", city: "Brentwood, CA", cuisine: "Steakhouse", score: 9.8 },
    { name: "Robin", city: "Menlo Park, CA", cuisine: "Omakase", score: 9.8 },
    { name: "Nozawa Bar", city: "Beverly Hills, CA", cuisine: "Omakase", score: 9.8 },
    { name: "yeobo, darling", city: "Menlo Park, CA", cuisine: "Korean, Taiwanese", score: 9.7 },
    { name: "The Mulberry", city: "Sawtelle, LA", cuisine: "Korean", score: 9.7 },
    { name: "White House Tavern", city: "Aspen, CO", cuisine: "Burgers, Sandwiches", score: 9.7 },
  ],

  /* ---------------- QUOTES ---------------- */
  // `note` is my one-line take (optional). Leave author "" if unknown.
  quotes: [
    { text: "Risk comes from not knowing what you're doing.", author: "Warren Buffett",
      note: "Poker taught me this one: risk isn't the bet, it's betting without an edge." },
    { text: "It's not whether you're right or wrong that's important, but how much money you make when you're right and how much you lose when you're wrong.", author: "Stanley Druckenmiller, on George Soros",
      note: "Also poker. You can lose most hands and still win the night if you size up when the odds are yours." },
    { text: "Invert, always invert.", author: "Charlie Munger",
      note: "Start with how the thesis dies. At ACORE that meant rebuilding the cash flow as if the sponsor's numbers were wrong." },
    { text: "The crypto market today has a market capitalization of about $2 trillion in round numbers, which tells you that I haven't been right on this call.", author: "Ken Griffin, on crypto (Bloomberg, 2022)",
      note: "One of the best investors alive, saying it plainly on camera. Being wrong is part of the job; staying wrong isn't." },
    { text: "In the short run, the market is a voting machine but in the long run, it is a weighing machine.", author: "Benjamin Graham",
      note: "Same idea as the notes on my home page: short run, all variance; long run, expected value." },
    { text: "Put all your eggs in one basket and then watch that basket.", author: "Andrew Carnegie",
      note: "Conviction is only worth something if you keep checking it." },
    { text: "It never was my thinking that made the big money for me. It always was my sitting.", author: "Reminiscences of a Stock Operator",
      note: "" },
    { text: "The first principle is that you must not fool yourself, and you are the easiest person to fool.", author: "Richard Feynman",
      note: "" },
    { text: "The biggest risk is not taking any risk.", author: "Mark Zuckerberg",
      note: "Read it with Buffett's: take bets, just make them calculated ones." },
    { text: "Life is a train that stops for no one.", author: "",
      note: "Hit home when I lost my home in the Palisades fire and still had to finish school, move, and get through college interviews. The world doesn't pause, so you don't either." },
    { text: "I trained four years to run nine seconds.", author: "Usain Bolt",
      note: "The result is the small, visible part. The reps nobody sees are the real work." },
    { text: "It never gets easier, you just go faster.", author: "Greg LeMond",
      note: "Mile 120 of a century says hi." },
  ],

  /* ---------------- READS ---------------- */
  showReads: false, // set to true to show the Reads section again
  // type: "book" or "article". tags drive the filter buttons.
  reads: [
    // PLACEHOLDER — swap in your own
    { title: "How to Do Great Work", author: "Paul Graham", type: "article", url: "https://paulgraham.com/greatwork.html", tags: ["career"], note: "Follow the thing you can't stop poking at until it turns into an edge. Basically the problem-solving-junkie manifesto." },
    { title: "Oaktree Memos", author: "Howard Marks", type: "article", url: "https://www.oaktreecapital.com/insights", tags: ["markets"], note: "Second-level thinking is poker for markets: what does everyone else believe, and where are they wrong?" },
    { title: "Moneyball", author: "Michael Lewis", type: "book", url: "", tags: ["sports", "data"], note: "The book that kicked off the data-analytics revolution in sports, and why I spent a summer in Rams play-by-play data." },
    { title: "Thinking in Bets", author: "Annie Duke", type: "book", url: "", tags: ["decisions", "poker"], note: "Judge the decision, not the outcome. Every poker player learns it the hard way; Duke makes it a life rule." },
    { title: "Money Stuff", author: "Matt Levine", type: "article", url: "https://www.bloomberg.com/account/newsletters/money-stuff", tags: ["markets"], note: "Made credit and capital markets click before I ever sat on an underwriting desk, and it's the only finance newsletter that makes me laugh." },
  ],
};
