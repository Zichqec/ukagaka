var item_tags = [
	["2020","2021","2022","2023","2024","2025","2026"],
	["YAYA","Aosora","Satori","Misaka"],
	["Collab","Translations available","Uses freeshell","Includes my writing","Includes my art","Includes my code"],
	["For event","Ghost Jam","Ghost Masquerade","Ghost Yaminabe","Idea Adoption Jam", "Ghost Luckybag"],
	["Idle chatter","Story","Utility","Object","Minigames"],
	["WIP"],
]
//TODO: window count. Also, I wonder if a tag for active/passive play might be nice...

var item_details = [
	{
		name: "@funkylittlemothman",
		release: "2023-06-25",
		latest: null,
		version: "v1.0.0",
		forevent: "Idea Adoption Jam",
		collaborators:
		[
			{name: "Venelona", creditlink: "https://venelona.tumblr.com/"}
		],
		translations: null,
		content_warnings: null,
		download: "https://github.com/Zichqec/funkylittlemothman/releases/latest",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/ghost/funkylittlemothman"},
		],
		blurb: "@funkylittlemothman is a chill friend to keep you company on your desktop! He's working on several ghosts of his own, and he'll alternate between different projects and talk about each one! He can also generate weird ghost ideas if you want something new to make.",
		tags: ["2023", "YAYA", "Collab", "Includes my writing", "Includes my code", "For event", "Idea Adoption Jam", "Idle chatter"]
	},
	{
		name: "ATM Machine",
		release: "2023-04-09",
		latest: "2026-07-31",
		version: "v2.0.2",
		forevent: null,
		collaborators: null,
		translations: null,
		content_warnings: null,
		download: "https://github.com/Zichqec/atm_machine/releases/latest",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/ghost/atm_machine"},
		],
		blurb: "Become an ATM maintenance worker with this ATM Machine ghost! Earn UNYU* by whiling away at your boring ATM recalibration job, listening to bank advertisements all day long. It'll be great! Or perhaps... there is another way you could acquire funds?<br><br>*UNYU is a fake crypto currency made by the <a href='https://github.com/nikolat/wallet_of_unyu'>Wallet of Unyu</a> plugin, which this ghost requires. ATM Machine was originally made to assist with the website associated with the plugin, but has since been overhauled to add hundreds of dialogues, two minigames, and more.",
		tags: ["2023", "YAYA", "Includes my writing", "Includes my art", "Includes my code", "Idle chatter", "Object", "Minigames"]
	},
	{
		name: "Balloons",
		release: "2022-05-08",
		latest: "2023-02-15",
		version: "v1.0.3",
		forevent: "Ghost Jam 2022",
		collaborators:
		[
			{name: "Galla", creditlink: "https://gallathegalla.github.io/gtg-ghosts/"}
		],
		translations: null,
		content_warnings: null,
		download: "https://www.mediafire.com/file/6z1jv0dpw0tyzql/balloons_v1.0.3.nar/file",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/ghost/balloons"},
			{label: "Galla's Ghosts", url: "https://gallathegalla.github.io/gtg-ghosts/ghosts/balloons"},
		],
		blurb: "Balloons has a big focus on a popping mechanic, where each balloon may be popped by clicking it, and which balloons have been popped will affect their dialogues. It also has a focus on its satisfying aesthetics, with a fun popping animation complete with sound effects, and a bobbing animation while idle.",
		tags: ["2022", "YAYA", "Collab", "Includes my writing", "Includes my art", "Includes my code", "For event", "Ghost Jam", "Object", "WIP"]
	},
	{
		name: "Call of the Sea",
		release: "2023-05-02",
		latest: "2023-05-26",
		version: "v1.0.1",
		forevent: "ゴーストマスカレード5",
		collaborators: null,
		translations: null,
		content_warnings: null,
		download: "https://github.com/Zichqec/call_of_the_sea/releases/latest",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/ghost/call_of_the_sea"},
			{label: "Afterword", url: "https://earlduant.blog.fc2.com/blog-entry-876.html"},
		],
		blurb: "Call of the Sea is a ghost with a strong focus on storytelling. It isn't a desktop companion so much as a decoration that will play a series of stories. Just what's happening on the other side of the shell? That's for you to decide...",
		tags: ["2023", "YAYA", "Includes my writing", "Includes my art", "Includes my code", "For event", "Ghost Masquerade", "Story", "Object"]
	},
	{
		name: "Countdown",
		release: "2024-11-04",
		latest: null,
		version: "v1.0.0",
		forevent: null,
		collaborators: null,
		translations: null,
		content_warnings: null,
		download: "https://github.com/Zichqec/countdown/releases/latest",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/ghost/countdown"},
		],
		blurb: "It's a countdown.<br><br>My contribution to the \"useless ghost\" genre! Comes with two shells because I couldn't decide on a style.",
		tags: ["2024", "Satori", "Includes my art", "Includes my code", "Object"]
	},
	{
		name: "CT Epoch Jam",
		release: "2021-04-24",
		latest: null,
		version: "v1.0.0",
		forevent: "Ghost Jam 2021",
		collaborators:
		[
			{name: "Game Kid", creditlink: "https://characteroulette.tumblr.com/"},
			{name: "Zarla", creditlink: "http://ashido.com/ukagaka/"}
		],
		translations: null,
		content_warnings: null,
		download: "http://www.drdowasure.com/ct_epoch_jam/index.html",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/ghost/ct_epoch_jam"},
		],
		blurb: "CT Epoch Jam is a proof of concept for a system where ghosts with 3+ characters can have each character turn towards each other while they are talking. There isn't terribly much content in it, as our writer had a wrist injury during the event! But hopefully what's there is interesting to explore.",
		tags: ["2021", "YAYA", "Includes my code", "For event", "Ghost Jam", "WIP"]
	},
	{
		name: "Don't Hold Your Breath",
		release: "2026-05-02",
		latest: null,
		version: "v1.0.0",
		forevent: "ゴーストマスカレード8",
		collaborators:
		[
			{name: "Galla", creditlink: "https://gallathegalla.github.io/gtg-ghosts/"},
		],
		translations: null,
		content_warnings: "Horror, injury, user death, suicide. (All content is text description only.)",
		download: "https://github.com/Zichqec/dont_hold_your_breath/releases/latest",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/ghost/dont_hold_your_breath"},
			{label: "Afterword", url: "https://earlduant.blog.fc2.com/blog-entry-951.html"},
		],
		blurb: "﻿Have you ever met a mermaid?<br><br>A short horror ghost for Ghost Masquerade! It comes with multiple stories, and a new one is chosen each time you boot it. Uses the freeshell <a href='https://yaseiuka.weebly.com/10012281452802339770.html'>深海魚</a> by ３号生.",
		tags: ["2026", "YAYA", "Collab", "Uses freeshell", "Includes my code", "For event", "Ghost Masquerade", "Story"]
	},
	{
		name: "Doodle Daydreams",
		release: "2025-06-21",
		latest: "2025-06-30",
		version: "v1.0.1",
		forevent: "Ghost Jam 2025",
		collaborators:
		[
			{name: "Kipali", creditlink: "https://ako-kipali.tumblr.com/ghost-stuff"},
			{name: "Galla", creditlink: "https://gallathegalla.github.io/gtg-ghosts/"},
		],
		translations: null,
		content_warnings: null,
		download: "https://github.com/Zichqec/doodle_daydreams/releases/latest",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/ghost/doodle_daydreams"},
		],
		blurb: "﻿A poseable doll to dress up and daydream with. What worlds will your mind take you to...?",
		tags: ["2025", "YAYA", "Collab", "Includes my writing", "Includes my code", "For event", "Ghost Jam", "Idle chatter", "Object"]
	},
	{
		name: "Dusty and Obsidian",
		release: "2020-08-01",
		latest: "2020-11-17",
		version: "v1.0.9",
		forevent: null,
		collaborators: null,
		translations: null,
		content_warnings: "Explores themes of death, dying, and loss.",
		download: "http://www.mediafire.com/file/rw69ptuypj9097u/dusty_and_obsidian_v1.0.9.nar/file",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/ghost/dusty_and_obsidian"},
		],
		blurb: "Dusty and Obsidian is one of my first ghosts! They're written in the old meta style, and I would like to overhaul them at some point. But that aside, they do have a lot of functions related to wingdings, and can teach you how to read them! They have a variety of minigames and things to aid in this endeavor. Also, Dusty's cat can be picked up by certain other ghosts.",
		tags: ["2020", "YAYA", "Includes my writing", "Includes my art", "Includes my code", "Idle chatter", "Utility", "Minigames"]
	},
	{
		name: "Flakes of Fancy",
		release: "2026-06-20",
		latest: "2026-12-31",
		version: "v1.1.0",
		forevent: "Ghost Jam 2026",
		collaborators:
		[
			{name: "Blue", creditlink: "https://www.tumblr.com/bluetheanimator"},
			{name: "Galla", creditlink: "https://gallathegalla.github.io/gtg-ghosts/"},
		],
		translations: null,
		content_warnings: null,
		download: "https://github.com/Zichqec/flakes_of_fancy/releases/latest",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/ghost/flakes_of_fancy"},
		],
		blurb: "Bring winter to your desktop! Watch the snow fall, see it build up on your taskbar, and sculpt it into snowballs!",
		tags: ["2026", "Aosora", "Collab", "Includes my art", "Includes my code", "For event", "Ghost Jam", "Idle chatter", "Object"]
	},
	{
		name: "FLUX",
		release: "2021-05-12",
		latest: "2025-11-23",
		version: "v2.0.0",
		forevent: null,
		collaborators: null,
		translations: [
			{
				spoken_language: "Polski",
				translator: {name: "Zdzisiu", creditlink: "https://zdzisiu.github.io/Cemetery/"},
				download: null
			},
			{
				spoken_language: "Français",
				translator: {name: "Levidre", creditlink: "https://levidre.github.io/"},
				download: null
			},
			{
				spoken_language: "Deutsch",
				translator: {name: "Koguri3108", creditlink: "https://koguri3108.tumblr.com/"},
				download: null
			},
			{
				spoken_language: "Русский",
				translator: {name: "SmokyCinnamonRoll", creditlink: "https://smokycinnamon.github.io/indifferentsorrel/"},
				download: null
			},
			{
				spoken_language: "Español",
				translator: {name: "Celeste", creditlink: "https://rosecelestereblog.tumblr.com/"},
				download: null
			}
		],
		content_warnings: null,
		download: "https://github.com/Zichqec/FLUX/releases/latest",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/ghost/flux"},
		],
		blurb: "FLUX is a music player ghost I made as a spiritual successor to <a href='https://ukagakadreamteam.com/wiki/ghost/flele'>FLELE</a>. It features a robust music player, and is compatible with most (if not all) FLELE shells. It also has some special custom shell functionality, although most of the implementation has been deprecated because it was a bad idea.<br><br>Thanks to the hard work of translators, it is also available in several languages! You can switch languages within the ghost's menu.",
		tags: ["2021", "YAYA", "Translations available", "Includes my art", "Includes my code", "Utility"] //I can't call this "my writing" when it's utility text...
	},
	{
		name: "Gallery 512",
		release: "2023-05-14",
		latest: "2023-05-19",
		version: "v1.0.1",
		forevent: "Ghost Jam 2023",
		collaborators:
		[
			{name: "Galla", creditlink: "https://gallathegalla.github.io/gtg-ghosts/"},
			{name: "Kat", creditlink: null}
		],
		translations: null,
		content_warnings: null,
		download: "https://github.com/Zichqec/gallery_512/releases/latest",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/ghost/gallery_512"},
			{label: "Galla's Ghosts", url: "https://gallathegalla.github.io/gtg-ghosts/ghosts/gallery_512"},
		],
		blurb: "Do you like art? Do you like lil guys that have bad opinions? Then have we got the ghost for you! This painting can either be an aesthetic companion with an attitude, or you can open the gallery and bring in a crowd to admire/mock anything and everything on your desktop.",
		tags: ["2023", "YAYA", "Collab", "Includes my writing", "Includes my code", "For event", "Ghost Jam", "Idle chatter", "Object", "WIP"]
	},
	{
		name: "Ghost Club!!!",
		release: "2025-05-02",
		latest: null,
		version: "v1.0.0",
		forevent: "ゴーストマスカレード7",
		collaborators: null,
		translations: null,
		content_warnings: null,
		download: "https://github.com/Zichqec/ghost_club/releases/latest",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/ghost/ghost_club"},
		],
		blurb: "Your friend has started a \"Ghost Club\" and has invited you to join. Will you go...?<br><br>A small entry I made for Ghost Masquerade 7, using a SHIORI that was new to me: Misaka! Also uses the freeshell <a href='https://github.com/SmokyCinnamon/indifferentsorrel/releases/tag/scfs'>\"Sheet Cat\"</a> by <a href='https://smokycinnamon.github.io/indifferentsorrel'>SmokyCinnamonRoll</a>.",
		tags: ["2025", "Misaka", "Uses freeshell", "Includes my writing", "Includes my code", "For event", "Ghost Masquerade", "Idle chatter"]
	},
	{
		name: "Ghost Guides",
		release: "2022-12-24",
		latest: "2023-04-14",
		version: "v1.0.1",
		forevent: null,
		collaborators: null,
		translations: null,
		content_warnings: null,
		download: "https://github.com/Zichqec/ghost_guides/releases/latest",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/ghost/ghost_guides"},
		],
		blurb: "This is a companion ghost for my guide, <a href='https://zichqec.github.io/YAYA_Fundamentals/'>YAYA Fundamentals</a>! Currently it mostly just runs example code from the guide lessons, but it also serves as a safe sandbox to play with code and try things out. Even if there's an error in your code, the ghost will still be able to load in and direct you to helpful resources.",
		tags: ["2022", "YAYA", "Includes my art", "Includes my code", "Utility", "WIP"]
	},
	{
		name: "Hoard of Shinies",
		release: "2025-03-27",
		latest: "2026-05-28",
		version: "v1.0.8",
		forevent: null,
		collaborators: null,
		translations: null,
		content_warnings: null,
		download: "https://github.com/Zichqec/hoard_of_shinies/releases/latest",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/ghost/hoard_of_shinies"},
		],
		blurb: "Hang out with your merfolk friend in your collection of everything that sparkles and shines!<br><br>A ghost initially made in an afternoon! I was eager to try writing a new ghost in Aosora. I've since expanded her with a series of small updates! Uses an edited version of the freeshell <a href='https://ako-kipali.tumblr.com/ghost-stuff'>Merfolk May</a> by Kipali.",
		tags: ["2025", "Aosora", "Uses freeshell", "Includes my writing", "Includes my code", "Idle chatter"]
	},
	{
		name: "Hydrate",
		release: "2020-08-20",
		latest: "2026-11-23",
		version: "v2.0.7",
		forevent: null,
		collaborators:
		[
			{name: "Zdzisiu", creditlink: "https://zdzisiu.github.io/Cemetery/index.html"}
		],
		translations: null,
		content_warnings: null,
		download: "https://github.com/Zichqec/hydrate/releases/latest",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/ghost/hydrate"},
		],
		blurb: "A simple water reminder ghost. It doesn't have anything to say besides reminding you to drink at a customizable interval. But, due to its simple nature, many people have made additional shells for it! Please check out the full page to see what kinds of creative \"drinking vessels\" people have come up with!",
		tags: ["2020", "YAYA", "Collab", "Includes my writing", "Includes my code", "Utility", "Object"]
	},
	{
		name: "Iea",
		release: "2020-04-25",
		latest: "2020-04-25",
		version: "v1.0.1",
		forevent: "Ghost Jam 2020",
		collaborators:
		[
			{name: "Pommy", creditlink: "https://www.woogagoog.net/"}
		],
		translations: null,
		content_warnings: null,
		download: "http://www.mediafire.com/file/e5bwtua399tfoyw/iea_v1_1.nar/file",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/ghost/iea"},
		],
		blurb: "The very first ghost I ever released, though not the first one I worked on. She's a ghost that tells a story, slowly trickling out more and more over time. What's going on in her world? You'll have to wait and see! Her answers to your questions may change over time.",
		tags: ["2020", "YAYA", "Collab", "Includes my art", "For event", "Ghost Jam", "Story"]
	},
	{
		name: "If I Can't Have Shrimp No One Can",
		release: "2023-06-19",
		latest: "2024-11-03",
		version: "v1.1.1",
		forevent: "Idea Adoption Jam",
		collaborators:
		[
			{name: "Galehaut", creditlink: "https://www.tumblr.com/blog/aegisghosts"},
			{name: "Galla", creditlink: "https://gallathegalla.github.io/gtg-ghosts/"}
		],
		translations: null,
		content_warnings: null,
		download: "https://github.com/GallaTheGalla/if_i_cant_have_shrimp_no_one_can/releases/latest",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/ghost/if_i_cant_have_shrimp_no_one_can"},
			{label: "Galla's Ghosts", url: "https://gallathegalla.github.io/gtg-ghosts/ghosts/if_i_cant_have_shrimp_no_one_can"},
		],
		blurb: "The idea for this ghost was \"a very mean flamingo\", and that's exactly what we made in just 24 hours! Mean and demanding, this flamingo wants you to pet it. Also, it has multiple different shells, with a variety of colors. What more could you want from a ghost?",
		tags: ["2023", "YAYA", "Collab", "Includes my writing", "Includes my code", "For event", "Idea Adoption Jam", "Idle chatter"]
	},
	{
		name: "KEEP FROZEN",
		release: "2023-05-02",
		latest: "2026-12-31",
		version: "v1.1.7",
		forevent: "ゴーストマスカレード5",
		collaborators:
		[
			{name: "Galla", creditlink: "https://gallathegalla.github.io/gtg-ghosts/"}
		],
		translations: null,
		content_warnings: null,
		download: "https://github.com/Zichqec/KEEP_FROZEN/releases/latest",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/ghost/keep_frozen"},
			{label: "Galla's Ghosts", url: "https://gallathegalla.github.io/gtg-ghosts/ghosts/keep_frozen"},
			{label: "Afterword", url: "https://earlduant.blog.fc2.com/blog-entry-876.html"},
		],
		blurb: "A simple ice cube, which will tell you about various things that are cold. Over time it will melt, and you can either freeze it to keep it alive, or you can let it melt and collect the items inside, and even display them on your desktop. Can you resist the urge to get the items inside? Not many do!",
		tags: ["2023", "YAYA", "Collab", "Includes my writing", "Includes my art", "Includes my code", "For event", "Ghost Masquerade", "Idle chatter", "Object", "Minigames"] //It's a game, not a minigame, but...
	},
	{
		name: "Left Unattended",
		release: "2026-01-01",
		latest: "2026-02-14",
		version: "v1.1.0",
		forevent: "嫌ゴ福袋2026",
		collaborators:
		[
			{name: "Galla", creditlink: "https://gallathegalla.github.io/gtg-ghosts/"},
		],
		translations: null,
		content_warnings: "This was made for an event where ghosts are created that are annoying, unpleasant, miserable, and so on. As such, this ghost is an intentionally unpleasant experience. Please use it with that expectation in mind. In particular, please mind that it may become visually overwhelming after a little while.",
		download: "https://github.com/Zichqec/left_unattended/releases/latest",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/ghost/left_unattended"},
		],
		blurb: "Bring the party to your desktop with the absolute worst party girl who will not stop until she gets what she wants! Talk to guests, eat cake, splash your hands in the punch, and be the worst roommate in return!",
		tags: ["2026", "Aosora", "Collab", "Includes my writing", "Includes my art", "Includes my code", "For event", "Ghost Luckybag", "Idle chatter"]
	},
	{
		name: "Let's play Telephone!",
		release: "2026-08-15",
		latest: null,
		version: null,
		forevent: null,
		collaborators:
		[
			{name: "Cherrie", creditlink: "https://github.com/D-elete-d"},
			{name: "Galla", creditlink: "https://gallathegalla.github.io/gtg-ghosts/"},
			{name: "KFC", creditlink: "https://characteroulette.tumblr.com/"},
			{name: "Vita", creditlink: "https://thatoddhaystack.neocities.org/ukagaka/"},
			{name: "whataphantasia", creditlink: "https://whataphantasia.github.io/projects/ukagaka/"},
		],
		translations: null,
		content_warnings: null,
		download: "https://ako-kipali.tumblr.com/post/825726930124980224/this-august-i-organised-a-game-of-telephone-for",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/ghost/lets_play_telephone"},
			{label: "My retrospective", url: "../blog/2026-11-26_lets_play_telephone_retrospective.html"},
		],
		blurb: "A game of telephone organized by <a href='https://ako-kipali.tumblr.com/ghost-stuff'>Kipali</a>. Each author was given a chain to write a continuation for, only knowing what was written immediately before them, not knowing the context of the entire chain. This was a fun project to work on with results that are fascinatingly silly!",
		tags: ["2026", "YAYA", "Collab", "Includes my writing", "Idle chatter"]
	},
	{
		name: "Literally just a mess why did you download this",
		release: "2024-03-24",
		latest: null,
		version: "v1.0.0",
		forevent: null,
		collaborators:
		[
			{name: "Galla", creditlink: "https://gallathegalla.github.io/gtg-ghosts/"},
			{name: "SmokyCinnamonRoll", creditlink: "https://smokycinnamon.github.io/indifferentsorrel/"},
			{name: "Zdzisiu", creditlink: "https://zdzisiu.github.io/Cemetery/"},
			{name: "Softie", creditlink: "https://ukagakadreamteam.com/wiki/dev/dragonmoth28"},
			{name: "Koguri3108", creditlink: "https://koguri3108.tumblr.com/"}
		],
		translations: null,
		content_warnings: null,
		download: "https://github.com/Zichqec/literally_just_a_mess_why_did_you_download_this/releases/latest",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/ghost/literally_just_a_mess_why_did_you_download_this"},
			{label: "Galla's Ghosts", url: "https://gallathegalla.github.io/gtg-ghosts/ghosts/literally_just_a_mess_why_did_you_download_this"},
		],
		blurb: "A chaotic ghost made in an afternoon! We all spontaneously got together on a collaborative coding site, and about 4 hours later we had this simple ghost with 600 dialogues and 10 shells.",
		tags: ["2024", "YAYA", "Collab", "Includes my writing", "Includes my art", "Includes my code", "Idle chatter", "Object"]
	},
	{
		name: "Lulo",
		release: "2021-01-01",
		latest: "2023-08-10",
		version: "v0.0.4",
		forevent: null,
		collaborators: null,
		translations: null,
		content_warnings: null,
		download: "https://www.mediafire.com/file/n9kjrfl7dcje002/lulo_v0.0.4.nar/file",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/ghost/lulo"},
		],
		blurb: "An old ghost of mine that went into beta testing, and then I never finished her. She is centered around her 3 different modes: awake, sleepy, and asleep. She was intended to have many features, but development of this ghost has been abandoned as I no longer want to publish content for this character and no longer write ghosts in this style. So, most of her features are half-finished/rushed. But if you like meta-style ghosts, perhaps you'll enjoy having a sleepy companion. Released for public download on August 2nd, 2023.",
		tags: ["2021", "YAYA", "Includes my writing", "Includes my art", "Includes my code", "Idle chatter", "Utility", "Minigames", "WIP"] //Utility on the basis of music player + notebook...
	},
	{
		name: "May I have a book please?",
		release: "2024-05-02",
		latest: "2025-04-22",
		version: "v1.0.2",
		forevent: "ゴーストマスカレード6",
		collaborators: null,
		translations: null,
		content_warnings: null,
		download: "https://github.com/Zichqec/may_i_have_a_book_please/releases/latest",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/ghost/may_i_have_a_book_please"},
		],
		blurb: "Your life's greatest work is nearly complete. All you need is to unlock one final secret, and your research will be finished. And the only place you can find the information you need is in a library that claims to hold lost and forbidden knowledge. Are you prepared to brave this strange library and its even stranger policies?<br><br>Uses the freeshell <span lang='ja'><a href='https://wikiwiki.jp/feeshell/%E3%82%AB%E3%83%95%E3%82%A7%E3%82%AA%E3%83%AC%E3%81%B3%E3%81%9F%E3%81%97%E3%81%AE%E3%82%AA%E3%83%BC%E3%83%AB%E3%83%89%E3%83%95%E3%82%A1%E3%83%83%E3%82%B7%E3%83%A7%E3%83%B3'>カフェオレびたしのオールドファッション</a></span> (Old Fashioned with Cafe Au Lait) by <span lang='ja'><a href='https://yusyuparo.net/index.html'>ゆゆぴか</a></span>!",
		tags: ["2024", "YAYA", "Uses freeshell", "Includes my writing", "Includes my code", "For event", "Ghost Masquerade", "Idle chatter"]
	},
	{
		name: "Needle",
		release: "2022-05-11",
		latest: "2026-11-11",
		version: "v1.1.6",
		forevent: "Ghost Jam 2022",
		collaborators:
		[
			{name: "Galla", creditlink: "https://gallathegalla.github.io/gtg-ghosts/"}
		],
		translations: null,
		content_warnings: "Mentions of violence, gaslighting, general unsettlingness, some movement/jittery effects (if toggled on).",
		download: "https://github.com/Zichqec/Needle/releases/latest",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/ghost/needle"},
			{label: "Galla's Ghosts", url: "https://gallathegalla.github.io/gtg-ghosts/ghosts/needle"},
		],
		blurb: "It's the ghost sensation that started a whole genre! The one, the only, the amazing Needle! Put it on your desktop and hope it says things to you! Learn your true name, or reject it and gain a thousand nicknames! Enjoy your new life companion!!",
		tags: ["2022", "YAYA", "Collab", "Includes my writing", "Includes my code", "For event", "Ghost Jam", "Idle chatter", "Object"]
	},
	{
		name: "Noodle",
		release: "2023-05-31",
		latest: "2024-11-03",
		version: "v1.0.3",
		forevent: null,
		collaborators:
		[
			{name: "Galla", creditlink: "https://gallathegalla.github.io/gtg-ghosts/"}
		],
		translations: null,
		content_warnings: null,
		download: "https://github.com/Zichqec/noodle/releases/latest",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/ghost/noodle"},
			{label: "Galla's Ghosts", url: "https://gallathegalla.github.io/gtg-ghosts/ghosts/noodle"},
		],
		blurb: "Looking for survival tips? Noodle's your pasta! Hang out with Noodle and hear all about the latest goings-on in the kitchen and beyond. A friend of Needle's, it may have additional comments if Needle is also open! Stay safe out there, don't get eaten!",
		tags: ["2023", "YAYA", "Collab", "Includes my writing", "Includes my art", "Includes my code", "Idle chatter", "Object"]
	},
	{
		name: "Paper",
		release: "2022-05-12",
		latest: "2022-06-03",
		version: "v1.0.1",
		forevent: "Ghost Jam 2022",
		collaborators:
		[
			{name: "Galla", creditlink: "https://gallathegalla.github.io/gtg-ghosts/"},
			{name: "The Gibbous", creditlink: "http://inportant-spam-rsvp.tumblr.com/"}
		],
		translations: null,
		content_warnings: null,
		download: "https://www.mediafire.com/file/0aegbwxpvapefca/paper_god_of_minigames_v1.0.1.nar/file",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/ghost/paper"},
			{label: "Galla's Ghosts", url: "https://gallathegalla.github.io/gtg-ghosts/ghosts/paper"},
		],
		blurb: "If you like minigames, then Paper, the god of minigames, is the desktop companion for you! Set it on your desktop and enjoy being pestered with games to no end! Just remember, you brought it here for games, so refusing to play would be rather rude...",
		tags: ["2022", "YAYA", "Collab", "Includes my code", "For event", "Ghost Jam", "Object", "Minigames"]
	},
	{
		name: "Please arrive 15 minutes before your scheduled interview time",
		release: "2023-05-18",
		latest: null,
		version: "v1.0.0",
		forevent: "Ghost Jam 2023",
		collaborators:
		[
			{name: "Galla", creditlink: "https://gallathegalla.github.io/gtg-ghosts/"},
			{name: "Naryu", creditlink: "https://naryu-n.tumblr.com/"}
		],
		translations: null,
		content_warnings: null,
		download: "https://github.com/Zichqec/please_arrive_15_minutes_before_your_scheduled_interview_time/releases/latest",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/ghost/please_arrive_15_minutes_before_your_scheduled_interview_time"},
			{label: "Galla's Ghosts", url: "https://gallathegalla.github.io/gtg-ghosts/ghosts/please_arrive_15_minutes_before_your_scheduled_interview_time"},
		],
		blurb: "Do you like job interviews? How about wearing ties? If you answered yes to either of these, then this is the ghost for you! Interview continually for a new position doing hoard maintenance for a dragon. Answer questions, ask questions of your own, and learn all about your prospective job! Good luck!",
		tags: ["2023", "YAYA", "Collab", "Includes my writing", "Includes my code", "For event", "Ghost Jam", "Idle chatter", "WIP"]
	},
	{
		name: "Quiet conversation over tea",
		release: "2024-05-02",
		latest: "2024-05-17",
		version: "v1.0.0",
		forevent: "ゴーストマスカレード6",
		collaborators:
		[
			{name: "logic.png", creditlink: "https://logicpng.neocities.org/"}
		],
		translations: null,
		content_warnings: null,
		download: "https://github.com/Zichqec/quiet_conversation_over_tea/releases/latest",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/ghost/quiet_conversation_over_tea"},
		],
		blurb: "It's been several years since you moved to the big city, and your life became chaotic and busy. Now things are finally starting to quiet down again, and you've gotten a request from your childhood friend to meet up at a cafe and catch up over a cup of tea.<br><br>The photo used in the background of the shell is by <a href='https://unsplash.com/@minkus?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash'>Minku Kang</a> on <a href='https://unsplash.com/photos/white-and-brown-wooden-dining-table-and-chairs-67EZZZl6jeI?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash'>Unsplash</a>.",
		tags: ["2024", "YAYA", "Collab", "Includes my writing", "Includes my code", "For event", "Ghost Masquerade", "Story"] //I don't think I can tag this as my art even though I did the shading...
	},
	{
		name: "S the Skeleton",
		release: "2020-05-01",
		latest: "2022-08-25",
		version: "v1.5.0",
		forevent: null,
		collaborators: null,
		translations: null,
		content_warnings: "Explores themes of grief, loss, dehumanization, and more.",
		download: "https://www.mediafire.com/file/4limx4dmrox5xqr/s_the_skeleton_v1.5.0.nar/file",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/ghost/s_the_skeleton"},
		],
		blurb: "S the Skeleton is the first ghost I put serious work into that I actually published! He's old, his code is a mess, he's written in the old meta style, and his story is extremely convoluted. I love him dearly, but I don't truly recommend him. If you like that style though, maybe you'll enjoy him! He does have a lot of work that went into him.",
		tags: ["2020", "YAYA", "Includes my writing", "Includes my art", "Includes my code", "Idle chatter", "Story"]
	},
	{
		name: "Skyrim Guard",
		release: "2020-06-13",
		latest: "2020-06-14",
		version: "v1.0.1",
		forevent: null,
		collaborators: null,
		translations: null,
		content_warnings: null,
		download: "https://www.mediafire.com/file/w039ic7cdw0k5ir/skyrim_guard_v1.0.1.nar/file",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/ghost/skyrim_guard"},
		],
		blurb: "A guard that spouts obnoxious guard dialogues! His dialogues can change based on what hold you're in, and other guardly factors. Also comes with a proof of concept quest system, where you can go on a text adventure through a dungeon!",
		tags: ["2020", "YAYA", "Includes my writing", "Includes my art", "Includes my code", "Idle chatter", "Minigames"]
	},
	{
		name: "SSP Angel",
		release: "2023-03-23",
		latest: "2025-10-05",
		version: "v1.1.3",
		forevent: null,
		collaborators:
		[
			{name: "Ayakamtka", creditlink: "https://github.com/Ayakamtka"},
			{name: "Galla", creditlink: "https://gallathegalla.github.io/gtg-ghosts/"},
			{name: "Yuyudev", creditlink: "https://thatoddhaystack.neocities.org/ukagaka/"}
		],
		translations: null,
		content_warnings: null,
		download: "https://github.com/Zichqec/SSP_Angel/releases/latest",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/ghost/ssp_angel"},
			{label: "Galla's Ghosts", url: "https://gallathegalla.github.io/gtg-ghosts/ghosts/ssp_angel"},
			{label: "haystack blog and oddities", url: "https://thatoddhaystack.neocities.org/ukagaka/ukagakaghosts#SSPAngel"},
		],
		blurb: "SSP Angel is here to teach you all about SSP! But fear not if you're already an experienced SSP user, SSP Angel is great for new and old users alike! They come with lots of tips and information, but you can also turn off their tips and be delighted by their 200 whimsical idle dialogues!",
		tags: ["2023", "YAYA", "Collab", "Includes my writing", "Includes my code", "Idle chatter", "Utility"]
	},
	{
		name: "Sweet Dreams",
		release: "2026-05-02",
		latest: "2026-05-16",
		version: "v1.0.0",
		forevent: "ゴーストマスカレード8",
		collaborators: null,
		translations: null,
		content_warnings: null,
		download: "https://github.com/Zichqec/sweet_dreams/releases/latest",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/ghost/sweet_dreams"},
			{label: "Afterword", url: "https://earlduant.blog.fc2.com/blog-entry-951.html"},
		],
		blurb: "﻿&quot;My sleep has been disturbed by demons for as long as I can remember. However, a gently shining light gives me hope.&quot;<br><br>This ghost features an angel who offers soothing, non-judgemental sleep advice. She's here to help, even if that means simply keeping you company through the night! She uses the freeshell <span lang='ja'><a href='https://littlerainy.net/b3/shell/007llf.html'>\"ちいさなはね\"</a></span> by <span lang='ja'><a href='https://littlerainy.net/b3/'>じる</a></span>",
		tags: ["2026", "Satori", "Uses freeshell", "Includes my writing", "Includes my code", "For event", "Ghost Masquerade", "Idle chatter"]
	},
	{
		name: "The Garden of Lost Souls",
		release: "2025-05-02",
		latest: null,
		version: "v1.0.0",
		forevent: "ゴーストマスカレード7",
		collaborators: null,
		translations: null,
		content_warnings: null,
		download: "https://github.com/Zichqec/the_garden_of_lost_souls/releases/latest",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/ghost/the_garden_of_lost_souls"},
		],
		blurb: "You find yourself in a strange place, with only this unknown girl as your guide. Walk with her, and perhaps you'll learn more...<br><br>Uses the freeshell <span lang='ja'><a href='https://littlerainy.net/b3/shell/001rim.html'>\"冷たくて、静かな\"</a></span> by <span lang='ja'><a href='https://littlerainy.net/b3/'>じる</a></span>.",
		tags: ["2025", "YAYA", "Uses freeshell", "Includes my writing", "Includes my code", "For event", "Ghost Masquerade", "Idle chatter", "Story"]
	},
	{
		name: "Thoughtful Replies",
		release: "2026-06-25",
		latest: "2026-09-30",
		version: "v1.0.1",
		forevent: "Ghost Jam 2026",
		collaborators:
		[
			{name: "Blue", creditlink: "https://www.tumblr.com/bluetheanimator"},
			{name: "Galla", creditlink: "https://gallathegalla.github.io/gtg-ghosts/"},
			{name: "okuajub", creditlink: "https://okuajub-netspace.neocities.org/"},
			{name: "vita", creditlink: "https://thatoddhaystack.neocities.org/ukagaka/"},
		],
		translations: null,
		content_warnings: null,
		download: "https://github.com/Zichqec/thoughtful_replies/releases/latest",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/ghost/thoughtful_replies"},
		],
		blurb: "In the quietest hours of the night, a certain homebody writes heartfelt notes by candlelight.<br><br>Each time you play the content will be different!",
		tags: ["2026", "Aosora", "Collab", "Includes my code", "Includes my writing", "For event", "Ghost Jam", "Idle chatter"]
	},
	{
		name: "Ukatranslator",
		release: "2021-10-04",
		latest: null,
		version: "v1.0.0",
		forevent: null,
		collaborators: null,
		translations: [
			{
				spoken_language: "Deutsch",
				translator: {name: "Koguri3108", creditlink: "https://koguri3108.tumblr.com/"},
				download: null
			}
		],
		content_warnings: null,
		download: "https://www.mediafire.com/file/rdo6brpo8m01f7s/ukatranslator_v1.0.0.nar/file",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/ghost/ukatranslator"},
		],
		blurb: "A simple little function ghost, which helps you run other ghosts dialogue through machine translation! Machine translation is horrifically bad, but if you want to give it a go, this is better than having to copy text out of script log by hand!",
		tags: ["2021", "YAYA", "Translations available", "Includes my art", "Includes my code", "Utility", "Object", "WIP"]
	},
	{
		name: "Under the Stars",
		release: "2024-05-25",
		latest: null,
		version: "v1.0.0",
		forevent: "Ghost Jam 2024",
		collaborators:
		[
			{name: "Galla", creditlink: "https://gallathegalla.github.io/gtg-ghosts/"},
			{name: "YudiDoodles", creditlink: "https://www.tumblr.com/yudidoodles"},
			{name: "おもちよいち (OmochiYoichi)", creditlink: "https://sites.google.com/view/omochi-yoichi/"}
		],
		translations: null,
		content_warnings: null,
		download: "https://github.com/Zichqec/under_the_stars/releases/latest",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/ghost/under_the_stars"},
		],
		blurb: "Watch the wonder and amazement of a young merfolk as they gaze up at the stars for the first time!",
		tags: ["2024", "YAYA", "Collab", "Includes my writing", "Includes my code", "For event", "Ghost Jam", "Idle chatter"]
	},
	{
		name: "Very Fast Snail",
		release: "2024-10-06",
		latest: null,
		version: "v1.0.0",
		forevent: "Idea Adoption Jam 2024",
		collaborators:
		[
			{name: "Galla", creditlink: "https://gallathegalla.github.io/gtg-ghosts/"},
			{name: "WhatAPhantasia", creditlink: "https://whataphantasia.github.io/projects/ukagaka/"}
		],
		translations: null,
		content_warnings: null,
		download: "https://github.com/Zichqec/very_fast_snail/releases",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/ghost/very_fast_snail"},
		],
		blurb: "Sponsor snails, equip them with gear, and send them off to the races to set new records! Learn about snail culture, listen to the radio, enjoy poetry??? All this and more if you download Very Fast Snail today!!",
		tags: ["2024", "YAYA", "Collab", "Includes my writing", "Includes my code", "For event", "Idea Adoption Jam", "WIP"]
	},
	{
		name: "Wanted: Dead, Alive, or Other",
		release: "2025-09-26",
		latest: null,
		version: "v1.0.1",
		forevent: "Idea Adoption Jam 2025",
		collaborators: 
		[
			{name: "Galla", creditlink: "https://gallathegalla.github.io/gtg-ghosts/"},
			{name: "Miss", creditlink: "https://justmissart.carrd.co/"},
		],
		translations: null,
		content_warnings: null,
		download: "https://github.com/Zichqec/wanted_dead_alive_or_other/releases/latest",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/ghost/wanted_dead_alive_or_other"},
		],
		blurb: "Necromancy is tiring work, mostly because it takes so long to interview candidates and select the best ones. But it is a necessary process, otherwise research results will be chaotic and rather useless... Best get to it, then.",
		tags: ["2025", "YAYA", "Collab", "Uses freeshell", "Includes my writing", "Includes my code", "For event", "Idea Adoption Jam", "Idle chatter"]
	},
	{
		name: "Warrior Generator",
		release: "2021-03-07",
		latest: null,
		version: "v1.0.0",
		forevent: null,
		collaborators: null,
		translations: null,
		content_warnings: null,
		download: "https://www.mediafire.com/file/udb8b165gitux1d/warrior_generator_v1.0.0.nar/file",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/ghost/warrior_generator"},
		],
		blurb: "Do you like Warrior Cats? Do you like generating names, designs, and more? That's what this ghost will do for you! You can save the characters you generate as files to share or reload later. You can even export the designs as image files, for easy sharing.",
		tags: ["2021", "YAYA", "Includes my art", "Includes my code", "Utility"]
	},
	{
		name: "Xander's Refuge",
		release: "2023-08-31",
		latest: "2025-07-25",
		version: "v1.0.4",
		forevent: "Aughost",
		collaborators: null,
		translations: null,
		content_warnings: null,
		download: "https://github.com/Zichqec/xanders_refuge/releases/latest",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/ghost/xanders_refuge"},
		],
		blurb: "Xander's Refuge is a ghost made based on the prompt \"a ghost of an ancient deity that always seems tired, and is looking for a safe place to hide\". He's an extremely straightforward ghost, with few mechanics and a focus on content instead.<br><br>He has over 100 idle dialogues, and he works well as an aesthetic companion also! He has a looping smoke animation, and will randomly change poses when left idle so that he's never still for too long. He'll even do this if you turn his dialogues off!",
		tags: ["2023", "YAYA", "Includes my writing", "Includes my art", "Includes my code", "For event", "Idle chatter", "Story"]
	},
	{
		name: "Xander's Refuge (Aosora)",
		release: "2025-03-25",
		latest: "2025-07-25",
		version: "v1.0.4-a01",
		forevent: null,
		collaborators: null,
		translations: null,
		content_warnings: null,
		download: "https://github.com/Zichqec/xanders_refuge_aosora/releases/latest",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/ghost/xanders_refuge"},
		],
		blurb: "This is a port of my ghost <a href='../ghost/xanders_refuge.html'>Xander's Refuge</a> into the SHIORI <a href='https://github.com/kanadelab/aosora-shiori'>Aosora</a>. I created it as a way to test the SHIORI, and to have as a roughly 1:1 comparison of YAYA code and Aosora code. If you want to learn more about the ghost's premise, please check the page for Xander's Refuge.<br><br>Because this is a port of a YAYA ghost, it is coded in a very YAYA way, and doesn't make use of Aosora to its fullest extent. Please keep this in mind if you look at the code!",
		tags: ["2025", "Aosora", "Includes my writing", "Includes my art", "Includes my code", "Idle chatter", "Story"]
	},
	{
		name: "Ye Olde Cursed Tower",
		release: "2025-06-26",
		latest: "2025-07-28",
		version: "v1.0.1",
		forevent: "Ghost Jam 2025",
		collaborators:
		[
			{name: "Galla", creditlink: "https://gallathegalla.github.io/gtg-ghosts/"},
			{name: "Pommy", creditlink: "https://www.woogagoog.net/"},
		],
		translations: null,
		content_warnings: "Dehumanization, user death",
		download: "https://github.com/Zichqec/ye_olde_cursed_tower/releases/latest",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/ghost/ye_olde_cursed_tower"},
		],
		blurb: "An evil wizard sits atop a tower, collecting souls... for what purpose? Nobody is sure. What will happen to the people trapped within the tower's walls?<br><br>... Well, that's up to you, since you are that wizard! Have fun.",
		tags: ["2025", "Aosora", "Collab", "Includes my writing", "Includes my code", "For event", "Ghost Jam", "Idle chatter", "Object"]
	},
	{
		name: "Zana's Laws",
		release: "2024-05-30",
		latest: "2024-11-03",
		version: "v1.0.2",
		forevent: "Ghost Jam 2024",
		collaborators:
		[
			{name: "Galla", creditlink: "https://gallathegalla.github.io/gtg-ghosts/"},
			{name: "月波 清火 (Tsukinami Seika)", creditlink: "https://tukinami.github.io/"}
		],
		translations: null,
		content_warnings: "Eyes, discussions of death",
		download: "https://github.com/Zichqec/zanas_laws/releases/latest",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/ghost/zanas_laws"},
		],
		blurb: "You find yourself in a desperate state. The world shudders and writhes, crumbling around you. But amidst the chaos, you see a steady light. It's... a gate? Untouched by the collapse of the world, glowing with a heavenly light. Do you dare to trespass on what feels like holy ground...?",
		tags: ["2024", "YAYA", "Collab", "Includes my writing", "Includes my code", "For event", "Ghost Jam", "Idle chatter"]
	},
	{
		name: "ゴースト闇鍋",
		release: "2024-03-02",
		latest: null,
		version: null,
		forevent: "ゴースト闇鍋",
		collaborators:
		[
			{name: "Galla", creditlink: "https://gallathegalla.github.io/gtg-ghosts/"},
			{name: "See event page for other participants", creditlink: null}
		],
		translations: null,
		content_warnings: null,
		download: "https://cherry.narnaloader.ukagaka.net/ghost.php?ghost=ghost_yaminabe",
		readmore:
		[
			{label: "Event rules/release page", url: "https://telegra.ph/%E4%BC%81%E7%94%BB%E3%82%B4%E3%83%BC%E3%82%B9%E3%83%88%E9%97%87%E9%8D%8B-12-04"},
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/ghost/ゴースト闇鍋"},
		],
		blurb: "A collaborative event ghost that I participated in! (Romanization: Ghost Yaminabe / Translation: Ghost Dark Pot) Most of the dialogue is in Japanese, but Galla and I participated and wrote some English dialogue together. Unfortunately, due to a last-minute calculation error on my part, the English dialogue shows extremely rarely. But I swear it's there!<br><br>Note that the shell is a modified version of eVe.'s \"<span lang='ja'>うにゅっとしたフリーシェル</span>\".",
		tags: ["2024", "Satori", "Collab", "Uses freeshell", "Includes my writing", "For event", "Ghost Yaminabe", "Idle chatter"],
	},
	{
		name: "ゴースト闇鍋-おかわり",
		release: "2025-03-02",
		latest: null,
		version: null,
		forevent: "ゴースト闇鍋",
		collaborators:
		[
			{name: "Galla", creditlink: "https://gallathegalla.github.io/gtg-ghosts/"},
			{name: "See event page for other participants", creditlink: null}
		],
		translations: null,
		content_warnings: null,
		download: "https://cherry.narnaloader.ukagaka.net/ghost.php?ghost=yaminabe_okawari",
		readmore:
		[
			{label: "Event rules page", url: "https://sites.google.com/view/ghost-yaminabe-okawari/%E4%BC%81%E7%94%BB%E6%A6%82%E8%A6%81"},
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/ghost/ゴースト闇鍋-おかわり"},
		],
		blurb: "A collaborative event ghost that I participated in! (Romanization: Ghost Yaminabe-okawari / Translation: Ghost Dark Pot-refill) There is dialogue in both Japanese and English. I collaborated with Galla again this year, and this time there are 50 dialogues from us to see. Our theme this year was \"Rules of Life\".<br><br>Note that the shell is a modified version of eVe.'s \"<span lang='ja'>うにゅっとしたフリーシェル</span>\".",
		tags: ["2025", "Satori", "Collab", "Uses freeshell", "Includes my writing", "For event", "Ghost Yaminabe", "Idle chatter"],
	}
]