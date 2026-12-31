/* This file use "Auto-Minify" in "Visual Studio Code" to create it's compressed version on save */

const WF = window.WF || {};
window.WF = WF;

WF.THEME_DEFAULTS = {
	"--bg":								{ color: "#060000", label: "Background" },
	"--panel":						{ color: "#0f151b", label: "Panel" },
	"--panel-hover":			{ color: "#161f27", label: "Panel Hover" },
	"--border":						{ color: "#23303a", label: "Border"},
	"--text":							{ color: "#e6ecf1", label: "Text" },
	"--item-owned":				{ color: "#1a140c", label: "Item Owned" },
	"--item-owned-hover":	{ color: "#413110", label: "Item Owned Hover" },
	"--accent-color":			{ color: "#bea966", label: "Accent" },
};

WF.HEX_COLOR  = /^#[0-9a-f]{6}$/i;

WF.DATA_FILTER_RULES = {
	includeFounderItems:		{ itemFlag: "founder",			checkboxId: "opt-include-founder-pack-exclusive",	triggerId: "opt-show-founder-items",	title: "Founder Exclusive items", },
	includePvpItems:				{ itemFlag: "conclave", 		checkboxId: "opt-include-pvp-mods",								triggerId: "opt-show-conclave-items",	title: "Conclave / PVP Items", },
	includeTrialItems:			{ itemFlag: "trial",				checkboxId: "opt-include-trial",									triggerId: "opt-show-trial",					title: "Trial items (retired)", },
	includeSkullItems:			{ itemFlag: "skull",				checkboxId: "opt-include-skull",									triggerId: "opt-show-skull",					title: "Skull items (old event)", },
	includeOldArcaneItems:	{ itemFlag: "oldArcane",		checkboxId: "opt-include-arcane-helmet",					triggerId: "opt-show-arcane-helmet",	title: "Arcane Helmet items (retired)", },
	includeBrokenCodex:			{ itemFlag: "brokenCodex",	checkboxId: "opt-include-broken-codex",						triggerId: "opt-show-broken-codex",		title: "Broken Codex items", },
};

