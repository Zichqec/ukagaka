//Objects for ghosts listed here...
let FLUX = {
	name: "FLUX", download_link: "mine"
}

let FLELE = {
	name: "FLELE", download_link: "https://ukagakadreamteam.com/wiki/ghost/flele"
}

let Hydrate = {
	name: "Hydrate", download_link: "mine"
}

let Needle = {
	name: "Needle", download_link: "mine"
}

let Noodle = {
	name: "Noodle", download_link: "mine"
}

let IfICantHaveShrimpNoOneCan = {
	name: "If I Can't Have Shrimp No One Can", download_link: "mine"
}

let Presentable_Can = {
	name: "Presentable Can", download_link: "https://www.tumblr.com/characteroulette/717104163012608000/ghost-jam-2023-hype-anyway-this-thing-is-done"
}

let Skrunkly = {
	name: "Skrunkly", download_link: "https://ukagakadreamteam.com/wiki/ghost/skrunkly"
}

let Flakes_of_Fancy = {
	name: "Flakes of Fancy", download_link: "mine"
}


var shell_tags = [
	["2020","2021","2022","2023","2024","2025","2026"],
	["Needle","Noodle","Hydrate","FLUX/FLELE","If I Can't Have Shrimp No One Can","Skrunkly","Presentable Can","Flakes of Fancy"],
	["Collab"],
	["For event","8/20 Hydrate Shell Jam","Etc. Jam","Needle Day","Ghost Jam"],
	["Digital","Traditional","Other"],
	["Flat color","Shaded","Soft brush","Pixel brush","Lined","Lineless"],
	["Animations","Dressups","Additional pieces","Color alts"],
	//Maybe I should have "design alts" for ones like graphite and 3d printed...
]

