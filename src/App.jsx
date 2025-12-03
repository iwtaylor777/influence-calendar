import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Share2, Info, BookOpen } from 'lucide-react';

// -----------------------------------------------------------------------------
// AREA FOR YOU TO EDIT
// This is your content database. Populated from your course materials.
// -----------------------------------------------------------------------------
const influenceTopics = [
  // --- FROM CIALDINI (Originals) ---
  {
    day: 1,
    concept: "Reciprocity",
    definition: "The obligation to give back what you have received from others.",
    application: "Give first. Offer a small favor, piece of information, or gift before asking for something in return. It creates a psychological debt.",
    source: "Cialdini, Influence"
  },
  {
    day: 2,
    concept: "Social Proof",
    definition: "We view a behavior as more correct in a given situation to the degree that we see others performing it.",
    application: "Don't say 'Our product is great.' Say '98% of MBA students use this product.' Highlight the herd behavior you want them to join.",
    source: "Cialdini, Influence"
  },
  
  // --- FROM FRENCH & RAVEN (Bases of Social Power) ---
  {
    day: 3,
    concept: "Referent Power",
    definition: "Power based on the target's identification with or desire to be associated with the agent (likability/charisma).",
    application: "Build bonds outside of work tasks. If people like you and want to be like you, they will adopt your preferences without you needing to coerce them.",
    source: "French & Raven"
  },
  {
    day: 4,
    concept: "Expert Power",
    definition: "Power based on the perception that the agent has special knowledge or expertness.",
    application: "Don't assume people know your background. Subtly display credentials or have a third party introduce you as an expert before you speak.",
    source: "French & Raven"
  },
  {
    day: 5,
    concept: "Coercive Power vs. Reward Power",
    definition: "Coercion creates resistance and decreased attraction; Reward creates increased attraction and low resistance.",
    application: "Avoid threats (coercion) unless absolutely necessary. Use rewards (praise, recognition, opportunity) to build influence that lasts even when you aren't watching.",
    source: "French & Raven"
  },

  // --- FROM PFEFFER (Power) ---
  {
    day: 6,
    concept: "The Performance Trap",
    definition: "The mistaken belief that good job performance is sufficient to acquire power or avoid being fired.",
    application: "Do not just keep your head down and work. You must make sure those in power notice your work. Being memorable is often more important than being right.",
    source: "Pfeffer, Power Ch. 1"
  },
  {
    day: 7,
    concept: "The Mere Exposure Effect",
    definition: "People prefer what is familiar to them. Repeated exposure increases positive affect and reduces uncertainty.",
    application: "Show up. Be seen. Be physically present in the hallways and meetings. Familiarity breeds comfort, and comfort leads to selection/promotion.",
    source: "Pfeffer (Zajonc research)"
  },
  {
    day: 8,
    concept: "Strategic Flattery",
    definition: "Flattery works because people crave self-enhancement and generally believe compliments are sincere/accurate.",
    application: "Compliment your boss or stakeholders. Even if it feels like 'sucking up,' it is effective because it fulfills their need to feel good about themselves.",
    source: "Pfeffer, Power Ch. 1"
  },
  {
    day: 9,
    concept: "Managing Up",
    definition: "The people responsible for your success are those above you. You must ensure they have a strong desire to see you succeed.",
    application: "Ask your boss regularly what is most critical to *them*. Tie your success to their ego and their personal wins.",
    source: "Pfeffer, Power Ch. 1"
  },

  // --- FROM WARMTH & COMPETENCE (Massey/Fiske) ---
  {
    day: 10,
    concept: "Warmth First, Competence Second",
    definition: "People judge warmth (intentions) before they judge competence (ability).",
    application: "Establish trust before you establish brilliance. Smile, make eye contact, and show you are 'on their side' before diving into the data.",
    source: "Massey, Warmth & Competence"
  },
  {
    day: 11,
    concept: "The Compensation Effect",
    definition: "A person perceived as high on one dimension (e.g., competence) is often assumed to be low on the other (e.g., warmth).",
    application: "If you are highly technical/competent, you must work extra hard to project warmth, or people will assume you are cold/arrogant.",
    source: "Massey, Warmth & Competence"
  },
  {
    day: 12,
    concept: "Non-Verbal Warmth",
    definition: "Perceptions of warmth are driven primarily by non-verbal behavior (smiles, energy, gestures).",
    application: "Your words don't convey warmth; your face does. Monitor your resting facial expression in meetings.",
    source: "Hickman et al. (2023)"
  },

  // --- FROM IBARRA (Authenticity Paradox) ---
  {
    day: 13,
    concept: "The Authenticity Paradox",
    definition: "Sticking to a rigid 'true self' can hinder growth. Feeling like a 'fake' is often a sign of growth.",
    application: "Don't use 'that's just not me' as an excuse. Fake it 'til you become it. Experiment with new leadership styles until they feel natural.",
    source: "Herminia Ibarra"
  },
  {
    day: 14,
    concept: "Chameleons vs. True-to-Selfers",
    definition: "High self-monitors (chameleons) adapt to situations and advance faster than 'true-to-selfers' who insist on transparency.",
    application: "Adapt your style to the room. Total transparency (baring your soul) can lose you credibility if the team needs a confident leader.",
    source: "Herminia Ibarra"
  },
  {
    day: 15,
    concept: "Outsight",
    definition: "Valuable external perspective gained by doing new things, rather than introspection (insight).",
    application: "Stop thinking and start acting. You change your mind by changing your behavior first. Plunge into new projects to discover a new self.",
    source: "Herminia Ibarra"
  },

  // --- FROM CARO (LBJ & Robert Moses) ---
  {
    day: 16,
    concept: "Creating Power Vacuums",
    definition: "Finding a moribund organization (like the 'Little Congress'), taking it over, and using it to create entrée to powerful people.",
    application: "Don't just join prestigious clubs. Find a sleepy committee, take it over, energize it, and use it as a platform to invite VIPs to speak.",
    source: "Robert Caro, Boss of Little Congress"
  },
  {
    day: 17,
    concept: "The Warp on the Loom",
    definition: "Robert Moses used the 'Public Authority' to gain independence from voters and elected officials.",
    application: "Seek structural independence. Try to control your own budget or revenue stream so you don't have to ask for permission for every move.",
    source: "Robert Caro, Power Broker"
  },
  {
    day: 18,
    concept: "Drafting the Rules",
    definition: "Moses buried powers in legal clauses (contracts) that no legislator read. Once signed, they were unbreakable.",
    application: "Pay attention to the details of contracts and bylaws. Power is often hidden in the fine print that others gloss over.",
    source: "Robert Caro, Power Broker"
  },

  // --- FROM SAMANTHA POWER (Sergio Vieira de Mello) ---
  {
    day: 19,
    concept: "Performance Legitimacy",
    definition: "Legitimacy isn't just granted by a title (or the UN); it must be earned by delivering tangible benefits quickly.",
    application: "Don't rely on your title. Secure a quick, visible win for your stakeholders (e.g., fixing the road, getting the computers) to earn the right to lead.",
    source: "Power, Chasing the Flame"
  },
  {
    day: 20,
    concept: "Selective Rule-Bending",
    definition: "Knowing when to break bureaucratic rules (like using UN cars for Timorese leaders) to maintain relationships and dignity.",
    application: "Don't hide behind 'policy' if it humiliates a partner. Take the heat for breaking a small rule if it builds a massive relationship bridge.",
    source: "Power, Chasing the Flame"
  },
  {
    day: 21,
    concept: "Adaptability",
    definition: "The ability to shift from an idealistic humanitarian approach to a pragmatic security-first approach when the situation demands.",
    application: "Don't be an ideologue. If the environment changes (e.g., from peace to violence), change your methods immediately.",
    source: "Power, Chasing the Flame"
  },

  // --- FROM CHARM & STEEL / TIT-FOR-TAT ---
  {
    day: 22,
    concept: "Charm and Steel",
    definition: "The most effective leaders combine the ability to get along (Soft Power) with the willingness to impose costs (Hard Power).",
    application: "Be nice, but have a line. If you are never willing to punish or impose costs, your niceness will be exploited.",
    source: "Massey & Tedeschi"
  },
  {
    day: 23,
    concept: "Tit-for-Tat Strategy",
    definition: "1. Be generous (start nice). 2. Be provocable (punish if they defect). 3. Be forgiving (return to nice if they fix it). 4. Be clear.",
    application: "Don't hold grudges, but don't be a doormat. Mirror the other person's behavior immediately to train them how to treat you.",
    source: "Axelrod, Evolution of Cooperation"
  },
  {
    day: 24,
    concept: "Support-Challenge",
    definition: "Growth occurs only when high support is combined with high challenge (The 'Authoritative' style).",
    application: "Like Coach Popovich: Tell them the brutal truth (Challenge) but love them to death (Support). You need both to get peak performance.",
    source: "Massey & Tedeschi"
  },

  // --- FROM BHIDE/STEVENSON (Honesty) ---
  {
    day: 25,
    concept: "Honesty as a Moral Choice",
    definition: "Honesty does not always pay economically. Treachery often pays. We choose honesty because we want to, not because it's profitable.",
    application: "Stop expecting a financial reward for your integrity. Do it for your self-image. If you expect it to 'pay' immediately, you will be disappointed.",
    source: "Bhide & Stevenson"
  },
  {
    day: 26,
    concept: "Cognitive Inertia",
    definition: "People tend to ignore bad behavior because they want to believe their original decision to trust was correct.",
    application: "If you made a mistake in trusting someone, admit it fast. Don't throw good money (or time) after bad just to avoid admitting you were conned.",
    source: "Bhide & Stevenson"
  },
  {
    day: 27,
    concept: "Retaliation is Rare",
    definition: "In the real business world, people rarely retaliate against trust-breakers because it is expensive and distracting.",
    application: "Don't assume bad actors will be punished by the market. Protect yourself upfront with contracts and verification.",
    source: "Bhide & Stevenson"
  },

  // --- FROM SCHUPPAN INTERVIEW ---
  {
    day: 28,
    concept: "Relationship First",
    definition: "Transactional data is useless without the relationship to execute on it. The relationship must precede the ask.",
    application: "Don't call only when you need something. Invest time in people when you have no 'ask.' That is when the real credit is built.",
    source: "David Schuppan"
  },
  {
    day: 29,
    concept: "The 'Go First' Rule",
    definition: "When trying to build a connection, you must give value first before expecting anything back.",
    application: "Figure out what they are excited about or need, and help them with that *before* you pitch your own deal.",
    source: "David Schuppan"
  },
  {
    day: 30,
    concept: "Active Curiosity",
    definition: "The ability to actively listen and understand what is driving the person across from you.",
    application: "Put away the phone. Ask questions about *them* and their background. People love to talk about themselves; let them.",
    source: "David Schuppan"
  },

  // --- FROM RONALD BURT (Social Capital) ---
  {
    day: 31,
    concept: "Structural Holes",
    definition: "Gaps between two social groups that are not connected. Bridging these holes creates immense value.",
    application: "Don't just network within your team. Connect the engineers to the marketers. Being the bridge between disconnected groups gives you unique information and control.",
    source: "Ronald Burt, Social Capital"
  },
  {
    day: 32,
    concept: "Information Arbitrage",
    definition: "The ability to move ideas from one group (where they are common) to another (where they are new and valuable).",
    application: "Listen to the problems in Department A. If Department B has already solved them, be the one to bring that solution over. You get credit for 'innovation' that is really just transfer.",
    source: "Ronald Burt, Social Capital"
  },
  {
    day: 33,
    concept: "Entrepreneurial Network",
    definition: "A network rich in non-redundant contacts (people who don't know each other).",
    application: "Audit your calendar. If everyone you meet already knows everyone else you meet, your network is redundant. Spend time with people who have zero connection to your current circle.",
    source: "Ronald Burt, Social Capital"
  },

  // --- FROM FRALIC / CAIN (Networking) ---
  {
    day: 34,
    concept: "Humility Markers",
    definition: "Acknowledging your own fallibility to put others at ease, especially when you have power.",
    application: "Start a pitch or critique with 'I could be wrong here...' or 'I'm wrong all the time, but...'. It disarms people and invites collaboration rather than defensiveness.",
    source: "Chris Fralic, Insanely Well-Connected"
  },
  {
    day: 35,
    concept: "The 'No Response Required' Rule",
    definition: "Ending outreach emails with an 'out' to make them low-pressure.",
    application: "End your update emails with 'No need to respond.' Paradoxically, giving people an out makes them more likely to read and appreciate your message.",
    source: "Chris Fralic, Insanely Well-Connected"
  },
  {
    day: 36,
    concept: "The Zone of Indifference",
    definition: "Preparing so thoroughly that you can look yourself in the eye and say 'I did everything I could,' regardless of the outcome.",
    application: "Do the 'Special Ops' recon before the meeting. Know their background, their recent news, and their interests. Win or lose, you won't have regrets about effort.",
    source: "Chris Fralic, Insanely Well-Connected"
  },
  {
    day: 37,
    concept: "Kindred Spirits",
    definition: "For introverts, networking isn't about 'working the room,' it's about finding the 2-3 people you genuinely enjoy.",
    application: "Stop trying to meet everyone. Find the people you actually like. Connect deeply with two people, then go back to your room and watch Netflix. That is a successful event.",
    source: "Susan Cain, Learn to Love Networking"
  },
  {
    day: 38,
    concept: "The 'Give the Speech' Hack",
    definition: "It is easier for introverts to be the speaker than to make small talk. Speaking confers status and people approach *you*.",
    application: "Volunteer to give a lightning talk or be on a panel. It gives people a reason to talk to you that isn't awkward small talk.",
    source: "Susan Cain, Learn to Love Networking"
  },

  // --- FROM HEATH BROTHERS (Made to Stick) ---
  {
    day: 39,
    concept: "The Curse of Knowledge",
    definition: "Once we know something, it is hard to imagine what it is like not to know it. We assume others hear the tune we are tapping.",
    application: "Assume your audience knows *nothing* about your jargon. Explain it to your grandmother. If she doesn't get it, your message is 'cursed.'",
    source: "Heath Brothers, Made to Stick"
  },
  {
    day: 40,
    concept: "SUCCESs Framework",
    definition: "Simple, Unexpected, Concrete, Credible, Emotional, Stories.",
    application: "Check your presentation against this list. Is it Concrete (sensory language)? Is it Unexpected (breaking a pattern)? Does it tell a Story?",
    source: "Heath Brothers, Made to Stick"
  },
  {
    day: 41,
    concept: "Unexpectedness",
    definition: "To get attention, you must violate a schema (a guessing pattern).",
    application: "Don't start with the boring background. Start with a mystery or a surprising fact that breaks their 'guessing machine' and makes them lean in.",
    source: "Heath Brothers, Made to Stick"
  },
  {
    day: 42,
    concept: "Concreteness",
    definition: "Speaking in terms of human actions and sensory information, not abstractions.",
    application: "Don't say 'maximize shareholder value.' Say 'Put a man on the moon and return him safely by the end of the decade.' Use physical nouns and verbs.",
    source: "Heath Brothers, Made to Stick"
  },

  // --- FROM MACHIAVELLI (The Prince) ---
  {
    day: 43,
    concept: "The Reality of Vices",
    definition: "A leader who tries to act virtuously in every regard will come to ruin among so many who are not virtuous.",
    application: "Don't be naive. Understand that others may play dirty. You don't have to be evil, but you must know how not to be good if necessity demands it.",
    source: "Machiavelli, The Prince (Ch XV)"
  },
  {
    day: 44,
    concept: "Reputation Management",
    definition: "It is not necessary to *have* all the qualities, but it is very necessary to *appear* to have them.",
    application: "Manage your optics. You can be frugal (which people call miserly) if it allows you to be generous when it really counts (like defending the state/company).",
    source: "Machiavelli, The Prince (Ch XV)"
  },

  // --- FROM LEVERAGE INVENTORY ---
  {
    day: 45,
    concept: "Smart Power",
    definition: "The ability to combine Hard Power (coercion) and Soft Power (attraction) based on the context.",
    application: "Don't just have one gear. Analyze the situation. Does this moment need a hug (Soft) or a hammer (Hard)? Using the wrong tool for the context is fatal.",
    source: "Massey, Leverage Inventory"
  },
  {
    day: 46,
    concept: "Allocentrism",
    definition: "An 'other' orientation. Actively seeking others' interests and considering their preferences.",
    application: "Before you negotiate, write down the other person's victory speech. What do they need to take back to their people to look like a winner?",
    source: "Massey, Leverage Inventory"
  },
  {
    day: 47,
    concept: "Intentionality",
    definition: "Relentless pursuit of goals, eschewing distractions and secondary rewards.",
    application: "Be willing to trade 'lesser evils' for the greater goal. Don't get distracted by petty slights if ignoring them helps you win the war.",
    source: "Massey, Leverage Inventory (Sergio de Mello ex.)"
  },
  {
    day: 48,
    concept: "Situation Awareness",
    definition: "The perception of elements in the environment and the projection of their status in the near future.",
    application: "Don't fight the last war. Just because a tactic worked in your last job doesn't mean it will work here. Re-read the room constantly.",
    source: "Massey, Leverage Inventory"
  },
  {
    day: 49,
    concept: "Agency",
    definition: "Shaping situations rather than accepting them. Challenging the status quo.",
    application: "Don't wait for permission. If the rules say you can't do it, check if the rules are actual laws or just habits. Robert Moses built bridges by ignoring 'habits'.",
    source: "Massey, Leverage Inventory"
  },
  {
    day: 50,
    concept: "Team-Building",
    definition: "Building excitement and cohesion around the essence of the group.",
    application: "Create a shared identity. Use 'we' language. Remind the team *why* they are a specific, special group distinct from everyone else.",
    source: "Massey, Leverage Inventory"
  },

  // --- ARISTOTLE (Rhetoric) ---
  {
    day: 51,
    concept: "Ethos (Credibility)",
    definition: "Persuasion through the character and credibility of the speaker.",
    application: "Establish your authority before you argue. Share your track record or have someone introduce you. If they trust you, they will trust your argument.",
    source: "Aristotle, Rhetoric"
  },
  {
    day: 52,
    concept: "Logos (Logic)",
    definition: "Persuasion through reasoning, evidence, and data.",
    application: "Show your math. Use clear premises and conclusions. Logic is essential for justifying decisions, even if emotion is what triggers the action.",
    source: "Aristotle, Rhetoric"
  },
  {
    day: 53,
    concept: "Pathos (Emotion)",
    definition: "Persuasion by appealing to the audience's emotions and sympathies.",
    application: "Don't just show a chart; tell the story of the human impact. People move when they *feel*. Connect your data to their hopes or fears.",
    source: "Aristotle, Rhetoric"
  },

  // --- CIALDINI (Harnessing Science) ---
  {
    day: 54,
    concept: "Liking (The Principle of Liking)",
    definition: "People like those who like them. We are more likely to be influenced by people we like.",
    application: "Uncover real similarities and offer genuine praise. Find a common hobby or interest before diving into business.",
    source: "Cialdini, Harnessing the Science"
  },
  {
    day: 55,
    concept: "Consistency (Commitment)",
    definition: "People align with their clear commitments. Once they take a stand, they prefer to stick to it.",
    application: "Make commitments active, public, and voluntary. Get them to write it down or say it in a meeting. They will be far less likely to back out.",
    source: "Cialdini, Harnessing the Science"
  },
  {
    day: 56,
    concept: "Authority (The Principle of Authority)",
    definition: "People defer to experts. They need to know you are an authority before they follow you.",
    application: "Expose your expertise; don't assume it's self-evident. Display diplomas, mention past successes, or have a colleague vouch for your credentials.",
    source: "Cialdini, Harnessing the Science"
  },
  {
    day: 57,
    concept: "Scarcity (The Principle of Scarcity)",
    definition: "People want more of what they can have less of. Perceived scarcity generates demand.",
    application: "Highlight unique benefits and exclusive information. Frame offers in terms of what they stand to lose if they don't act now.",
    source: "Cialdini, Harnessing the Science"
  },

  // --- JANETTE SADIK-KHAN (Transportation Chief) ---
  {
    day: 58,
    concept: "Data-Driven Innovation",
    definition: "Using cold, hard data to defend controversial changes against emotional opposition.",
    application: "When people complain about 'feeling' unsafe, show them the accident statistics. Data is your shield against political backlash.",
    source: "Grynbaum, Kudos & Criticism"
  },
  {
    day: 59,
    concept: "The 'Pilot' Strategy",
    definition: "Implementing changes with temporary materials (paint, lawn chairs) to prove the concept before pouring concrete.",
    application: "Don't wait for the perfect permanent solution. Do a cheap, reversible pilot. It lowers the barrier to approval and proves the concept in real time.",
    source: "Grynbaum, Kudos & Criticism"
  },
  {
    day: 60,
    concept: "Managing Up vs. Down",
    definition: "Success requires not just managing your team (down) but managing the politicians and bosses (up) who can fire you.",
    application: "You can be right on the technical details and still lose your job if you alienate the stakeholders. Don't neglect the politics for the policy.",
    source: "Grynbaum, Kudos & Criticism"
  },

  // --- HEIDI ROIZEN (Venture Capitalist) ---
  {
    day: 61,
    concept: "Consistency > Frequency",
    definition: "Relationships are maintained by consistent, reliable behavior, not necessarily by frequent contact.",
    application: "You don't need to call everyone every week. But when you do call, or when you promise something, deliver 100%. That builds trust that lasts for years.",
    source: "Heidi Roizen Case"
  },
  {
    day: 62,
    concept: "The 'Nucleus' Strategy",
    definition: "Connecting deeply with the 'nuclei' of other networks allows you to tap into vast groups without knowing everyone individually.",
    application: "Identify the super-connectors in other industries. Build a deep relationship with them, and you effectively gain access to their entire network.",
    source: "Heidi Roizen Case"
  },
  {
    day: 63,
    concept: "Win-Win Connections",
    definition: "Only making introductions when it benefits *both* parties, not just the one asking for the favor.",
    application: "Protect your network. Don't forward every request. Curate introductions so that both sides thank you afterwards. Be the filter, not the pipe.",
    source: "Heidi Roizen Case"
  },

  // --- RODERICK KRAMER (The Harder They Fall) ---
  {
    day: 64,
    concept: "Genius-to-Folly Syndrome",
    definition: "The tendency for successful leaders to believe their own hype, leading to overconfidence and eventual failure.",
    application: "Success is dangerous. When you are winning, force yourself to listen to dissenters. Don't believe you are exempt from the rules that govern others.",
    source: "Roderick Kramer, Harder They Fall"
  },
  {
    day: 65,
    concept: "Winner-Wants-All Mindset",
    definition: "The dangerous shift from wanting to win to feeling *entitled* to win everything, leading to greed and recklessness.",
    application: "Check your entitlement. Just because you worked hard doesn't mean you deserve the company jet for personal trips. Greed is a career-killer.",
    source: "Roderick Kramer, Harder They Fall"
  },
  {
    day: 66,
    concept: "Constructive Paranoia",
    definition: "Sweating the small stuff and constantly scanning for what could go wrong, even in good times.",
    application: "Adopt Andy Grove's mindset: 'Only the paranoid survive.' Don't get comfortable. Look for the cracks in the foundation before they become chasms.",
    source: "Roderick Kramer, Harder They Fall"
  },

  // --- SAUL ALINSKY (Rules for Radicals) ---
  {
    day: 67,
    concept: "The Ethics of Means and Ends",
    definition: "The morality of a tactic depends on your position of power. 'The end justifies the means' is the rule of the man of action.",
    application: "Don't be paralyzed by abstract ethics. Ask: 'Does this particular end justify this particular means?' If you are fighting for survival, the rules change.",
    source: "Saul Alinsky, Rules for Radicals"
  },
  {
    day: 68,
    concept: "Political Jiu-Jitsu",
    definition: "Using the weight of the opposition against them. Forcing the enemy to live up to their own book of rules.",
    application: "If an institution claims to be benevolent, demand they act like it. Their hypocrisy will crush them. Use their own stated values as a lever.",
    source: "Saul Alinsky, Rules for Radicals"
  },
  {
    day: 69,
    concept: "Power is Not Static",
    definition: "Power is not a fixed possession; it is a relationship. It changes constantly based on action and reaction.",
    application: "Never assume you are powerless. Power shifts. By acting (or refusing to act), you change the equation. Disrupt the status quo to generate new power.",
    source: "Saul Alinsky, Rules for Radicals"
  },

  // --- DONNA DUBINSKY (Apple Case) ---
  {
    day: 70,
    concept: "Constructive Dissension",
    definition: "The willingness to challenge authority (even Steve Jobs) when you have the data and conviction that they are wrong.",
    application: "Don't be a 'yes man.' If you know your domain better than the boss, stand your ground. Companies need friction to find the truth.",
    source: "Donna Dubinsky Case"
  },
  {
    day: 71,
    concept: "The 'Go-to-Hell' Fund",
    definition: "Having enough financial independence to be able to walk away from a job gives you the freedom to act with integrity.",
    application: "Build a savings cushion. It allows you to take risks and speak truth to power because you aren't terrified of being fired tomorrow.",
    source: "Donna Dubinsky Case"
  },
  {
    day: 72,
    concept: "The Ultimatum",
    definition: "Betting your career on a critical issue. Using your resignation as the ultimate leverage.",
    application: "Use this rarely, if ever. But know that your ultimate power is your refusal to participate. If you draw a line in the sand, be ready to cross it.",
    source: "Donna Dubinsky Case"
  },

  // --- TUNA WARS (PNA / Collective Action) ---
  {
    day: 73,
    concept: "Strength in Numbers",
    definition: "Small, weak players can dictate terms to powerful ones if they band together and act as a cartel.",
    application: "Don't fight giants alone. Form a coalition. If you control a critical asset (like the supply of tuna or talent), collective bargaining changes the game.",
    source: "The Saudi Arabia of Sashimi"
  },
  {
    day: 74,
    concept: "Reframing the Asset",
    definition: "Shifting the mindset from 'we are poor islands' to 'we are the Saudi Arabia of Sashimi.'",
    application: "Change the narrative. You aren't a 'junior employee'; you are the 'gatekeeper of the data.' How you define your asset defines your power.",
    source: "The Saudi Arabia of Sashimi"
  },
  {
    day: 75,
    concept: "The Vessel Day Scheme",
    definition: "Controlling the *input* (fishing days) rather than just the output to create scarcity and drive up value.",
    application: "Don't just sell your labor cheaply. Limit access. By restricting supply (your time/availability), you increase its value.",
    source: "The Saudi Arabia of Sashimi"
  },

  // --- MORE GEMS (Previous Batch) ---
  {
    day: 76,
    concept: "Ridicule",
    definition: "Man's most potent weapon. It is almost impossible to counterattack ridicule. It infuriates the opposition, who then react to your advantage.",
    application: "If you can't beat them with logic, mock the absurdity of their position. Laughter undermines authority faster than arguments.",
    source: "Saul Alinsky, Rules for Radicals"
  },
  {
    day: 77,
    concept: "The Task Force Trap",
    definition: "When leadership wants to avoid a decision, they form a task force. It diffuses responsibility and delays action.",
    application: "Beware the 'committee.' If you want something done, assign a Direct Responsible Individual (DRI). If you want it killed, form a task force.",
    source: "Donna Dubinsky Case"
  },
  {
    day: 78,
    concept: "Rapid Implementation",
    definition: "Speed is a weapon. Moving faster than the bureaucracy can react allows you to establish facts on the ground.",
    application: "Don't ask for permission for every step. Do it, then apologize. By the time they tell you to stop, you've already proved it works.",
    source: "Janette Sadik-Khan"
  },
  {
    day: 79,
    concept: "The Sleeper Effect",
    definition: "The persuasive impact of a message increases over time as the source (which may be discounted) is forgotten but the message remains.",
    application: "Keep repeating your core message. Even if people dismiss you now, the idea will stick in their subconscious and they may adopt it later as their own.",
    source: "French & Raven (referenced)"
  },
  {
    day: 80,
    concept: "Personal Touch",
    definition: "Even in high-tech or high-stakes environments, personal gestures (handwritten notes, phone calls) differentiate you.",
    application: "In a world of email, send a handwritten thank you note. It signals that you invested time, the most scarce resource of all.",
    source: "Heidi Roizen Case"
  },

  // --- NEW GEMS (Final Batch) ---
  
  // FROM ROBERT SAPOLSKY (Baboons)
  {
    day: 81,
    concept: "Rank and Physiology",
    definition: "Rank determines health. Low-ranking individuals have higher stress hormones and poorer health outcomes due to lack of control.",
    application: "Seek control over your work environment. Even if you aren't the CEO, find a domain where you have autonomy. It reduces stress and improves performance.",
    source: "Sapolsky, A Primate's Memoir"
  },
  {
    day: 82,
    concept: "Social Affiliation as a Buffer",
    definition: "In unstable times, social affiliation (grooming, sitting together) protects against stress more than rank does.",
    application: "When the company is in chaos, don't just fight for status. Build strong peer relationships. Your network is your stress buffer.",
    source: "Sapolsky, A Primate's Memoir"
  },
  {
    day: 83,
    concept: "The 'Nick' Strategy",
    definition: "A newcomer can dominate by being fearless, disciplined, and playing dirty (breaking norms), even against established hierarchies.",
    application: "If you are the underdog, don't play by the incumbent's rules. Surprise them with audacity. But beware: being mean makes you enemies.",
    source: "Sapolsky, A Primate's Memoir"
  },

  // FROM LEHMAN BROTHERS (The Fall)
  {
    day: 84,
    concept: "The Mr. Inside / Mr. Outside Trap",
    definition: "Assuming that a brilliant 'Mr. Inside' (operator) will be content staying in the shadow of a 'Mr. Outside' (visionary).",
    application: "Don't take your 'Number 2' for granted. Give them public credit and a clear path to advancement, or they will resent and eventually depose you.",
    source: "Auletta, The Fall of Lehman Brothers"
  },
  {
    day: 85,
    concept: "Ignoring the Board",
    definition: "A classic managerial mistake: allowing a contentious board to meet without you.",
    application: "Never let your critics meet alone. Be in the room where it happens. If you are absent, they will organize against you.",
    source: "Auletta, The Fall of Lehman Brothers"
  },
  {
    day: 86,
    concept: "Trader vs. Banker Culture",
    definition: "The conflict between short-term profit generators (traders) and long-term relationship builders (bankers).",
    application: "Understand the culture war in your firm. If you reward one group disproportionately (bonuses), you risk a civil war that can destroy the firm.",
    source: "Auletta, The Fall of Lehman Brothers"
  },

  // FROM SAUL ALINSKY (Communication)
  {
    day: 87,
    concept: "Communication is Two-Way",
    definition: "Communication only happens when the other party understands. If they don't understand, you haven't communicated.",
    application: "Don't blame the listener. If they didn't get it, you failed. Reframe your message in *their* experience, not yours.",
    source: "Saul Alinsky, Rules for Radicals (Ch 5)"
  },
  {
    day: 88,
    concept: "Getting Within Experience",
    definition: "People only understand things in terms of their own experience. You must enter their world to lead them.",
    application: "Don't use abstract stats. Use analogies from their daily life. 'This costs as much as driving from Chicago to New York' hits harder than '$500'.",
    source: "Saul Alinsky, Rules for Radicals (Ch 5)"
  },
  {
    day: 89,
    concept: "Guided Questioning",
    definition: "Leading a group to a decision by asking loaded questions rather than giving orders, so they feel they made the decision.",
    application: "Don't tell them the strategy. Ask questions that reveal the flaws in the bad options until the right option is the only one left.",
    source: "Saul Alinsky, Rules for Radicals (Ch 5)"
  },

  // FROM BANAJI/BAZERMAN (Unconscious Bias)
  {
    day: 90,
    concept: "Implicit Prejudice",
    definition: "Bias that emerges from unconscious beliefs, distinct from conscious values.",
    application: "Don't trust your 'gut' on hiring. It is biased. Use structured criteria and diverse interview panels to check your blind spots.",
    source: "Banaji et al., How (Un)ethical Are You?"
  },
  {
    day: 91,
    concept: "In-Group Favoritism",
    definition: "Granting favors to people like you (alma mater, race, etc.) effectively discriminates against those who are different.",
    application: "Be aware of who you are helping. Are you only mentoring people who remind you of yourself? Actively seek to mentor someone different.",
    source: "Banaji et al., How (Un)ethical Are You?"
  },
  {
    day: 92,
    concept: "Overclaiming Credit",
    definition: "The tendency for every member of a group to believe they contributed more than they actually did (sum > 100%).",
    application: "Before claiming credit, ask the team to list what *others* did. Unpacking the work of others reduces your own ego-inflation.",
    source: "Banaji et al., How (Un)ethical Are You?"
  },

  // FROM JANETTE SADIK-KHAN (Urban Reengineer)
  {
    day: 93,
    concept: "Bureaucracy Hacking",
    definition: "Finding the path of least resistance. If capital funds take years, use maintenance funds (paint/planters) to change the streetscape overnight.",
    application: "Don't accept the 'long way' as the only way. Look for the budget line item that allows you to act *now* without 10 approvals.",
    source: "Janette Sadik-Khan Profile"
  },
  {
    day: 94,
    concept: "Data as a Weapon",
    definition: "Using irrefutable statistics (e.g., safety data) to silence emotional opposition.",
    application: "When opponents scream about 'traffic,' hit them with 'injuries are down 63%.' Emotional arguments die in the face of hard safety data.",
    source: "Janette Sadik-Khan Profile"
  },
  {
    day: 95,
    concept: "The Power of Pilots",
    definition: "Temporary changes (paint/chairs) are harder to argue against than permanent construction, but they create a new status quo.",
    application: "Launch a 'pilot program.' It feels less threatening to opponents, but once it's popular, it becomes politically impossible to remove.",
    source: "Janette Sadik-Khan Profile"
  },

  // FROM PFEFFER (Power Intro)
  {
    day: 96,
    concept: "The Just-World Hypothesis",
    definition: "The misguided belief that the world is fair and good things happen to good people. This blinds you to political danger.",
    application: "Stop expecting fairness. Bad people often win. Acknowledge this reality so you can prepare for and counter their moves.",
    source: "Pfeffer, Power (Intro)"
  },
  {
    day: 97,
    concept: "Self-Handicapping",
    definition: "Preemptively surrendering or not trying hard enough to protect your self-esteem from the possibility of failure.",
    application: "Don't tell yourself 'I don't want to play politics' just because you are afraid of losing. Admit you want power and go for it.",
    source: "Pfeffer, Power (Intro)"
  },
  {
    day: 98,
    concept: "Get Noticed",
    definition: "Performance is not enough. You must ensure those in power *know* what you are accomplishing.",
    application: "Don't be the 'foundation guy' who is only noticed when he's gone. Send weekly updates. Market your wins. Be visible.",
    source: "Pfeffer, Power (Ch 1)"
  },

  // FROM SUSAN CAIN (Networking)
  {
    day: 99,
    concept: "The 'No Small Talk' Rule",
    definition: "Deep connection is more energizing than small talk. Skip the weather; ask what they are passionate about.",
    application: "Ask 'What are you working on that you're excited about?' instead of 'What do you do?' It opens the door to real connection.",
    source: "Susan Cain, Learn to Love Networking"
  },
  {
    day: 100,
    concept: "The Helper's High",
    definition: "Focusing on what you can *give* rather than get reduces networking anxiety and builds real social capital.",
    application: "Enter every room asking 'How can I help one person here?' It removes the pressure to 'sell' yourself and makes you valuable.",
    source: "Susan Cain, Learn to Love Networking"
  }
];