WF.CATEGORY = {
	UNKNOWN:						{ name: "unknown",						label: "Unknown / Unsorted"		, description: "Unknown items are put here" },
	airsupport:					{ name: "airsupport",					label: "Air Support"					, description: "Equipement / Orbiter / Landing Craft Customize screen" },
	ante:								{ name: "ante",		       			label: "Fornax Ante"					, description: "Fornax / Any Relay / Fonties" },
	arcade:							{ name: "arcade",							label: "Arcades"							, description: "Use the Ludoplex" },
	arcane:							{ name: "arcane",							label: "Arcanes"							, description: "Codex / Universe" },
	archweapon:					{ name: "archweapon",					label: "Arch Weapons"					, description: "Profile / Equipement" },
	archwing_cosmetic:	{ name: "archwing_cosmetic",	label: "Archwing Cosmetics"		, description: "Arsenal / Vehicles / Archwing / Appearance" },
	adversary:					{ name: "adversary",					label: "Max Fusioned"					, description: "Weapons with a 60% Valence Bonus" },
	armament:						{ name: "armament",						label: "Armaments"						, description: "Dojo or Rlay / Dry Docks" },
	artgallery:					{ name: "artgallery",					label: "Art Gallery"					, description: "Codex / Universe" },
	articula:						{ name: "articula",						label: "Articulas"						, description: "Equipement / Orbiter / Decorate" },	
	atagraph:						{ name: "atagraph",						label: "Atagraph"							, description: "Mods / Atagraph" },
	atomicycle_cosmetic:{ name: "atomicycle_cosmetic",label: "Atomicycle Cosmetics"	, description: "Zariman / Dormizone" },
	bobblehead:					{ name: "bobblehead",					label: "Noggle Statue"				, description: "Equipement / Orbiter / Decorate" },	
	challenge:					{ name: "challenge",					label: "Challenges"						, description: "Profile / Challenges" },
	color_palette:			{ name: "color_palette",			label: "Color Palette"				, description: "Equipement / Warframe / Appearance" },
	companion:					{ name: "companion",					label: "Companions"						, description: "Profile / Equipement" },
	companion_cosmetic:	{ name: "companion_cosmetic",	label: "Companion Cosmetics"	, description: "Arsenal / Companion / Appearance" },
	domestik:						{ name: "domestik",						label: "Domestik Drone"				, description: "Equipement / Orbiter / Decorate" },
	emblem:							{ name: "emblem",							label: "Emblems"							, description: "Arsenal / Warframe / Appearance / Sigils / Emblem" },
	emote:							{ name: "emote",							label: "Emotes"								, description: "Arsenal / Gear / Emotes" },
	enemy:							{ name: "enemy",							label: "Factions"							, description: "Codex / Universe" },
	ephemera:						{ name: "ephemera",						label: "Ephemera"							, description: "Arsenal / Warframe / Appearance / Attachments / Ephemera" },
	evolve_cosmetic:		{ name: "evolve_cosmetic",		label: "Medals"								, description: "Arsenal / Warframe / Appearance / Attachments / Chest" },
	field_guide:				{ name: "field_guide",        label: "Field Guide"        	, description: "Venus / Fortuna / Nightcap"},
	floof:							{ name: "floof",							label: "Floofs"								, description: "Equipement / Orbiter / Decorate" },
	focusschool:				{ name: "focusschool",				label: "Focus School"					, description: "At your Operator/Drifter" },
	fragment:						{ name: "fragment",						label: "Fragments"						, description: "Codex / Universe" },
	framefighter:				{ name: "framefighter",				label: "Frame Fighters"				, description: "Use the Ludoplex" },
	glyph:							{ name: "glyph",							label: "Glyphs"								, description: "Click on your profile icon in the main menu" },
	helmet_cosmetic:		{ name: "helmet_cosmetic",		label: "Alternate Helmets"		, description: "Arsenal / Warframe / Appearance / Helmet" },
	helminth:						{ name: "helminth",						label: "Helminth"							, description: "Big red mouth in the Orbiter or at the Backroom" },
	honoria:						{ name: "honoria",						label: "Honoria"							, description: "Profile, bottom right" },
	incarnon:						{ name: "incarnon",						label: "Incarnons"						, description: "Zariman / Cavalero" },
	intrinsic:					{ name: "intrinsic",					label: "Intrinsics"						, description: "Railjack in Dojo or Configure Plexus in Orbiter. Drifter at Zariman / Dormizone" },
	kaithe_cosmetic:		{ name: "kaithe_cosmetic",		label: "Kaithe Cosmetics"			, description: "Teshin's Cave in Duviri or Dagath's Hollow within the Clan Dojo" },
	kdrive_cosmetic:		{ name: "kdrive_cosmetic",		label: "K-Drive Cosmetics"		, description: "Arsenal / Vehicles / K-Drive" },
	landing_cosmetic:		{ name: "landing_cosmetic",		label: "Landing Craft Skins"	, description: "Equipement / Orbiter / Landing Craft / Customize screen" },
	material_struct:		{ name: "material_struct",		label: "Material Structure" 	, description: "Only shows in appearance of a voidshell skin is equipped" },
	mod:								{ name: "mod",								label: "Mods"									, description: "Codex / Universe" },
	necramech_cosmetic:	{ name: "necramech_cosmetic",	label: "Necramech Cosmetics"	, description: "Arsenal / Vehicles / Necramech / Appearance" },
	node:								{ name: "node",								label: "Star Chart"						, description: "Profile / Stats" },
	object:							{ name: "object",							label: "Objects"							, description: "Codex / Universe" },
	operator_drifter:		{ name: "operator_drifter",		label: "Operator / Drifter"		, description: "Visit your Operator / Drifter in your Orditer or Base" },
	peelypix:						{ name: "peelypix",						label: "Peely Pix"						, description: "Höllvania Central Mall / Kaya Velasco" },
	poster:							{ name: "poster",							label: "Posters"							, description: "Equipement / Orbiter / Decorate" },
	quest:							{ name: "quest",							label: "Quests"								, description: "Codex / Quets" },
	relic:							{ name: "relic",							label: "Relics"								, description: "Codex / Universe" },
	research_entries:		{ name: "research_entries",   label: "Research Entries"   	, description: "Relay / Console left to Cephalon Simaris" },
	scene:							{ name: "scene",							label: "Scenes"								, description: "Arsenal / Warframe / Appearance / Camera button" },
	sentinel_cosmetic:	{ name: "sentinel_cosmetic",	label: "Sentinel Cosmetics"		, description: "Arsenal / Companion / Appearance" },
	ship_decoration:		{ name: "ship_decoration",		label: "Collections"					, description: "Equipement / Orbiter / Decorate" },
	sigil:							{ name: "sigil",							label: "Sigils"								, description: "Arsenal / Warframe / Appearance / Sigils / Sigil" },
	signa:							{ name: "signa",							label: "Signa"								, description: "Arsenal / Warframe / Appearance / Attachments / Signa" },
	simulacrum:					{ name: "simulacrum",					label: "Simulacrum"						, description: "Relay / Cephalon Simaris Room" },
	somachord:					{ name: "somachord",					label: "Somachord"						, description: "Codex / Universe" },
	stencil:            { name: "stencil",            label: "Stencil"            	, description: "Small console in the Quarters room in your Orbiter"},
	sugatra:						{ name: "sugatra",						label: "Sugatra"							, description: "Arsenal / Melee / Attachments / Accessories" },
	sumdali:						{ name: "sumdali",						label: "Sumdali"							, description: "Equipement / Orbiter / Landing Craft / Customize screen" },
	syandana:						{ name: "syandana",						label: "Syandana"							, description: "Arsenal / Warframe / Appearance / Syandana" },
	trophy:							{ name: "trophy" ,						label: "Trophies"							, description: "Equipement / Orbiter / Decorate" },
	vehicle:						{ name: "vehicle",						label: "Vehicles"							, description: "Profile / Equipement" },
	warframe:						{ name: "warframe",						label: "Warframes"						, description: "Profile / Equipement" },
	warframe_cosmetic:	{ name: "warframe_cosmetic",	label: "Warframe Cosmetics"		, description: "Arsenal / Warframe / Appearance" },
	weapon:							{ name: "weapon",							label: "Weapons"							, description: "Profile / Equipement" },
	weapon_cosmetic:		{ name: "weapon_cosmetic",		label: "Weapon Skins"					, description: "Arsenal / Weapon / Appearance / Skin" },
};

