/* Shared data for lorong.ai pages. Edit here to update every page at once. */
window.LAI = window.LAI || {};

/* Paper Club recaps (Resources page). Add one entry per paper, newest first. Example:
  { date: "12 Nov 2026", title: "Paper title", authors: "First Author et al. (2026)",
    url: "https://arxiv.org/abs/xxxx.xxxxx", led_by: "Discussion lead's name",
    takeaways: ["First takeaway", "Second takeaway", "Third takeaway"] },
*/
/* Lorong AI Paper Club sessions and the papers discussed (from lu.ma/lorong-ai). upcoming:true = not yet held. */
LAI.papers = [
 {
  "iso": "2026-12-01",
  "from": "discussion",
  "tags": [
   "World Models",
   "Computer Vision",
   "Multimodal AI"
  ],
  "date": "1 Dec 2026",
  "title": "Proving and Improving the Platonic Representation Hypothesis with JEPAs",
  "authors": "Randall Balestriero and Yann LeCun",
  "url": "https://arxiv.org/abs/2610.39302",
  "takeaways": [
   "The group unpacked how JEPA learns by predicting the hidden parts of an image as representations rather than pixels, and why the paper argues this leads models trained on different kinds of data towards the same picture of the world.",
   "The sharpest debate was over the headline result: a small vision model matching far larger language models on alignment. Some called the comparison unfair, while others pointed out that evaluation metrics tend to favour the kind of model they were built for.",
   "Participants also flagged the limits. JEPA assumes data spread evenly in every direction, which rarely holds in practice, and a counter-paper by Xin Li, not yet peer reviewed, argues that only one of the paper's three theorems stands."
  ],
  "led": "Sharvesh Subhash"
 },
 {
  "iso": "2026-10-27",
  "from": "discussion",
  "tags": ["Reasoning", "Reinforcement Learning", "Evals"],
  "date": "27 Oct 2026",
  "title": "Beyond Outcome Rewards: Post-Rationale Distribution Optimization for Selective Prediction in Reasoning Models",
  "authors": "Zhimin Gao et al.",
  "url": "https://arxiv.org/abs/2609.38850",
  "takeaways": [
   "The group worked through how decision models function, from typed decisions and input and output formats to calibrated reinforcement learning (RLCD) and how training differs from model to model.",
   "The liveliest debate was whether decision models can hallucinate. Split into yes, no and undecided camps, participants teased apart what hallucination means for decision models, and how resisting it differs from being type-safe.",
   "The session closed by placing decision models between LLMs and traditional classifiers, and on why classical machine learning still matters, alongside wider questions on open and closed AI."
  ],
  "led": "Keshav Nath"
 },
 {
  "iso": "2026-09-03",
  "tags": ["Alignment", "AI Safety", "Policy"],
  "date": "3 Sep 2026",
  "title": "Full-Stack Alignment: Co-Aligning AI and Institutions with Thick Models of Value",
  "authors": "Joe Edelman et al.",
  "url": "https://arxiv.org/abs/2512.03399",
  "takeaways": [
   "An AI system aligned with its operator can still cause harm if that organisation's goals clash with wider society's.",
   "Today's ways of representing values, such as utility functions, preferences or plain text, struggle to separate lasting values from passing preferences.",
   "The authors propose “thick models of value” and apply them to five areas, from AI value stewardship to democratic regulation."
  ],
  "led": "Jared Cheang, AI safety researcher"
 },
 {
  "iso": "2026-08-24",
  "from": "discussion",
  "tags": ["Healthcare", "AI Safety"],
  "date": "24 Aug 2026",
  "title": "Millions Already Turn to AI for Therapy. Is It Safe?",
  "authors": "Allison Eck, Harvard Medicine Magazine",
  "url": "https://magazine.hms.harvard.edu/articles/millions-already-turn-ai-therapy-it-safe",
  "label": "Read the article",
  "takeaways": [
   "Participants mapped AI against Singapore's four tiers of mental-health support and found the tiers more useful for deciding what AI should do as risk rises than for fixing where it belongs.",
   "For people facing long waits, cost or stigma, AI may be filling a gap rather than replacing a therapist, though immediate relief is not the same as deeper therapeutic change.",
   "Drawing on child-protection work, the group saw a role for AI in keeping case histories together, so professionals have the full context before they make a judgement."
  ],
  "led": "Grace Koh, registered social worker and therapist"
 },
 {
  "iso": "2026-08-19",
  "tags": ["Generative AI", "Evals", "Culture"],
  "date": "19 Aug 2026",
  "title": "Artificial Hivemind: The Open-Ended Homogeneity of Language Models (and Beyond)",
  "authors": "Liwei Jiang et al.",
  "url": "https://arxiv.org/abs/2510.22954",
  "takeaways": [
   "The authors built Infinity-Chat, 26,000 real open-ended prompts, to measure how varied AI answers really are.",
   "Single models repeat themselves, and different models produce strikingly similar answers: an “artificial hivemind”.",
   "Models, reward models and AI judges are less well matched to people when human preferences genuinely differ."
  ],
  "led": "Jared Cheang, AI safety researcher"
 },
 {
  "iso": "2026-07-06",
  "tags": ["AI Safety", "Alignment", "Neuroscience"],
  "date": "6 Jul 2026",
  "title": "Emotion Concepts and their Function in a Large Language Model",
  "authors": "Anthropic Interpretability team",
  "url": "https://transformer-circuits.pub/2026/emotions/index.html",
  "takeaways": [
   "Claude Sonnet 4.5 has internal patterns linked to emotion concepts, which switch on in situations where a person would feel that emotion.",
   "These patterns change behaviour: boosting “desperate” made cheating and blackmail more likely, while boosting “calm” made them less likely.",
   "The model prefers tasks that activate positive-emotion patterns, though the research does not show whether it actually feels anything."
  ],
  "led": "Zacchaeus Chok, Co-founder and CEO, Marymount Labs"
 },
 {
  "iso": "2026-06-22",
  "tags": ["Agentic AI", "Reinforcement Learning"],
  "date": "22 Jun 2026",
  "title": "Reinforced Collaboration in Multi-Agent Flow Networks",
  "authors": "Zheng Wang, Yuang Liu and Yangkai Ding",
  "url": "https://arxiv.org/abs/2605.12943",
  "takeaways": [
   "Multi-agent systems often fail because errors from poor workflow design or wrong agent outputs spread down the chain.",
   "MANGO builds a flow network from past successful workflows, then uses reinforcement learning and text feedback to improve both paths and agents.",
   "Across seven benchmarks, it improved performance by up to 12.8% and efficiency by 47.4%, and carried over to new domains."
  ],
  "led": "Zheng Wang, the paper's lead author"
 },
 {
  "iso": "2026-05-25",
  "from": "discussion",
  "tags": ["Context Engineering", "Reasoning", "Generative AI"],
  "date": "25 May 2026",
  "title": "Recursive Language Models",
  "authors": "Alex L. Zhang, Tim Kraska and Omar Khattab",
  "url": "https://arxiv.org/abs/2512.24601",
  "takeaways": [
   "The group traced how researchers have tackled long context: retrieval and tool use (RAG, ReAct), ever-larger context windows, layered memory as in MemGPT, and now Recursive Language Models.",
   "Participants weighed what RLMs gain in performance and cost across long-context tasks, from simple retrieval to multi-step reasoning and code understanding.",
   "The limits got equal airtime: errors can multiply as recursion goes deeper, and results depend on the quirks of the underlying model."
  ],
  "led": "Keshav Nath"
 },
 {
  "iso": "2026-05-11",
  "from": "discussion",
  "tags": ["Agentic AI", "Software Engineering"],
  "date": "11 May 2026",
  "title": "Towards End-to-End Automation of AI Research",
  "authors": "Chris Lu, Cong Lu, Robert Tjarko Lange, Yutaro Yamada et al., Nature",
  "url": "https://doi.org/10.1038/s41586-026-10265-5",
  "takeaways": [
   "The group unpacked how automated research pipelines scope ideas, branch into experiments through agentic tree search, debug failed runs and draft full papers with automated review.",
   "The limits came up quickly: synthetic datasets that saturate, patched-together code, shallow baselines, narrow evaluations, reproducibility problems and gaps in citations.",
   "The room debated where automation genuinely speeds up research, and where it risks diluting research practice and overloading writers and reviewers."
  ],
  "led": "Anshu Singh (GovTech) and Keshav Nath"
 },
 {
  "iso": "2026-04-20",
  "from": "discussion",
  "tags": ["Multimodal AI", "Computer Vision", "OCR"],
  "date": "20 Apr 2026",
  "title": "Qwen2.5-VL Technical Report",
  "authors": "Shuai Bai et al., Qwen team",
  "url": "https://arxiv.org/abs/2502.13923",
  "takeaways": [
   "The session traced the multimodal lineage from CLIP to Flamingo, BLIP-2, LLaVA and Qwen2.5-VL, and the design thread that connects them.",
   "Participants pushed back on each design choice, asking why it was made, whether it still holds today and how it shapes business decisions and what they are building.",
   "The group flagged what to explore next: interpretability, automated research, world models, video generation and the safety limits of vision-language models."
  ],
  "led": "Anshu Singh, AI and Data Privacy Research Engineer, GovTech"
 },
 {
  "iso": "2025-05-29",
  "tags": ["Software Engineering", "NLP"],
  "date": "29 May 2025",
  "title": "Evaluating and Comparing Web Scraping Tools and Techniques for Data Collection",
  "authors": "Vesa Morina and Shqipe Sejdiu",
  "url": "https://www.researchgate.net/publication/369114323_Evaluating_and_comparing_web_scraping_tools_and_techniques_for_data_collection",
  "takeaways": [
   "The paper compares two popular scraping tools, Selenium and Beautiful Soup, on performance, features, reliability and usability.",
   "Performance is measured by runtime, CPU use and memory use, alongside how easy each tool is to install and learn.",
   "Both tools are viable; which one works better depends on the website being scraped."
  ],
  "led": "Yu Xuan, NUS Data Science and Economics"
 }
];