// -----------------------------------------------------------------------------
// APP LOGIC
// -----------------------------------------------------------------------------

export default function App() {
  // State to track the "current" day being viewed
  // We initialize based on the actual day of the year, but allow navigation
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentDate, setCurrentDate] = useState(new Date());

  useEffect(() => {
    // Calculate the day of the year (0-365) to select the daily topic
    const start = new Date(currentDate.getFullYear(), 0, 0);
    const diff = currentDate - start;
    const oneDay = 1000 * 60 * 60 * 24;
    const dayOfYear = Math.floor(diff / oneDay);
    
    // Use modulo operator (%) to loop through the topics if we run out of unique ones
    setCurrentIndex(dayOfYear % influenceTopics.length);
  }, []);

  const topic = influenceTopics[currentIndex];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % influenceTopics.length);
    // Artificially advance the date for the visual effect
    const nextDay = new Date(currentDate);
    nextDay.setDate(currentDate.getDate() + 1);
    setCurrentDate(nextDay);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + influenceTopics.length) % influenceTopics.length);
    const prevDay = new Date(currentDate);
    prevDay.setDate(currentDate.getDate() - 1);
    setCurrentDate(prevDay);
  };

  // Format date for display
  const monthName = currentDate.toLocaleString('default', { month: 'short' }).toUpperCase();
  const dayNum = currentDate.getDate();
  const dayName = currentDate.toLocaleString('default', { weekday: 'long' });

  return (
    <div className="min-h-screen bg-stone-200 flex flex-col items-center justify-center p-4 font-sans text-slate-800">
      
      {/* Header Info */}
      <div className="mb-8 text-center opacity-80">
        <h1 className="text-xl font-bold tracking-widest text-stone-600 uppercase">Topics in Influence</h1>
        <p className="text-sm italic">Daily Concepts for Behavior Change</p>
      </div>

      {/* The Calendar Card */}
      <div className="relative w-full max-w-md bg-white rounded-lg shadow-2xl overflow-hidden transform transition-all duration-300 hover:scale-[1.01]">
         
        {/* Top "Tear Off" Section */}
        <div className="bg-red-600 h-24 flex items-center justify-between px-6 relative">
           {/* Perforation holes visual */}
           <div className="absolute top-0 left-0 w-full h-2 bg-stone-200 opacity-20" style={{backgroundImage: 'radial-gradient(circle, #333 1px, transparent 1px)', backgroundSize: '10px 10px'}}></div>
           
           {/* Date Display */}
           <div className="text-white text-center leading-none">
             <div className="text-xl font-bold tracking-widest opacity-90">{monthName}</div>
             <div className="text-5xl font-extrabold">{dayNum}</div>
           </div>

           <div className="text-white text-right opacity-90">
             <div className="text-sm font-medium uppercase tracking-wide">{dayName}</div>
             <div className="text-xs opacity-75">Topic #{currentIndex + 1}</div>
           </div>
        </div>

        {/* Content Body */}
        <div className="p-8 pb-12 bg-white relative">
          {/* Paper Texture Overlay (Subtle) */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{backgroundImage: `url("data:image/svg+xml,%3Csvg width='20' height='20' viewBox='0 0 20 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23000000' fill-opacity='1' fill-rule='evenodd'%3E%3Ccircle cx='3' cy='3' r='3'/%3E%3Ccircle cx='13' cy='13' r='3'/%3E%3C/g%3E%3C/svg%3E")`}}></div>

          <div className="relative z-10">
            {/* The Main Concept */}
            <div className="mb-8 text-center border-b-2 border-stone-100 pb-6">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-2 leading-tight">
                {topic.concept}
              </h2>
              <div className="text-xs font-bold text-red-500 uppercase tracking-widest flex items-center justify-center gap-1">
                <BookOpen size={12} />
                {topic.source}
              </div>
            </div>

            {/* The Definition */}
            <div className="mb-6">
              <h3 className="text-sm font-bold text-stone-400 uppercase tracking-wider mb-2 flex items-center gap-2">
                <Info size={16} /> Definition
              </h3>
              <p className="text-lg leading-relaxed text-slate-700 font-serif italic">
                "{topic.definition}"
              </p>
            </div>

            {/* The Prescription / Application */}
            <div className="bg-stone-50 p-4 rounded-lg border-l-4 border-red-500">
              <h3 className="text-sm font-bold text-stone-500 uppercase tracking-wider mb-2">
                Actionable Prescription
              </h3>
              <p className="text-base text-slate-800 font-medium">
                {topic.application}
              </p>
            </div>
          </div>
        </div>

        {/* Footer / Controls */}
        <div className="bg-stone-100 p-4 flex justify-between items-center text-stone-500 border-t border-stone-200">
          <button 
            onClick={handlePrev}
            className="p-2 hover:bg-stone-200 rounded-full transition-colors flex items-center gap-1 text-sm font-semibold hover:text-slate-800"
          >
            <ChevronLeft size={18} /> Prev
          </button>
          
          <button 
             onClick={() => alert("Simulating 'Share to Socials' - Great for Viral Loops!")}
             className="p-2 hover:bg-stone-200 rounded-full text-stone-400 hover:text-red-500 transition-colors"
          >
            <Share2 size={18} />
          </button>

          <button 
            onClick={handleNext}
            className="p-2 hover:bg-stone-200 rounded-full transition-colors flex items-center gap-1 text-sm font-semibold hover:text-slate-800"
          >
            Next <ChevronRight size={18} />
          </button>
        </div>
      </div>

      <div className="mt-8 text-stone-400 text-xs text-center max-w-xs">
        <p>This project is a personal distillation of course concepts designed to influence future behavior.</p>
      </div>
    </div>
  );
}