WF.DEFAUT_ACTIVE_TAB = WF.CATEGORY.warframe.name;

WF.TYPES = {
	adversary:							{ kuva: "kuva", tenet: "tenet", coda: "coda" },
	airsupport:							{ liset: "Liset", mantis: "Mantis", nightwave: "Nightwave", parallax: "Parallax", scimitar: "Scimitar", skaut: "Skaut", xiphos: "Xiphos" },
	ante:										{ elderrustgarden: "Elder Rustgarden", manifold90BF: "Manifold 90-BF", lastbloomlounge: "Lastbloom Lounge"},
	arcane:									{ warframe: "warframe", primary: "primary", secondary: "secondary", melee: "melee", kitgun: "kitgun", zaw: "zaw", operator: "operator", amp: "amp", tektolyst: "tektolyst" },
	archweapon:							{ archgun: "archgun", archmelee: "archmelee" },
	armament:								{ lavan: "Lavan", vidar: "Vidar", zetki: "Zetki" },
	armament_type:					{ apoc: "Apoc", carcinnox: "Carcinnox", cryophon: "Cryophon", glazio: "Glazio", laith: "Laith", photor: "Photor", pulsar: "Pulsar", talyn: "Talyn", vort: "Vort" },
	companion:							{ robotic: "robotics", beast: "beast", deimos: "deimos" },
	companion_category:			{ sentinel: "sentinel", moa: "moa", hound: "hound", kubrow: "kubrow", kavat: "kavat", predasite: "predasite", vulpaphyla: "vulpaphyla", sentinel_weapon: "sentinel weapon", moa_weapon: "moa weapon", hound_weapon: "hound weapon" },
	companion_cosmetic:			{ kubrow: "kubrow", kavat: "kavat"},
	companion_cosmetic_type:{ fur_color: "Fur Color", fur_pattern: "Fur Pattern", armor: "Armor", collar: "Collars" },
	domestik:								{ dogday: "Dog Days", baro: "Baro Ki'Teer", hunhow: "Hunhow", nightwave: "Nightwave"},
	enemy:									{ grineer: "Grineer", corpus: "Corpus", infestation: "Infestation", unaffiliated: "Unaffiliated", orokin: "Orokin", sentient: "Sentient", stalker: "Stalker", narmer: "Narmer", murmur: "Murmur", scaldra: "Scaldra", techrot: "Techrot", anarchs: "Anarchs", fornax: "fornax", sump: "sump", other: "Others", garuda: "Garuda", ash: "Ash" },
	ephemera:								{ vengeful: "Vengeful", sister: "Sisters", coda: "Coda", aspirus: "Aspirus", atramentum: "Atramentum", body: "Body", conquera: "Conquera", constellation: "Constellations", baro: "Baro Ki'Teer", oneoff: "One-Offs", easter: "Easter", halloween: "Halloween", summer: "Summer", valentine: "Valentines", winter: "Winter", shard: "Shard", step: "Step", zariman: "Zariman"},
	field_guide:						{ normal: "Normal", maxed: "Maxed" },
	focusschool:						{ zenurik: "zenurik", unairu: "unairu", vazarin: "vazarin", naramon: "naramon", madurai: "madurai" },
	fragment:								{ cephalon: "cephalon", cetus: "cetus", gara: "gara", ghouls: "ghouls", solaris: "solaris", partnership: "partnership", prex: "prex", tenet: "tenet", duviri: "duviri", albrecht: "albrecht", isleweaver: "isleweaver" },
	fragment_category:			{ other: "other", warframe: "warframe", palladino: "palladino", deimos: "deimos" },
	fragment_codex:         { codex: "codex", other: "other" },
	helminth:								{ warframe: "Warframe", metamorphosis: "Metamorphosis" },
	honoria:								{ suffix: "Suffix", prefix: "Prefix", both: "Both" },
	incarnon:								{ zero: "Zero", four: "Four", five: "Five" },
	intrinsic:							{ railjack: "railjack", drifter: "drifter" },
	intrinsic_category:			{ command: "command", engineering: "engineering", gunnery: "gunnery", piloting: "piloting", tactical: "tactical", combat: "combat", endurance: "endurance", opportunity: "opportunity", riding: "riding" },
	kdrive:									{ skin: "Skins", scrawl: "Scrawls"},
	mod:										{ pve: "pve", pvp: "pvp" },
	mod_category:						{ warframe: "Warframe", aura: "Aura", augment: "Augment", primary: "Primary", secondary: "Pistol", melee: "Melee", stance: "Stance", exilus: "Exilus", vehicle: "Vehicles", archgun: "ArchGun", archmelee: "ArchMelee", robotic: "Robotic", beast: "Beast", railjack: "Railjack", antique: "Antique", parazon: "Parazon", tome: "Tome", atagraph: "Atagraph" },
	node:										{ solar: "solar system", empyrean: "empyrean", tau: "tau" },
	node_difficulty:				{ normal: "normal", steel: "steel path" },
	node_empyrean:					{ earth: "earth", venus: "venus", saturn: "saturn", uranus: "uranus", neptune: "neptune", pluto: "pluto", veil: "veil proxima" },
	node_solar:							{ mercury: "mercury", venus: "venus", earth: "earth", mars: "mars", phobos: "phobos", ceres: "ceres", jupiter: "jupiter", europa: "europa", saturn: "saturn", uranus: "uranus", neptune: "neptune", pluto: "pluto", sedna: "sedna", eris: "eris mortem", void: "void", lua: "lua", deimos: "deimos", hollvania: "höllvania", duviri: "duviri", zariman: "zariman", kuva: "kuva fortress", dark: "dark refractory" },
	node_tau:								{ fornax: "Fornax", perita: "Perita" },
	object:									{ resource:	"Resources", ayatan: "Ayatan", miscellaneous: "Miscellaneous" },
	operator_drifter:				{ operator: "Operator", drifter: "Drifter" },
	peelypix:								{ normal: "normal", chromatic: "chromatic" },
	poster:									{ other: "Others", deepmines: "Deepmines", focus: "Focus Represent", coda: "Technocyte", neewa: "Glast Gambit", fable: "Fables & Frontiers", dogday: "Dog Days", hunhow: "Hunhow", nightcap: "Nightcap", zariman: "Zariman?", baro: "Baro Ki'Teer", minigame: "Minigames"},
	quest:									{ main: "main quest", side: "side quest", warframe: "warframe quest" },
	relic:									{ lith: "lith", meso: "meso", neo: "neo", axi: "axi", requiem: "requiem" },
	relic_rank:							{ intact: "intact", radiant: "radiant", other: "other" },
	relic_vanguard:					{ vanguard: "vanguard" },
	scene:									{ other: "others", grineer: "grineer", corpus: "corpus", infested: "infested", orokin: "orokin", tenno: "tenno", sentient: "sentient", duviri: "duviri", solaris: "solaris united", ostron: "ostron", deimos: "deimos", zariman: "zariman", entrati: "entrati", syndicates: "syndicates", quests: "quests", protoframe: "protoframe dates" },
	ship_decoration:				{ zariman: "Zariman", fornax: "Fornax", duviri: "Duviri", solaris: "Solaris", entrati: "Entrati", focus:"Focus", nokko:"Nightcap", conquera: "Conquera" },
	signa:									{ event: "Event", nightwave: "Nightwave", baro: "Baro Ki'Teer", hunhow: "Hunhow" },
	skin_evolve:						{ insign: "Insign" },
	skin_landing:						{ livery: "Livery", mantis: "Mantis", liset: "Liset", nightwave: "Nightwave", parallax: "Parallax", scimitar: "Scimitar", skaut: "Skaut", xiphos: "Xiphos" },
	skin_type:							{ skin: "Skin", helmet: "Helmet", animation: "Animation", wing: "Wings", mask: "Mask", tail: "Tail", plate: "Plates", guard: "Guard", armor: "Armor", holster: "Holster", sleeve: "Sleeves", legging: "Leggings", hood: "Hood", ink: "Ink", oculus: "Oculus", pauldron: "Pauldrons", suit: "Suit", greaves: "Greaves" },
	somachord:							{ baro: "Baro Ki'Teer", aoi: "Aoi", fragment: "Fragment", hunhow: "Hunhow", aspirant: "Aspirant Zorba", varzia: "Varzia", awakening: "Awakening Quest", teshin: "Teshin", koumei: "Koumei's Shrine",  melica: "Melica", fables: "Fables & Frontiers", fornax: "Fornax", perita: "Perita"},
	trophy:									{ mastery: "Mastery", planet: "Planets", fish: "Fish", zariman: "Zariman" },
	trophy_fish:						{ poe: "Plain Of Eidolon", ov: "Orb Vallis", cd: "Cambion Drift" },
	vehicle:								{ archwing: "archwing", necramech: "necramech", plexus: "plexus", kdrive: "k-drive" },
	weapon:									{ primary: "primary", secondary: "secondary", melee: "melee" },
	weapon_category:				{ normal: "normal", amp: "amp", kitgun: "kitgun", zaw: "zaw" },
	
	// shared TYPES
	rarity:									{ common: "common", uncommon: "uncommon", rare: "rare", legendary: "legendary" },
	rank:										{ normal: "non prime", prime: "prime" },
};