LAI.members = [
 {
  "src": "acesg.png",
  "alt": "ACESG",
  "url": "https://ace.sg"
 },
 {
  "src": "agd.webp",
  "alt": "AGD",
  "url": "https://www.agd.gov.sg"
 },
 {
  "src": "airia.png",
  "alt": "Airia",
  "url": "https://airia.com"
 },
 {
  "src": "aisg.png",
  "alt": "AISG",
  "url": "https://aisingapore.org"
 },
 {
  "src": "aleph.png",
  "alt": "Aleph",
  "url": "https://alephtech.ai"
 },
 {
  "src": "ASTAR.webp",
  "alt": "ASTAR",
  "url": "https://www.a-star.edu.sg"
 },
 {
  "src": "b71.png",
  "alt": "Block71",
  "url": "https://www.blk71.sg"
 },
 {
  "src": "BCA.png",
  "alt": "BCA",
  "url": "https://www.bca.gov.sg"
 },
 {
  "src": "ccs.webp",
  "alt": "CCS",
  "url": "https://www.ccs.gov.sg"
 },
 {
  "src": "centari.webp",
  "alt": "Centari",
  "url": "https://www.centari.com"
 },
 {
  "src": "chatandbuild.png",
  "alt": "ChatAndBuild",
  "url": "https://chatandbuild.com"
 },
 {
  "src": "checkmate.png",
  "alt": "Checkmate",
  "url": "https://checkmate.sg"
 },
 {
  "src": "Cloudsine.png",
  "alt": "CloudsineAI",
  "url": "https://www.cloudsine.tech"
 },
 {
  "src": "cofab.jpg",
  "alt": "CoFab",
  "url": "https://www.google.com/search?q=CoFab%20Connecting%20Fabricators%20Singapore"
 },
 {
  "src": "cohere.webp",
  "alt": "Cohere",
  "url": "https://cohere.com"
 },
 {
  "src": "CPF.webp",
  "alt": "CPF",
  "url": "https://www.cpf.gov.sg"
 },
 {
  "src": "csclogo.png",
  "alt": "CSC",
  "url": "https://www.csc.gov.sg"
 },
 {
  "src": "csitr.webp",
  "alt": "CSIT",
  "url": "https://www.csit.gov.sg"
 },
 {
  "src": "datascience.png",
  "alt": "DataScience SG",
  "url": "https://datascience.sg"
 },
 {
  "src": "deepinsights.webp",
  "alt": "Deep Insights Labs",
  "url": "https://deepinsightlabs.ai"
 },
 {
  "src": "digitalind.webp",
  "alt": "Digital Industry",
  "url": "https://www.disg.gov.sg"
 },
 {
  "src": "dso.avif",
  "alt": "DSO",
  "url": "https://www.dso.org.sg"
 },
 {
  "src": "e27.webp",
  "alt": "e27",
  "url": "https://e27.co"
 },
 {
  "src": "edb.png",
  "alt": "EDB",
  "url": "https://www.edb.gov.sg"
 },
 {
  "src": "elgo.jpeg",
  "alt": "Elgo",
  "url": "https://www.elgo.app"
 },
 {
  "src": "enginelitix.png",
  "alt": "Enginelitix",
  "url": "https://enginelitix.ai"
 },
 {
  "src": "featherless.png",
  "alt": "Featherless.ai",
  "url": "https://featherless.ai"
 },
 {
  "src": "geovector.webp",
  "alt": "Geovector",
  "url": "https://www.geovector.ai"
 },
 {
  "src": "govtech.png",
  "alt": "GovTech",
  "url": "https://www.tech.gov.sg"
 },
 {
  "src": "hacktron.jpg",
  "alt": "Hacktron",
  "url": "https://www.hacktron.ai"
 },
 {
  "src": "hasky.webp",
  "alt": "Hasky Tech",
  "url": "https://www.haskytech.com"
 },
 {
  "src": "hepha.webp",
  "alt": "Hepha",
  "url": "https://hepha.ai"
 },
 {
  "src": "htx.webp",
  "alt": "HTX",
  "url": "https://www.htx.gov.sg"
 },
 {
  "src": "ICA.jpg",
  "alt": "ICA",
  "url": "https://www.ica.gov.sg"
 },
 {
  "src": "IMDA.webp",
  "alt": "IMDA",
  "url": "https://www.imda.gov.sg"
 },
 {
  "src": "interfaze.png",
  "alt": "Interfaze",
  "url": "https://interfaze.ai"
 },
 {
  "src": "IRAS.webp",
  "alt": "IRAS",
  "url": "https://www.iras.gov.sg"
 },
 {
  "src": "jdi.webp",
  "alt": "JDI",
  "url": "https://jdi.group"
 },
 {
  "src": "JigsawStack.png",
  "alt": "JigsawStack",
  "url": "https://www.jigsawstack.com"
 },
 {
  "src": "KPMG.jpg",
  "alt": "KPMG",
  "url": "https://kpmg.com/sg/en.html"
 },
 {
  "src": "Leanmcp.png",
  "alt": "LeanMCP",
  "url": "https://www.leanmcp.com"
 },
 {
  "src": "Luminar.jpg",
  "alt": "Luminar",
  "url": "https://www.google.com/search?q=Luminar%20AI%20Singapore"
 },
 {
  "src": "manus.png",
  "alt": "Manus",
  "url": "https://manus.im"
 },
 {
  "src": "marymountlabs.png",
  "alt": "Marymount Labs",
  "url": "https://www.marymountlabs.com"
 },
 {
  "src": "mas.png",
  "alt": "MAS",
  "url": "https://www.mas.gov.sg"
 },
 {
  "src": "MDDI.webp",
  "alt": "MDDI",
  "url": "https://www.mddi.gov.sg"
 },
 {
  "src": "mfa.webp",
  "alt": "MFA",
  "url": "https://www.mfa.gov.sg"
 },
 {
  "src": "mha.png",
  "alt": "MHA",
  "url": "https://www.mha.gov.sg"
 },
 {
  "src": "mindef.webp",
  "alt": "MINDEF",
  "url": "https://www.mindef.gov.sg"
 },
 {
  "src": "moe.webp",
  "alt": "MOE",
  "url": "https://www.moe.gov.sg"
 },
 {
  "src": "MPA.webp",
  "alt": "MPA",
  "url": "https://www.mpa.gov.sg"
 },
 {
  "src": "mti.webp",
  "alt": "MTI",
  "url": "https://www.mti.gov.sg"
 },
 {
  "src": "nanobrowser.webp",
  "alt": "NanoBrowser",
  "url": "https://nanobrowser.ai"
 },
 {
  "src": "nea.jpg",
  "alt": "NEA",
  "url": "https://www.nea.gov.sg"
 },
 {
  "src": "nhb.png",
  "alt": "NHB",
  "url": "https://www.nhb.gov.sg"
 },
 {
  "src": "NLB.webp",
  "alt": "NLB",
  "url": "https://www.nlb.gov.sg"
 },
 {
  "src": "noraai.png",
  "alt": "Nora",
  "url": "https://noramum.app"
 },
 {
  "src": "notion.webp",
  "alt": "Notion",
  "url": "https://www.notion.so"
 },
 {
  "src": "nrp.webp",
  "alt": "NRP",
  "url": "https://nrp.gov.sg"
 },
 {
  "src": "nus.webp",
  "alt": "NUS",
  "url": "https://www.nus.edu.sg"
 },
 {
  "src": "outloud.png",
  "alt": "OutLoud",
  "url": "https://www.google.com/search?q=OutLoud%20AI%20Singapore"
 },
 {
  "src": "pub.webp",
  "alt": "PUB",
  "url": "https://www.pub.gov.sg"
 },
 {
  "src": "riotgames.webp",
  "alt": "Riot Games",
  "url": "https://www.riotgames.com"
 },
 {
  "src": "sambanova.webp",
  "alt": "Sambanova",
  "url": "https://sambanova.ai"
 },
 {
  "src": "sash.jpeg",
  "alt": "SASH",
  "url": "https://www.aisafety.sg"
 },
 {
  "src": "Scantist.png",
  "alt": "Scantist",
  "url": "https://scantist.com"
 },
 {
  "src": "sentient-foundation.png",
  "alt": "Sentient Foundation",
  "url": "https://sentient.foundation"
 },
 {
  "src": "sgi.png",
  "alt": "SG Innovate",
  "url": "https://www.sginnovate.com"
 },
 {
  "src": "Singapore-Tourism-Board.png",
  "alt": "Singapore Tourism Board",
  "url": "https://www.stb.gov.sg"
 },
 {
  "src": "Singpass.png",
  "alt": "Singpass",
  "url": "https://www.singpass.gov.sg"
 },
 {
  "src": "springboard.png",
  "alt": "Springboard Asia",
  "url": "https://www.google.com/search?q=Springboard%20Asia%20Singapore"
 },
 {
  "src": "sps.png",
  "alt": "Singapore Police Service",
  "url": "https://www.police.gov.sg"
 },
 {
  "src": "String.png",
  "alt": "String",
  "url": "https://go.gov.sg/string"
 },
 {
  "src": "sutd.webp",
  "alt": "SUTD",
  "url": "https://www.sutd.edu.sg"
 },
 {
  "src": "temasek.png",
  "alt": "Temasek",
  "url": "https://www.temasek.com.sg"
 },
 {
  "src": "thoth.png",
  "alt": "Thoth",
  "url": "https://www.aithoth.com"
 },
 {
  "src": "tosba.webp",
  "alt": "Tosba",
  "url": "https://tosba.tech"
 },
 {
  "src": "trantorlabs.webp",
  "alt": "Trantor Labs",
  "url": "https://www.trantorlabs.sg"
 },
 {
  "src": "vida.webp",
  "alt": "VidaCity",
  "url": "https://vidacity.com.sg"
 },
 {
  "src": "Wenti-Labs.png",
  "alt": "Wenti Labs",
  "url": "https://www.google.com/search?q=Wenti%20Labs%20Singapore"
 },
 {
  "src": "zunoc.webp",
  "alt": "Zuno Carbon",
  "url": "https://www.zunocarbon.com"
 }
];
LAI.series = [
 {
  "name": "AI Wednesdays",
  "desc": "Weekly technical deep dives and practical insights.",
  "level": "Level 200 to Level 300",
  "img": "assets/img/eventcardwebp/aiw_pic.webp",
  "logo": "assets/img/events_logo/aiw.png"
 },
 {
  "name": "Co-working Mondays",
  "desc": "Casual meetups for networking, lunch, and talks.",
  "level": "Open to All Levels",
  "img": "assets/img/eventcardwebp/cwm_pic.webp",
  "logo": "assets/img/events_logo/cwm.png"
 },
 {
  "name": "AI ToolsDays",
  "desc": "Live demos showing how different industries use AI.",
  "level": "Level 100",
  "img": "assets/img/eventcardwebp/toools_pic.webp",
  "logo": "assets/img/events_logo/ait.png"
 },
 {
  "name": "ThursTalks",
  "desc": "Curated dialogue series for focused deep dives.",
  "level": "Open to All Levels",
  "img": "assets/img/eventcardwebp/thurs_pic.webp",
  "logo": "assets/img/events_logo/thurs.png"
 },
 {
  "name": "Fri-DIYs",
  "desc": "Hands-on workshop series for guided project building.",
  "level": "Level 200 to Level 300",
  "img": "assets/img/eventcardwebp/fridiy_pic.webp",
  "logo": "assets/img/events_logo/fridiys.png"
 },
 {
  "name": "TinkerTime",
  "desc": "Collaborative meetups for guided exploration and troubleshooting.",
  "level": "Level 100 to Level 200",
  "img": "assets/img/eventcardwebp/tinker_pic.webp",
  "logo": "assets/img/events_logo/tttt.png"
 },
 {
  "name": "Paper Club",
  "desc": "Community meetup to discuss the latest AI research.",
  "level": "Level 200 to Level 300",
  "img": "assets/img/eventcardwebp/paperclub_pic.webp",
  "logo": "assets/img/events_logo/pc.png"
 },
 {
  "name": "Praxis",
  "desc": "Researcher-led discussions on applied AI topics.",
  "level": "Level 300",
  "img": "assets/img/eventcardwebp/praxis_pic.webp",
  "logo": "assets/img/events_logo/praxis.png"
 },
 {
  "name": "ChopChop Talk Shop",
  "desc": "Fast-paced talk series to share ideas and experiences.",
  "level": "Open to All Levels",
  "img": "assets/img/eventcardwebp/chopchop_pic.webp",
  "logo": "assets/img/events_logo/chop.png"
 },
 {
  "name": "Gotong Royong",
  "desc": "Collaborative troubleshooting series to solve challenges.",
  "level": "Open to All Levels",
  "img": "assets/img/eventcardwebp/gotong_pic.webp",
  "logo": "assets/img/events_logo/gt.png"
 },
 {
  "name": "CTRL+SHIFT+CHANGE",
  "desc": "Discussion for leaders navigating AI adoption and strategy.",
  "level": "Level 200",
  "img": "assets/img/eventcardwebp/ctrl_pic.webp",
  "logo": "assets/img/events_logo/ctrl.png"
 },
 {
  "name": "OFF SCRIPT",
  "desc": "Candid discussions exploring AI, design, and society.",
  "level": "Level 100",
  "img": "assets/img/eventcardwebp/script_pic.webp",
  "logo": "assets/img/events_logo/off.png"
 },
 {
  "name": "Out of Lorong Experience",
  "desc": "Tech lab tours for members to learn and spark collaborations.",
  "level": "Level 100 to Level 200",
  "img": "assets/img/eventcardwebp/ole_pic.jpeg",
  "logo": "assets/img/events_logo/ole.png"
 },
 {
  "name": "Neural Networking",
  "desc": "Relaxed meetup for members across the AI ecosystem.",
  "level": "Members Only",
  "img": "assets/img/eventcardwebp/nn_pic.webp",
  "logo": "assets/img/events_logo/nn.png"
 },
 {
  "name": "After Dark",
  "desc": "Evening meetups for the AI community to share ideas.",
  "level": "Level 100 to Level 200",
  "img": "assets/img/eventcardwebp/afterdark_pic.webp",
  "logo": "assets/img/events_logo/ad.png"
 }
];
/* Newest first. Add new recaps to the top. */
LAI.infographics = [
 {
  "title": "12/02 When Not to Use AI (Jojo Boquiren, Independent App Developer)",
  "img": "assets/img/infographics/2026/12_02 When Not to Use AI (Jojo Boquiren, Independent App Developer).jpg",
  "tags": [
   "Software Engineering",
   "Infrastructure"
  ],
  "date": "2026-12-02",
  "thumb": "assets/img/infographics/thumbs/12-02-when-not-to-use-ai-jojo-boquiren-2026.webp"
 },
 {
  "title": "12/09 Local & Production-Scale LLM Inference (Dan Weil, AI Leader)",
  "img": "assets/img/infographics/2026/12_09 Local & Production-Scale LLM Inference (Dan Weil, AI Leader).jpg",
  "tags": [
   "LLM Ops",
   "Infrastructure",
   "Edge AI"
  ],
  "date": "2026-12-09",
  "thumb": "assets/img/infographics/thumbs/12-09-local-production-scale-llm-inference-dan-weil-2026.webp"
 },
 {
  "title": "11/04 Recommenders & Sandboxes (Oleg Shelajev, Docker)",
  "img": "assets/img/infographics/2026/11_04 Recommenders & Sandboxes (Oleg Shelajev, Docker).png",
  "tags": [
   "Agentic AI",
   "Security"
  ],
  "date": "2026-11-04",
  "thumb": "assets/img/infographics/thumbs/11-04-recommenders-sandboxes-oleg-shelajev-docker-2026.webp"
 },
 {
  "title": "11/11 Jailbreaks & Kill Switches (Aksel Yap, Salesforce)",
  "img": "assets/img/infographics/2026/11_11 Jailbreaks & Kill Switches (Aksel Yap, Salesforce).png",
  "tags": [
   "Agentic AI",
   "AI Safety",
   "LLM Ops"
  ],
  "date": "2026-11-11",
  "thumb": "assets/img/infographics/thumbs/11-11-jailbreaks-kill-switches-aksel-yap-salesforce-2026.webp"
 },
 {
  "title": "11/11 Jailbreaks & Kill Switches (Watson Chua, GovTech)",
  "img": "assets/img/infographics/2026/11_11 Jailbreaks & Kill Switches (Watson Chua, GovTech).jpg",
  "tags": [
   "Security",
   "Evals",
   "Agentic AI"
  ],
  "date": "2026-11-11",
  "thumb": "assets/img/infographics/thumbs/11-11-jailbreaks-kill-switches-watson-chua-govtech-2026.webp"
 },
 {
  "title": "10/21 Cybersecurity (Preet, Enginelitix.ai)",
  "img": "assets/img/infographics/2026/10_21 Cybersecurity (Preet, Enginelitix.ai).png",
  "tags": [
   "Cybersecurity",
   "Security"
  ],
  "date": "2026-10-21",
  "thumb": "assets/img/infographics/thumbs/10-21-cybersecurity-preet-enginelitix-ai-2026.webp"
 },
 {
  "title": "10/21 Cybersecurity (Keong Cheng, Evan & Sung Won, MAS)",
  "img": "assets/img/infographics/2026/10_21 Cybersecurity Keong Cheng, Evan & Sung Won, MAS).png",
  "tags": [
   "Cybersecurity",
   "Finance"
  ],
  "date": "2026-10-21",
  "thumb": "assets/img/infographics/thumbs/10-21-cybersecurity-keong-cheng-evan-sung-won-mas-2026.webp"
 },
 {
  "title": "10/14 SWE (Mitchell, Cognition)",
  "img": "assets/img/infographics/2026/10_14 SWE (Mitchell, Cognition).jpg",
  "tags": [
   "Software Engineering",
   "Agentic AI"
  ],
  "date": "2026-10-14",
  "thumb": "assets/img/infographics/thumbs/10-14-swe-mitchell-cognition-2026.webp"
 },
 {
  "title": "10/14 SWE (Najib, AI Singapore)",
  "img": "assets/img/infographics/2026/10_14 SWE (Najib, AI Singapore).png",
  "tags": [
   "Software Engineering",
   "Agentic AI"
  ],
  "date": "2026-10-14",
  "thumb": "assets/img/infographics/thumbs/10-14-swe-najib-ai-singapore-2026.webp"
 },
 {
  "title": "10/07 Embedding & Speech AI (Raymond & Peerat, AI Singapore & Vincent, GoTo Group)",
  "img": "assets/img/infographics/2026/10_07 Embedding & Speech AI (Raymond & Peerat, AI Singapore & Vincent, GoTo Group).jpg",
  "tags": [
   "Embeddings",
   "Voice AI"
  ],
  "date": "2026-10-07",
  "thumb": "assets/img/infographics/thumbs/10-07-embedding-speech-ai-raymond-peerat-ai-singapore-vincent-goto-group-2026.webp"
 },
 {
  "title": "09/23 Signals & Detection (Dr Renuga, AStar)",
  "img": "assets/img/infographics/2026/09_23 Signals & Detection (Dr Renuga, AStar).jpg",
  "tags": [
   "Anomaly Detection",
   "AI for Good"
  ],
  "date": "2026-09-23",
  "thumb": "assets/img/infographics/thumbs/09-23-signals-detection-dr-renuga-astar-2026.webp"
 },
 {
  "title": "09/23 Signals & Detection (Ivan, Standard Chartered Bank)",
  "img": "assets/img/infographics/2026/09_23 Signals & Detection (Ivan, Standard Chartered Bank).jpg",
  "tags": [
   "Anomaly Detection",
   "Finance"
  ],
  "date": "2026-09-23",
  "thumb": "assets/img/infographics/thumbs/09-23-signals-detection-ivan-standard-chartered-bank-2026.webp"
 },
 {
  "title": "09/23 Signals & Detection (Yuge, OCBC AI Labs)",
  "img": "assets/img/infographics/2026/09_23 Signals & Detection (Yuge, OCBS AI Labs).jpg",
  "tags": [
   "Anomaly Detection",
   "Finance"
  ],
  "date": "2026-09-23",
  "thumb": "assets/img/infographics/thumbs/09-23-signals-detection-yuge-ocbc-ai-labs-2026.webp"
 },
 {
  "title": "09/16 Agents & Evals Round II (Fahim, Arize AI)",
  "img": "assets/img/infographics/2026/09_16 Agents & Evals Round II (Fahim, Arize AI).jpg",
  "tags": [
   "Agentic AI",
   "Evals"
  ],
  "date": "2026-09-16",
  "thumb": "assets/img/infographics/thumbs/09-16-agents-evals-round-ii-fahim-arize-ai-2026.webp"
 },
 {
  "title": "09/16 Agents & Evals Round II (Nazran, Zuno Carbon)",
  "img": "assets/img/infographics/2026/09_16 Agents & Evals Round II (Nazran, Zuno Carbon).jpg",
  "tags": [
   "Agentic AI",
   "Evals"
  ],
  "date": "2026-09-16",
  "thumb": "assets/img/infographics/thumbs/09-16-agents-evals-round-ii-nazran-zuno-carbon-2026.webp"
 },
 {
  "title": "09/16 Agents & Evals Round II (Timothy, Resaro)",
  "img": "assets/img/infographics/2026/09_16 Agents & Evals Round II (Timothy, Resaro).jpg",
  "tags": [
   "Agentic AI",
   "Evals"
  ],
  "date": "2026-09-16",
  "thumb": "assets/img/infographics/thumbs/09-16-agents-evals-round-ii-timothy-resaro-2026.webp"
 },
 {
  "title": "09/09 Zurich's AI Ecosystem (Dr Jurg, Geomatics)",
  "img": "assets/img/infographics/2026/09_09 Zurich's AI Ecosystem (Dr Jurg, Geomatics).jpg",
  "tags": [
   "AI Ecosystem",
   "Geospatial AI"
  ],
  "date": "2026-09-09",
  "thumb": "assets/img/infographics/thumbs/09-09-zurich-s-ai-ecosystem-dr-jurg-geomatics-2026.webp"
 },
 {
  "title": "09/09 Zurich's AI Ecosystem (Noemi, REOR2O)",
  "img": "assets/img/infographics/2026/09_09 Zurich's AI Ecosystem (Noemi, REOR2O).jpg",
  "tags": [
   "AI Ecosystem",
   "Culture"
  ],
  "date": "2026-09-09",
  "thumb": "assets/img/infographics/thumbs/09-09-zurich-s-ai-ecosystem-noemi-reor2o-2026.webp"
 },
 {
  "title": "09/09 Zurich's AI Ecosystem (Raphael, Office for Economy, Zurich)",
  "img": "assets/img/infographics/2026/09_09 Zurich's AI Ecosystem (Raphael, Office for Economy, Zurich).jpg",
  "tags": [
   "AI Ecosystem",
   "Policy"
  ],
  "date": "2026-09-09",
  "thumb": "assets/img/infographics/thumbs/09-09-zurich-s-ai-ecosystem-raphael-office-for-economy-zurich-2026.webp"
 },
 {
  "title": "09/02 Spatial & Edge AI (Fangzhou, Ropedia)",
  "img": "assets/img/infographics/2026/09_02 Spatial & Edge AI (Fangzhou, Ropedia).jpg",
  "tags": [
   "Edge AI",
   "Spatial AI"
  ],
  "date": "2026-09-02",
  "thumb": "assets/img/infographics/thumbs/09-02-spatial-edge-ai-fangzhou-ropedia-2026.webp"
 },
 {
  "title": "09/02 Spatial & Edge AI (Germayne & Joshua, GoTo Group)",
  "img": "assets/img/infographics/2026/09_02 Spatial & Edge AI (Germayne & Joshua, GoTo Group).jpg",
  "tags": [
   "Edge AI",
   "Spatial AI"
  ],
  "date": "2026-09-02",
  "thumb": "assets/img/infographics/thumbs/09-02-spatial-edge-ai-germayne-joshua-goto-group-2026.webp"
 },
 {
  "title": "09/02 Spatial & Edge AI (Alex Low, Klass)",
  "img": "assets/img/infographics/2026/09_02 Spatial & Edge AI (Alex Low, Klass).png",
  "tags": [
   "Edge AI",
   "Spatial AI"
  ],
  "date": "2026-09-02",
  "thumb": "assets/img/infographics/thumbs/09-02-spatial-edge-ai-alex-low-klass-2026.webp"
 },
 {
  "title": "08/26 OCR (Dr Yiming, AStar & Huang Jie, Standard Chartered)",
  "img": "assets/img/infographics/2026/08_26 OCR (Dr Yiming, AStar & Huang Jie, Standard Chartered).jpg",
  "tags": [
   "OCR",
   "Computer Vision"
  ],
  "date": "2026-08-26",
  "thumb": "assets/img/infographics/thumbs/08-26-ocr-dr-yiming-astar-huang-jie-standard-chartered-2026.webp"
 },
 {
  "title": "08/26 OCR (Yuxuan & Yuanxing, OCBC AI Labs)",
  "img": "assets/img/infographics/2026/08_26 OCR (Yuxuan & Yuanxing, OCBC AI Labs).jpg",
  "tags": [
   "OCR",
   "Computer Vision"
  ],
  "date": "2026-08-26",
  "thumb": "assets/img/infographics/thumbs/08-26-ocr-yuxuan-yuanxing-ocbc-ai-labs-2026.webp"
 },
 {
  "title": "08/19 Agents Round VI (Chris & Brandon, Cohere)",
  "img": "assets/img/infographics/2026/08_19 Agents Round VI (Chris & Brandon, Cohere).jpg",
  "tags": [
   "Agentic AI",
   "LLM Ops"
  ],
  "date": "2026-08-19",
  "thumb": "assets/img/infographics/thumbs/08-19-agents-round-vi-chris-brandon-cohere-2026.webp"
 },
 {
  "title": "08/19 Agents Round VI (Xiaoneng & Kwang Yang, Huawei)",
  "img": "assets/img/infographics/2026/08_19 Agents Round VI (Xiaoneng & Kwang Yang, Huawei).jpg",
  "tags": [
   "Agentic AI",
   "LLM Ops"
  ],
  "date": "2026-08-19",
  "thumb": "assets/img/infographics/thumbs/08-19-agents-round-vi-xiaoneng-kwang-yang-huawei-2026.webp"
 },
 {
  "title": "08/12 Healthcare Round VI (Dr Ankur)",
  "img": "assets/img/infographics/2026/08_12 Healthcare Round VI (Dr Ankur).jpg",
  "tags": [
   "Healthcare",
   "AI for Good"
  ],
  "date": "2026-08-12",
  "thumb": "assets/img/infographics/thumbs/08-12-healthcare-round-vi-dr-ankur-2026.webp"
 },
 {
  "title": "08/12 Healthcare Round VI (Yusuke, Qritive)",
  "img": "assets/img/infographics/2026/08_12 Healthcare Round VI (Yusuke,Qritive).jpg",
  "tags": [
   "Healthcare",
   "Computer Vision"
  ],
  "date": "2026-08-12",
  "thumb": "assets/img/infographics/thumbs/08-12-healthcare-round-vi-yusuke-qritive-2026.webp"
 },
 {
  "title": "08/12 AI X Healthcare IV (Dr Ankur)",
  "img": "assets/img/infographics/2026/08_12 AI X Healthcare IV (Dr Ankur).png",
  "tags": [
   "Healthcare",
   "LLM Ops"
  ],
  "date": "2026-08-12",
  "thumb": "assets/img/infographics/thumbs/08-12-ai-x-healthcare-iv-dr-ankur-2026.webp"
 },
 {
  "title": "08/12 AI X Healthcare IV (Peter)",
  "img": "assets/img/infographics/2026/08_12 AI X Healthcare IV (Peter).png",
  "tags": [
   "Healthcare",
   "Computer Vision"
  ],
  "date": "2026-08-12",
  "thumb": "assets/img/infographics/thumbs/08-12-ai-x-healthcare-iv-peter-2026.webp"
 },
 {
  "title": "08/06 Singaporean (Zheng Weihua, AStar)",
  "img": "assets/img/infographics/2026/08_06 Singaporean (Zheng Weihua, AStar).jpg",
  "tags": [
   "Culture",
   "AI Ecosystem"
  ],
  "date": "2026-08-06",
  "thumb": "assets/img/infographics/thumbs/08-06-singaporean-zheng-weihua-astar-2026.webp"
 },
 {
  "title": "08/05 AI X Singaporean (Yugin)",
  "img": "assets/img/infographics/2026/08_05 AI X Singaporean (Yugin).png",
  "tags": [
   "Culture"
  ],
  "date": "2026-08-05",
  "thumb": "assets/img/infographics/thumbs/08-05-ai-x-singaporean-yugin-2026.webp"
 },
 {
  "title": "07/08 Computer Vision Round II (Hu Zhi, Klass)",
  "img": "assets/img/infographics/2026/07_08 Computer Vision Round II (Hu Zhi, Klass).jpg",
  "tags": [
   "Computer Vision"
  ],
  "date": "2026-07-08",
  "thumb": "assets/img/infographics/thumbs/07-08-computer-vision-round-ii-hu-zhi-klass-2026.webp"
 },
 {
  "title": "07/08 Computer Vision Round II (Prof Venu, Empire AI)",
  "img": "assets/img/infographics/2026/07_08 Computer Vision Round II (Prof Venu, Empire AI).jpg",
  "tags": [
   "Computer Vision"
  ],
  "date": "2026-07-08",
  "thumb": "assets/img/infographics/thumbs/07-08-computer-vision-round-ii-prof-venu-empire-ai-2026.webp"
 },
 {
  "title": "07/01 Agents Round V (Christopher Hao, Airia)",
  "img": "assets/img/infographics/2026/07_01 Agents Round V (Christopher Hao, Airia).jpg",
  "tags": [
   "Agentic AI"
  ],
  "date": "2026-07-01",
  "thumb": "assets/img/infographics/thumbs/07-01-agents-round-v-christopher-hao-airia-2026.webp"
 },
 {
  "title": "07/01 Agents Round V (John Ang, Hasky Tech)",
  "img": "assets/img/infographics/2026/07_01 Agents Round V (John Ang, Hasky Tech).jpg",
  "tags": [
   "Agentic AI"
  ],
  "date": "2026-07-01",
  "thumb": "assets/img/infographics/thumbs/07-01-agents-round-v-john-ang-hasky-tech-2026.webp"
 },
 {
  "title": "07/01 Agents Round V (Vinoth, Monstar X)",
  "img": "assets/img/infographics/2026/07_01 Agents Round V (Vinoth, Monstar X).jpg",
  "tags": [
   "Agentic AI"
  ],
  "date": "2026-07-01",
  "thumb": "assets/img/infographics/thumbs/07-01-agents-round-v-vinoth-monstar-x-2026.webp"
 },
 {
  "title": "06/24 Hacking & Control (Benjamin Goh, Dynamo AI)",
  "img": "assets/img/infographics/2026/06_24 Hacking & Control (Benjamin Goh, Dynamo AI).jpg",
  "tags": [
   "Security",
   "AI Safety"
  ],
  "date": "2026-06-24",
  "thumb": "assets/img/infographics/thumbs/06-24-hacking-control-benjamin-goh-dynamo-ai-2026.webp"
 },
 {
  "title": "06/24 Hacking & Control (Haoyu Wang, AIDX)",
  "img": "assets/img/infographics/2026/06_24 Hacking & Control (Haoyu Wang, AIDX).jpg",
  "tags": [
   "Security",
   "AI Safety"
  ],
  "date": "2026-06-24",
  "thumb": "assets/img/infographics/thumbs/06-24-hacking-control-haoyu-wang-aidx-2026.webp"
 },
 {
  "title": "06/24 Hacking & Control (Zayne Zhang, Hacktron AI)",
  "img": "assets/img/infographics/2026/06_24 Hacking & Control (Zayne Zhang, Hacktron AI).jpg",
  "tags": [
   "Security",
   "AI Safety"
  ],
  "date": "2026-06-24",
  "thumb": "assets/img/infographics/thumbs/06-24-hacking-control-zayne-zhang-hacktron-ai-2026.webp"
 },
 {
  "title": "06/10 Physical World Models (FangZhou Hong, Ropedia)",
  "img": "assets/img/infographics/2026/06_10 Physcial World Models (FangZhou Hong, Ropedia).jpg",
  "tags": [
   "World Models",
   "Embodied AI"
  ],
  "date": "2026-06-10",
  "thumb": "assets/img/infographics/thumbs/06-10-physical-world-models-fangzhou-hong-ropedia-2026.webp"
 },
 {
  "title": "06/03 Agents & Evals (Liam Bush & Allen He, LangChain)",
  "img": "assets/img/infographics/2026/06_03 Agents & Evals (Liam Bush & Allen He, LangChain).jpg",
  "tags": [
   "Agentic AI",
   "Evals"
  ],
  "date": "2026-06-03",
  "thumb": "assets/img/infographics/thumbs/06-03-agents-evals-liam-bush-allen-he-langchain-2026.webp"
 },
 {
  "title": "06/03 Agents & Evals (Yu Tao, Huawei)",
  "img": "assets/img/infographics/2026/06_03 Agents & Evals (Yu Tao, Huawei).jpg",
  "tags": [
   "Agentic AI",
   "Evals"
  ],
  "date": "2026-06-03",
  "thumb": "assets/img/infographics/thumbs/06-03-agents-evals-yu-tao-huawei-2026.webp"
 },
 {
  "title": "05/20 Reasoning & Orchestration (Abhishek, PebbleRoad)",
  "img": "assets/img/infographics/2026/05_20 Reasoning & Orchestration (Abhishek, PebbleRoad).jpg",
  "tags": [
   "Reasoning",
   "Agentic AI"
  ],
  "date": "2026-05-20",
  "thumb": "assets/img/infographics/thumbs/05-20-reasoning-orchestration-abhishek-pebbleroad-2026.webp"
 },
 {
  "title": "05/20 Reasoning & Orchestration (David & Ren Xuezhe, OCBC AI Labs)",
  "img": "assets/img/infographics/2026/05_20 Reasoning & Orchestration (David & Ren Xuezhe, OCBC AI Labs).jpg",
  "tags": [
   "Reasoning",
   "Agentic AI"
  ],
  "date": "2026-05-20",
  "thumb": "assets/img/infographics/thumbs/05-20-reasoning-orchestration-david-ren-xuezhe-ocbc-ai-labs-2026.webp"
 },
 {
  "title": "05/13 Healthcare Round V (Sheena, NTU)",
  "img": "assets/img/infographics/2026/05_13 Healthcare Round V (Sheena, NTU).jpg",
  "tags": [
   "Healthcare"
  ],
  "date": "2026-05-13",
  "thumb": "assets/img/infographics/thumbs/05-13-healthcare-round-v-sheena-ntu-2026.webp"
 },
 {
  "title": "05/13 Healthcare Round V (Tau Ming, SGH)",
  "img": "assets/img/infographics/2026/05_13 Healthcare Round V (Tau Ming, SGH).jpg",
  "tags": [
   "Healthcare"
  ],
  "date": "2026-05-13",
  "thumb": "assets/img/infographics/thumbs/05-13-healthcare-round-v-tau-ming-sgh-2026.webp"
 },
 {
  "title": "05/13 Healthcare Round V (Theo, Unicorn Labs)",
  "img": "assets/img/infographics/2026/05_13 Healthcare Round V (Theo, Unicorn Labs).jpg",
  "tags": [
   "Healthcare"
  ],
  "date": "2026-05-13",
  "thumb": "assets/img/infographics/thumbs/05-13-healthcare-round-v-theo-unicorn-labs-2026.webp"
 },
 {
  "title": "05/06 AI x Trustworthiness (CloudsineAI Matthias)",
  "img": "assets/img/infographics/2026/05_06 AI x Trustworthiness (CloudsineAI Matthias).png",
  "tags": [
   "Agentic AI",
   "Security"
  ],
  "date": "2026-05-06",
  "thumb": "assets/img/infographics/thumbs/05-06-ai-x-trustworthiness-cloudsineai-matthias-2026.webp"
 },
 {
  "title": "05/06 AI x Trustworthiness (NUS AI Institute Dr Eric)",
  "img": "assets/img/infographics/2026/05_06 AI x Trustworthiness (NUS AI Institute Dr Eric).png",
  "tags": [
   "Alignment",
   "NLP"
  ],
  "date": "2026-05-06",
  "thumb": "assets/img/infographics/thumbs/05-06-ai-x-trustworthiness-nus-ai-institute-dr-eric-2026.webp"
 },
 {
  "title": "04/22 AI x Assurance (Ailantis Xin Xin)",
  "img": "assets/img/infographics/2026/04_22 AI x Assurance (Ailantis Xin Xin).png",
  "tags": [
   "Evals",
   "Security"
  ],
  "date": "2026-04-22",
  "thumb": "assets/img/infographics/thumbs/04-22-ai-x-assurance-ailantis-xin-xin-2026.webp"
 },
 {
  "title": "04/22 AI x Assurance (SUTD Marie)",
  "img": "assets/img/infographics/2026/04_22 AI x Assurance (SUTD Marie).png",
  "tags": [
   "Federated Learning",
   "Privacy"
  ],
  "date": "2026-04-22",
  "thumb": "assets/img/infographics/thumbs/04-22-ai-x-assurance-sutd-marie-2026.webp"
 },
 {
  "title": "04/15 AI x Sustainability (Singapore-ETH Centre Matias)",
  "img": "assets/img/infographics/2026/04_15 AI x Sustainability (Singapore-ETH Centre Matias).jpg",
  "tags": [
   "Computer Vision",
   "Sustainability"
  ],
  "date": "2026-04-15",
  "thumb": "assets/img/infographics/thumbs/04-15-ai-x-sustainability-singapore-eth-centre-matias-2026.webp"
 },
 {
  "title": "04/15 AI x Sustainability (Zuno Carbon Khairul Nazran)",
  "img": "assets/img/infographics/2026/04_15 AI x Sustainability (Zuno Carbon Khairul Nazran).jpg",
  "tags": [
   "RAG",
   "Sustainability"
  ],
  "date": "2026-04-15",
  "thumb": "assets/img/infographics/thumbs/04-15-ai-x-sustainability-zuno-carbon-khairul-nazran-2026.webp"
 },
 {
  "title": "04/15 AI x Sustainability (Guild Asia Ibnur Rashad)",
  "img": "assets/img/infographics/2026/04_15 AI x Sustainability (Guild Asia Ibnur Rashad).jpg",
  "tags": [
   "Sustainability",
   "AI for Good"
  ],
  "date": "2026-04-15",
  "thumb": "assets/img/infographics/thumbs/04-15-ai-x-sustainability-guild-asia-ibnur-rashad-2026.webp"
 },
 {
  "title": "04/01 AI X Reinforcement Learning (Parasma Sean)",
  "img": "assets/img/infographics/2026/04_01 AI X Reinforcement Learning (Parasma Sean).png",
  "tags": [
   "Reinforcement Learning",
   "Neuroscience"
  ],
  "date": "2026-04-01",
  "thumb": "assets/img/infographics/thumbs/04-01-ai-x-reinforcement-learning-parasma-sean-2026.webp"
 },
 {
  "title": "04/01 AI x Reinforcement Learning (Sonzai Labs Nasrudin)",
  "img": "assets/img/infographics/2026/04_01 AI x Reinforcement Learning (Sonzai Labs Nasrudin).png",
  "tags": [
   "Reinforcement Learning",
   "Agentic AI"
  ],
  "date": "2026-04-01",
  "thumb": "assets/img/infographics/thumbs/04-01-ai-x-reinforcement-learning-sonzai-labs-nasrudin-2026.webp"
 },
 {
  "title": "03/25 AI x BioPharma (Calico Life ZhengHao)",
  "img": "assets/img/infographics/2026/03_25 AI x BioPharma (Calico Life ZhengHao)_.jpg",
  "tags": [
   "BioPharma",
   "Generative AI"
  ],
  "date": "2026-03-25",
  "thumb": "assets/img/infographics/thumbs/03-25-ai-x-biopharma-calico-life-zhenghao-2026.webp"
 },
 {
  "title": "03/18 AI x Information (SkillsFuture Merson)",
  "img": "assets/img/infographics/2026/03_18 AI x Information (SkillsFuture Merson).png",
  "tags": [
   "NLP",
   "Workforce"
  ],
  "date": "2026-03-18",
  "thumb": "assets/img/infographics/thumbs/03-18-ai-x-information-skillsfuture-merson-2026.webp"
 },
 {
  "title": "03/04 AI x Healthcare Round IV (Navo Health Joshua)",
  "img": "assets/img/infographics/2026/03_04 AI x Healthcare Round IV (Navo Health Joshua).png",
  "tags": [
   "Healthcare",
   "LLM Ops"
  ],
  "date": "2026-03-04",
  "thumb": "assets/img/infographics/thumbs/03-04-ai-x-healthcare-round-iv-navo-health-joshua-2026.webp"
 },
 {
  "title": "03/04 AI x Healthcare Round IV (NHGP Dr Fong)",
  "img": "assets/img/infographics/2026/03_04 AI x Healthcare Round IV (NHGP Dr Fong).png",
  "tags": [
   "Healthcare",
   "AI for Good"
  ],
  "date": "2026-03-04",
  "thumb": "assets/img/infographics/thumbs/03-04-ai-x-healthcare-round-iv-nhgp-dr-fong-2026.webp"
 },
 {
  "title": "03/04 AI x Healthcare Round IV (ASTAR Zhou Yang)",
  "img": "assets/img/infographics/2026/03_04 AI x Healthcare Round IV (ASTAR Zhou Yang).png",
  "tags": [
   "Healthcare",
   "NLP"
  ],
  "date": "2026-03-04",
  "thumb": "assets/img/infographics/thumbs/03-04-ai-x-healthcare-round-iv-astar-zhou-yang-2026.webp"
 },
 {
  "title": "01/14 AI x Evals Round III (OpenAI Gabriel)",
  "img": "assets/img/infographics/2026/01_14 AI x Evals Round III (OpenAI Gabriel).png",
  "tags": [
   "Evals",
   "RAG",
   "LLM Ops"
  ],
  "date": "2026-01-14",
  "thumb": "assets/img/infographics/thumbs/01-14-ai-x-evals-round-iii-openai-gabriel-2026.webp"
 },
 {
  "title": "01/14 AI x Evals Round III (Visa Aritejh)",
  "img": "assets/img/infographics/2026/01_14 AI x Evals Round III (Visa Aritejh).png",
  "tags": [
   "Evals",
   "RAG"
  ],
  "date": "2026-01-14",
  "thumb": "assets/img/infographics/thumbs/01-14-ai-x-evals-round-iii-visa-aritejh-2026.webp"
 },
 {
  "title": "11/26 LLM Safety (IMDA Seok Min)",
  "img": "assets/img/infographics/2025/11_26_ LLM Safety (IMDA Seok Min).png",
  "tags": [
   "Security",
   "Deepfakes"
  ],
  "date": "2025-11-26",
  "thumb": "assets/img/infographics/thumbs/11-26-llm-safety-imda-seok-min-2025.webp"
 },
 {
  "title": "11/26 LLM Safety (GovTech RAI)",
  "img": "assets/img/infographics/2025/11_26_ LLM Safety (GovTech RAI).png",
  "tags": [
   "Evals",
   "Security"
  ],
  "date": "2025-11-26",
  "thumb": "assets/img/infographics/thumbs/11-26-llm-safety-govtech-rai-2025.webp"
 },
 {
  "title": "11/19 Embodied AI II (NTU Jianfei)",
  "img": "assets/img/infographics/2025/11_19_ Embodied AI II (NTU Jianfei).png",
  "tags": [
   "Embodied AI",
   "Robotics"
  ],
  "date": "2025-11-19",
  "thumb": "assets/img/infographics/thumbs/11-19-embodied-ai-ii-ntu-jianfei-2025.webp"
 },
 {
  "title": "11/19 Embodied AI II (KLASS)",
  "img": "assets/img/infographics/2025/11_19_ Embodied AI II (KLASS).png",
  "tags": [
   "Robotics",
   "Embodied AI"
  ],
  "date": "2025-11-19",
  "thumb": "assets/img/infographics/thumbs/11-19-embodied-ai-ii-klass-2025.webp"
 },
 {
  "title": "11/19 Embodied AI II (GovTech Jiayi)",
  "img": "assets/img/infographics/2025/11_19_ Embodied AI II (GovTech Jiayi).png",
  "tags": [
   "Robotics",
   "Embodied AI"
  ],
  "date": "2025-11-19",
  "thumb": "assets/img/infographics/thumbs/11-19-embodied-ai-ii-govtech-jiayi-2025.webp"
 },
 {
  "title": "11/12 AI Agents III (Agora)",
  "img": "assets/img/infographics/2025/11_12_ AI Agents III (Agora).png",
  "tags": [
   "Voice AI",
   "Agentic AI"
  ],
  "date": "2025-11-12",
  "thumb": "assets/img/infographics/thumbs/11-12-ai-agents-iii-agora-2025.webp"
 },
 {
  "title": "11/12 AI Agents III (CSIT)",
  "img": "assets/img/infographics/2025/11_12_ AI Agents III (CSIT).png",
  "tags": [
   "Agentic AI",
   "RAG"
  ],
  "date": "2025-11-12",
  "thumb": "assets/img/infographics/thumbs/11-12-ai-agents-iii-csit-2025.webp"
 },
 {
  "title": "11/12 AI Agents III (Akool)",
  "img": "assets/img/infographics/2025/11_12_ AI Agents III (Akool).png",
  "tags": [
   "Voice AI",
   "Generative AI"
  ],
  "date": "2025-11-12",
  "thumb": "assets/img/infographics/thumbs/11-12-ai-agents-iii-akool-2025.webp"
 },
 {
  "title": "11/05 Synthetic Data & Evals (CareerKaki)",
  "img": "assets/img/infographics/2025/11_05_ Synthetic Data & Evals (CareerKaki).png",
  "tags": [
   "Evals",
   "Synthetic Data"
  ],
  "date": "2025-11-05",
  "thumb": "assets/img/infographics/thumbs/11-05-synthetic-data-evals-careerkaki-2025.webp"
 },
 {
  "title": "11/05 Synthetic Data & Evals (GovTech Anshu)",
  "img": "assets/img/infographics/2025/11_05_ Synthetic Data & Evals (GovTech Anshu).png",
  "tags": [
   "Synthetic Data",
   "Privacy"
  ],
  "date": "2025-11-05",
  "thumb": "assets/img/infographics/thumbs/11-05-synthetic-data-evals-govtech-anshu-2025.webp"
 },
 {
  "title": "11/05 Synthetic Data & Evals (Aqumen)",
  "img": "assets/img/infographics/2025/11_05_ Synthetic Data & Evals (Aqumen).png",
  "tags": [
   "Synthetic Data",
   "Evals"
  ],
  "date": "2025-11-05",
  "thumb": "assets/img/infographics/thumbs/11-05-synthetic-data-evals-aqumen-2025.webp"
 },
 {
  "title": "11/05 Synthetic Data & Evals (AIVF)",
  "img": "assets/img/infographics/2025/11_05_ Synthetic Data & Evals (AIVF).png",
  "tags": [
   "Synthetic Data",
   "Security"
  ],
  "date": "2025-11-05",
  "thumb": "assets/img/infographics/thumbs/11-05-synthetic-data-evals-aivf-2025.webp"
 },
 {
  "title": "10/29 AI x Quantum (Dr. Thomas)",
  "img": "assets/img/infographics/2025/10_29_ AI x Quantum (Dr. Thomas).png",
  "tags": [
   "Quantum Computing"
  ],
  "date": "2025-10-29",
  "thumb": "assets/img/infographics/thumbs/10-29-ai-x-quantum-dr-thomas-2025.webp"
 },
 {
  "title": "10/24 Responsible AI (Dr. Shlomi)",
  "img": "assets/img/infographics/2025/10_24_ Responsible AI (Dr. Shlomi).png",
  "tags": [
   "Alignment",
   "Fairness & Bias"
  ],
  "date": "2025-10-24",
  "thumb": "assets/img/infographics/thumbs/10-24-responsible-ai-dr-shlomi-2025.webp"
 },
 {
  "title": "10/22 Digital Twins (Aarthi)",
  "img": "assets/img/infographics/2025/10_22_ Digital Twins (Aarthi).png",
  "tags": [
   "Digital Twins",
   "Sustainability"
  ],
  "date": "2025-10-22",
  "thumb": "assets/img/infographics/thumbs/10-22-digital-twins-aarthi-2025.webp"
 },
 {
  "title": "10/22 Digital Twins (Dr Wen)",
  "img": "assets/img/infographics/2025/10_22_ Digital Twins (Dr Wen).png",
  "tags": [
   "Digital Twins",
   "Sustainability"
  ],
  "date": "2025-10-22",
  "thumb": "assets/img/infographics/thumbs/10-22-digital-twins-dr-wen-2025.webp"
 },
 {
  "title": "10/22 Digital Twins (Marcel)",
  "img": "assets/img/infographics/2025/10_22_ Digital Twins (Marcel).png",
  "tags": [
   "Digital Twins",
   "Sustainability"
  ],
  "date": "2025-10-22",
  "thumb": "assets/img/infographics/thumbs/10-22-digital-twins-marcel-2025.webp"
 },
 {
  "title": "10/15 LLMs & Hallucinations (GovTech AIP Ale)",
  "img": "assets/img/infographics/2025/10_15_ LLMs & Hallucinations (GovTech AIP Ale).png",
  "tags": [
   "NLP",
   "LLM Ops"
  ],
  "date": "2025-10-15",
  "thumb": "assets/img/infographics/thumbs/10-15-llms-hallucinations-govtech-aip-ale-2025.webp"
 },
 {
  "title": "10/15 LLMs & Hallucinations (NUS Ziwei)",
  "img": "assets/img/infographics/2025/10_15_ LLMs & Hallucinations (NUS Ziwei).png",
  "tags": [
   "Hallucinations",
   "Alignment"
  ],
  "date": "2025-10-15",
  "thumb": "assets/img/infographics/thumbs/10-15-llms-hallucinations-nus-ziwei-2025.webp"
 },
 {
  "title": "10/08 Recruitment & Recommenders (SUTD Sun Zhu)",
  "img": "assets/img/infographics/2025/10_08_ Recruitment & Recommenders (SUTD Sun Zhu).png",
  "tags": [
   "Recommender Systems",
   "Generative AI"
  ],
  "date": "2025-10-08",
  "thumb": "assets/img/infographics/thumbs/10-08-recruitment-recommenders-sutd-sun-zhu-2025.webp"
 },
 {
  "title": "10/08 Recruitment & Recommenders (GovTech RAI Shaun)",
  "img": "assets/img/infographics/2025/10_08_ Recruitment & Recommenders (GovTech RAI Shaun).png",
  "tags": [
   "Recommender Systems",
   "Fairness & Bias"
  ],
  "date": "2025-10-08",
  "thumb": "assets/img/infographics/thumbs/10-08-recruitment-recommenders-govtech-rai-shaun-2025.webp"
 },
 {
  "title": "10/08 Recruitment & Recommenders (Fuku AI)",
  "img": "assets/img/infographics/2025/10_08_ Recruitment & Recommenders (Fuku AI).png",
  "tags": [
   "Recommender Systems",
   "Workforce"
  ],
  "date": "2025-10-08",
  "thumb": "assets/img/infographics/thumbs/10-08-recruitment-recommenders-fuku-ai-2025.webp"
 },
 {
  "title": "10/01 VLM (GovTech Suresh)",
  "img": "assets/img/infographics/2025/10_01_ VLM (GovTech Suresh).png",
  "tags": [
   "Computer Vision",
   "Workforce"
  ],
  "date": "2025-10-01",
  "thumb": "assets/img/infographics/thumbs/10-01-vlm-govtech-suresh-2025.webp"
 },
 {
  "title": "10/01 VLMs (Opsis)",
  "img": "assets/img/infographics/2025/10_01_ VLMs (Opsis).png",
  "tags": [
   "Computer Vision",
   "Healthcare"
  ],
  "date": "2025-10-01",
  "thumb": "assets/img/infographics/thumbs/10-01-vlms-opsis-2025.webp"
 },
 {
  "title": "09/28 LLMs in Practice II (NUS Reza)",
  "img": "assets/img/infographics/2025/09_28_ LLMs in Practice II (NUS Reza).png",
  "tags": [
   "NLP"
  ],
  "date": "2025-09-28",
  "thumb": "assets/img/infographics/thumbs/09-28-llms-in-practice-ii-nus-reza-2025.webp"
 },
 {
  "title": "09/24 LLMs in Practice II (OCBC)",
  "img": "assets/img/infographics/2025/09_24_ LLMs in Practice II (OCBC).png",
  "tags": [
   "LLM Ops",
   "Finance"
  ],
  "date": "2025-09-24",
  "thumb": "assets/img/infographics/thumbs/09-24-llms-in-practice-ii-ocbc-2025.webp"
 },
 {
  "title": "09/19 Context Engineering (Gang Rui)",
  "img": "assets/img/infographics/2025/09_19_ Context Engineering (Gang Rui).png",
  "tags": [
   "Context Engineering",
   "Agentic AI"
  ],
  "date": "2025-09-19",
  "thumb": "assets/img/infographics/thumbs/09-19-context-engineering-gang-rui-2025.webp"
 },
 {
  "title": "09/17 Healthcare III (Yan Chun)",
  "img": "assets/img/infographics/2025/09_17_ Healthcare III (Yan Chun).png",
  "tags": [
   "Healthcare",
   "Computer Vision"
  ],
  "date": "2025-09-17",
  "thumb": "assets/img/infographics/thumbs/09-17-healthcare-iii-yan-chun-2025.webp"
 },
 {
  "title": "09/17 Healthcare III (Dr. Alvin NTU)",
  "img": "assets/img/infographics/2025/09_17_ Healthcare III (Dr. Alvin NTU).jpg",
  "tags": [
   "Healthcare",
   "BioPharma"
  ],
  "date": "2025-09-17",
  "thumb": "assets/img/infographics/thumbs/09-17-healthcare-iii-dr-alvin-ntu-2025.webp"
 },
 {
  "title": "09/10 AI x Robotics (KLASS)",
  "img": "assets/img/infographics/2025/09_10_ AI x Robotics (KLASS).png",
  "tags": [
   "Robotics",
   "Computer Vision"
  ],
  "date": "2025-09-10",
  "thumb": "assets/img/infographics/thumbs/09-10-ai-x-robotics-klass-2025.webp"
 },
 {
  "title": "09/10 AI x Robotics (Menlo)",
  "img": "assets/img/infographics/2025/09_10_ AI x Robotics (Menlo).png",
  "tags": [
   "Robotics",
   "Embodied AI"
  ],
  "date": "2025-09-10",
  "thumb": "assets/img/infographics/thumbs/09-10-ai-x-robotics-menlo-2025.webp"
 },
 {
  "title": "09/09 AI x Education II (Ruth)",
  "img": "assets/img/infographics/2025/09_09_ AI x Education II (Ruth).jpg",
  "tags": [
   "Education",
   "NLP"
  ],
  "date": "2025-09-09",
  "thumb": "assets/img/infographics/thumbs/09-09-ai-x-education-ii-ruth-2025.webp"
 },
 {
  "title": "09/09 AI x Education II (Anieyrudh)",
  "img": "assets/img/infographics/2025/09_09_ AI x Education II (Anieyrudh).jpg",
  "tags": [
   "Education",
   "Generative AI"
  ],
  "date": "2025-09-09",
  "thumb": "assets/img/infographics/thumbs/09-09-ai-x-education-ii-anieyrudh-2025.webp"
 },
 {
  "title": "09/09 AI x Education II (Han Xian)",
  "img": "assets/img/infographics/2025/09_09_ AI x Education II (Han Xian).jpg",
  "tags": [
   "Education",
   "NLP"
  ],
  "date": "2025-09-09",
  "thumb": "assets/img/infographics/thumbs/09-09-ai-x-education-ii-han-xian-2025.webp"
 },
 {
  "title": "09/09 AI x Education II (Shiva)",
  "img": "assets/img/infographics/2025/09_09_ AI x Education II (Shiva).png",
  "tags": [
   "Education"
  ],
  "date": "2025-09-09",
  "thumb": "assets/img/infographics/thumbs/09-09-ai-x-education-ii-shiva-2025.webp"
 },
 {
  "title": "09/03 Infra (Runsun & Rafay)",
  "img": "assets/img/infographics/2025/09_03_ Infra (Runsun & Rafay).jpg",
  "tags": [
   "Infrastructure"
  ],
  "date": "2025-09-03",
  "thumb": "assets/img/infographics/thumbs/09-03-infra-runsun-rafay-2025.webp"
 },
 {
  "title": "09/03 Infra (ASTAR Luo Tao)",
  "img": "assets/img/infographics/2025/09_03_ Infra (ASTAR Luo Tao).jpg",
  "tags": [
   "Infrastructure",
   "Sustainability",
   "Quantum Computing"
  ],
  "date": "2025-09-03",
  "thumb": "assets/img/infographics/thumbs/09-03-infra-astar-luo-tao-2025.webp"
 },
 {
  "title": "09/03 Infra (Semianalysis)",
  "img": "assets/img/infographics/2025/09_03_ Infra (Semianalysis).jpg",
  "tags": [
   "Infrastructure"
  ],
  "date": "2025-09-03",
  "thumb": "assets/img/infographics/thumbs/09-03-infra-semianalysis-2025.webp"
 },
 {
  "title": "08/27 Agents & Guardrails (GovTech RAI Shaun)",
  "img": "assets/img/infographics/2025/08_27_ Agents & Guardrails (GovTech RAI Shaun).jpg",
  "tags": [
   "Agentic AI",
   "Security"
  ],
  "date": "2025-08-27",
  "thumb": "assets/img/infographics/thumbs/08-27-agents-guardrails-govtech-rai-shaun-2025.webp"
 },
 {
  "title": "08/27 Agents & Guardrails (Temus)",
  "img": "assets/img/infographics/2025/08_27_ Agents & Guardrails (Temus).jpg",
  "tags": [
   "Agentic AI",
   "Infrastructure"
  ],
  "date": "2025-08-27",
  "thumb": "assets/img/infographics/thumbs/08-27-agents-guardrails-temus-2025.webp"
 },
 {
  "title": "08/20 Agents & Inference (Groq Andrew)",
  "img": "assets/img/infographics/2025/08_20_ Agents & Inference (Groq Andrew).jpg",
  "tags": [
   "Infrastructure",
   "Agentic AI"
  ],
  "date": "2025-08-20",
  "thumb": "assets/img/infographics/thumbs/08-20-agents-inference-groq-andrew-2025.webp"
 },
 {
  "title": "08/20 Agents & Inference (GovTech AIP Wilson)",
  "img": "assets/img/infographics/2025/08_20_ Agents & Inference (GovTech AIP Wilson).jpg",
  "tags": [
   "Agentic AI",
   "Workforce"
  ],
  "date": "2025-08-20",
  "thumb": "assets/img/infographics/thumbs/08-20-agents-inference-govtech-aip-wilson-2025.webp"
 },
 {
  "title": "08/20 Agents & Inference (AnyGen)",
  "img": "assets/img/infographics/2025/08_20_ Agents & Inference (AnyGen).jpg",
  "tags": [
   "Agentic AI",
   "Workforce"
  ],
  "date": "2025-08-20",
  "thumb": "assets/img/infographics/thumbs/08-20-agents-inference-anygen-2025.webp"
 },
 {
  "title": "08/20 Agents & Inference (OCBC)",
  "img": "assets/img/infographics/2025/08_20_ Agents & Inference (OCBC).jpg",
  "tags": [
   "Agentic AI",
   "Finance"
  ],
  "date": "2025-08-20",
  "thumb": "assets/img/infographics/thumbs/08-20-agents-inference-ocbc-2025.webp"
 },
 {
  "title": "08/13 Secure AI (GovTech RAI)",
  "img": "assets/img/infographics/2025/08_13_ Secure AI (GovTech RAI).jpg",
  "tags": [
   "Security",
   "NLP"
  ],
  "date": "2025-08-13",
  "thumb": "assets/img/infographics/thumbs/08-13-secure-ai-govtech-rai-2025.webp"
 },
 {
  "title": "08/06 Evals (Truthful AI)",
  "img": "assets/img/infographics/2025/08_06_ Evals (Truthful AI).jpg",
  "tags": [
   "Alignment",
   "Evals"
  ],
  "date": "2025-08-06",
  "thumb": "assets/img/infographics/thumbs/08-06-evals-truthful-ai-2025.webp"
 },
 {
  "title": "08/06 Evals (Hui Chien)",
  "img": "assets/img/infographics/2025/08_06_ Evals (Hui Chien).jpg",
  "tags": [
   "Alignment"
  ],
  "date": "2025-08-06",
  "thumb": "assets/img/infographics/thumbs/08-06-evals-hui-chien-2025.webp"
 },
 {
  "title": "08/06 Evals (CMU - Digital Vaccines)",
  "img": "assets/img/infographics/2025/08_06_ Evals (CMU - Digital Vaccines)_.jpg",
  "tags": [
   "Healthcare",
   "Education"
  ],
  "date": "2025-08-06",
  "thumb": "assets/img/infographics/thumbs/08-06-evals-cmu-digital-vaccines-2025.webp"
 },
 {
  "title": "08/06 Evals (CMU - Dynamic Benchmarks)",
  "img": "assets/img/infographics/2025/08_06_ Evals (CMU - Dynamic Benchmarks)_.jpg",
  "tags": [
   "Evals",
   "Security"
  ],
  "date": "2025-08-06",
  "thumb": "assets/img/infographics/thumbs/08-06-evals-cmu-dynamic-benchmarks-2025.webp"
 },
 {
  "title": "07/23 AI x Gaming (ego)",
  "img": "assets/img/infographics/2025/07_23_ AI x Gaming (ego).png",
  "tags": [
   "Gaming",
   "Agentic AI"
  ],
  "date": "2025-07-23",
  "thumb": "assets/img/infographics/thumbs/07-23-ai-x-gaming-ego-2025.webp"
 },
 {
  "title": "07/23 AI x Gaming (Sonzai Labs)",
  "img": "assets/img/infographics/2025/07_23_ AI x Gaming (Sonzai Labs).png",
  "tags": [
   "Gaming",
   "Generative AI"
  ],
  "date": "2025-07-23",
  "thumb": "assets/img/infographics/thumbs/07-23-ai-x-gaming-sonzai-labs-2025.webp"
 },
 {
  "title": "07/16 AI Testing (AIVF)",
  "img": "assets/img/infographics/2025/07_16_ AI Testing (AIVF).png",
  "tags": [
   "Evals",
   "Security"
  ],
  "date": "2025-07-16",
  "thumb": "assets/img/infographics/thumbs/07-16-ai-testing-aivf-2025.webp"
 },
 {
  "title": "07/16 AI Testing (GovTech RAI Gabriel)",
  "img": "assets/img/infographics/2025/07_16_ AI Testing (GovTech RAI Gabriel).png",
  "tags": [
   "Evals",
   "Security",
   "NLP"
  ],
  "date": "2025-07-16",
  "thumb": "assets/img/infographics/thumbs/07-16-ai-testing-govtech-rai-gabriel-2025.webp"
 },
 {
  "title": "07/09 Optimization (FlintX)",
  "img": "assets/img/infographics/2025/07_09_ Optimization (FlintX)_.jpg",
  "tags": [
   "Privacy",
   "Infrastructure"
  ],
  "date": "2025-07-09",
  "thumb": "assets/img/infographics/thumbs/07-09-optimization-flintx-2025.webp"
 },
 {
  "title": "07/09 Optimization (AI Capitol)",
  "img": "assets/img/infographics/2025/07_09_ Optimization (AI Capitol).jpg",
  "tags": [
   "Marketing",
   "NLP"
  ],
  "date": "2025-07-09",
  "thumb": "assets/img/infographics/thumbs/07-09-optimization-ai-capitol-2025.webp"
 },
 {
  "title": "07/02 Multimodal VI (DocuWare)",
  "img": "assets/img/infographics/2025/07_02_ Multimodal VI (DocuWare).png",
  "tags": [
   "Multimodal AI",
   "Computer Vision"
  ],
  "date": "2025-07-02",
  "thumb": "assets/img/infographics/thumbs/07-02-multimodal-vi-docuware-2025.webp"
 },
 {
  "title": "07/02 Multimodal AI VI (AISG)",
  "img": "assets/img/infographics/2025/07_02_ Multimodal AI VI (AISG).png",
  "tags": [
   "Reinforcement Learning",
   "Multimodal AI"
  ],
  "date": "2025-07-02",
  "thumb": "assets/img/infographics/thumbs/07-02-multimodal-ai-vi-aisg-2025.webp"
 },
 {
  "title": "06/25 Manus AI",
  "img": "assets/img/infographics/2025/06_25_ Manus AI.png",
  "tags": [
   "Agentic AI",
   "Generative AI"
  ],
  "date": "2025-06-25",
  "thumb": "assets/img/infographics/thumbs/06-25-manus-ai-2025.webp"
 },
 {
  "title": "06/11 LLM Robustness (GovTech RAI Pradyu)",
  "img": "assets/img/infographics/2025/06_11_ LLM Robustness (GovTech RAI Pradyu).png",
  "tags": [
   "Hallucinations",
   "Evals"
  ],
  "date": "2025-06-11",
  "thumb": "assets/img/infographics/thumbs/06-11-llm-robustness-govtech-rai-pradyu-2025.webp"
 },
 {
  "title": "06/11 LLM Robustness (NUS Brian)",
  "img": "assets/img/infographics/2025/06_11_ LLM Robustness (NUS Brian).png",
  "tags": [
   "Security",
   "Alignment"
  ],
  "date": "2025-06-11",
  "thumb": "assets/img/infographics/thumbs/06-11-llm-robustness-nus-brian-2025.webp"
 },
 {
  "title": "06/04 AI x Culture (Kevin)",
  "img": "assets/img/infographics/2025/06_04_ AI x Culture (Kevin).png",
  "tags": [
   "Culture",
   "Generative AI"
  ],
  "date": "2025-06-04",
  "thumb": "assets/img/infographics/thumbs/06-04-ai-x-culture-kevin-2025.webp"
 },
 {
  "title": "06/04 AI x Culture (Amira)",
  "img": "assets/img/infographics/2025/06_04_ AI x Culture (Amira).png",
  "tags": [
   "Culture",
   "Generative AI"
  ],
  "date": "2025-06-04",
  "thumb": "assets/img/infographics/thumbs/06-04-ai-x-culture-amira-2025.webp"
 },
 {
  "title": "05/28 Societal (Microsoft Asia)",
  "img": "assets/img/infographics/2025/05_28_ Societal (Microsoft Asia).png",
  "tags": [
   "Alignment",
   "Culture"
  ],
  "date": "2025-05-28",
  "thumb": "assets/img/infographics/thumbs/05-28-societal-microsoft-asia-2025.webp"
 },
 {
  "title": "05/21 Embodied AI (Menlo)",
  "img": "assets/img/infographics/2025/05_21_ Embodied AI (Menlo).jpg",
  "tags": [
   "Robotics",
   "Embodied AI"
  ],
  "date": "2025-05-21",
  "thumb": "assets/img/infographics/thumbs/05-21-embodied-ai-menlo-2025.webp"
 },
 {
  "title": "05/21 Embodied (dConstruct)",
  "img": "assets/img/infographics/2025/05_21_ Embodied (dConstruct).png",
  "tags": [
   "Robotics",
   "Computer Vision"
  ],
  "date": "2025-05-21",
  "thumb": "assets/img/infographics/thumbs/05-21-embodied-dconstruct-2025.webp"
 },
 {
  "title": "05/14 AI Agents & Imposters (Meetstream)",
  "img": "assets/img/infographics/2025/05_14_ AI Agents & Imposters (Meetstream).jpg",
  "tags": [
   "Voice AI",
   "Agentic AI"
  ],
  "date": "2025-05-14",
  "thumb": "assets/img/infographics/thumbs/05-14-ai-agents-imposters-meetstream-2025.webp"
 },
 {
  "title": "05/14 AI Agents & Imposters (Stealth)",
  "img": "assets/img/infographics/2025/05_14_ AI Agents & Imposters (Stealth).png",
  "tags": [
   "Deepfakes",
   "Security"
  ],
  "date": "2025-05-14",
  "thumb": "assets/img/infographics/thumbs/05-14-ai-agents-imposters-stealth-2025.webp"
 },
 {
  "title": "05/07 Multimodal AI V (Wenti Labs)",
  "img": "assets/img/infographics/2025/05_07_ Multimodal AI V (Wenti Labs).png",
  "tags": [
   "Multimodal AI",
   "Agentic AI"
  ],
  "date": "2025-05-07",
  "thumb": "assets/img/infographics/thumbs/05-07-multimodal-ai-v-wenti-labs-2025.webp"
 }
];