var shell_details = [

	{
		name: "3D Printed",
		goeswith: [Needle],
		release: "2025-11-11",
		latest: null,
		version: "v1.0.0",
		forevent: "Needle Day (11/11)",
		collaborators:
		[
			{name: "Pommy", creditlink: "https://www.woogagoog.net/"}
		],
		content_warnings: null,
		download: "https://www.mediafire.com/file/f7hrl2ijgxyemdc/3d_printed_v1.0.0.nar/file",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/shell/needle/3d_printed"},
		],
		blurb: "Join the Needle Revolution by printing your very own Needle!!",
		tags: ["2025","For event","Needle","Needle Day","Collab","Other","Dressups","Additional pieces"]
	},
	{
		name: "A thousand thousand dots",
		goeswith: [Needle],
		release: "2023-11-11",
		latest: null,
		version: "v1.0.0",
		forevent: "Needle Day (11/11)",
		collaborators: null,
		content_warnings: null,
		download: "https://www.mediafire.com/file/wpgulz48ayt51zt/a_thousand_thousand_dots_v1.0.0.nar/file",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/shell/needle/a_thousand_thousand_dots"},
		],
		blurb: "I started clicking around in my art program with a scatter brush, zoned out, and then like 15 minutes later I had a shell. Enjoy getting poked by dots.",
		tags: ["2023","For event","Needle","Needle Day","Digital","Shaded","Lineless"]
	},
	{
		name: "After the rainfall",
		goeswith: [Hydrate],
		release: "2023-08-20",
		latest: null,
		version: "v1.0.0",
		forevent: "8/20 Hydrate Shell Jam 2023",
		collaborators: null,
		content_warnings: null,
		download: "https://www.mediafire.com/file/7ckaqxegdioyqvv/after_the_rainfall_v1.0.0.nar/file",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/shell/hydrate/after_the_rainfall"},
		],
		blurb: "Do you want to drink your water off a leaf? Of course you do! This simple shell hangs out on the right side of your screen and that's about it.",
		tags: ["2023","Hydrate","For event","8/20 Hydrate Shell Jam","Digital","Shaded","Pixel brush","Lineless"]
	},
	{
		name: "Angrily Vibrating Flamingo",
		goeswith: [IfICantHaveShrimpNoOneCan],
		release: "2024-06-23",
		latest: null,
		version: "v1.0.0",
		forevent: "National Pink Flamingo Day",
		collaborators: null,
		content_warnings: "Intense vibrating effects (toggleable)",
		download: "https://www.mediafire.com/file/x9bl69kdjrduy3z/angrily_vibrating_flamingo_v1.0.0.nar/file",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/shell/if_i_cant_have_shrimp_no_one_can/angrily_vibrating_flamingo"},
		],
		blurb: "Have you ever wanted a flamingo so angry that it vibrates? Well now you can! And if you're sensitive to that kind of motion, you can toggle it off via dressups and enjoy a normal alternative shell.",
		tags: ["If I Can't Have Shrimp No One Can","2024","Digital","Shaded","Pixel brush","Lined","Animations","Dressups"]
	},
	{
		name: "ASCIIdle",
		goeswith: [Needle],
		release: "2024-11-11",
		latest: null,
		version: "v1.0.0",
		forevent: "Needle Day (11/11)",
		collaborators: null,
		content_warnings: null,
		download: "https://www.mediafire.com/file/j3fqxczcxty8bgv/asciidle_v1.0.0.nar/file",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/shell/needle/asciidle"},
		],
		blurb: "A text-based needle for all your text-based needle needs! The text can be uppercase or lowercase, and the color can be black, white, or both!",
		tags: ["For event","Needle","Needle Day","Other","Flat color","2024","Dressups","Color alts"]
	},
	{
		name: "Ballpoint",
		goeswith: [Needle],
		release: "2024-11-11",
		latest: null,
		version: "v1.0.0",
		forevent: "Needle Day (11/11)",
		collaborators: null,
		content_warnings: null,
		download: "https://www.mediafire.com/file/d2wxbnkhw8bi23a/ballpoint_v1.0.0.nar/file",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/shell/needle/ballpoint"},
		],
		blurb: "A needle drawn with a ballpoint pen. Comes with 3 designs that can be switched between via dressups!",
		tags: ["2024","Needle","Traditional","Shaded","Lineless","Dressups","For event","Needle Day"]
	},
	{
		name: "Ballpoint Pen",
		goeswith: [Hydrate],
		release: "2022-08-20",
		latest: null,
		version: "v1.0.0",
		forevent: "8/20 Hydrate Shell Jam 2022",
		collaborators: null,
		content_warnings: null,
		download: "https://www.mediafire.com/file/1ea756h3arqa7vs/ballpoint_pen_zi_v1.0.0.nar/file",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/shell/hydrate/ballpoint_pen"},
		],
		blurb: "A ballpoint pen shell for Hydrate, made on a whim at the end of the jam! It's inspired by what was one of my favorite pens at my job at the time. Who wouldn't want to drink pen ink!? (Don't drink ink.)",
		tags: ["2022","Hydrate","8/20 Hydrate Shell Jam","For event","Flat color","Soft brush","Lined","Dressups","Color alts","Digital"]
	},
	{
		name: "Birthday Needle",
		goeswith: [Needle],
		release: "2024-01-07",
		latest: "2026-01-07",
		version: "v1.0.2",
		forevent: "Perseverence Day",
		collaborators:
		[
			{name: "Galla", creditlink: "https://gallathegalla.github.io/gtg-ghosts/"}
		],
		content_warnings: null,
		download: "https://www.mediafire.com/file/qpqyuvht02zeeim/birthday_needle_v1.0.2.nar/file",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/shell/needle/birthday_needle"},
		],
		blurb: "A celebratory Needle drawn by Galla, and decorated with candle dressups by me, in commemoration of yet another lap around the sun. A personal high score!",
		tags: ["2024","Needle","Collab","Digital","Flat color","Pixel brush","Lineless","Dressups","Additional pieces"]
	},
	{
		name: "Cavatappi",
		goeswith: [Noodle],
		release: "2023-09-24",
		latest: null,
		version: "v1.0.0",
		forevent: "Etc. Jam 2023",
		collaborators: null,
		content_warnings: null,
		download: "https://www.mediafire.com/file/3mtcvd07vdy4hli/cavatappi_zi_v1.0.0.nar/file",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/shell/noodle/cavatappi"},
		],
		blurb: "Noodle in cavatappi form! Made during Etc. Jam 2023, since I had more time than expected at the end. Comes in all the same colors as the original Noodle shell!",
		tags: ["2023","Noodle","For event","Etc. Jam","Digital","Shaded","Pixel brush","Lineless","Dressups","Color alts"]
	},
	{
		name: "Cibus",
		goeswith: [FLUX,FLELE],
		release: "2020-10-09",
		latest: "2021-05-12",
		version: "v2.0.0",
		forevent: null,
		collaborators: null,
		content_warnings: null,
		download: "https://www.mediafire.com/file/h985pm693slaqn3/cibus_v2.0.0.nar/file",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/shell/flux/cibus"},
		],
		blurb: "Cibus is an OC of mine, and she likes to sing! I originally made her as a FLELE shell to get more comfortable with SERIKO, and then when I made FLUX, I decided to add some custom dialogue and such for her as a test run of the system. The shell doesn't really explain anything about her, it's all a bit vague and mysterious.",
		tags: ["FLUX/FLELE","2020","Digital","Flat color","Soft brush","Lined","Animations","Dressups","Additional pieces","Color alts"]
	},
	{
		name: "Close-Up View",
		goeswith: [Needle],
		release: "2022-11-11",
		latest: null,
		version: "v1.0.0",
		forevent: "Needle Day (11/11)",
		collaborators: null,
		content_warnings: null,
		download: "https://www.mediafire.com/file/ydjbqcpu6229u3m/close_up_view_v1.0.0.nar/file",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/shell/needle/close-up_view"},
		],
		blurb: "Released for Needle Day on 11/11, this massive shell clocks in at a canvas size of 5000x5030! If you really want to inspect Needle in great detail, this is the shell for you!<br><br>Note: SSP may struggle to run this shell, and even crash. You're on your own if it does!",
		tags: ["2022","Needle","Needle Day","For event","Digital","Shaded","Lined","Soft brush"]
	},
	{
		name: "Colored Pencils",
		goeswith: [Needle],
		release: "2023-11-11",
		latest: null,
		version: "v1.0.0",
		forevent: "Needle Day (11/11)",
		collaborators: null,
		content_warnings: null,
		download: "https://www.mediafire.com/file/1pehzcs475gmuea/colored_pencils_v1.0.0.nar/file",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/shell/needle/colored_pencils"},
		],
		blurb: "A simple colored pencil needle! It has a bit of a blue hue to it, since my gray pencils are cool grays. The frosty edges are a feature not a bug. They're part of the Needle style :sparkles:",
		tags: ["2023","Needle","Needle Day","For event","Traditional","Lineless","Shaded"]
	},
	{
		name: "Conchiglie",
		goeswith: [Noodle],
		release: "2023-09-24",
		latest: null,
		version: "v1.0.0",
		forevent: "Etc. Jam 2023",
		collaborators: null,
		content_warnings: null,
		download: "https://www.mediafire.com/file/lxnumg24cvsiwi3/conchiglie_zi_v1.0.0.nar/file",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/shell/noodle/conchiglie"},
		],
		blurb: "Noodle in conchiglie form! Made during Etc. Jam 2023, since I had more time than expected at the end. Comes in all the same colors as the original Noodle shell!",
		tags: ["2023","Noodle","For event","Etc. Jam","Digital","Shaded","Pixel brush","Lineless","Dressups","Color alts"]
	},
	{
		name: "Connect the Needle",
		goeswith: [Needle],
		release: "2026-11-11",
		latest: null,
		version: "v1.0.0",
		forevent: "Needle Day (11/11)",
		collaborators: null,
		content_warnings: null,
		download: "TODO",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/shell/needle/connect_the_needle"},
		],
		blurb: "I was playing with <a href='https://kidpix.app/'>Kid Pix</a> and it sparked the idea for this connect the dots style Needle. Fill in the Needle yourself! (Or use the provided dressup.)",
		tags: ["2026","For event","Needle","Needle Day","Digital","Flat color","Pixel brush","Dressups","Additional pieces"] //Technically it's lined, but like.............
	},
	{
		name: "Corkscrew",
		goeswith: [Needle],
		release: "2025-11-11",
		latest: null,
		version: "v1.0.0",
		forevent: "Needle Day (11/11)",
		collaborators: null,
		content_warnings: null,
		download: "https://www.mediafire.com/file/k5flymzh2vxji2b/corkscrew_v1.0.1.nar/file",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/shell/needle/corkscrew"},
		],
		blurb: "Twist twist rip rip tear tear the corks out of any and all bottles in your way!",
		tags: ["2025","For event","Needle","Needle Day","Digital","Shaded","Pixel brush","Lineless","Dressups","Color alts"]
	},
	{
		name: "Diamond Eye",
		goeswith: [Needle],
		release: "2022-05-26",
		latest: null,
		version: "v1.0.0",
		forevent: null,
		collaborators: null,
		content_warnings: null,
		download: "https://www.mediafire.com/file/e5mb26kvfgt5g8x/diamond_eye_v1.0.0.nar/file",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/shell/needle/diamond_eye"},
		],
		blurb: "An alternative shell made for Needle, with soft shading. It's very typical of my style at the time! This was the first Needle shell I made, not long after Needle was released.",
		tags: ["2022","Shaded","Lined","Soft brush","Digital","Needle"]
	},
	{
		name: "Dipped Needle",
		goeswith: [Needle],
		release: "2026-11-11",
		latest: null,
		version: "v1.0.0",
		forevent: "Needle Day (11/11)",
		collaborators: null,
		content_warnings: null,
		download: "TODO",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/shell/needle/dipped_needle"},
		],
		blurb: "In which Needle visits an ice cream shop and tries all the different flavors.",
		tags: ["2026","For event","Needle","Needle Day","Digital","Flat color","Pixel brush","Lined","Lineless","Dressups","Additional pieces","Color alts"]
	},
	{
		name: "Embossed Needle",
		goeswith: [Needle],
		release: "2025-11-11",
		latest: null,
		version: "v1.0.0",
		forevent: "Needle Day (11/11)",
		collaborators: null,
		content_warnings: null,
		download: "https://www.mediafire.com/file/k2spfm4dgddsnv2/embossed_needle_v1.0.0.nar/file",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/shell/needle/embossed_needle"},
		],
		blurb: "Works best over textured backgrounds! Good for if you need Needle to be mostly out of the way.",
		tags: ["2025","For event","Needle","Needle Day","Digital","Shaded","Pixel brush","Lineless"]
	},
	{
		name: "Expansive Needle",
		goeswith: [Needle],
		release: "2025-11-11",
		latest: null,
		version: "v1.0.0",
		forevent: "Needle Day (11/11)",
		collaborators: null,
		content_warnings: null,
		download: "https://www.mediafire.com/file/a2yowqcld0pbar6/expansive_needle_v1.0.0.nar/file",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/shell/needle/expansive_needle"},
		],
		blurb: "A very wide and expansive Needle! Hm? This isn't what you were looking for? Oh, Expensive Needle is right over there!",
		tags: ["2025","For event","Needle","Needle Day","Digital","Shaded","Soft brush","Lined"]
	},
	{
		name: "Expensive Needle",
		goeswith: [Needle],
		release: "2024-11-11",
		latest: null,
		version: "v1.0.0",
		forevent: "Needle Day (11/11)",
		collaborators:
		[
			{name: "Galla", creditlink: "https://gallathegalla.github.io/gtg-ghosts/"}
		],
		content_warnings: null,
		download: "https://www.mediafire.com/file/hx039cguaqkjsmq/expensive_needle_v1.0.0.nar/file",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/shell/needle/expensive_needle"},
		],
		blurb: "The most expensive needle you'll ever see! Buy now while you can! Comes with 17 different designs and 3 levels of sparkliness (or no sparkles at all, if you prefer).",
		tags: ["2024","Needle","Collab","For event","Needle Day","Digital","Shaded","Pixel brush","Soft brush","Lineless","Dressups","Additional pieces","Color alts"] //Hmm... soft brush for the patterns?
	},
	{
		name: "Farfalle",
		goeswith: [Noodle],
		release: "2023-09-24",
		latest: null,
		version: "v1.0.0",
		forevent: "Etc. Jam 2023",
		collaborators: null,
		content_warnings: null,
		download: "https://www.mediafire.com/file/dvus956q6b5nlp0/farfalle_zi_v1.0.0.nar/file",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/shell/noodle/farfalle"},
		],
		blurb: "Noodle in farfalle form! Made during Etc. Jam 2023, since I had more time than expected at the end. Comes in all the same colors as the original Noodle shell!",
		tags: ["2023","Noodle","For event","Etc. Jam","Digital","Shaded","Pixel brush","Lineless","Dressups","Color alts"]
	},
	{
		name: "Fashionable Needle",
		goeswith: [Needle],
		release: "2025-11-11",
		latest: null,
		version: "v1.0.0",
		forevent: "Needle Day (11/11)",
		collaborators: null,
		content_warnings: null,
		download: "https://www.mediafire.com/file/n00qt7t4547fgly/fashionable_needle_v1.0.0.nar/file",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/shell/needle/fashionable_needle"},
		],
		blurb: "Dress your Needle up all fancy! Combine outfits like never before!",
		tags: ["2025","For event","Needle","Needle Day","Digital","Flat color","Pixel brush","Lined","Dressups","Additional pieces"]
	},
	{
		name: "Fineliners",
		goeswith: [Needle],
		release: "2024-11-11",
		latest: null,
		version: "v1.0.0",
		forevent: "Needle Day (11/11)",
		collaborators: null,
		content_warnings: null,
		download: "https://www.mediafire.com/file/g67r62rwuocmyky/fineliners_v1.0.0.nar/file",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/shell/needle/fineliners"},
		],
		blurb: "A needle drawn with every color of fineliner I currently own! Switch between colors with dressups.",
		tags: ["2024","Needle","For event","Needle Day","Traditional","Flat color","Lined","Dressups","Additional pieces","Color alts"]
	},
	{
		name: "FLUX",
		goeswith: [FLUX,FLELE],
		release: "2021-05-12",
		latest: null,
		version: "v1.0.0",
		forevent: null,
		collaborators: null,
		content_warnings: null,
		download: "https://www.mediafire.com/file/5noi6l85a7xn06r/flux_shell_standalone_v1.0.0.nar/file",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/shell/flux/flux"},
		],
		blurb: "A standalone version of the FLUX master shell! FLUX the character is actually separate from FLUX the music player system. This release exists so that you can use this shell with FLELE, if you prefer! This shell comes bundled with FLUX, and has custom dialogue, though it's all simply music notes. When playing music, he'll bob his head and use holographic synthesizers.",
		tags: ["2021","FLUX/FLELE","Digital","Flat color","Soft brush","Lined","Animations","Dressups","Color alts"]
	},
	{
		name: "Foot-drawn Needle",
		goeswith: [Needle],
		release: "2026-11-11",
		latest: null,
		version: "v1.0.0",
		forevent: "Needle Day (11/11)",
		collaborators: null,
		content_warnings: null,
		download: "TODO",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/shell/needle/foot-drawn_needle"},
		],
		blurb: "Have you ever tried drawing Needle with your foot? <a href='https://www.youtube.com/watch?v=_W7y4elpTRU'>I have.</a> This is the result.",
		tags: ["2026","For event","Needle","Needle Day","Digital","Flat color","Pixel brush","Lined"]
	},
	{
		name: "Glitchy Needle",
		goeswith: [Needle],
		release: "2024-11-11",
		latest: null,
		version: "v1.0.0",
		forevent: "Needle Day (11/11)",
		collaborators: null,
		content_warnings: "Flashing/jittering, sudden movements",
		download: "https://www.mediafire.com/file/d1kvybo18b5rfpe/glitchy_needle_v1.0.0.nar/file",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/shell/needle/glitchy_needle"},
		],
		blurb: "An entirely normal needle which has nothing strange about it. Strange happenings can most definitely not be controlled via dressups.",
		tags: ["2024","Needle","For event","Needle Day","Digital","Shaded","Pixel brush","Lined","Animations","Dressups"]
	},
	{
		name: "Gourmet Ravioli",
		goeswith: [FLUX,FLELE,Hydrate,Noodle,Presentable_Can],
		release: "2023-10-26",
		latest: "2023-11-05",
		version: "v1.0.1",
		forevent: null,
		collaborators: null,
		content_warnings: null,
		download: "https://www.mediafire.com/file/wlumv0c7wutalon/gourmet_ravioli_v1.0.1.nar/file",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/shell/shared-shell/gourmet_ravioli"},
		],
		blurb: "A shell of a can of gourmet ravioli, lovingly based on the <a href=\"https://www.youtube.com/watch?v=0m-wBGGIBPo\">album art</a> of <a href=\"https://www.youtube.com/watch?v=6ZIogYd0gSo\">Gourmet Ravioli</a>, by First of October! This shell is made to go with 5 different ghosts, including hotspots for FLUX, FLELE, and Presentable Can! It also has dressups to suit Noodle. And who wouldn't want to get their hydration via canned ravioli!? This shell has it all!",
		tags: ["2023","FLUX/FLELE","Hydrate","Noodle","Presentable Can","Digital","Shaded","Pixel brush","Lineless","Animations","Dressups","Color alts"]
	},
	{
		name: "Graphite",
		goeswith: [Needle],
		release: "2023-11-11",
		latest: null,
		version: "v1.0.0",
		forevent: "Needle Day (11/11)",
		collaborators: null,
		content_warnings: null,
		download: "https://www.mediafire.com/file/ffvk7z6c8op7sfx/graphite_v1.0.0.nar/file",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/shell/needle/graphite"},
		],
		blurb: "Effectively 11 Needle shells in 1! For ultimate pointy potential. This shell features 11 designs done with a mechanical pencil. Basically, I had to try it 11 times before I got one that I liked. My favorite one is the one you see in the thumbnail here! I figured I may as well include the others as dressups to add more variety.",
		tags: ["2023","Needle","For event","Needle Day","Traditional","Flat color","Lined","Dressups","Additional pieces"]
	},
	{
		name: "Inkdle",
		goeswith: [Needle],
		release: "2023-11-11",
		latest: null,
		version: "v1.0.0",
		forevent: "Needle Day (11/11)",
		collaborators: null,
		content_warnings: null,
		download: "https://www.mediafire.com/file/8bcsiay43uy8r5a/inkdle_v1.0.0.nar/file",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/shell/needle/inkdle"},
		],
		blurb: "A simple inked needle, with an additional dressup that I made by mistake and then ended up really liking. Perfect for your black and white Needle needs.",
		tags: ["2023","Needle","For event","Needle Day","Traditional","Shaded","Lined","Dressups","Additional pieces"]
	},
	{
		name: "Leaking from somewhere",
		goeswith: [Hydrate],
		release: "2024-08-20",
		latest: null,
		version: "v1.0.0",
		forevent: "8/20 Hydrate Shell Jam 2024",
		collaborators: null,
		content_warnings: null,
		download: "https://www.mediafire.com/file/mf10z1f6lgvlt7y/leaking_from_somewhere_v1.0.0.nar/file",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/shell/hydrate/leaking_from_somewhere"},
		],
		blurb: "Uh oh, better get a bucket! This shell endlessly drips down from the top of your monitor, and may be useful if you want to keep Hydrate out of the way. Use dressups to add additional drips, and to change the liquid!",
		tags: ["2024","Hydrate","For event","8/20 Hydrate Shell Jam","Digital","Shaded","Pixel brush","Lined","Animations","Dressups","Additional pieces","Color alts"]
	},
	{
		name: "Leaky Pipe",
		goeswith: [Hydrate],
		release: "2025-08-20",
		latest: null,
		version: "v1.0.0",
		forevent: "8/20 Hydrate Shell Jam 2025",
		collaborators: null,
		content_warnings: null,
		download: "https://www.mediafire.com/file/1hbab23cguck3ev/leaky_pipe_v1.0.0.nar/file",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/shell/hydrate/leaky_pipe"},
		],
		blurb: "Oops, looks like you've sprung a leak! But hey, you're feeling kind of thirsty, so in a way it's convenient...<br><br>This shell comes with several color alts for the pipe and the liquid, as well as an option to adjust the frequency of the dripping!",
		tags: ["2025","Hydrate","For event","8/20 Hydrate Shell Jam","Digital","Shaded","Pixel brush","Lined","Animations","Dressups","Additional pieces","Color alts"]
	},
	{
		name: "Left-Handed Needle",
		goeswith: [Needle],
		release: "2025-11-11",
		latest: null,
		version: "v1.0.0",
		forevent: "Needle Day (11/11)",
		collaborators:
		[
			{name: "Galla", creditlink: "https://gallathegalla.github.io/gtg-ghosts/"}
		],
		content_warnings: null,
		download: "https://github.com/GallaTheGalla/left_handed_needle/releases/latest",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/shell/needle/left-handed_needle"},
		],
		blurb: "A special Needle for wielding in your left hand!",
		tags: ["2025","For event","Needle","Needle Day","Collab","Digital","Flat color","Pixel brush","Lined","Dressups","Additional pieces"]
	},
	{
		name: "Macaroni",
		goeswith: [Noodle],
		release: "2023-09-24",
		latest: null,
		version: "v1.0.0",
		forevent: "Etc. Jam 2023",
		collaborators: null,
		content_warnings: null,
		download: "https://www.mediafire.com/file/co7zxeiwpkdiv54/macaroni_zi_v1.0.0.nar/file",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/shell/noodle/macaroni"},
		],
		blurb: "Noodle in macaroni form! Made during Etc. Jam 2023, since I had more time than expected at the end. Comes in all the same colors as the original Noodle shell!",
		tags: ["2023","Noodle","For event","Etc. Jam","Digital","Shaded","Pixel brush","Lineless","Dressups","Color alts"]
	},
	{
		name: "Markers",
		goeswith: [Needle],
		release: "2023-11-11",
		latest: null,
		version: "v1.0.0",
		forevent: "Needle Day (11/11)",
		collaborators: null,
		content_warnings: null,
		download: "https://www.mediafire.com/file/waxf3jq8vlfcqs2/markers_v1.0.0.nar/file",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/shell/needle/markers"},
		],
		blurb: "I drew Galla some gift art needles and colored them with marker, and then I figured, hey why not make a shell out of them? So I did. Happy Needle, Galla. Use dressups to change between the three designs.",
		tags: ["2023","Needle","For event","Needle Day","Traditional","Flat color","Lined","Dressups","Additional pieces"]
	},
	{
		name: "Maybe a Tornado",
		goeswith: [Needle],
		release: "2023-11-11",
		latest: null,
		version: "v1.0.0",
		forevent: "Needle Day (11/11)",
		collaborators: null,
		content_warnings: null,
		download: "https://www.mediafire.com/file/d93cx0uot9c4bar/maybe_a_tornado_v1.0.0.nar/file",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/shell/needle/maybe_a_tornado"},
		],
		blurb: "Scribbles like this always look like tornadoes to me. Anyways it's vaguely needle-shaped so it counts. Can't say I'd want to sew with it though! It has also been described as \"fluffy\", but be warned that it is still pointy.",
		tags: ["2023","Needle","For event","Needle Day","Digital","Shaded","Pixel brush","Lineless"]
	},
	{
		name: "Metal Bottle",
		goeswith: [Hydrate],
		release: "2022-08-20",
		latest: null,
		version: "v1.0.0",
		forevent: null,
		collaborators: null,
		content_warnings: null,
		download: "https://www.mediafire.com/file/lahs1kuwx7nriat/metal_bottle_v1.0.0.nar/file",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/shell/hydrate/metal_bottle"},
		],
		blurb: "A metal bottle, based on one I actually own! It comes with a lot of dressups that let you customize your cap color and bottle design. I had this shell in development for a long time, and I finally released it just before the start of the first 8/20 Hydrate Shell Jam. (I couldn't live with myself if I had worked on this shell for so long, and then Syringe ended up being my first released Hydrate shell...!)",
		tags: ["2022","Hydrate","Digital","Shaded","Soft brush","Lined","Dressups","Color alts"]
	},
	{
		name: "Moneydle",
		goeswith: [Needle],
		release: "2024-11-11",
		latest: null,
		version: "v1.0.0",
		forevent: "Needle Day (11/11)",
		collaborators: null,
		content_warnings: null,
		download: "https://www.mediafire.com/file/0hf59etg5mehacd/moneydle_v1.0.0.nar/file",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/shell/needle/moneydle"},
		],
		blurb: "Needlebucks, for all your money needs! Not legal tender for any debts, public or private. Use dressups to un-scrunch.",
		tags: ["2024","Needle","For event","Needle Day","Digital","Flat color","Pixel brush","Lineless","Dressups","Additional pieces"]
	},
	{
		name: "Needle IRL",
		goeswith: [Needle],
		release: "2025-11-11",
		latest: null,
		version: "v1.0.0",
		forevent: "Needle Day (11/11)",
		collaborators: null,
		content_warnings: null,
		download: "https://www.mediafire.com/file/bmrmpobsn2ncd6e/needle_irl_v1.0.0.nar/file",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/shell/needle/needle_irl"},
		],
		blurb: "You too can own these very real needles for about a dollar or two at your local crafting or general goods store!",
		tags: ["2025","For event","Needle","Needle Day","Other","Dressups","Additional pieces"]
	},
	{
		name: "Needle of Needles",
		goeswith: [Needle],
		release: "2025-11-11",
		latest: null,
		version: "v1.0.0",
		forevent: "Needle Day (11/11)",
		collaborators: null,
		content_warnings: null,
		download: "https://www.mediafire.com/file/garw0qz903qbh3l/needle_of_needles_v1.0.0.nar/file",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/shell/needle/needle_of_needles"},
		],
		blurb: "Can't get enough Needle in your life? Try 58 of them at once!",
		tags: ["2025","For event","Needle","Needle Day","Digital","Pixel brush","Lined","Dressups","Additional pieces"]
	},
	{
		name: "Needlepile",
		goeswith: [Needle],
		release: "2026-11-11",
		latest: null,
		version: "v1.0.0",
		forevent: "Needle Day (11/11)",
		collaborators: null,
		content_warnings: null,
		download: "TODO",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/shell/needle/needlepile"},
		],
		blurb: "Imagine if you used a vacuum cleaner to suck up a bunch of plastic needles out of the rug and then poured that conglomeration out into a pile. This shell is what I imagine that would look like.",
		tags: ["2026","For event","Needle","Needle Day","Digital","Flat color","Soft brush","Lineless"]
	},
	{
		name: "Needkly",
		goeswith: [Skrunkly],
		release: "2024-11-11",
		latest: null,
		version: "v1.0.0",
		forevent: "Needle Day (11/11)",
		collaborators: null,
		content_warnings: null,
		download: "https://www.mediafire.com/file/21bxv5zw8z5voab/needkly_v1.0.0.nar/file",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/shell/skrunkly/needkly"},
		],
		blurb: "It's the crossover of all time! Have all the horrors of Needle in the form factor of Skrunkly!",
		tags: ["2024","Skrunkly","For event","Needle Day","Digital","Flat color","Pixel brush","Lined"]
	},
	{
		name: "Needly Accurate Angle",
		goeswith: [Needle],
		release: "2024-11-11",
		latest: null,
		version: "v1.0.0",
		forevent: "Needle Day (11/11)",
		collaborators: null,
		content_warnings: null,
		download: "https://www.mediafire.com/file/bs5a3q6z9g2tjq3/needly_accurate_angle_v1.0.0.nar/file",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/shell/needle/needly_accurate_angle"},
		],
		blurb: "FEAR NOT MORTAL. It's just a handmade gift that exists in the real world, brought into the digital realm so we can all benefit. Enjoy :)",
		tags: ["2024","Needle","For event","Needle Day","Other"]
	},
	{
		name: "Negative Needle",
		goeswith: [Needle],
		release: "2026-11-11",
		latest: null,
		version: "v1.0.0",
		forevent: "Needle Day (11/11)",
		collaborators: null,
		content_warnings: null,
		download: "TODO",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/shell/needle/negative_needle"},
		],
		blurb: "Fill the Needle-shaped hole in your life!",
		tags: ["2026","For event","Needle","Needle Day","Digital"]
	},
	{
		name: "Old Beans",
		goeswith: [Hydrate,Presentable_Can],
		release: "2023-10-27",
		latest: null,
		version: "v1.0.0",
		forevent: null,
		collaborators: null,
		content_warnings: null,
		download: "https://www.mediafire.com/file/3yyjs7f53vufl7i/old_beans_v1.0.0.nar/file",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/shell/shared-shell/old_beans"},
		],
		blurb: "A shell I drew in 2021 for Hydrate, and then never finished. Released towards the end of 2023 just to have it out there! I also added a hotspot so it can be used with Presentable Can too. And a neat tiling bean pattern in the owner draw menu! Get some beans today.",
		tags: ["2023","Hydrate","Presentable Can","Digital","Shaded","Soft brush","Lined"]
	},
	{
		name: "Penne",
		goeswith: [Noodle],
		release: "2023-09-24",
		latest: null,
		version: "v1.0.0",
		forevent: "Etc. Jam 2023",
		collaborators: null,
		content_warnings: null,
		download: "https://www.mediafire.com/file/oltfnnvqkyromvo/penne_zi_v1.0.0.nar/file",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/shell/noodle/penne"},
		],
		blurb: "Noodle in penne form! Made during Etc. Jam 2023, since I had more time than expected at the end. Comes in all the same colors as the original Noodle shell!",
		tags: ["2023","Noodle","For event","Etc. Jam","Digital","Shaded","Pixel brush","Lineless","Dressups","Color alts"]
	},
	{
		name: "Pixel flakes",
		goeswith: [Flakes_of_Fancy],
		release: "2026-06-20",
		latest: "2026-12-31",
		version: "v1.1.0",
		forevent: "Ghost Jam 2026",
		collaborators: null,
		content_warnings: null,
		download: "https://github.com/Zichqec/pixel_flakes/releases/latest",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/shell/flakes_of_fancy/pixel_flakes"},
		],
		blurb: "Pixel snowflakes for your pixel winter needs!",
		tags: ["2026","For event","Flakes of Fnacy","Ghost Jam","Digital","Shaded","Pixel brush","Lineless","Animations","Dressups"]
	},
	{
		name: "Radial Needle",
		goeswith: [Needle],
		release: "2026-11-11",
		latest: null,
		version: "v1.0.0",
		forevent: "Needle Day (11/11)",
		collaborators: null,
		content_warnings: null,
		download: "TODO",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/shell/needle/radial_needle"},
		],
		blurb: "A Needle for every direction of the compass!",
		tags: ["2026","For event","Needle","Needle Day","Digital","Flat color","Pixel brush","Lined","Dressups"]
	},
	{
		name: "Rotini",
		goeswith: [Noodle],
		release: "2023-09-24",
		latest: null,
		version: "v1.0.0",
		forevent: "Etc. Jam 2023",
		collaborators: null,
		content_warnings: null,
		download: "https://www.mediafire.com/file/zd2rd6w5oh62sun/rotini_zi_v1.0.0.nar/file",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/shell/noodle/rotini"},
		],
		blurb: "Noodle in rotini form! Made during Etc. Jam 2023, since I had more time than expected at the end. Comes in all the same colors as the original Noodle shell!",
		tags: ["2023","Noodle","For event","Etc. Jam","Digital","Shaded","Pixel brush","Lineless","Dressups","Color alts"]
	},
	{
		name: "Safety Needle",
		goeswith: [Needle],
		release: "2023-11-11",
		latest: null,
		version: "v1.0.0",
		forevent: "Needle Day (11/11)",
		collaborators: null,
		content_warnings: null,
		download: "https://www.mediafire.com/file/855l8tx04m2uo67/safety_needle_v1.0.0.nar/file",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/shell/needle/safety_needle"},
		],
		blurb: "A soft crochet needle made of plastic, with additional strings for decoration. There are 11 plastic colors, 11 string styles, and 11 colors for the strings! I'm not terribly good at math, but from my dodgy calculations it came out to over 240k combinations of dressups for this shell.",
		tags: ["2023","Needle","For event","Needle Day","Digital","Shaded","Pixel brush","Lineless","Dressups","Additional pieces","Color alts"]
	},
	{
		name: "Spigot",
		goeswith: [Hydrate],
		release: "2024-08-20",
		latest: null,
		version: "v1.0.0",
		forevent: "8/20 Hydrate Shell Jam 2024",
		collaborators: null,
		content_warnings: null,
		download: "https://www.mediafire.com/file/x6kmi9k662g272s/spigot_v1.0.0.nar/file",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/shell/hydrate/spigot"},
		],
		blurb: "Who has time to run inside for a drink of water? Not me! But hey, the spigot's right there...<br><br>Comes with several spigot colors, various liquids, and you can control how far open the spigot is!",
		tags: ["2024","Hydrate","For event","8/20 Hydrate Shell Jam","Digital","Shaded","Pixel brush","Lined","Animations","Dressups","Additional pieces","Color alts"]
	},
	{
		name: "Starset Messenger",
		goeswith: [FLUX,FLELE],
		release: "2021-10-24",
		latest: null,
		version: "v1.0.0",
		forevent: null,
		collaborators: null,
		content_warnings: null,
		download: "https://www.mediafire.com/file/y9egbvw67lgg4j8/starset_messenger_v1.0.0.nar/file",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/shell/flux/starset_messenger"},
		],
		blurb: "Do you love Starset? Me too! That's why I made this Starset Messenger shell, to delight you by playing space songs on his space bass. When playing songs that are recognized as Starset, he will display various symbols from the band on his visor! If it's a song that has a specific symbol, he'll display that one in particular! By the way, if you look closely, the stars on his visor twinkle.<br><br>Note: this shell has been deliberately designed to not resemble any particular member of the band. He's his own thing!",
		tags: ["2021","FLUX/FLELE","Digital","Flat color","Soft brush","Lined","Animations"]
	},
	{
		name: "Sticky Needle",
		goeswith: [Needle],
		release: "2026-11-11",
		latest: null,
		version: "v1.0.0",
		forevent: "Needle Day (11/11)",
		collaborators: null,
		content_warnings: null,
		download: "TODO",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/shell/needle/sticky_needle"},
		],
		blurb: "A portable Needle that you can stick stick anywhere.",
		tags: ["2026","For event","Needle","Needle Day","Traditional","Lined"]
	},
	{
		name: "Stock Pot",
		goeswith: [Hydrate],
		release: "2025-08-21",
		latest: null,
		version: "v1.0.0",
		forevent: null,
		collaborators: null,
		content_warnings: null,
		download: "https://www.mediafire.com/file/fjjrceozz1pq01m/stock_pot_v1.0.0.nar/file",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/shell/hydrate/stock_pot"},
		],
		blurb: "Making dinner is hard work. Make sure you have a spoon on hand in case you get thirsty!<br><br>Comes with dressups for a lid and steam.",
		tags: ["2025","Hydrate","Digital","Shaded","Pixel brush","Lineless","Animations","Dressups","Additional pieces"]
	},
	{
		name: "Stratospheric Delivery",
		goeswith: [Hydrate],
		release: "2025-08-20",
		latest: null,
		version: "v1.0.0",
		forevent: "8/20 Hydrate Shell Jam 2025",
		collaborators: null,
		content_warnings: null,
		download: "https://www.mediafire.com/file/99d9hl9tnjr2maz/stratospheric_delivery_v1.0.0.nar/file",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/shell/hydrate/stratospheric_delivery"},
		],
		blurb: "A delivery straight from the heavens! Surely it is completely safe to drink. Hey, what's that weirdly colored cloud over there...?<br><br>This shell comes with an optional rain animation, and several color alts for both the cloud and the rain color!",
		tags: ["2025","Hydrate","For event","8/20 Hydrate Shell Jam","Digital","Shaded","Pixel brush","Lineless","Animations","Dressups","Additional pieces","Color alts"]
	},
	{
		name: "Syringe",
		goeswith: [Hydrate,Needle],
		release: "2022-08-20",
		latest: null,
		version: "v1.0.0",
		forevent: "8/20 Hydrate Shell Jam 2022",
		collaborators: null,
		content_warnings: null,
		download: "https://www.mediafire.com/file/8mteq41rnfmjt0w/syringe_zi_v1.0.0.nar/file",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/shell/shared-shell/syringe"},
		],
		blurb: "A shell for both Hydrate and Needle! I thought that would be cool and fun, but you would not believe the consternation this has caused me figuring out how to categorize this dang thing! I like it a lot though, it's very silly, and it has a nice variety of dressups for needle length and the color of the liquid inside. Use it for whichever ghost you prefer, or both at once. What could go wrong, confusing your drink reminder with Needle!",
		tags: ["2022","Hydrate","Needle","For event","8/20 Hydrate Shell Jam","Digital","Shaded","Soft brush","Lined","Dressups","Additional pieces","Color alts"]
	},
	{
		name: "Tiered Bowls",
		goeswith: [Hydrate],
		release: "2023-08-20",
		latest: null,
		version: "v1.0.0",
		forevent: "8/20 Hydrate Shell Jam 2023",
		collaborators: null,
		content_warnings: null,
		download: "https://www.mediafire.com/file/jwqbrgb2ek7qi1a/tiered_bowls_v1.0.0.nar/file",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/shell/hydrate/tiered_bowls"},
		],
		blurb: "A tiered bowl water feature! Use a dressup to turn the water on or off. This shell hangs from the ceiling, which may be useful to keep it tucked out of the way!",
		tags: ["2023","Hydrate","For event","8/20 Hydrate Shell Jam","Digital","Shaded","Pixel brush","Lineless","Animations","Dressups","Additional pieces"]
	},
	{
		name: "Tiny Pokey Pixels",
		goeswith: [Needle],
		release: "2022-11-11",
		latest: null,
		version: "v1.0.0",
		forevent: "Needle Day (11/11)",
		collaborators: null,
		content_warnings: null,
		download: "https://www.mediafire.com/file/38vapawmmy6fotb/tiny_pokey_pixels_v1.0.0.nar/file",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/shell/needle/tiny_pokey_pixels"},
		],
		blurb: "Released for Needle Day on 11/11, this tiny shell only has a canvas size of 16x16 pixels! If you're not careful, you may very well lose it on your desktop. Watch out, those pixels are pointy!",
		tags: ["2022","Needle","For event","Needle Day","Digital","Shaded","Pixel brush","Lined"]
	},
	{
		name: "Touch Grass",
		goeswith: [Hydrate],
		release: "2026-08-20",
		latest: null,
		version: "v1.0.0",
		forevent: "8/20 Hydrate Shell Jam 2026",
		collaborators: null,
		content_warnings: null,
		download: "https://github.com/Zichqec/touch_grass/releases/latest",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/shell/hydrate/touch_grass"},
		],
		blurb: "Touch grass anytime, anywhere, while staying hydrated!",
		tags: ["2026","Hydrate","For event","8/20 Hydrate Shell Jam","Digital","Shaded","Pixel brush","Lineless","Dressups"]
	},
	{
		name: "Tuxeedle",
		goeswith: [Needle],
		release: "2024-01-01",
		latest: "2027-01-01",
		version: "v1.0.3",
		forevent: "mine and Galla's dev-wedding",
		collaborators: null,
		content_warnings: null,
		download: "https://www.mediafire.com/file/n4f4tt3vqmn29qg/tuxeedle_v1.0.3.nar/file",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/shell/needle/tuxeedle"},
		],
		blurb: "A shell made to officiate and commemorate mine and Galla's dev-wedding!  If you know you know. Comes with some additional dressups!",
		tags: ["2024","Needle","Digital","Flat color","Pixel brush","Lined","Dressups","Additional pieces","Color alts"]
	},
	{
		name: "Twemoji",
		goeswith: [Needle],
		release: "2022-05-26",
		latest: null,
		version: "v1.0.0",
		forevent: null,
		collaborators: null,
		content_warnings: null,
		download: "https://www.mediafire.com/file/28o2p3hzh31pv0c/twemoji_v1.0.0.nar/file",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/shell/needle/twemoji"},
		],
		blurb: "A shell made with the :sewing_needle: emoji from the open source <a href='https://github.com/jdecked/twemoji'>Twemoji</a> set! There's not much to say here, I just like the look of Twemoji's sewing needle and figured it would be fun to have as an option.",
		tags: ["2022","Needle","Digital","Shaded","Soft brush","Lineless"]
	},
	{
		name: "Upholstery Needle",
		goeswith: [Needle],
		release: "2024-11-11",
		latest: null,
		version: "v1.0.0",
		forevent: "Needle Day (11/11)",
		collaborators: null,
		content_warnings: null,
		download: "https://www.mediafire.com/file/rdteq44d41cfu9s/upholstery_needle_v1.0.0.nar/file",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/shell/needle/upholstery_needle"},
		],
		blurb: "Did you know there are curved needles? You do now! Possibly one of the gnarliest needles in existence.",
		tags: ["2024","Needle","For event","Needle Day","Digital","Shaded","Pixel brush","Lineless"]
	},
	{
		name: "Wiggly Needle",
		goeswith: [Needle],
		release: "2025-11-11",
		latest: null,
		version: "v1.0.0",
		forevent: "Needle Day (11/11)",
		collaborators: null,
		content_warnings: null,
		download: "https://www.mediafire.com/file/5fv6bobwe1ront7/wiggly_needle_v1.0.0.nar/file",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/shell/needle/wiggly_needle"},
		],
		blurb: "Thinking about getting a laptop with a drawable screen? Don't! It'll look like this! Get a regular laptop and a proper drawing tablet instead!!",
		tags: ["2025","For event","Needle","Needle Day","Digital","Pixel brush","Lined"]
	},
	{
		name: "Wobbly Mouse Art",
		goeswith: [Needle],
		release: "2023-11-11",
		latest: null,
		version: "v1.0.0",
		forevent: "Needle Day (11/11)",
		collaborators: null,
		content_warnings: null,
		download: "https://www.mediafire.com/file/03be1pe4ihuw5wb/wobbly_mouse_art_v1.0.0.nar/file",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/shell/needle/wobbly_mouse_art"},
		],
		blurb: "This is just a little Needle doodle I did on a whim at one point. And then I thought it was cute and decided it could stay.",
		tags: ["2023","Needle","For event","Needle Day","Digital","Flat color","Soft brush","Lined"]
	},
	{
		name: "X-ray",
		goeswith: [Needle],
		release: "2024-11-11",
		latest: null,
		version: "v1.0.0",
		forevent: "Needle Day (11/11)",
		collaborators: null,
		content_warnings: null,
		download: "https://www.mediafire.com/file/fx3quca9oxarhm0/x-ray_v1.0.0.nar/file",
		readmore:
		[
			{label: "Ukagaka Dream Team Wiki", url: "https://ukagakadreamteam.com/wiki/shell/needle/x-ray"},
		],
		blurb: "Needle went in for a checkup and got this cool x-ray. Look at all those strong, healthy bones, ready to stab stab poke poke!",
		tags: ["2024","Needle","For event","Needle Day","Digital","Flat color","Pixel brush","Lined"]
	}
]