WF.FILTERS = {
	weapon: [
		{
			field: "weapon_category",
			optionsBySubtype: {
				[WF.TYPES.weapon.primary]: [WF.TYPES.weapon_category.normal, WF.TYPES.weapon_category.amp, WF.TYPES.weapon_category.kitgun],
				[WF.TYPES.weapon.secondary]: [WF.TYPES.weapon_category.normal, WF.TYPES.weapon_category.kitgun],
				[WF.TYPES.weapon.melee]: [WF.TYPES.weapon_category.normal, WF.TYPES.weapon_category.zaw],
			},
		},
		{ field: "rank", options: WF.TYPES.rank },
	],
	warframe: [
		{ field: "rank", options: WF.TYPES.rank },
	],
	intrinsic: [
		{
			field: "intrinsic_category",
			optionsBySubtype: {
				all: WF.TYPES.intrinsic_category,
				[WF.TYPES.intrinsic.railjack]: [WF.TYPES.intrinsic_category.command, WF.TYPES.intrinsic_category.engineering, WF.TYPES.intrinsic_category.gunnery, WF.TYPES.intrinsic_category.piloting, WF.TYPES.intrinsic_category.tactical],
				[WF.TYPES.intrinsic.drifter]: [WF.TYPES.intrinsic_category.combat, WF.TYPES.intrinsic_category.endurance, WF.TYPES.intrinsic_category.opportunity, WF.TYPES.intrinsic_category.riding],
			},
		},
	],
	fragment: [
		{
			field: "fragment_codex",
			optionsBySubtype: {
				[WF.TYPES.fragment.prex]: WF.TYPES.fragment_codex,
			},
		},
		{
			field: "fragment_category",
			showIf: { field: "fragment_codex", value: WF.TYPES.fragment_codex.other },
			optionsBySubtype: {
				[WF.TYPES.fragment.prex]: WF.TYPES.fragment_category,
			},
		},
	],
	node: [
		{
			field: "node_solar",
			optionsBySubtype: {
				[WF.TYPES.node.solar]: WF.TYPES.node_solar,
				[WF.TYPES.node.empyrean]: WF.TYPES.node_empyrean,
				[WF.TYPES.node.tau]: WF.TYPES.node_tau,
			},
		},
		{ field: "node_difficulty", options: WF.TYPES.node_difficulty },
	],
	relic: [
		{ field: "relic_rank", options: WF.TYPES.relic_rank },
	],
	armament: [
		{ field: "armament_type", options: WF.TYPES.armament_type },
	],
	arcane: [
		{ field: "rarity", options: WF.TYPES.rarity },
	],
	companion_cosmetic: [
		{ field: "companion_cosmetic_type", options: WF.TYPES.companion_cosmetic_type },
	],
	mod: [
		{ field: "mod_category", options: WF.TYPES.mod_category },
		{ field: "rarity", options: WF.TYPES.rarity },
	],
	trophy: [
		{
			field: "trophy_fish",
			optionsBySubtype: {
				[WF.TYPES.trophy.fish]: WF.TYPES.trophy_fish,
			},
		},
	],
	companion: [
		{
			field: "companion_category",
			optionsBySubtype: {
				all: WF.TYPES.companion_category,
				[WF.TYPES.companion.robotic]: [WF.TYPES.companion_category.sentinel, WF.TYPES.companion_category.sentinel_weapon, WF.TYPES.companion_category.moa,	WF.TYPES.companion_category.moa_weapon, WF.TYPES.companion_category.hound, WF.TYPES.companion_category.hound_weapon],
				[WF.TYPES.companion.beast]: [WF.TYPES.companion_category.kubrow, WF.TYPES.companion_category.kavat],
				[WF.TYPES.companion.deimos]: [WF.TYPES.companion_category.predasite, WF.TYPES.companion_category.vulpaphyla],
			},		
		},
		{ field: "rank", options: WF.TYPES.rank },
	],
};

WF.NAV_GROUPS = [
	{
		label: "Profile",
		types: [WF.CATEGORY.archweapon, WF.CATEGORY.challenge, WF.CATEGORY.companion, WF.CATEGORY.glyph, WF.CATEGORY.honoria, WF.CATEGORY.intrinsic, WF.CATEGORY.node, WF.CATEGORY.vehicle, WF.CATEGORY.warframe, WF.CATEGORY.weapon],
	},
	{
		label: "Codex",
		types: [WF.CATEGORY.arcane, WF.CATEGORY.artgallery, WF.CATEGORY.atagraph, WF.CATEGORY.enemy, WF.CATEGORY.fragment, WF.CATEGORY.mod, WF.CATEGORY.object, WF.CATEGORY.quest, WF.CATEGORY.relic],
	},
	{
		label: "Upgrade",
		types: [WF.CATEGORY.adversary, WF.CATEGORY.armament, WF.CATEGORY.focusschool, WF.CATEGORY.incarnon],
	},
	{
		label: "Collectible",
		types: [WF.CATEGORY.ante, WF.CATEGORY.airsupport, WF.CATEGORY.field_guide, WF.CATEGORY.framefighter, WF.CATEGORY.helminth, WF.CATEGORY.peelypix, WF.CATEGORY.research_entries, WF.CATEGORY.scene, WF.CATEGORY.simulacrum, WF.CATEGORY.somachord],
	},
	{
		label: "Character Customization",
		types: [WF.CATEGORY.helmet_cosmetic, WF.CATEGORY.color_palette, WF.CATEGORY.ephemera, WF.CATEGORY.emblem, WF.CATEGORY.emote, WF.CATEGORY.material_struct, WF.CATEGORY.evolve_cosmetic, WF.CATEGORY.operator_drifter, WF.CATEGORY.sigil, WF.CATEGORY.signa, WF.CATEGORY.syandana, WF.CATEGORY.warframe_cosmetic],
	},
	{
		label: "Weapon Customization",
		types: [WF.CATEGORY.sugatra, WF.CATEGORY.weapon_cosmetic],
	},
	{
		label: "Pet Customization",
		types: [WF.CATEGORY.companion_cosmetic, WF.CATEGORY.sentinel_cosmetic],
	},
	{
		label: "Ship Customization",
		types: [WF.CATEGORY.sumdali, WF.CATEGORY.landing_cosmetic],
	},
	{
		label: "Vehicle Customization",
		types: [WF.CATEGORY.archwing_cosmetic, WF.CATEGORY.atomicycle_cosmetic, WF.CATEGORY.kaithe_cosmetic, WF.CATEGORY.kdrive_cosmetic, WF.CATEGORY.necramech_cosmetic],
	},
	{
		label: "Decorations",
		types: [WF.CATEGORY.arcade, WF.CATEGORY.articula, WF.CATEGORY.domestik, WF.CATEGORY.floof,	WF.CATEGORY.bobblehead, WF.CATEGORY.poster, WF.CATEGORY.trophy, WF.CATEGORY.stencil, WF.CATEGORY.ship_decoration],
	},
];

WF.MASTERY = {
	XP_PER_RANK: 2500,
	LEGENDARY_BASE_XP: 2250000,
	LEGENDARY_XP_PER_RANK: 147500,
};

WF.ENDO = { common: 10, uncommon: 20, rare: 30, legendary: 40/*, riven: 50*/ };

WF.PROJECT_SRC = "https://github.com/evilflora/wct";
WF.PROJECT_URL = "https://evilflora.github.io/wct/";
WF.PROJECT_REDDIT = "https://www.reddit.com/r/Warframe/comments/1w1xgfw/warframe_completion_tracker_wct/";