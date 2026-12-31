/* This file use "Auto-Minify" in "Visual Studio Code" to create it's compressed version on save */

WF.generators = WF.generators || [];

//

const XP30 = 3000;
const XP40 = 4000;
const XP60 = 6000;
const XP80 = 8000;

// Exclude items matching at least one of these criteria
// - platinum-only items
// - removed items (different from items no longer available; some old items can't be obtained, but DE did not remove them from our inventories)
// - console exclusives
// - forum/community events or any other non-ingame events
// - Twitch drops
// - TennoCon

const ARMAMENT_EXCLUDE_END			= ["AutoCannon", "DecoyCountermeasure", "Blaster", "BlasterShotgun", "SmokeCountermeasure", "ShrapnelShotgun", "RailJackBeamWeapon", "PulseLaser"];
const BOBBLEHEAD_EXCLUDE_END		= ["/JackONaughtBobbleHead", "/CCTeamDOspreyBobbleHead", "/AladVBobbleHead", "/CaliberChicksAnnaKiBobbleHead", "/GrineerMarineArcticBobbleHead", "/GrineerMarineDesertBobbleHead", "/GrineerMarineAltDesertBobbleHead", "/CCTeamDBusterABobbleHead", "/AshBobbleHead", "/AshPrimeBobbleHead", "/AtlasBobbleHead", "/AtlasPrimeBobbleHead", "/CCTeamBRiotMoaBobbleHead", "/CCTeamBHyenaBobbleHead", "/BansheeBobbleHead", "/BansheePrimeBobbleHead", "/BaruukAltBobbleHead", "/BaruukBobbleHead", "/BaruukPrimeBobbleHead", "/SentientWarriorBobbleHead", "/BombastineBobbleHead", "/GrineerExcavationBossBobbleHead", "/CalibanBobbleHead", "/CalibanPrimeBobbleHead", "/ChromaBobbleHead", "/ChromaPrimeBobbleHead", "/ClemBobbleHead", "/SentientMeleeWarriorBobbleHead", "/CCTeamCHackerBobbleHead", "/WFHeavyBobbleHead", "/WFHealerBobbleHead", "/WFChargerBobbleHead", "/WFTankBobbleHead", "/WFSniperBobbleHead", "/WFGruntBobbleHead", "/WFEngineerBobbleHead", "/WFHellionBobbleHead", "/WFBeastMasterBobbleHead", "/CCTeamDBusterBBobbleHead", "/GrineerMarineAlt2DesertBobbleHead", "/GrineerMarineAltArcticBobbleHead", "/EmberBobbleHead", "/EmberPrimeBobbleHead", "/EquinoxCombinedBobbleHead", "/EquinoxDayBobbleHead", "/EquinoxNightBobbleHead", "/EquinoxPrimeBobbleHead", "/EquinoxPrimeDayBobbleHead", "/EquinoxPrimeNightBobbleHead", "/ExcaliburBobbleHead", "/ExcaliburJadeBobbleHead", "/ExcaliburObsidianBobbleHead", "/ExcaliburObsidianAzuraBobbleHead", "/ExcaliburPrimeBobbleHead", "/ExcaliburUmbraBobbleHead", "/GrineerChampionsHeavyBobbleHead", "/GrineerChampionsHealerBobbleHead", "/GrineerChampionsChargerBobbleHead", "/GrineerChampionsTankBobbleHead", "/GrineerChampionsSniperBobbleHead", "/GrineerChampionsGruntBobbleHead", "/GrineerChampionsEngineerBobbleHead", "/GrineerChampionsHellionBobbleHead", "/GrineerChampionsBeastMasterBobbleHead", "/FrostBobbleHead", "/FrostHarkaBobbleHead", "/FrostPrimeBobbleHead", "/GaraBobbleHead", "/GaraPrimeBobbleHead", "/GarudaPrimeBobbleHead", "/GaussBobbleHead", "/GaussPrimeBobbleHead", "/GrendelBobbleHead", "/GrendelPrimeBobbleHead", "/OstHaiLukBobbleHead", "/HarrowBobbleHead", "/HarrowPrimeBobbleHead", "/HildrynPrimeBobbleHead", "/HydroidBobbleHead", "/OstHokBobbleHead", "/HydroidPrimeBobbleHead", "/GrineerHyekkaBobbleHead", "/InarosPrimeBobbleHead", "/InarosBobbleHead", "/IvaraBobbleHead", "/IvaraObsidianBobbleHead", "/IvaraPrimeBobbleHead", "/CCTeamBDisruptorBobbleHead", "/RhinoJadeBobbleHead", "/CCTeamCDeceptionBobbleHead", "/CaliberChicksJillianBobbleHead", "/TNWKahlBobbleHead", "/KelaDeThaymBobbleHead", "/KhoraBobbleHead", "/KhoraPrimeBobbleHead", "/OstKonzuBobbleHead", "/KullervoBobbleHead", "/GrineerMarineBobbleHead", "/LavosPrimeBobbleHead", "/CaliberChicksLillianBobbleHead", "/LimboBobbleHead", "/LimboPrimeBobbleHead", "/CCTeamAZanukaBobbleHead", "/LokiBobbleHead", "/LokiPrimeBobbleHead", "/LokiVervBobbleHead", "/CCTeamCMoaBobbleHead", "/MagPrimeBobbleHead", "/MagBobbleHead", "/MesaBobbleHead", "/MesaPrimeBobbleHead", "/MirageBobbleHead", "/MiragePrimeBobbleHead", "/CCTeamARifleBobbleHead", "/NekrosBobbleHead", "/NekrosPrimeBobbleHead", "/NezhaBobbleHead", "/NezhaPrimeBobbleHead", "/NidusBobbleHead", "/NidusPrimeBobbleHead", "/NovaBobbleHead", "/NovaPrimeBobbleHead", "/NyxBobbleHead", "/NyxPrimeBobbleHead", "/OberonBobbleHead", "/OberonPrimeBobbleHead", "/OctaviaPrimeBobbleHead", "/OrokinFelisBobbleHead", "/ExcaliburOpalBobbleHead", "/CCTeamASkateBobbleHead", "/PopcornBobbleHead", "/ExcaliburPrismaBobbleHead", "/ProteaPrimeBobbleHead", "/ExcaliburProtoBobbleHead", "/CCTeamDBusterCBobbleHead", "/CCTeamBRaptorBobbleHead", "/RevenantPrimeBobbleHead", "/RhinoBobbleHead", "/RhinoDexBobbleHead", "/RhinoPrimeBobbleHead", "/SargusRukBobbleHead", "/SarynBobbleHead", "/SarynPrimeBobbleHead", "/SevagothPrimeBobbleHead", "/TheLotusBobbleHead", "/CCTeamCStealthBobbleHead", "/TitaniaBobbleHead", "/TitaniaPrimeBobbleHead", "/TrinityBobbleHead", "/TrinityPrimeBobbleHead", "/TylRegorBobbleHead", "/ValkyrBobbleHead", "/ValkyrPrimeBobbleHead", "/VaubanBobbleHead", "/VaubanPrimeBobbleHead", "/CCTeamAHeavyBobbleHead", "/VentKidBoardBobbleHead", "/VoltBobbleHead", "/VoltPrimeBobbleHead", "/VorBobbleHead", "/WispPrimeBobbleHead", "/WukongBobbleHead", "/WukongPrimeBobbleHead", "/XakuPrimeBobbleHead", "/YareliPrimeBobbleHead", "/ZephyrBobbleHead", "/ZephyrPrimeBobbleHead", "/CitrinePrimeBobbleHead", "/GyrePrimeBobbleHead", "/KullervoPrimeBobbleHead", "/StyanaxPrimeBobbleHead", "/VorunaPrimeBobbleHead", "/AcolyteStrikerBobbleHead", "/AcolyteAreaCasterBobbleHead", "/AcolyteControlBobbleHead", "/AcolyteDuellistBobbleHead", "/AcolyteHeavyBobbleHead", "/AcolyteRogueBobbleHead"];
const COLOR_EXCLUDE_END					= ["ColourPickerKuvaLichElectric", "ColourPickerBastilleItem", "ColourPickerItem", "ColourPickerItemB", "ColourPickerItemD", "ColourPickerKuvaLichMag", "ExtraTonesItem", "ColourPickerCorpusItemA", "ColourPickerKuvaLichTrickster", "ColourPickerDaybreakItemA", "ColourPickerHeirloom", "ColourPickerDiscordItemA", "ColourPickerDojoItemA", "ColourPickerEmberHeirloom", "ColourPickerEximus", "ColourPickerKuvaLichIce", "ColourPickerFireItemA", "ColourPickerGrineerItemA", "ColourPickerKuvaLichFire", "ColourPickerIceItemA", "ColourPickerInfestedItemA", "ColourPickerJadeItem", "ExpandedLegacyTonesItem", "LegacyTonesItem", "ColourPickerJadeStalker", "ColourPickerLotus", "ColourPickerTMobileItemA", "ColourPickerMesaHeirloom", "ColourPickerNarmer", "BaseTonesItem", "ColourPickerSwitchItemA", "ColourPickerOrion", "ColourPickerOrokin", "ColourPickerPrimeWarframesItemA", "ColourPickerPrimeWarframesItemB", "ColourPickerPS4ItemA", "ColourPickerRWBItem", "ColourPickerRhinoHeirloom", "ColourPickerRollers", "ColourPickerKuvaLichPoison", "ColourPickerKalymos", "ColourPickerSirius", "NinjaColourPickerItem", "ColourPickerItemC", "ColourPickerDefaultsItemA", "ColourPickerDefaultsItemB", "ColourPickerDefaultsItemC", "ColourPickerTwilightItemA", "ColourPickerTwitchItemA", "ColourPickerKuvaLichBase", "ColourPickerValkyrHeirloom", "ColourPickerVaubanHeirloom", "ColourPickerAccessibilityItemA"]; // todo ExtraTonesItem & ExpandedLegacyTonesItem for operator / drifter
const DOMESTIK_EXCLUDE_END			= ["/LisetPropCleaningDroneYareliDeluxe", "/LisetPropCleaningDroneYareliPrime", "/LisetPropCleaningDroneYareli", "/LisetProp1999TankDrone", "/LisetPropCleaningDroneColorOne", "/LisetPropCleaningDroneColorTwo", "/LisetPropCleaningDroneColorThree", "/LisetPropCleaningDroneColorFour", "/LisetPropCleaningDroneColorFive", "/LisetPropCleaningDroneColorSix", "/LisetPropCleaningDrone", "/LisetPropCleaningDroneCaliberChicks", "/LisetPropCleaningDroneInfested", "/LisetPropOrokinMaggot", "/LisetPropMafiaBloomDrone"];
const EMBLEM_EXCLUDE_END				= ["ClanEmblemItem", "AllianceEmblemItem", "Community10YearEmblemItem", "TennoGenBadgeItem", "WikiaBadgeItem", "TranslatorBadgeItem", "LotusGuideBadgeItem", "ZarimanEvolvingSekharaBadgeItemA", "1999CommunityARGBadgeItem", "CYCCBBadgeItem", "CYOBBadgeItem", "CY17173MediaBadge", "CYDuowanMediaBadge", "CYPlayBadgeItem", "TennoCon2016BadgeItem", "XBoneJadeClemBadgeItem", "DrakeRifleBadgeItem", "PS5OkinaBadgeItem", "LeaderBadgeGhostItem", "LeaderBadgeMoonItem", "LeaderBadgeMountainItem", "LeaderBadgeShadowItem", "LeaderBadgeStormItem", "ZawVariantBadgeItemA", "ZawVariantBadgeItemB", "ZawVariantBadgeItemC", "PvpRepBadgeItem", "ExcaliburUmbraBadgeItem", "ZarimanEvolvingSekharaBadgeItemB", "ZarimanEvolvingSekharaBadgeItemC", "GolemRaidBadgeItem"];
const EMOTE_EXCLUDE_END					= ["LegendaryAmirEmote", "LegendaryAoiEmote", "LegendaryArthurEmote", "LegendaryEleanorEmote", "LegendaryFlareEmote", "LegendaryKayaEmote", "LegendaryLettieEmote", "LegendaryLyonEmote", "LegendaryMarieEmote", "LegendaryMinervaEmote", "LegendaryQuincyEmote", "LegendaryRoatheEmote", "LegendaryRyokuEmote", "LegendaryVelimirEmote", "LegendaryWytchEmote", "Tennocon2019Emote", "Tennocon2020BEmote", "Tennocon2021Emote", "Tennocon2022Emote", "Tennocon2024Emote", "Tennocon2026Emote", "Tennocon2024EmoteAlt", "Tennocon2025Emote", "Tennocon2020AEmote", "ShrineFanDanceEmote", "ShrineDiceShakeEmote", "GaussGonnaGetchaEmote", "KhoraPrimeEmote", "HeirloomEmote", "DanceReachAcrossHips", "DanceOneHandHipPump", "DanceOneHandHipLookLeftRight", "DanceHandsUp", "DanceHeadphonesBop", "DanceSideStepTurn", "DanceLassoSidestep", "DanceTurnReverseTurn", "DanceElbowWave", "PunctualityEmote", "LNY2024DragonEmote", "LNY2026HorseEmote", "LNY2023Emote", "LNY2025SnakeEmote", "GrendelDeluxeIILetsRollEmote", "GaussDeluxeIILetsRaceEmote", "CaptainEmote", "BarterEmote", "/DuelistEmote", "/LegendaryBryskoEmote", "/LNY2027RamEmote"];
const EPHEMERA_EXCLUDE_END			= ["PeachBlossomsEphemera", "LunarEphemera", "LNYDragonEphemera", "LNYStonesEphemera", "LNYKaitheDagathEphemera", "EphemeraNezhaPrime", "EphemeraGaraPrime", "EphemeraPrimeA", "PrimeVorunaEphemera", "GrendelPrimeEphemera", "GarudaPrimeEphemera", "ProteaPrimeEphemera", "YareliPrimeEphemera", "BaruukPrimeEphemera", "NarmerEvolvingEphemeraA", "NarmerEvolvingEphemeraB", "NarmerEvolvingEphemeraC", "CitrineDeluxeEphemera", "DeimosEphemera", "GrendelDeluxeIIFootstepsEphemera", "CalibanDeluxeEphemera", "TennoCon2026Ephemera", "VoltDeluxeRaijinEphemera", "XakuDeluxeEphemera", "VorunaDeluxeEphemera", "NovaDeluxeAoandonEphemera", "ObsidianEphemeraA", "WerewolfEphemera", "LavosDeluxeEphemera", "SandmanEphemera", "NokkoEphemera", "TennoCon2021Ephemera", "TwitchEphemera", "OraxiaEphemera", "/BaruukDeluxeIIEphemera", "/FootstepsEasterEggs", "/QorvexDeluxeEphemera", "/DuelistEphemera", "/DogDaysEphemera"];
const FLOOF_EXCLUDE_END					= ["/PlushyOrdis", "/PlushyProtectorStalker", "/BirdPlush", "/FishPlush", "/DeerPlush", "/PlushyArthur", "/PlushyAoi", "/PlushyAmir", "/PlushyQuincy", "/PlushyLettie", "/PlushyEleanor", "/PlushyNokkoMushroom", "/PlushyLyon", "/PlushyMarie", "/PlushyRoathe", "/PlushyLotus", "/GaussPrimePlush", "/PlushyTiger", "/PlushyLNY2023Rabbit", "/PlushyLNY2024Dragon", "/PlushySnake", "/PlushyLNYMirage", "/PlushyLNYKaithe", "/TennoCon2024CosplayTrophy", "/PlushyValkyr", "/PlushyVoruna"];
const FOCUS_WAYBOUND_END				= ["/MoreAmmoFocusUpgrade", "/RegenAmmoFocusUpgrade", "/HealthMaxFocusUpgrade", "/HealthRegenFocusUpgrade", "/MoveSpeedFocusUpgrade", "/ProjectionStretchUpgrade", "/SecondChanceFocusUpgrade", "/SecondChanceDamageBuffFocusUpgrade", "/EnergyPoolFocusUpgrade", "/EnergyRestoreFocusUpgrade"];
const FOUNDER_EXCLUSIVE_INC			= ["/Powersuits/Excalibur/ExcaliburPrime", "LatoPrime", "SkanaPrime", "FounderLvl1Title", "FounderLvl2Title", "FounderLvl3Title", "FounderLvl4Title", "FoundersBadgeDiscipleItem", "FoundersBadgeHunterItem", "FoundersBadgeMasterItem", "FoundersBadgeGrandMasterItem", "FounderSigilDisciple", "FounderSigilHunter", "FounderSigilMaster", "FounderSigilGrandMaster"];
const FRAGMENT_EXCLUDE_INC			= ["Heirloom"];
const FRAMEFIGHTER_INCLUDE			= ["Ash", "Atlas", "Banshee", "Baruuk", "Chroma", "Ember", "Equinox", "Excalibur", "Excalibur Umbra", "Frost", "Gara", "Garuda", "Gauss", "Grendel", "Harrow", "Hildryn", "Hydroid", "Inaros", "Ivara", "Khora", "Lavos", "Limbo", "Loki", "Mag", "Mesa", "Mirage", "Nekros", "Nezha", "Nidus", "Nova", "Nyx", "Oberon", "Octavia", "Protea", "Revenant", "Rhino", "Saryn", "Sevagoth", "Titania", "Trinity", "Valkyr", "Vauban", "Volt", "Wisp", "Wukong", "Xaku", "Yareli", "Zephyr"];
const FUR_COLOR_EXCLUDE_END			= ["/KubrowPetColorVibrantG", "/CatbrowPetColorTertiaryEntrati", "/KubrowPetColorVibrantB", "/CatbrowPetColorAccentsContest", "/CatbrowPetColorBaseC", "/KubrowPetColorVibrantA", "/PrimeCatbrowPetColorAccents", "/CatbrowPetColorBaseContest", "/KubrowPetColorMundaneI", "/GaraPrimeCatbrowPetColorTertiary", "/KubrowPetColorMundaneA", "/CatbrowPetColorTertiaryXmas", "/CatbrowPetColorSecondaryD", "/CatbrowPetColorSecondaryXmas", "/CatbrowPetColorBaseEntrati", "/CatbrowPetColorSecondaryHyekka", "/CatbrowPetColorTertiaryC", "/CatbrowPetColorBaseSolstice", "/KubrowPetColorSolsticeMundane", "/KubrowPetColorXmasVibrantA", "/PrimeCatbrowPetColorBaseA", "/CatbrowPetColorAccentsHyekka", "/CatbrowPetColorAccentsXmas", "/KubrowPetColorMidContest", "/KubrowColorWukongPrimeMundane", "/KubrowPetColorMidF", "/KubrowColorWukongPrimeVibrant", "/CatbrowPetColorSecondaryC", "/CatbrowPetColorBaseD", "/CatbrowPetColorTertiaryD", "/KubrowPetColorMidI", "/CatbrowPetColorBaseHyekka", "/KubrowPetColorMidLiquid", "/KubrowPetColorMundaneJ", "/PrimeCatbrowPetColorSecondaryA", "/KubrowPetColorMundaneG", "/CatbrowPetColorAccentsD", "/KubrowPetColorMidD", "/KubrowPetColorXmasMidB", "/KubrowPetColorVibrantE", "/KubrowPetColorPrimeA", "/KubrowPetColorMundaneE", "/KubrowPetColorVibrantI", "/KubrowPetColorXmasMidA", "/CatbrowPetColorSecondaryVampire", "/CatbrowPetColorAccentsSolstice", "/GaraPrimeCatbrowPetColorAccents", "/CatbrowPetColorTertiarySolstice", "/KubrowPetColorSolsticeVibrant", "/KubrowPetColorMidC", "/KubrowPetColorMidH", "/KubrowPetColorVibrantK", "/KhoraDeluxeColorSecondary", "/KubrowPetColorMundaneContest", "/GaraPrimeCatbrowPetColorBase", "/CatbrowPetColorTertiaryContest", "/KubrowPetColorMidJ", "/KubrowPetColorXmasMundaneB", "/KubrowPetColorMidG", "/KubrowPetColorPrimeD", "/KubrowPetColorPrimeC", "/KubrowPetColorVibrantContest", "/GaraPrimeCatbrowPetColorSecondary", "/KubrowPetColorMundaneK", "/KubrowPetColorVibrantF", "/PrimeCatbrowPetColorTertiaryA", "/KubrowPetColorMidK", "/KhoraDeluxeColorBase", "/KhoraDeluxeColorTertiary", "/CatbrowPetColorSecondaryEntrati", "/CatbrowPetColorBaseXmas", "/KubrowPetColorVibrantD", "/KubrowPetColorMundaneH", "/KubrowPetColorMidA", "/CatbrowPetColorAccentsC", "/KubrowPetColorVibrantC", "/CatbrowPetColorTertiaryHyekka", "/KubrowPetColorMundaneLiquid", "/KubrowPetColorXmasMundaneA", "/KhoraDeluxeColorAccents", "/KubrowColorWukongPrimeMid", "/KubrowPetColorXmasVibrantB", "/KubrowPetColorVibrantJ", "/KubrowPetColorVibrantLiquid", "/CatbrowPetColorBaseVampire", "/KubrowPetColorVibrantH", "/CatbrowPetColorAccentsEntrati", "/KubrowPetColorMidE", "/CatbrowPetColorSecondaryContest", "/CatbrowPetColorSecondarySolstice", "/KubrowPetColorSolsticeMid", "/CatbrowPetColorBaseA", "/CatbrowPetColorSecondaryA", "/CatbrowPetColorTertiaryA", "/KubrowPetColorPrimeTraderMidA", "/KubrowPetColorPrimeTraderVibrantA", "/KubrowPetColorPrimeTraderMundaneA"];
const FUR_PATTERN_EXCLUDE_END		= ["KubrowPetPatternLiquid", "KubrowPetPatternH", "InfestedPredatorPatternDefault", "InfestedCritterPatternDefault", "KubrowPetPatternD", "KubrowPetPatternHelminthDeluxe", "HelminthPetPatternClassic", "KubrowPetPatternInfested", "KubrowPetPatternC", "CatbrowPetPatternA", "CatbrowPetPatternHyekka", "EntratiCatbrowPattern", "KubrowPetPatternPrimeA", "CatbrowPetPatternD", "KubrowPetPatternF", "KubrowPetPatternE", "KubrowPetPatternG", "KubrowPetPatternXmasA", "CatbrowPetPatternC", "KubrowPetPatternXmasB", "KubrowPetPatternB", "KubrowPetPatternA", "CatbrowPetPatternB", "WukongPrimeKubrowPattern", "KubrowPetPatternI", "CatbrowPetPatternVampire", "XmasCatbrowSkin", "SolsticeCatbrowFur", "SolsticeKubrowFur", "PrimeCatbrowFur", "GaraPrimeCatbrowFur", "ContestKubrowFur", "ContestCatbrowFur", "LotusJacquard"];
const GLOBAL_EXCLUDE_INC				= ["/Lotus/Upgrades/Mods/Randomized/Lotus", "/Lotus/Upgrades/Mods/Randomized/Player", "/Lotus/StoreItems/Upgrades/Mods/Randomized",	"/BaseTransmuteCore", "/Engineering/Base", "CloakPullFocusUpgrade", "DashElectricityFocusUpgrade", "CloakStaticFocusUpgrade", "BlastBurstFocusUpgrade", "DashFireFocusUpgrade", "BlastFireballFocusUpgrade", "DashDamageFocusUpgrade", "ElementalDamageFocusUpgrade", "BlastChargeFocusUpgrade", "CloakBlindFocusUpgrade", "BlastRadiusFocusUpgrade", "ArmourIncreaseFocusUpgrade", "DashReduceDamageFocusUpgrade", "MagneticFieldFocusUpgrade", "DashReduceArmourFocusUpgrade", "BlastDamagePickupFocusUpgrade", "CloakReduceDamageFocusUpgrade", "CloakAllyCloakFocusUpgrade", "ReflectDamageFocusUpgrade", "BlastSelfShieldFocusUpgrade", "BlastDisarmFocusUpgrade", "BlastConfuseFocusUpgrade", "DashFinisherFocusUpgrade", "DashSpeedFocusUpgrade", "CloakRevealFocusUpgrade", "SonarPvPAugmentCard", "CloakMeleeCritFocusUpgrade", "CloakShieldFocusUpgrade", "BlastAllyShieldFocusUpgrade", "DashShockwaveFocusUpgrade", "DashWaveFocusUpgrade", "AirborneMeleeAutoTargetBonus", "GroundingMeleeMod", "/Lotus/Upgrades/CosmeticEnhancers/Defensive/PoisonProcResist", "/Lotus/Upgrades/CosmeticEnhancers/Defensive/GasProcResist", "/Lotus/Upgrades/CosmeticEnhancers/Defensive/CorrosiveProcResist", "/Lotus/Upgrades/CosmeticEnhancers/Utility/SlowerBleedOutOnPredeath", "/Lotus/Upgrades/CosmeticEnhancers/Utility/DamageReductionDuringRevive", "/Lotus/Upgrades/CosmeticEnhancers/Utility/NoCostCastChanceAbility", "SiriusOrion/OrionSuit", "/Lotus/Types/Keys/DojoKey", "SolNode254", "SolNode255", "SolNode256", "AvatarResistanceOnDamageMod", "AvatarDamageResistanceLaserExpert", "AvatarDamageResistanceFireExpert", "HealthPickupGivesArmourMax", "AvatarDamageResistanceIceExpert", "AvatarAbilityStrengthModExpert", "AvatarDamageResistanceElectricityExpert", "AvatarShieldRechargeRateModExpert", "AvatarAbilityEfficiencyModExpert", "AvatarDamageToEnergyModExpert", "AvatarParryReflectModExpert", "AvatarDamageResistanceStun", "AvatarAbilityRangeModExpert", "/DangerRoomKey", "/AvatarImagePHGlyph", "/PunctureProcResist", "/Rank00Trophy", "TennoconConcert2025Display", "AvatarImageCarryTheFire", "/LisetPropIceblade", "/LisetPropCitrinePrimeCrystal", "Skins/Garuda/GarudaGeminiClawsSkin", "ColourPickerSentientWomb", "/TennoWallpaper", "/GrineerWallpaper", "/GrineerQueensWallpaper", "/CorpusWallpaper", "/OstronWallpaper","/ExtraAlbedoC", "/TarotCard2021Tennotober", "/TarotCard2022Tennotober", "/TarotCard2023Tennotober", "/TarotCard2024Tennotober", "/TarotCard2025Tennotober", "/TarotCard2026Tennotober", "/TarotCardTennotober", "/AssassinateInfestedAladVKey", "/1999QuestGoodEndKeyChain", "/InfChargerHoodOrnament", "/RopalolystAFItem", "/ImpactProcResist"];
const GLYPH_EXCLUDE_END					= ["/AvatarImageChromaPrimePartner", "/AvatarImage13angTV", "/AvatarImage2020ZerO", "/AvatarImage4MORI4N", "/AvatarImageSixixgatsu", "/AvatarImageIm7heClown", "/AvatarImageAHR", "/AvatarImageAbsoluteCinemaGlyph", "/AvatarImageAccessibleGamer", "/AvatarImageAcolyteSynpai", "/AvatarImageAdelfosSelene", "/AvatarImageAdikDarkCero", "/AvatarImageAdmiralBahroo", "/AvatarImageAeonKnight", "/AvatarImageAesopYOLIAN", "/AvatarImageCreatorAGGP", "/AvatarImageAjingom", "/AvatarImageAkariayataka", "/ImageCorpusAladV", "/AvatarImageGlyphMashedAladV", "/AvatarImageAlainLove", "/AvatarImageAlbrechtHatCommunity", "/KalymosGrimoireGlyph", "/AvatarImageAlexanderDario", "/AvatarImageAlexandraLive", "/Halloween2019CheshireKavat", "/AvatarImageAlyekk", "/GlyphFactionAmalgam", "/AvatarImageAmazingBuriGlyph", "/AvatarImageAnaviIvy", "/AvatarImageAngryUnicorn", "/AvatarImageAngryIceberg", "/AvatarImageAnJetCat", "/AvatarImageAnnoyingKillah", "/ImageSyndicateAH", "/AvatarImageArborealKeyGlyph", "/NewWar2021Glyph", "/AvatarImageArgonSix", "/AvatarImageArthurInTheFridgeGlyph", "/AvatarImageItem6", "/ImageAshBright", "/ImageAshDark", "/AvatarImageAshAction", "/ImageAshDeluxe", "/ImageAshLocustBright", "/ImageAshLocustDark", "/ImageAshPrimeBright", "/ImageAshPrimeDark", "/ImageAshScorpionBright", "/ImageAshScorpionDark", "/ImageAshDeluxeII", "/AvatarImageAshi", "/AvatarImageAshisogiTenno", "/AvatarImageVitruvianGlyphA", "/AvatarImageTenshi", "/ImageBrawlerBright", "/ImageBrawlerDark", "/AvatarImageGlyphComicF", "/ImageAtlasDeluxe", "/AvatarImageLowPolyAtlas", "/ImageAtlasPrimeBright", "/ImageAtlasPrimeDark", "/ImageBrawlerAltTwoBright", "/ImageBrawlerAltTwoDark", "/ImageBrawlerAltBright", "/ImageBrawlerAltDark", "/AvatarImageAungelecette", "/AvatarImageFromThe70s", "/AvatarImageAuroraStarr", "/AvatarImageAvelna", "/AvatarImageAywi", "/AvatarImageAznitrous", "/AvatarImageAzrael", "/AvatarImageBabychanTH", "/AvatarImageBackyardisTV", "/AvatarImageBadNewsBaron", "/ImageBansheeChorusBright", "/ImageBansheeChorusDark", "/ImageBansheeBright", "/ImageBansheeDark", "/AvatarImageBansheeAction", "/ImageBansheePrimeBright", "/ImageBansheePrimeDark", "/ImageBansheeReverbBright", "/ImageBansheeReverbDark", "/ImageBansheeDeluxe", "/ImageBaruukDeluxe", "/ImagePacifistBright", "/ImagePacifistDark", "/ImagePacifistAltHelmBright", "/ImagePacifistAltHelmDark", "/ImageBaruukPrimeBright", "/ImageBaruukPrimeDark", "/AvatarImageBast", "/AvatarImageMrBearGaming", "/AvatarImageBennyfits", "/AvatarImageBigBytesPizzaGlyph", "/AvatarImageBigJimID", "/AvatarImageBikeman", "/EventGlyphCaviaBirdThree", "/AvatarImageBlackNato", "/AvatarImageBlackOni", "/AvatarImageBlazingCobalt", "/AvatarImageBlinkGlyph", "/AvatarImageGlyphMuckneyE", "/AvatarImageBlueberryCat", "/AvatarImageBluyayogamer", "/AvatarImageBocchanVT", "/ImageBombastineCommunity", "/Xmas2023BombastineGlyph", "/Halloween2019GhostChibiWisp", "/AvatarImageBoppBippGlyph", "/AvatarImageBRCommunityDiscord", "/AvatarImageBriannaKane", "/AvatarImageBricky", "/AvatarImageBrickyOrchid", "/AvatarImageBrighan", "/AvatarImageBrozime", "/AvatarImageSwitch2Glyph", "/AvatarImageBuff00n", "/AvatarImageBuriedDebts", "/AvatarImageBurnBxx", "/AvatarImageTitaniaButterflies", "/AvatarImageBwana", "/AvatarImageCalamityDeath", "/AvatarImageHalloween2016A", "/AvatarImageHalloween2016B", "/AvatarImageHalloween2016C", "/AvatarImageHalloween2016D", "/AvatarImageCaleyEmerald", "/ImageCalibanAltBright", "/ImageCalibanAltDark", "/ImageCalibanBright", "/ImageCalibanDark", "/ImageCalibanInAction", "/ImageCalibanDeluxe", "/ImageCalibanPrimeBright", "/ImageCalibanPrimeDark", "/AvatarImageCanalTenno", "/AvatarImageCanOfCraig", "/DeimosRevolverGlyph", "/ImageGrineerCaptainVor", "/AvatarImageCaptainTutu", "/AvatarImageCaptWalker", "/AvatarImageCarchara", "/AvatarImageGlyphCarolingOctavia", "/AvatarImageCasardis", "/AvatarImageCASTiELiX", "/AvatarImageCautionaryTail", "/AvatarImageGlyphMuckneyH", "/ImageCephalonCy", "/ImageCephalonSimaris", "/AvatarImageCephalonSquared", "/ImageSyndicateCS", "/AvatarImageCeratia", "/AvatarImageCGsKnackie", "/AvatarImageChacytay", "/AvatarImageChar", "/AvatarImageChassisGlyph", "/AvatarImageChatModerator", "/Community10YearOrdisGlyph", "/NokkoBabySecretGlyph", "/AvatarImageChelestra", "/CherryTreeGlyph", "/ImageChromaAmaruBright", "/ImageChromaAmaruDark", "/ImageChromaDracBright", "/ImageChromaDracDark", "/ImageChromaDeluxe", "/ImageChromaBright", "/ImageChromaDark", "/ImageChromaPrimeBright", "/ImageChromaPrimeDark", "/ImageCitrineDeluxe", "/ImageCitrineBright", "/ImageCitrineDark", "/ImageCitrineAltBright", "/ImageCitrineAltDark", "/AvatarImageClemKawaii", "/AvatarImageCodoma", "/AvatarImageCohhCarnage", "/AvatarImageCohony", "/AvatarImageColdScar", "/AvatarImageColdTiger", "/Community10YearAnniversaryGlyph", "/AvatarImageCommunityBaruuk", "/AvatarImageCommunityCaliban", "/AvatarImageCommunityCavaleroGraffiti", "/AvatarImageCommunityChroma", "/AvatarImageCommunityDagath", "/AvatarImageCommunityDante", "/AvatarImageDogDays2024GrendelGlyph", "/AvatarImageCommunityEquinox", "/AvatarImageCommunityFollie", "/AvatarImageCommunityGaruda", "/AvatarImageCommunityGyre", "/AvatarImageCommunityHarrow", "/AvatarImageCommunityHildrynGlyph", "/AvatarImageInfestedLogoGlyph", "/AvatarImageCommunityJadeGlyph", "/AvatarImageCommunityKullervo", "/AvatarImageCommunityLavosGlyph", "/AvatarImageCommunityLimbo", "/AvatarImageCommunityLittleDuckGraffiti", "/AvatarImageCommunityMag", "/AvatarImageCommunityMotherGraffiti", "/AvatarImageCommunityNokkoGlyph", "/AvatarImageDJRoMGlyph", "/AvatarImageDrillbitGlyph", "/AvatarImageHarddriveGlyph", "/AvatarImageInfestedDJRoMGlyph", "/AvatarImageInfestedDrillbitGlyph", "/AvatarImageInfestedHarddriveGlyph", "/AvatarImageInfestedPacketGlyph", "/AvatarImageInfestedZekeGlyph", "/AvatarImagePacketGlyph", "/AvatarImageZekeGlyph", "/AvatarImageCommunityQorvex", "/AvatarImageLogoGlyph", "/AvatarImageCommunityRevenant", "/AvatarImageCommunitySaryn", "/AvatarImageCommunityStyanax", "/AvatarImageCommunityTitania", "/AvatarImageCommunityWisp", "/AvatarImageCommunityWukong", "/AvatarImageConclaveDiscord", "/AvatarImageConfusedWarframe", "/AvatarImageConqueraOrdis", "/AvatarImageGlyphCookieBoot", "/AvatarImageCopyKavat", "/AvatarImageCptKim", "/Halloween2019CreepyClem", "/AvatarImageCrestbear", "/ImageCorpusCrewman", "/ImageYouTubeCorpusA", "/ImageYouTubeCorpusB", "/AvatarImageCrowdi", "/AvatarImageCrusader", "/AvatarImageCyanfacade", "/AvatarImageChrisIsHD", "/Cyte09SupporterGlyph", "/ImageFrumentariusAltBright", "/ImageFrumentariusAltDark", "/ImageFrumentariusBright", "/ImageFrumentariusDark", "/AvatarImageDadefuye", "/AvatarImageDadXGotXGame", "/ImageDagathAltBright", "/ImageDagathAltDark", "/ImageDagathBright", "/ImageDagathDark", "/AvatarImageDaiDaiKiri", "/AvatarImageCreatorDanieltheDemon", "/AvatarImageDanily", "/AvatarImageD4NK3R", "/ImagePagemasterAltBright", "/ImagePagemasterAltDark", "/ImagePagemasterBright", "/ImagePagemasterDark", "/ImageDanteDeluxe", "/AvatarImageDanteGlyph", "/AvatarImageDappaDanMan", "/AvatarImageDarikaArt", "/AvatarImageDarkfreack", "/AvatarImageDarkSlayer", "/AvatarImageDasterCreations", "/AvatarImageDatLoon", "/AvatarImageHalloween2024SisterNoBloodGlyph", "/AvatarImageDayJoBo", "/AvatarImagedeathma666ot", "/AvatarImageDebbysheen", "/HeirloomGlyph", "/AvatarImageDeejayKnight", "/AvatarImageDeepBlueBeard", "/AvatarImageDentw", "/AvatarImagedepths", "/AvatarImageGlyphDesignerKedLotus", "/AvatarImageGlyphDesignerHannahIvara", "/AvatarImageGlyphDesignerKedKela", "/AvatarImageGlyphDesignerLigerNezha", "/AvatarImageGlyphDesignerLigerNidus", "/AvatarImageGlyphDesignerSteelsuitNidus", "/AvatarImageGlyphDesignerSteelsuitOberon", "/AvatarImageGlyphDesignerTreshClem", "/AvatarImageGlyphDesignerTreshLotus", "/AvatarImageGlyphDesignerHannahUmbra", "/AvatarImageDestrohido", "/AvatarImageHalloween2021Dethcube", "/AvatarImageDeuceTheGamer", "/AvatarImageDEUS", "/AvatarImageGlyphDELogo", "/AvatarImageDillyFrame", "/AvatarImageDimitriVTwo", "/AvatarImageDisfusional", "/AvatarImageDistantObserver", "/AvatarImageDJTechlive", "/AvatarImageCreatorDKDiamantes", "/AvatarImageDNexus", "/AvatarImageValentine2017A", "/AvatarImageValentine2017B", "/AvatarImageValentine2017C", "/AvatarImageValentine2017D", "/AvatarImageValentine2020Kuva", "/AvatarImageValentine2017E", "/AvatarImageValentine2020Alad", "/AvatarImageValentine2020Clem", "/AvatarImageValentine2020Key", "/AvatarImageLineOrion", "/AvatarImageLineRyoku", "/AvatarImageLineSirius", "/AvatarImageLineVena", "/AvatarImageDumpItGlyph", "/AvatarImageDyanaCsmythe", "/AvatarImageGooperatives", "/AvatarImageDynoes", "/AvatarImageGlyphLegendaryQuasars", "/AvatarImageEdrick", "/AvatarImageEduiy", "/AvatarImageElGrineerExiliado", "/AvatarImageElTioProd", "/AvatarImageEliceGameplay", "/AvatarImageEligibleMonster", "/AvatarImageElNoraEleo", "/ImageEmberBackdraftBright", "/ImageEmberBackdraftDark", "/AvatarImageItem7", "/ImageEmberBright", "/ImageEmberDark", "/HeirloomEmberGlyph", "/AvatarImageEmberAction", "/ImageEmberPheonixBright", "/ImageEmberPheonixDark", "/ImageEmberPrimeBright", "/ImageEmberPrimeDark", "/ImageEmberDeluxeII", "/ImageEmberDeluxe", "/AvatarImageEmovj", "/AvatarImageEmpyreanCap", "/AvatarImageEndotti", "/AvatarImageEndquar", "/AvatarImageGlyphErisTennocon2020Mech", "/AvatarImageGlyphErisTennocon2020Drone", "/ImageEquinoxDeluxe", "/ImageEquinoxBright", "/ImageEquinoxDark", "/ImageEquinoxPrimeBright", "/ImageEquinoxPrimeDark", "/ImageEquinoxSolsticeBright", "/ImageEquinoxSolsticeDark", "/AvatarImageEsp4him", "/AvatarImageModPackBlast", "/AvatarImageModPackCold", "/AvatarImageModPackCorrosive", "/AvatarImageModPackCritical", "/AvatarImageModPackDamage", "/AvatarImageModPackElectricity", "/AvatarImageModPackGas", "/AvatarImageModPackFire", "/AvatarImageModPackMagnetic", "/AvatarImageModPackRadiation", "/AvatarImageModPackToxin", "/AvatarImageModPackViral", "/AvatarImageEtainted", "/AvatarImageEterion", "/AvatarImageEveCaptura", "/ImageExcaliburAvalonBright", "/ImageExcaliburAvalonDark", "/ImageExcaliburBright", "/ImageExcaliburDark", "/AvatarImageExcaliburAction", "/AvatarImageExcaliburActionXbox", "/AvatarImageGlyphMashedExcalibur", "/ImageExcaliburMordredBright", "/ImageExcaliburMordredDark", "/AvatarImageExcaliburChibi", "/AvatarImageExcaliburActionSony", "/AvatarImageExcaliburActionNintendo", "/ImageExcaliburPendragonBright", "/ImageExcaliburPendragonDark", "/ImageExcaliburPrimeBright", "/ImageExcaliburPrimeDark", "/ImageExcaliburProto", "/ImageExcaliburUmbraBright", "/ImageExcaliburUmbraDark", "/ImageExcaliburUmbraAltTwoBright", "/ImageExcaliburUmbraAltTwoDark", "/ImageExcaliburDeluxe", "/ImageGrineerChampionHealer", "/ImageGrineerChampionCharger", "/ImageGrineerChampionTank", "/ImageGrineerChampionSniper", "/ImageGrineerChampionGrunt", "/ImageGrineerChampionEngineer", "/ImageGrineerChampionHellion", "/ImageGrineerChampionBeastMaster", "/AvatarImageExtraCredits", "/AvatarImageFacelessBeanie", "/AvatarImageFashionFrameIsEndgame", "/AvatarImageFated2Perish", "/AvatarImageFatefulYT", "/AvatarImageFattShane", "/AvatarImageFeelLikeAPlayer", "/AvatarImageFerreusDemon", "/AvatarImageGlyphFestiveFloof", "/EventGlyphCaviaFibonacci", "/AvatarImageFinlaena", "/AvatarImageFladBox", "/AvatarImagePixelFlare", "/AvatarImageCreatorFlareEyes", "/AvatarImageFloofyDwagon", "/AvatarImageFluffyMiracle", "/ImageFollieBright", "/ImageFollieDark", "/ImageFollieAltBright", "/ImageFollieAltDark", "/KahlSupporterPackGlyph", "/KahlStatueGlyph", "/ImageDeadlockProtocolB", "/AvatarImageFRCommunityDiscord", "/AvatarImageFR4GTP", "/AvatarImageFrancois", "/Halloween2019FrankenCorpus", "/AvatarImageFreddyCaps", "/ImageFrostAuroraBright", "/ImageFrostAuroraDark", "/AvatarImageGlyphSnowGlobeFrost", "/ImageFrostBright", "/ImageFrostDark", "/ImageFrostDeluxe", "/AvatarImageFrostAction", "/ImageFrostPrimeBright", "/ImageFrostPrimeDark", "/AvatarImageGlyphMashedFrostPrime", "/ImageFrostSquallBright", "/ImageFrostSquallDark", "/AvatarImageFrostyNovaPrime", "/AvatarImageFrozenbawz", "/AvatarImageHarcosMagyarokWarframe", "/AvatarImageGamingBitches", "/AvatarImageGara", "/ImageGlassBright", "/ImageGlassDark", "/ImageGaraDeluxe", "/ImageGaraPrimeCommunity", "/ImageGaraPrimeBright", "/ImageGaraPrimeDark", "/ImageGlassAltHelmBright", "/ImageGlassAltHelmDark", "/ImageGarudaAltHelmBright", "/ImageGarudaAltHelmDark", "/ImageGarudaBright", "/ImageGarudaDark", "/ImageGarudaDeluxe", "/ImageGarudaPrimeBright", "/ImageGarudaPrimeDark", "/AvatarImageGastel", "/ImageGaussBright", "/ImageGaussDark", "/ImageGaussDeluxe", "/ImageGaussAltBright", "/ImageGaussAltDark", "/ImageGaussDeluxeII", "/ImageGaussPrimeBright", "/ImageGaussPrimeDark", "/ImageGaussDeluxeIISupporter", "/AvatarImageGamingCommunityExpo", "/AvatarImageGamingCommunityExpoTwentyFour", "/AvatarImage2025GCX", "/AvatarImageGermanCommunityDiscord", "/AvatarImageKubrowKawaii2", "/AvatarImageGingy", "/AvatarImageGir8Tacos", "/AvatarImageGlamShatterskull", "/AvatarImageGlitchyGirl", "/AvatarImageGoguma", "/AvatarImageGoku", "/ImageDeadlockProtocolA", "/AvatarImageGorillaWolfGaming", "/AvatarImageGlyphMemeGreedyMilk", "/ImageGrendelAltBright", "/ImageGrendelAltDark", "/ImageGrendelBright", "/ImageGrendelDark", "/ImageGrendelPrimeBright", "/ImageGrendelPrimeDark", "/ImageGrendelDeluxeIISupporter", "/ImageGrendelDeluxeII", "/AvatarImageKubrowKawaii1", "/AvatarImageGriddark", "/AvatarImageGrimlockePrime", "/AvatarImageGrindHardSquad", "/ImageGrineerBallista", "/ImageGrineerLancer", "/ImageGrineerRoller", "/GuardianCon2018Glyph", "/AvatarImageLotusGuide", "/ImageGyreAltBright", "/ImageGyreAltDark", "/ImageGyreBright", "/ImageGyreDark", "/ImageGyreInAction", "/ImageGyrePrimeBright", "/ImageGyrePrimeDark", "/ImageGyreDeluxe", "/AvatarImageCreatorH3dsh0t", "/AvatarImageHappinessDark", "/ImagePriestAlt2HelmBright", "/ImagePriestAlt2HelmDark", "/ImagePriestBright", "/ImagePriestDark", "/ImageHarrowPrimeBright", "/ImageHarrowPrimeDark", "/ImageHarrowDeluxe", "/ImagePriestAltHelmBright", "/ImagePriestAltHelmDark", "/PlagueStarGlyph", "/AvatarImageHenchAndScrapGlyph", "/ImageIronFrameAltBright", "/ImageIronFrameAltDark", "/ImageHildrynDeluxe", "/ImageIronFrameBright", "/ImageIronFrameDark", "/AvatarImageLowPolyHildryn", "/ImageHildrynPrimeBright", "/ImageHildrynPrimeDark", "/AvatarImageHjemdgGlyph", "/AvatarImageHokuProps", "/AvatarImageHomiInvocado", "/AvatarImageHotsHomStories", "/AvatarImageHunter", "/ImagePirateBright", "/ImagePirateDark", "/ImagePirateKetosBright", "/ImagePirateKetosDark", "/ImageHydroidPrimeBright", "/ImageHydroidPrimeDark", "/ImageHydroidDeluxe", "/AvatarImageHydroidFlag", "/ImagePirateTritonBright", "/ImagePirateTritonDark", "/AvatarImageHydroxate", "/AvatarImageHynkardSector", "/AvatarImageCreatorIflynn", "/AvatarImageIkedo", "/ImageSandmanAnubisBright", "/ImageSandmanAnubisDark", "/ImageSandmanCanopicBright", "/ImageSandmanCanopicDark", "/ImageSandmanBright", "/ImageSandmanDark", "/AvatarImageGlyphComicB", "/ImageInarosPrimeBright", "/ImageInarosPrimeDark", "/ImageInarosDeluxe", "/AvatarImageInexpensiveGamer", "/AvatarImageInfernoTheFirelord", "/GlyphFactionInfested", "/GlyphFactionDeimos", "/AvatarImageGlyphErisTennocon2020Monster", "/AvatarImageInfodiversao", "/AvatarImageInfraredMike", "/AvatarImageIQ", "/AvatarImageIrisillych", "/AvatarImageGlyphMuckneyD", "/AvatarImageToxickToe", "/ImageRangerBright", "/ImageRangerDark", "/AvatarImageGlyphComicD", "/ImageRangerLoxleyBright", "/ImageRangerLoxleyDark", "/ImageIvaraPrimeBright", "/ImageIvaraPrimeDark", "/ImageIvaraDeluxe", "/ImageRangerZirastraBright", "/ImageRangerZirastraDark", "/AvatarImageIvorysMoon", "/AvatarImageIwoply", "/AvatarImageJ3ubbleboy", "/AvatarImageHalloween2021Lotus", "/ImageJadeAltBright", "/ImageJadeAltDark", "/ImageJadeBright", "/ImageJadeDark", "/AvatarImageJadeInActionGlyph", "/AvatarImageCrazyBikerDude", "/AvatarImageJamieVoiceOver", "/AvatarImageJandoncom", "/AvatarImageJayNeverwhere", "/AvatarImageJessiThrower", "/AvatarImageGlyphJingleKavat", "/AvatarImageJoeyZero", "/AvatarImageGlyphJollyGrendel", "/AvatarImageJoriale", "/AvatarImageElCanalDeRow", "/AvatarImageJustHailey", "/AvatarImageJustOldPrime", "/AvatarImageJustPlayBP", "/AvatarImageK0yi", "/AvatarImageKillerBarbie", "/KahlCommunityGlyph", "/AvatarImageKalon", "/AvatarImageKalymosConeGlyph", "/AvatarImageKaoiji", "/AvatarImageKavatEnamel", "/AvatarImagePixelKaya", "/ImageGrineerKelaDeThaym", "/AvatarImageKengineer", "/AvatarImageKenshinWF", "/ImageKhoraAltHelmBright", "/ImageKhoraAltHelmDark", "/ImageKhoraBright", "/ImageKhoraDark", "/ImageKhoraPrimeBright", "/ImageKhoraPrimeDark", "/ImageKhoraDeluxe", "/ImageInarosMarsGlyph", "/AvatarImageKingGothalion", "/AvatarImageKingKongDonk", "/AvatarImageKingWolby", "/AvatarImageKirarahime", "/AvatarImageKirdy", "/AvatarImageKiwad", "/AvatarImageKoreanCommunityDiscord", "/ImageKoumeiBright", "/ImageKoumeiDark", "/KoumeiSupporterGlyph", "/ImageKoumeiAltBright", "/ImageKoumeiAltDark", "/AvatarImageKr1ptonPlayer", "/AvatarImageKrashOmnis", "/AvatarImageKretduy", "/AvatarImageKubrowEnamel", "/AvatarImageVitruvianGlyphC", "/ImageKullervoDeluxe", "/ImagePaxDuviricusBright", "/ImagePaxDuviricusDark", "/KullervoActionGlyph", "/ImagePaxDuviricusAltBright", "/ImagePaxDuviricusAltDark", "/AvatarImageStarterPackLotus", "/AvatarImageOroKittyEnamel", "/AvatarImagekyaii", "/AvatarImageKyriosYuudai", "/AvatarImageLifewater", "/AvatarImageGlyphLaborAward", "/AvatarImageLadyNovita", "/AvatarImageLadyTheLaddy", "/AvatarImageLaurieeeLG", "/ImageLavosAltBright", "/ImageLavosAltDark", "/ImageLavosBright", "/ImageLavosDark", "/AvatarImageLavosAction", "/ImageLavosDeluxe", "/ImageLavosPrimeBright", "/ImageLavosPrimeDark", "/AvatarImageLeDouble", "/AvatarImageLeamxp", "/AvatarImageLegendaryArkonisAelir", "/AvatarImageLegendaryBlackdeath", "/AvatarImageGlyphLegendaryCelestics", "/AvatarImageLegendaryElof", "/AvatarImageGlyphKiradien", "/AvatarImageGlyphLocoCrazy", "/AvatarImageGlyphMattaus", "/AvatarImageLegendaryOculox", "/AvatarImageLeoDoodling", "/AvatarImageLeonelGM", "/AvatarImageLeyzarViewGaming", "/AvatarImageLifeOfRio", "/AvatarImageLightmicke", "/AvatarImageLightningCosplay", "/AvatarImageLilLexi", "/ImageLimboAristeasBright", "/ImageLimboAristeasDark", "/ImageLimboBright", "/ImageLimboDark", "/ImageLimboDeluxe", "/ImageGraeaeLimboBright", "/ImageGraeaeLimboDark", "/ImageLimboPrimeBright", "/ImageLimboPrimeDark", "/AvatarImageLittleNavi", "/AvatarImageLluull", "/AvatarImageLokKingMacho", "/AvatarImageCreatorLokenPlays", "/ImageLokiEnigmaBright", "/ImageLokiEnigmaDark", "/ImageLokiEssenceBright", "/ImageLokiEssenceDark", "/AvatarImageItem8", "/ImageLokiBright", "/ImageLokiDark", "/AvatarImageLokiAction", "/ImageLokiDeluxe", "/AvatarImageLokiChibi", "/ImageLokiPrimeBright", "/ImageLokiPrimeDark", "/ImageLokiSwindleBright", "/ImageLokiSwindleDark", "/AvatarImageLordSaliak", "/AvatarImageLordschaby", "/AvatarImageGlyphMuckneyA", "/AvatarImageLotusChangeOfPlansGlyph", "/ImageLotusDeluxe", "/AvatarImageLotusKawaii", "/AvatarImageLuality", "/AvatarImageLucianPlaysAllDay", "/AvatarImageCreatorLunskee", "/AvatarImageLynxaria", "/AvatarImageMCIK", "/AvatarImageHypercaptai", "/SchoolDecalMadurai", "/ImageMagCoilBright", "/ImageMagCoilDark", "/ImageMagGaussBright", "/ImageMagGaussDark", "/AvatarImageItem5", "/ImageMagBright", "/ImageMagDark", "/AvatarImageMagAction", "/AvatarImageMagChibi", "/ImageMagDeluxe", "/ImageMagPrimeBright", "/ImageMagPrimeDark", "/AvatarImageMakarimorph", "/AvatarImageGlyphMAWEli", "/AvatarImageManInTheWallCommunity", "/AvatarImageMaomix", "/AvatarImageMarcoMeatball", "/AvatarImageGlyphComicE", "/AvatarImageMCMonkeys", "/AvatarImageMCGamerCZ", "/AvatarImageMeCore", "/AvatarImageMedusaCaptures", "/AvatarImageMemeSage", "/AvatarImageMesaEnamel", "/ImageGunslingerBright", "/ImageGunslingerDark", "/HeirloomMesaGlyph", "/MesaHighNoonGlyph", "/ImageGunslingerAltBright", "/ImageGunslingerAltDark", "/AvatarImageOkinaGlyph", "/ImageMesaCortesBright", "/ImageMesaCortesDark", "/ImageGunslingerDeluxe", "/ImageMesaPrimeBright", "/ImageMesaPrimeDark", "/ImageMesaDeluxeB", "/ImageTennogenLocoCrazy", "/AvatarImageMGLblaze", "/AvatarImageMHBlacky", "/AvatarImageSuperxinvader", "/AvatarImageTheNextLevel", "/AvatarImageTVSBOH", "/AvatarImagePixelMinerva", "/ImageMirageBright", "/ImageMirageDark", "/ImageMirageHarlequinBright", "/ImageMirageHarlequinDark", "/ImageMirageInAction", "/AvatarImageGlyphMashedMirage", "/ImageMirageDeluxe", "/ImageMiragePrimeBright", "/ImageMiragePrimeDark", "/ImageTravelinMirageBright", "/ImageTravelinMirageDark", "/AvatarImageMischka", "/AvatarImageMissFwuffy", "/AvatarImageTennoForever", "/AvatarImageMjikThize", "/AvatarImageMK3Gaming", "/ImageCorpusMoa", "/AvatarImageCreatorMogamu", "/AvatarImageMooha", "/ImageTennogenEpsilon", "/AvatarImageGlyphMuckneyI", "/AvatarImageChillingGlyphFour", "/AvatarImageMozetas", "/AvatarImageMrMorgenstern", "/AvatarImageMrRoadBlock", "/AvatarImageMrSteelWar", "/AvatarImageMrWarframeGuy", "/AvatarImageHalloween2021Loid", "/AvatarImageMuSingTian", "/AvatarImageMylah", "/AvatarImageGlyphMuckneyG", "/AvatarImageCreatorN00blShowtek", "/SchoolDecalNaramon", "/NarmerEyeGlyph", "/AvatarImageGlyphStarterPackA", "/AvatarImageNeavo", "/TwitchNecraloidGlyph", "/ImageCorpusNefAnyo", "/AvatarImageGlyphMashedNefAnyo", "/AvatarImageNekrokrim", "/AvatarImageNekrosCalaca", "/ImageNekrosBright", "/ImageNekrosDark", "/AvatarImageNekrosAction", "/ImageNekrosDeluxe", "/ImageNekrosPrimeBright", "/ImageNekrosPrimeDark", "/ImageNekrosAraknidBright", "/ImageNekrosAraknidDark", "/ImageNekrosShroudBright", "/ImageNekrosShroudDark", "/AvatarImageNelosart", "/AvatarImageNeoNess", "/ImageSyndicateNL", "/ImageNezhaAltBright", "/ImageNezhaAltDark", "/ImageNezhaDeluxe", "/ImageNezhaBright", "/ImageNezhaDark", "/ImageNezhaAlt2Bright", "/ImageNezhaAlt2Dark", "/ImageNezhaPrimeBright", "/ImageNezhaPrimeDark", "/ImageNidusBright", "/ImageNidusDark", "/AvatarImageGlyphComicA", "/ImageNidusDeluxe", "/ImageNidusDeluxeMutated", "/ImageNidusPrimeBright", "/ImageNidusPrimeDark", "/ImageNidusPrionBright", "/ImageNidusPrionDark", "/AvatarImageVitruvianGlyphD", "/ImageNokkoBright", "/ImageNokkoDark", "/ImageNokkoAltBright", "/ImageNokkoAltDark", "/AvatarImageNononom", "/AvatarImageNoSympathyy", "/ImageNovaDeluxe", "/ImageNovaDeluxeII", "/ImageNovaAltBright", "/ImageNovaAltDark", "/ImageNovaBright", "/ImageNovaDark", "/AvatarImageNovaAction", "/ImageNovaPrimeBright", "/ImageNovaPrimeDark", "/ImageNovaQuantumBright", "/ImageNovaQuantumDark", "/ImageNovaSlipstreamBright", "/ImageNovaSlipstreamDark", "/AvatarImagenponesixtyone", "/AvatarImageNRDabears", "/Image2019Twitter", "/ImageNyxBright", "/ImageNyxDark", "/AvatarImageNyxAction", "/ImageNyxMenticideBright", "/ImageNyxMenticideDark", "/ImageNyxNemesis", "/ImageNyxDeluxe", "/ImageNyxPrimeBright", "/ImageNyxPrimeDark", "/AvatarImageGlyphMashedNyxPrime", "/ImageNyxVespaBright", "/ImageNyxVespaDark", "/AvatarImageNyxxtv", "/ImageOberonDeluxe", "/ImageOberonBright", "/ImageOberonDark", "/ImageOberonMarkhorBright", "/ImageOberonMarkhorDark", "/AvatarImageGlyphMashedOberon", "/ImageOberonAltBright", "/ImageOberonAltDark", "/ImageOberonPrimeBright", "/ImageOberonPrimeDark", "/ImageOctaviaCadenzaBright", "/ImageOctaviaCadenzaDark", "/ImageOctaviaBright", "/ImageOctaviaDark", "/AvatarImageGlyphComicC", "/ImageOctaviaDeluxe", "/ImageOctaviaPrimeBright", "/ImageOctaviaPrimeDark", "/AvatarImageOddieowl", "/AvatarImageOldGamer", "/AvatarImageOldDirtyDaz", "/AvatarImageOmniVoice", "/AvatarImageOOSIJ", "/ImageOraxiaAltBright", "/ImageOraxiaAltDark", "/ImageOraxiaBright", "/ImageOraxiaDark", "/AvatarImageGlyphMuckneyC", "/AvatarImageOriginalGamers", "/AvatarImageCreatorOriginalWickedfun", "/AvatarImageOrpheusDeluxe", "/ImageCorpusOsprey", "/AvatarImageOttofyre", "/AvatarImageOzku", "/AvatarImagePammyJammy", "/AvatarImagePandaahhhhh", "/AvatarImagePapaTLion", "/AvatarImagePartyCDGlyph", "/AvatarImageChillingGlyphTwo", "/ImageSyndicatePS", "/AvatarImagePhongFu", "/AvatarImageGlyphMemeShorts", "/AvatarImagePixelReboot", "/AvatarImagePlagueDirector", "/AvatarImagePlexiCosplay", "/AvatarImagePokketNinja", "/AvatarImagePorongo", "/AvatarImagePorphi", "/AvatarImagePostiTV", "/AvatarImageGlyphMemePotato", "/AvatarImagePrettyPoison", "/AvatarImagePrimedSoonGlyph", "/AvatarImagePrimedAverage", "/AvatarImageGlyphMemeProdman", "/AvatarImageProfessorBroman", "/ImageProteaDeluxe", "/ImageProteaBright", "/ImageProteaDark", "/ImageProteaAltTwoBright", "/ImageProteaAltTwoDark", "/ImageProteaPrimeBright", "/ImageProteaPrimeDark", "/ImageProteaAltBright", "/ImageProteaAltDark", "/AvatarImageHalloween2021Pumpkin", "/AvatarImagePunchL1ne", "/AvatarImagePurkinje", "/AvatarImagePurpleFlurp", "/AvatarImagePyrah", "/AvatarImagePyrrhicSerenity", "/ImageQorvexBright", "/ImageQorvexDark", "/ImageQorvexAltBright", "/ImageQorvexAltDark", "/AvatarImageQuadlyStop", "/AvatarImageQueenMisrule", "/AvatarImageCreatorQuiteShallow", "/AvatarImageQynchou", "/AvatarImageRagey", "/AvatarImageRagingTerror", "/AvatarImageRahetalius", "/AvatarImageRahny", "/ImageRailjackInAction", "/AvatarImageRainbowWaffles", "/AvatarImageRandomSurge", "/AvatarImageRavenZ", "/AvatarImageRawSteelClan", "/AvatarImageRebeccaWeress", "/AvatarImageReclaimJoey", "/ImageSyndicateRV", "/AvatarImageReddit", "/AvatarImageRedX", "/AvatarImageRegisteredLoserGlyph", "/AvatarImageRelentlessZen", "/AvatarImageRelli", "/AvatarImageRetroAlchemist", "/ImageRevenantBright", "/ImageRevenantDark", "/ImageRevenantDeluxe", "/ImageRevenantPrimeBright", "/ImageRevenantPrimeDark", "/ImageRevenantAltHelmBright", "/ImageRevenantAltHelmDark", "/AvatarImageRevengal", "/AvatarImageReyGanso", "/ImageRhinoDeluxeTwo", "/ImageRhinoBright", "/ImageRhinoDark", "/HeirloomRhinoGlyph", "/AvatarImageRhinoAction", "/AvatarImageRhinoChibi", "/ImageRhinoDeluxe", "/ImageRhinoPrimeBright", "/ImageRhinoPrimeDark", "/ImageRhinoThrakBright", "/ImageRhinoThrakDark", "/ImageRhinoVanguardBright", "/ImageRhinoVanguardDark", "/AvatarImageRickunPrime", "/AvatarImageRiesling", "/AvatarImageRIKENZ", "/AvatarImageRippz0r", "/AvatarImageRitens", "/AvatarImageRLCGaming", "/AvatarImageRoyGaming", "/AvatarImageRoyalPrat", "/AvatarImageRundas", "/AvatarImageRustyFin", "/AvatarImageS0lstep", "/AvatarImageSabaiGuy", "/AvatarImageSabuuchi", "/AvatarImageVitruvianGlyphE", "/AvatarImageSapmatic", "/AvatarImageSarahTsang", "/ImageGrineerSargusRuk", "/ImageSarynChloraBright", "/ImageSarynChloraDark", "/ImageSarynBright", "/ImageSarynDark", "/ImageSarynHemlockBright", "/ImageSarynHemlockDark", "/AvatarImageSarynAction", "/ImageSarynDeluxe", "/ImageSarynPrimeBright", "/ImageSarynPrimeDark", "/AvatarImageSassyLotusGlyph", "/AvatarImageSaturnSixBarDiscord", "/SavePopcornGlyph", "/AvatarImageScallion", "/AvatarImageInarosScarabs", "/ImageScarletSpearGroundI", "/ImageScarletSpearGroundII", "/ImageScarletSpearGroundIII", "/ImageScarletSpearSpaceI", "/ImageScarletSpearSpaceII", "/ImageScarletSpearSpaceIII", "/ImageScarletSpearOperationI", "/ImageScarletSpearOperationII", "/ImageScarletSpearOperationIII", "/AvatarImageScarletMoon", "/AvatarImageAlthani", "/AvatarImageSealsdie", "/AvatarImageSearyn", "/AvatarImageSecriotMcFly", "/AvatarImageSeleste", "/Halloween2019GhoulGrave", "/AvatarImageChillingGlyphThree", "/AvatarImageSerafimPT", "/AvatarImageBBSChainWarden", "/AvatarImageSerganlkari", "/ImageSevagothDeluxe", "/ImageWraithBright", "/ImageWraithDark", "/AvatarImageSevagothAction", "/ImageWraithAltBright", "/ImageWraithAltDark", "/ImageSevagothPrimeBright", "/ImageSevagothPrimeDark", "/AvatarImageShadowFoxx", "/AvatarImageChillingGlyphOne", "/AvatarImageShanksy", "/AvatarImageSharlazard", "/AvatarImageShenpai", "/AvatarImageShenzhao", "/AvatarImageSherpaRage", "/AvatarImageShinobiFufu", "/AvatarImageShulGaming", "/AvatarImageShyAnaBanana", "/AvatarImageSiejoUmbra", "/AvatarImageSilentMashiko", "/AvatarImageSillfix", "/AvatarImageWarframeFR", "/AvatarImageSilvervale", "/ImageSiriusOrionBright", "/ImageSiriusOrionDark", "/AvatarImageGlyphSkiGauss", "/AvatarImageSkillUp", "/AvatarImageSlapsticklogic", "/Halloween2019SlimeLoki", "/AvatarImageSlivarito", "/AvatarImageSlycker", "/AvatarImageSmashley", "/AvatarImageSmettbonia", "/AvatarImageSmoodie", "/AvatarImageSn0wRC", "/AvatarImageVGWFR", "/AvatarImageSnootyDeath", "/AvatarImageCreatorSnowLit", "/AvatarImageWinter2016A", "/AvatarImageWinter2016B", "/AvatarImageWinter2016C", "/AvatarImageWinter2016D", "/AvatarImageGlyphMuckneyB", "/AvatarImageKubrowKawaii3", "/AvatarImageSp00nerism", "/AvatarImageSpacebeastx", "/AvatarImageSpaceWaifu", "/AvatarImageSpandy", "/AvatarImageSpecialEffectGlyph", "/AvatarImageSpiritualJedi", "/AvatarImageGlyphMashedStalker", "/AvatarImageStallordD", "/AvatarImageStarfinderSocietyGlyph", "/ImageSyndicateSM", "/AvatarImageStormcrown", "/AvatarImageStr8opticroyal", "/AvatarImageStreamingDownUnder", "/AvatarImageStrippin", "/AvatarImageStrongArmy", "/AvatarImageStudioCyen", "/ImageStyanaxAltCBright", "/ImageStyanaxAltCDark", "/ImageStyanaxAltDBright", "/ImageStyanaxAltDDark", "/ImageStyanaxBright", "/ImageStyanaxDark", "/ImageStyanaxInAction", "/ImageStyanaxPrimeBright", "/ImageStyanaxPrimeDark", "/ImageStyanaxAltBBright", "/ImageStyanaxAltBDark", "/ImageStyanaxDeluxe", "/AvatarImageSummerYuko", "/AvatarImageSummit1G", "/AvatarImageGlyphMuckneyJ", "/AvatarImageGlyphSurpriseIvara", "/AvatarImageCreatorTacticalPotato", "/EventGlyphCaviaTagfer", "/AvatarImageCreatorTanchan", "/OldPeaceTeaserGlyph", "/AvatarImageTavierCorsair", "/AvatarImageTBGKaru", "/AvatarImageTCN", "/AvatarImageTeawrex", "/ImageTempleBright", "/ImageTempleDark", "/TempleSupporterGlyph", "/ImageTempleAltBright", "/ImageTempleAltDark", "/TennoCon2023MerchGlyph", "/AvatarImageTdefton", "/AvatarImageTennoHelp", "/AvatarImageGlyphMuckneyF", "/AvatarImageTennoTranslator", "/TennoCon2017Glyph", "/TennoCon2018Glyph", "/TennoCon2019Glyph", "/Gamification2019Glyph", "/TennoCon2019SimarisGlyph", "/TennoCon2020Glyph", "/TennoCon2021Glyph", "/TennoCon2021MerchGlyph", "/TennoCon2022Glyph", "/TennoCon2022MerchGlyph", "/TennoCon2023BestInShowAwardGlyph", "/TennoCon2023CutenessAwardGlyph", "/TennoCon2023BestPetAwardGlyph", "/TennoCon2023FunniestAwardGlyph", "/TennoCon2023BestWorkmanshipAwardGlyph", "/TennoCon2023Glyph", "/TennoCon2024CutenessAwardGlyph", "/TennoCon2024BestPetAwardGlyph", "/TennoCon2024FunniestAwardGlyph", "/TennoCon2024BestInShowAwardGlyph", "/TennoCon2024BestWorkmanshipAwardGlyph", "/TennoCon2024Glyph", "/TennoCon2025FirstPlaceAwardGlyph", "/TennoCon2025SecondPlaceAwardGlyph", "/TennoCon2025ThirdPlaceAwardGlyph", "/TennoCon2025Glyph", "/TennoCon2026FirstPlaceAwardGlyph", "/TennoCon2026SecondPlaceAwardGlyph", "/TennoCon2026ThirdPlaceAwardGlyph", "/TennoCon2026BombasticAwardGlyph", "/TennoCon2026LotusChoiceAwardGlyph", "/TennoCon2026OrokinGoldAwardGlyph", "/TennoCon2026OstronIngenuityAwardGlyph", "/TennoCon2026BestWorkmanshipAwardGlyph", "/TennoCon2026CommunityArtShowcaseGlyph", "/TennoCon2026Glyph", "/AvatarImageTennoGen", "/TennoCon2020SimarisGlyph", "/AvatarImageTennoVIP2Glyph", "/AvatarImageTennoVIP", "/AvatarImageTennoVIP2026Glyph", "/AvatarImageTennoVIPXian2026Glpyh", "/AvatarImageTeshinVed", "/ImageTennogenDynline", "/ImageCorpusJackal", "/ImageTennogenInkary", "/ImageTennogenSharksteeth", "/AvatarImageTheDorTip", "/AvatarImageTheGamio", "/AvatarImageTheLadyEgo", "/AvatarImageThePandaNEight", "/AvatarImageTheReaperHunter", "/AvatarImageThreshconeKawaii", "/AvatarImageDrakeRifle", "/AvatarImageTinBears", "/AvatarImageTioMario", "/AvatarImageTioRamon", "/ImageTitaniaAltBright", "/ImageTitaniaAltDark", "/ImageTitaniaDeluxeII", "/ImageTitaniaDeluxe", "/ImageTitaniaBright", "/ImageTitaniaDark", "/ImageTitaniaPrimeBright", "/ImageTitaniaPrimeDark", "/AvatarImageToastedTV", "/AvatarImageSzczebrzeszyniarz", "/AvatarImageTorkie", "/AvatarImageDayTotalN3wb", "/AvatarImageToYou", "/AvatarImageTrainsyTv", "/ImageTennogenFabpsi", "/AvatarImageTrashFrame", "/AvatarImageTriburos", "/Halloween2019TrickOrBalas", "/ImageTrinityAuraBright", "/ImageTrinityAuraDark", "/ImageTrinityBright", "/ImageTrinityDark", "/AvatarImageTrinityAction", "/ImageTrinityMeridianBright", "/ImageTrinityMeridianDark", "/ImageTrinityPrimeBright", "/ImageTrinityPrimeDark", "/ImageTrinityDeluxe", "/AvatarImageTrysmj", "/AvatarImageTwila", "/AvatarImageTyFighter", "/AvatarImageTygastripe", "/AvatarImageTylRegorGenesGlyph", "/AvatarImageUmbraAction", "/SchoolDecalUnairu", "/AvatarImageUncleCat", "/AvatarImageUnrealTournament", "/AvatarImageUnrealYuki", "/AvatarImageUpsideDownSmore", "/AvatarImageUreiFen", "/ImageUrielAltBright", "/ImageUrielAltDark", "/ImageUrielBright", "/ImageUrielDark", "/ImageValaCommunity", "/ImageValkyrBastetBright", "/ImageValkyrBastetDark", "/ImageValkyrDeluxeB", "/ImageValkyrDeluxe", "/ImageValkyrBright", "/ImageValkyrDark", "/HeirloomValkyrGlyph", "/AvatarImageValkyrAction", "/ImageValkyrKaraBright", "/ImageValkyrKaraDark", "/ImageValkyrPrimeBright", "/ImageValkyrPrimeDark", "/AvatarImageVamppire", "/AvatarImageVanthesque", "/AvatarImageVitruvianGlyphB", "/AvatarImageVarlinator", "/AvatarImageVashCowaii", "/AvatarImageVashka", "/ImageTrapperSoldierBright", "/ImageTrapperSoldierDark", "/ImageVaubanDeluxe", "/ImageTrapperAltBright", "/ImageTrapperAltDark", "/ImageTrapperGambitBright", "/ImageTrapperGambitDark", "/ImageTrapperBright", "/ImageTrapperDark", "/HeirloomVaubanGlyph", "/HeirloomVaubanGlyphSumo", "/AvatarImageVaubanAction", "/ImageVaubanPrimeBright", "/ImageVaubanPrimeDark", "/SchoolDecalVazarin", "/AvatarImageVecToR", "/AvatarImagePixelVelimir", "/AvatarImageGlyphDesignerVentersEmber", "/AvatarImageGlyphDesignerVentersMirage", "/AvatarImageGlyphDesignerVentersRegor", "/AvatarImageGlyphDesignerVentersHek", "/AvatarImageGlyphDesignerVentersAtlas", "/AvatarImageGlyphDesignerVentersVolt", "/AvatarImageVernoc", "/AvatarImageVeroz", "/AvatarImageLokiActionTwitch", "/AvatarImageCleoNaturin", "/AvatarImageVladislavaLynx", "/AvatarImageVnorberto", "/AvatarImageGlyphErisTennocon2020Gate", "/AvatarImageGlyphErisTennocon2020Bird", "/AvatarImageVoidFissureBR", "/AvatarImageVoli", "/AvatarImageVolkeris", "/ImageVoltDeluxeB", "/ImageVoltBright", "/ImageVoltDark", "/AvatarImageVoltAction", "/ImageVoltPrimeBright", "/ImageVoltPrimeDark", "/ImageVoltDeluxe", "/ImageVoltPulseBright", "/ImageVoltPulseDark", "/ImageVoltStormBright", "/ImageVoltStormDark", "/AvatarImageVoltTheHero", "/AvatarImageVorKawaii", "/AvatarImageVorticoseline", "/ImageVorunaAltBright", "/ImageVorunaAltDark", "/ImageVorunaBright", "/ImageVorunaDark", "/ImageVorunaDeluxe", "/ImageVorunaPrimeBright", "/ImageVorunaPrimeDark", "/AvatarImageCreatorVVhiteAngel", "/AvatarImageWalterDV", "/AvatarImageWanderbots", "/AvatarImageCommunityDiscord", "/AvatarImagePartnerUpdated", "/AvatarImageWarframeMadness", "/AvatarImageExcaliburMobile", "/AvatarImagePartner", "/AvatarImagePartnerMug", "/AvatarImageWarframeRunway", "/AvatarImageTennoChronicler", "/AvatarImageMadrinas", "/AvatarImageWarframeFanChannel", "/AvatarImageWarframeFlo", "/AvatarImageWarframeReliquary", "/AvatarImageWDTortoise", "/AvatarImageWealWest", "/Halloween2019Werefested", "/AvatarImageWhiskeyCat", "/AvatarImageWidescreenJohn", "/AvatarImageWinterB2016A", "/AvatarImageWinterB2016B", "/AvatarImageWinterB2016C", "/AvatarImageWinterB2016D", "/AvatarImageWinter2017B", "/AvatarImageWinterB2016E", "/AvatarImageWinterB2016F", "/AvatarImageWinterB2016G", "/AvatarImageWinter2017A", "/AvatarImageWinter2017C", "/AvatarImageWinter2017D", "/AvatarImageWinter2017E", "/AvatarImageWinter2017F", "/AvatarImageWinter2018A", "/AvatarImageWinter2018B", "/AvatarImageWinter2018C", "/AvatarImageWinter2018D", "/AvatarImageWinter2018E", "/ImageWispAltBright", "/ImageWispAltDark", "/ImageWispBright", "/ImageWispDark", "/ImageWispChibi", "/ImageWispPrimeBright", "/ImageWispPrimeDark", "/ImageWispDeluxe", "/AvatarImageWobbzie", "/AvatarImageWoxli", "/ImageMonkeyKingAltBright", "/ImageMonkeyKingAltDark", "/ImageMonkeyKingBright", "/ImageMonkeyKingDark", "/ImageMonkeyKingMacakBright", "/ImageMonkeyKingMacakDark", "/ImageWukongPrimeBright", "/ImageWukongPrimeDark", "/ImageWukongDeluxeB", "/ImageWukongDeluxe", "/ImageWukongDeluxeVED", "/ImageWukongDeluxeBSupporter", "/AvatarImageX3lp", "/ImageBrokenFrameBright", "/ImageBrokenFrameDark", "/ImageXakuDeluxe", "/ImageBrokenFrameAltBright", "/ImageBrokenFrameAltDark", "/ImageXakuDeluxeKintsugi", "/ImageXakuPrimeBright", "/ImageXakuPrimeDark", "/AvatarImageXandyPants", "/AvatarImageCreatorXenogelion", "/AvatarImageXiaRose", "/AvatarImagexOGxSkeezy", "/AvatarImageXxVampixx", "/AvatarImageYantzi", "/ImageYareliCommunity", "/ImageYareliBright", "/ImageYareliDark", "/AvatarImageYareliAction", "/ImageYareliDeluxe", "/ImageYareliAltBright", "/ImageYareliAltDark", "/ImageYareliPrimeBright", "/ImageYareliPrimeDark", "/AvatarImageYourLuckyClover", "/AvatarImageZakguo", "/AvatarImageZanagoth", "/AvatarImageZarimanLogo", "/AvatarImageZarimanSupporterPackGlyph", "/AvatarImageZarionis", "/SchoolDecalZenurik", "/ImageZephyrCierzoBright", "/ImageZephyrCierzoDark", "/ImageZephyrBright", "/ImageZephyrDark", "/ImageZephyrDeluxe", "/ImageZephyrPrimeBright", "/ImageZephyrPrimeDark", "/ImageZephyrTenguBright", "/ImageZephyrTenguDark", "/AvatarImageZexiontat", "/AvatarImagezKoichi", "/AvatarImageZopney", "/AvatarImageZotbot", "/AvatarImageZxpfer", "/AvatarImageDesRPG", "/AvatarImageDramakins", "/AvatarImageKacchi", "/AvatarImageLovinDaTacos", "/AvatarImageCreatorWgrates", "/AvatarImageDefault", "/ImageConquera2022B", "/ImageConquera2022C", "/ImageConquera2022D", "/AvatarImageHalloween2021Grineer", "/AvatarImageDogDays2024VorunaGlyph", "/AvatarImageDogDays2024YareliGlyph", "/AvatarImageDogDays2024LavosGlyph", "/BansheeDeluxeGlyph", "/ImageBansheeDeluxeTwo", "/AvatarImageBLUTE", "/AvatarImageBugbreach", "/ImageCitrinePrimeBright", "/ImageCitrinePrimeDark", "/AvatarImageCommunityCitrine", "/AvatarImageCommunityFrost", "/AvatarImageCommunityNarin", "/AvatarImageCommunityOctavia", "/AvatarImageCommunitySevagoth", "/AvatarImageEGirlTenno", "/AvatarImageKakitaros", "/AvatarImageLuckyGoblin", "/AvatarImageMactics", "/ImageNarinAltBright", "/ImageNarinAltDark", "/ImageNarinBright", "/ImageNarinDark", "/AvatarImagePherpLancer", "/ImageQorvexDeluxe", "/AvatarImageRoboMythos", "/AvatarImageShiroKosha", "/AvatarImageTennoBen", "/AvatarImageViceroyCyndr", "/AvatarImageXiaoGuang", "/AvatarImageZliDe", "/AvatarImageAztecross", "/AvatarImageIronmouse", "/ImageBryskoBright", "/ImageBryskoDark", "/ImageBryskoAltBright", "/ImageBryskoAltDark", "/ImageKullervoPrimeBright", "/ImageKullervoPrimeDark", "/AvatarImageInktober", "/ImageKoumeiDeluxe", "/AvatarImageLegendaryGlyphElof", "/AvatarImageLegendaryGlyphJqmac", "/LNY2027RamGlyph"];
const HELMET_EXCLUDE_END				= ["/KahlHelmetWater", "/SWBaihuHelmet", "/SWRSixAshCarabidHelmet", "/NinjaHelmet", "/SWIchneumonHelmet", "/NinjaDeluxeHelmet", "/AshPrimeHelmet", "/SWRyugaHelmet", "/AshDeluxeHelmet", "/SWTsukuyomiHelmet", "/SWRFiveAtlasArhatHelmet", "/SWAtlasBotLHelmet", "/SWAtlasGraxxHelmet", "/BrawlerHelmet", "/AtlasDeluxeHelmet", "/SWMonolithHelmet", "/AtlasPrimeHelmet", "/SWRSixAtlasTelamonHelmet", "/SWBansheeBotLHelmet", "/SWDominiaHelmet", "/SWRSixBansheeEchoHelmet", "/DecreeHelmet", "/BansheePrimeHelmet", "/SWSonorityHelmet", "/BansheeDeluxeHelmet", "/BansheeVoidShellHelmet", "/SWBedouinHelmet", "/SWBaruukBotlHelmet", "/BaruukDeluxeHelmet", "/SWBaruukGraxxHelmet", "/PacifistHelmet", "/SWBaruukPeacemakerHelmet", "/BaruukPrimeHelmet", "/BaruukDeluxeIIHelmet", "/SWShiraanHelmet", "/SWBaruukZamariuHelmet", "/CYRhinoRubedoSkinHelmet", "/SentientHelmet", "/CalibanDeluxeHelmet", "/CalibanPrimeHelmet", "/SWCalibanScionHelmet", "/ChromaDeluxeHelmet", "/SWGraxxChromaHelmet", "/DragonHelmet", "/SWRThreeKaijuHelmet", "/SWMorkaiHelmet", "/ChromaPrimeHelmet", "/SWRThreeTarrasqueHelmet", "/SWThyrusHelmet", "/ChromaLNYHelmet", "/CitrineDeluxeHelmet", "/SWCitrineCelestisHelmet", "/GeodeHelmet", "/KahlHelmetTall", "/FrumentariusHelmet", "/DagathHelmet", "/SWVoiddaxHelmet", "/DagathDeluxeLNYHelmet", "/SWYhavanDagathSkinHelmet", "/PagemasterHelmet", "/PagemasterDeluxeHelmet", "/SWRSixEmberGraxxHelmet", "/EmberHeirloomHelmet", "/EmberHelmet", "/SWIgnitionHelmet", "/SWMagestyHelmet", "/EmberPrimeHelmet", "/EmberDeluxeIIHelmet", "/SWTechnopyreHelmet", "/EmberDeluxeHelmet", "/EmberVoidshellHelmet", "/EquinoxDeluxeHelmet", "/SWDivisaHelmet", "/AnimaHelmet", "/SWInsomniaHelmet", "/SWMegaeraHelmet", "/SWEquinoxOmniCombinedHelmet", "/EquinoxPrimeHelmet", "/DiscordExcaliburHelmet", "/SWRFourExcaliburApexHelmet", "/SWArturiusExcaliburHelmet", "/SWExcaliburBotLHelmet", "/SWRFourExcaliburCadutoHelmet", "/SWCorpraHelmet", "/SWExaltationHelmet", "/SWRFourExcaliburGraxxHelmet", "/SWRFourGraxxAltHelmet", "/ExcaliburHelmet", "/SWIonExcaliburHelmet", "/SWIsurusExcaliburHelmet", "/ExcaliburXBoneSkinHelmet", "/ObsidianExcaliburHelmetB", "/ExcaliburPSPlusSkinHelmet", "/SWOgrantExcaliburHelmet", "/EsteemExcaliburHelmet", "/NintendoExcaliburHelmet", "/ExcaliburPrimeHelmet", "/VTExcaliburAvalonHelmet", "/VTExcaliburHelmet", "/VTExcaliburPendragonHelmet", "/ExcaliburProtoHelmet", "/SWRoninHelmet", "/SWRThreeSentientSlayerHelmet", "/ExcaliburUmbraHelmet", "/UmbraAltHelmet", "/ExcaliburUmbraAltHelmet", "/ExcaliburHelmetSWROne", "/ExcaliburVeilBreakerHelmet", "/ExcaliburDeluxeHelmet", "/InkblotHelmet", "/SWRSixFrostEmperorHelmet", "/SWRThreeFrostGrostHelmet", "/SWRThreeFrostHailstormHelmet", "/FrostDeluxeHelmet", "/FrostHeirloomHelmet", "/FrostHelmet", "/SWHimavatHelmet", "/SWHisameHelmet", "/SWIonFrostHelmet", "/SWRFourFrostJotunHelmet", "/SWMantaZHelmet", "/NintendoFrostHelmet", "/FrostPrimeHelmet", "/SWStrigidHelmet", "/SWSummitHelmet", "/FrostVoidShellHelmet", "/SWRThreeFrostVojnikHelmet", "/SWRThreeFrostZastrugaHelmet", "/SWGaraAdoraHelmet", "/GlassHelmet", "/GlassDeluxeHelmet", "/GaraPrimeHelmet", "/SWRouenHelmet", "/SWSilicaHelmet", "/SWZamariuHelmet", "/GarudaHelmet", "/GarudaDeluxeHelmet", "/GarudaPrimeHelmet", "/SWSakhuraHelmet", "/SWSuccessorHelmet", "/SWGarudaTengushinHelmet", "/SWTiamatHelmet", "/SWGaussAgitoHelmet", "/SWGaussGraxxHelmet", "/RunnerHelmet", "/GaussDeluxeHelmet", "/GaussDeluxeIIHelmet", "/SWGaussNitrolystHelmet", "/GaussPrimeAltHelmet", "/GaussPrimeHelmet", "/SWProfitasHelmet", "/KahlHelmetStandard", "/DevourerHelmet", "/SWMolochHelmet", "/GrendelDeluxeHelmet", "/GrendelPrimeHelmet", "/GrendelDeluxeIIHelmet", "/GrendelVoidshellHelmet", "/GyreHelmet", "/SWGyreKuvealMonarchHelmet", "/GyrePrimeHelmet", "/GyreDeluxeHelmet", "/SWAlgalystHelmet", "/SWGraxxHarrowHelmet", "/PriestHelmet", "/SWHierophaHelmet", "/HarrowPrimeHelmet", "/SWProfitasHarrowHelmet", "/HarrowDeluxeHelmet", "/SWVelesHelmet", "/TeshinArmourHead", "/HoodAdultDaxA", "/ShieldDeluxeHelmet", "/IronFrameHelmet", "/HildrynPrimeHelmet", "/SWHildrynSarcostemaHelmet", "/SWHildrynSigrunHelmet", "/SWGraxxHydroidHelmet", "/PirateDefaultHelmet", "/SWKarkinosHelmet", "/SWPoseidonHelmet", "/HydroidPrimeDefaultHelmet", "/HydroidDeluxeHelmet", "/SWRorqualHelmet", "/SandmanHelmet", "/SWHorusHelmet", "/SWKephriHelmet", "/MummyAlt03Helmet", "/SWOzymandiasHelmet", "/InarosPrimeHelmet", "/InarosDeluxeHelmet", "/SWArcuataHelmet", "/SWAstreaHelmet", "/SWIvaraGraxxHelmet", "/RangerHelmet", "/SWKuvaelHelmet", "/ObsidianIvaraHelmet", "/IvaraPrimeHelmet", "/IvaraDeluxeHelmet", "/SWYoukaiHelmet", "/SWIvaraZamariuHelmet", "/ChoirHelmet", "/JadeImmortalHelmet", "/DrifterNightwave1999Helmet", "/OperatorNightwave1999Helmet", "/SWKhoraFieraHelmet", "/SWKhoraGraxxHelmet", "/KhoraHelmet", "/SWLaveauHelmet", "/SWKhoraMithraHelmet", "/SWKhoraOiranHelmet", "/KhoraPrimeHelmet", "/KhoraPrimeAltHelmet", "/KhoraDeluxeHelmet", "/KoumeiHelmet", "/KulervoDeluxeHelmet", "/SWPaxAscophiliaHelmet", "/PaxDuviricusHelmet", "/HoodAdultDaxB", "/HoodDaxB", "/AlchemistHelmet", "/AlchemistDeluxeHelmet", "/SWLavosKuvaelHelmet", "/LavosPrimeHelmet", "/SWYersinHelmet", "/SWAureolusHelmet", "/SWLimboGraxxHelmet", "/MagicianHelmet", "/LimboDeluxeHelmet", "/LimboPrimeHelmet", "/SWVasionaHelmet", "/SWVenariHelmet", "/SWVistyxioHelmet", "/LimboVoidshellHelmet", "/SWErebusHelmet", "/SWRFourLokiErsatzHelmet", "/LokiHelmet", "/SWIncubusHelmet", "/SWJotunheimHelmet", "/LokiDeluxeHelmet", "/SWKodamaHelmet", "/SWLupuHelmet", "/NintendoLokitHelmet", "/LokiPrimeHelmet", "/SWRFiveLokiRogueHelmet", "/LokiVoidShellHelmet", "/SWRThreeAlataHelmet", "/DiscordMagHelmet", "/SWAnthroMagHelmet", "/SWMagCelestisHelmet", "/SWCorpraMagHelmet", "/SWFerroHelmet", "/SWGraxxMagHelmet", "/MagHeirloomHelmet", "/MagHelmet", "/SWInductionMagHelmet", "/SWROneMagHelmet", "/NintendoMagHelmet", "/SWRThreeOrbitHelmet", "/MagDeluxeHelmet", "/MagPrimeHelmet", "/SWToroidalMagHelmet", "/MagVoidShellHelmet", "/SWRThreeDeadEyeHelmet", "/SWDevilRangerHelmet", "/SWRThreeFalconHelmet", "/SWGraxxMesaHelmet", "/MesaHeirloomHelmet", "/CowgirlHelmet", "/SWCowgirlInsomniaHelmet", "/SWKudegraHelmet", "/SWMarletHelmet", "/SWMesnificentHelmet", "/MesaDeluxeHelmet", "/MesaPrimeHelmet", "/MesaPrimeAltHelmet", "/MesaDeluxeV2Helmet", "/MesaVoidShellHelmet", "/SWRFourMirageGraxxHelmet", "/HarlequinHelmet", "/SWRFourMirageJolliHelmet", "/SWKitsuneHelmet", "/SWMirageKuvaelHelmet", "/SWMithraHelmet", "/SWMorgaineHelmet", "/MirageLunarNewYearHelmet", "/MirageDeluxeHelmet", "/MiragePrimeHelmet", "/SWRFourMirageSigynHelmet", "/MirageVoidShellHelmet", "/SWNekrosAusirylystHelmet", "/SWCharonHelmet", "/SWNekrosGraxxHelmet", "/NecroHelmet", "/SWNekrosIonHelmet", "/NekrosDeluxeHelmet", "/SWRThreeLazarusHelmet", "/NekrosPrimeHelmet", "/NekrosVoidShellHelmet", "/SWDevineHelmet", "/SWDracunHelmet", "/NezhaDeluxeHelmet", "/NezhaHelmet", "/NezhaPrimeHelmet", "/SWYakshaHelmet", "/InfestationHelmet", "/SWKuvealScoungerHelmet", "/SWNightHunterHelmet", "/NidusDeluxeHelmet", "/NidusPrimeHelmet", "/SWTechnocystHelmet", "/NidusVoidShellHelmet", "/NokkoHelmet", "/NokkoAltHelmet", "/NovaDeluxeAoandonHelmet", "/NovaDeluxeHelmet", "/NovaDeluxeIIHelmet", "/SWCorpraHelmet", "/SWRThreeCygniHelmet", "/SWRThreeDeviceHelmet", "/SWRFourNovaFusionHelmet", "/SWRThreeGnovaHelmet", "/SWGraxxNovaHelmet", "/AntiHelmet", "/SWRThreeLamiaHelmet", "/SWNovaMithraHelmet", "/SWNetraselleNovaHelmet", "/NovaPrimeHelmet", "/SWRThreeStingerHelmet", "/SWTachyonHelmet", "/SWRThreeVisageHelmet", "/NovaVoidShellHelmet", "/SWAmpulexHelmet", "/SWAscophiliaHelmet", "/SWRFourNyxAthenaHelmet", "/SWAureliaHelmet", "/SWAuresHelmet", "/SWCarnifexHelmet", "/SWRSixNyxGraxxHelmet", "/JadeHelmet", "/NyxNemesisHelmet", "/NyxDeluxeHelmet", "/NyxPrimeHelmet", "/SWSaikouHelmet", "/SWTechnopsycheHelmet", "/SWOberonBotLHelmet", "/SWRFiveOberonDestrierHelmet", "/SWFeroshHelmet", "/PaladinDeluxeHelmet", "/PaladinHelmet", "/OberonPS4Helmet", "/OberonPS4Alt2Helmet", "/PaladinPrimeHelmet", "/SWTaurusHelmet", "/SWWendigoHelmet", "/SWOberonYoukaiHelmet", "/SWDivaHelmet", "/SWGiocosoHelmet", "/BardHelmet", "/BardTwitchHelmet", "/BardTwitchAltHelmet", "/OctaviaDeluxeHelmet", "/SWMandachoralystHelmet", "/SWNetrahymnHelmet", "/OctaviaPrimeHelmet", "/SWOctaviaYoukaiHelmet", "/SWOraxiaAgamvaHelmet", "/OraxiaHelmet", "/OrionHelmet", "/ProteaDeluxeHelmet", "/OdaliskHelmet", "/SWKollapsarHelmet", "/ProteaPrimeAltHelmet", "/ProteaPrimeHelmet", "/SWTechnochronHelmet", "/ProteaVoidShellHelmet", "/ConcreteFrameHelmet", "/SWQorvexSarcophagoHelmet", "/KahlHelmetPith", "/KahlHelmetHood", "/KahlHelmetDamaged", "/KahlHelmetDamagedWithMask", "/SWAhrimanHelmet", "/SWDraugenHelmet", "/RevenantHelmet", "/SWImmortuosHelmet", "/RevenantDeluxeHelmet", "/RevenantPrimeHelmet", "/SWTenebrusHelmet", "/SWRevenantWightHelmet", "/SWRhinoBotLHelmet", "/RhinoDeluxeV2Helmet", "/SWRFourRhinoGraxxHelmet", "/RhinoHeirloomHelmet", "/RhinoHelmet", "/SWIonRhinoHelmet", "/JadeRhinoHelmet", "/SWMastodonHelmet", "/RhinoDeluxeHelmet", "/RhinoPrimeHelmet", "/RhinoRubedoSkinHelmet", "/SWScarabSectHelmet", "/SWTeutonicHelmet", "/RhinoChameleonAHelmet", "/SWWarlustHelmet", "/SWAmalgamaHelmet", "/SWBelladonnaHelmet", "/SWBotLSarynHelmet", "/SWRSixSarynGraxxHelmet", "/AspHelmet", "/SWIntegraHelmet", "/SWSarynIonHelmet", "/SWNapellusHelmet", "/SWSarynNighthunterHelmet", "/SWNitasModaHelmet", "/SarynDeluxeHelmet", "/SarynPrimeHelmet", "/WF1999SarynHelmet", "/SWVelenosaHelmet", "/SarynChameleonBHelmet", "/SarynLunarNewYearHelmet", "/SWSevagothEzrielHelmet", "/SevagothDeluxeHelmet", "/SevagothDeluxeShadowHelmet", "/WraithHelmet", "/SevagothPrimeHelmet", "/SevagothPrimeShadowHelmet", "/SWSevagothEzrielReaperHelmet", "/ReaperHelmet", "/SiriusHelmet", "/KahlHelmetCorpus", "/SWStyanaxAresHelmet", "/HopliteHelmet", "/SWStyanaxHuzarrHelmet", "/StyanaxPrimeHelmetNoCloth", "/StyanaxPrimeHelmet", "/SWRaevuzStyanaxHelmet", "/StyanaxDeluxeHelmet", "/StyanaxVoidshellHelmet", "/TempleHelmet", "/TitaniaDeluxeIIHelmet", "/TitaniaDeluxeHelmet", "/FairyHelmet", "/SWLympharisHelmet", "/SWPixialystHelmet", "/TitaniaPrimeHelmet", "/SWUnseelieHelmet", "/SWVirajiHelmet", "/SWAncyraHelmet", "/SWTrinityBotLHelmet", "/TrinityHelmet", "/SWKnightessHelmet", "/SWRFiveTrinityMessiahHelmet", "/SWNightingaleHelmet", "/TrinityPrimeHelmet", "/TrinityDeluxeHelmet", "/KahlHelmetMushroom", "/DemonFrameHelmet", "/ValkyrDeluxeHelmet", "/SWRFiveValkyrCheetahHelmet", "/SWDelusionHelmet", "/BerserkerDeluxeHelmet", "/SWRFourValkyrGraxxHelmet", "/ValkyrHeirloomHelmet", "/BerserkerHelmet", "/SWIonHelmet", "/JadeValkyrHelmet", "/SWLeonessaHelmet", "/SWMithraValkyrHelmet", "/ValkyrPrimeHelmet", "/SWBonaparteHelmet", "/SWRFourVaubanChapelonHelmet", "/VaubanDeluxeHelmet", "/SWGraxxVaubanHelmet", "/VaubanHeirloomHelmet", "/TrapperDefaultHelmet", "/VaubanVoidSkinHelmet", "/VaubanPrimeHelmet", "/SWSuppressorHelmet", "/DiscordVoltHelmet", "/SWROneVoltHelmet", "/SWArresterVoltHelmet", "/SWCapacitorHelmet", "/VoltDeluxeBHelmet", "/SWFulgursorHelmet", "/SWRFourVoltGraxxHelmet", "/VoltHelmet", "/NintendoVoltHelmet", "/VoltPrimeHelmet", "/VoltDeluxeHelmet", "/VoltDeluxeRaijinHelmet", "/SWRelayVoltHelmet", "/SWTechnoshockHelmet", "/SWThalesVoltHelmet", "/VoltChameleonAHelmet", "/SWZenerHelmet", "/VorunaDemionnaHelmet", "/WerewolfHelmet", "/SWVorunaKuvaelDrahkaanisHelmet", "/VorunaDeluxeHelmet", "/VorunaPrimeHelmet", "/VorunaVoidShellHelmet", "/SWCelestisWispHelmet", "/SWCovenWispHelmet", "/SWDamasHelmet", "/SWDelusionHelmet", "/SWWispGraxxHelmet", "/WispHelmet", "/WispPrimeHelmet", "/SWRaevuzHelmet", "/WispDeluxeHelmet", "/SWSycoraxWispHelmet", "/SWZamariuWispHelmet", "/SWAumanHelmet", "/MonkeyKingHelmet", "/SWWukongMithraHelmet", "/SWPiercingEyeHelmet", "/WukongPrimeHelmet", "/WukongDeluxeBHelmet", "/WukongDeluxeHelmet", "/MonkeyKingChamelionHelmet", "/SWRFiveWukongXingzheHelmet", "/SWXakuDeatheaHelmet", "/BrokenFrameHelmet", "/XakuDeluxeHelmet", "/XakuPrimeHelmet", "/XakuCosmosHelmet", "/XakuCosmosAltHelmet", "/KahlHelmetKavaLich3A", "/SWBatomorphaHelmet", "/YareliHelmet", "/YareliDeluxeHelmet", "/YareliPrimeHelmet", "/SWZephyrBotLHelmet", "/SWZephyrGraxxHelmet", "/SWRThreeHagoromoHelmet", "/ZephyrDeluxeHelmet", "/TenguHelmet", "/SWRFourZephyrMigisiHelmet", "/SWRThreeMonsoonHelmet", "/ZephyrPrimeHelmet", "/SWRThreeSkeironHelmet", "/SWStrafeHelmet", "/HarrowGeminiHelmetForHat", "/BansheeDeluxeBHelmet", "/SWCitrineHeliotropiaHelmet", "/CitrinePrimeHelmet", "/CitrinePrimeSkin", "/EvilBaroNecramechHelmet", "/SWCovenJadeHelmet", "/DuelistAltHelmet", "/DuelistHelmet", "/QorvexDeluxeHelmet", "/ZephyrQTCCHelmet", "/ExcaliburTwitchSkin", "/LotusHelmet"];
const HELMET_IS_OLD_ARCANE_END	= ["/NinjaHelmetAlt", "/NinjaHelmetAltB", "/DecreeAltHelmet", "/DecreeAltHelmetB", "/EmberHelmetAlt", "/EmberHelmetAltB", "/ExcaliburHelmetAlt", "/ExcaliburHelmetAltB", "/FrostHelmetAlt", "/FrostHelmetAltB", "/LokiHelmetAlt", "/LokiHelmetAltB", "/MagHelmetAlt", "/MagHelmetAltB", "/AntiAltHelmet", "/JadeHelmetAlt", "/JadeHelmetAltB", "/RhinoHelmetAlt", "/RhinoHelmetAltB", "/AspAltHelmet", "/AspAltHelmetB", "/TrinityHelmetAlt", "/TrinityHelmetAltB", "/TrapperHelmetAlt", "/TrapperHelmetAltB", "/VoltHelmetAltB", "/VoltHelmetAlt"];
const KAITHE_EXCLUDE_END				= ["/ErsatzHorseHelmetA", "/ErsatzHorseHelmetC", "/ErsatzHorseHelmetD", "/LotusHelmet", "/ErsatzHorseHelmetB", "/GaussDeluxeHorseHelmet"];
const MATERIAL_EXCLUDE_END			= ["Mirage", "Circuits", "DamasSteel", "Frost", "LeatherPackMap", "Intestine", "FrogSkin", "StackedWedge", "CarPaint", "TechMetalDots", "JasperStone", "LotusJacquard", "CremaMarble", "PerformanceFabric", "Shark", "Stitched", "PorcelainCracked", "CeramicBreak", "PearlescentPlastic", "Droplets", "WoodBurned", "CloudyStone", "PlasticMembrane", "LayeredStone", "Galvanized", "DuviriPattern", "Echo", "Trypophobia", "MarbleAlloy", "ShingledMetal", "GoldfishScale", "ScalesUniform", "MetalPolish", "GrossFlesh", "CarbonFiber"];
const MOD_BEASTS_INC						= ["beast", "kavat", "kubrow", "predasite", "vulpaphyla", "helminth charger", "catbrow"];
const MOD_DO_NOT_EXCLUDE				= ["/Lotus/Upgrades/Mods/Melee/Expert/WeaponFireRateModExpert", "/Lotus/Upgrades/Mods/Melee/Expert/WeaponToxinDamageModExpert", "/Lotus/Upgrades/Mods/Melee/Expert/WeaponImpactDamageModExpert", "/Lotus/Upgrades/Mods/Pistol/Expert/WeaponFireDamageModExpert", "Shotgun/Expert/WeaponElectricityDamageModExpert", "Shotgun/Expert/WeaponFreezeDamageModExpert", "Rifle/Expert/WeaponFreezeDamageModExpert", "Mods/Shotgun/Expert/WeaponCritDamageModExpert"];
const MOD_EXCLUDE_END						= ["/TennokaiBaseMod", "/ArchwingWeaponElectricityDamageModExpert", "/ChargerFinisherMod", "/HBFireWorksMod", "/NecromechSprintEfficiencyMod", "Intermediate", "Beginner", "/WeaponAmmoMaxModExpert", "/WeaponBowConvertAmmoModExpert", "/AvatarDamageReductionInAirExpert", "/WeaponZoomFovModExpert", "/AvatarEnemyRadarModExpert", "/WeaponPistolZoomFovModExpert", "/AvatarFallingImpactModExpert", "/AvatarChanceToLootExpert", "/AvatarParryMeleeModExpert", "/AvatarSprintSpeedModExpert", "/WeaponGlaiveSpeedModExpert", "/AvatarMissionSpecificResistanceIceExpert", "/AvatarLootRadarModExpert", "/AvatarRevengeDamageMeleeExpert", "/AvatarKnockdownRecoveryModExpert", "/WeaponCritFireRateBonusModExpert", "/WeaponPowerDamageModExpert", "/WeaponMeleeFinisherDamageModExpert", "/WeaponSlashDamageModExpert", "/WeaponStunChanceModExpert", "/WeaponFireDamageModExpert", "/WeaponFreezeDamageModExpert", "/WeaponCritDamageModExpert", "/WeaponGlaivePowerthrowModExpert", "/WeaponMeleeDamageOnHeavyKillMod", "/WeaponMeleeChannelingEfficiencyModExpert", "/WeaponElectricityDamageModExpert", "/WeaponArmorPiercingDamageModExpert", "/WeaponCritChanceModExpert", "/WeaponImpactDamageModExpert", "/WeaponFireRateModExpert", "/WeaponToxinDamageModExpert", "/WeaponPunctureDepthModExpert", "/WeaponStatusChanceModExpert", "/WeaponFireIterationsModExpert", "/ProjectileExplosionChanceMod", "/BallisticaMod", "WeaponFactionDamageCorpusExpert", "/WeaponFactionDamageGrineerExpert", "/WeaponFactionDamageInfestedExpert", "/BowExplosionChanceModExpert", "/SniperReloadDamageModExpert", "/AvatarDamageResistancePoisonExpert", "/NightwaveZylokAugmentMod", "/NightwaveTigrisAugmentMod", "/NightwaveGorgonAugmentMod", "/NightwaveAkjagaraAugmentMod"];
const MOD_EXCLUDE_INC						= ["SampleAntiqueUpgrade", "/Railjack/Gunnery/Base", "/Railjack/Piloting/Base", "DamageRandomMod", "RateRandomMod"];
const MOD_IS_ATAGRAPH_END				= ["/AvatarHealthMaxMod", "/KahlAvatarHealthMaxMod", "/InfestLinkAugmentCard", "/WarframeUmbraModA", "/Melee/WeaponFireRateMod", "/WeaponCritFireRateBonusMod", "/WeaponFireRateModExpert", "/Melee/WeaponCritDamageMod", "/Pistol/WeaponCritDamageMod", "/CritDamageChargeSpeedMod", "/PrimedWeaponCritDamageMod", "/Rifle/WeaponDamageAmountMod", "/WeaponDamageAmountInvisibleMod", "/SerratedRushMod", "/ShrineMaidenGunbrellaAugment", "/Pistol/WeaponFireIterationsMod", "/Shotgun/WeaponFireIterationsSPMod", "/Rifle/WeaponFireDamageMod", "/Shotgun/WeaponFireIterationsMod", "/MultishotDodgeMod", "/Pistol/WeaponFireIterationsSPMod", "/SentinelLootRadarEnemyRadarMod", "/SentinelLootRadarEnemyRadarExpertMod", "/GarudaBloodAugmentCard", "/GarudaShieldAugmentCard", "/GlaiveAugmentCard", "/SmokeScreenAugmentCard", "/AvatarAbilityEfficiencyMod", "/SilenceAugmentCard", "/PacifistFistAugmentCard"];
const MOD_IS_AUGMENT_END				= ["AugmentCard", "DisablePassiveMod", "AugmentTwoCard", "Augment1Card"];
const MOD_IS_MELLE_END					= ["KubrowCritMod", "KubrowFireEventMeleeMod", "KubrowIceEventMeleeMod", "CompanionHunterSynergyMod", "KubrowMagneticEventMeleeMod", "KubrowMeleeDamageMod", "KubrowRadiationEventMeleeMod", "KubrowElectEventMeleeMod", "HelminthStrainFeverMod", "KubrowPoisonEventMeleeMod", "KubrowTauMod", "BeastProtectorStance", "BeastPersistentStance", "BeastSpreadAttacksStance", "BeastPacifistStance", "BeastNeutralStance", "BeastVIPStance"];
const MOD_IS_SECONDARY_INC			= ["zylok", "akjagara", "kunai", "detron", "embolist"];
const MOD_PVEVP_END							= ["FasterMovementWhileAimingRifleMod", "RubicoLowZoom", "HigherAirAimFoVPistolMod", "HigherAirAimFoVShotgunMod", "SupraHigherAccuracyAiming", "MoreAccuracyLessRecoilSlidingShotgunMod", "TetraFasterProjAiming", "MoreAccuracyLessRecoilSlidingMod", "WeaponPistolZoomFovModExpert", "GunFuPvPAugmentCard", "HigherAirAimFoVRifleMod", "HolsterSpeedBonusMod", "FasterMovementWhileAimingShotgunlMod", "FasterMovementWhileAimingPistolMod", "MoreAccuracyLessRecoilSlidingPistolMod", "/PassiveReloadMod", "ColourPickerTwitchItemA", "MarelokMultishot", "ViperUnlimitedAmmo", "WeaponZoomFovMod", "WeaponPistolZoomFovMod", "DecoyPvPAugmentCard", "RangerQuiverPvPAugmentCard", "PrismPvPAugmentCard", "SlashDashPvPAugmentCard", "FireBlastPvPAugmentCard", "ShieldPvPAugmentCard", "SelfBulletAttractorPvPAugmentCard", "BrawlerSummonPvPAugmentCard", "GrakataUnlimitedAmmo", "MoreDamageonTripleTapRifleMod", "DaikyuMoreDamageOverDistanceMod", "DragonBreathAugmentCard", "IceSpikeAugmentCard", "IronSkinAugmentCard"];
const MOD_ROBOTS_INC						= ["robotic", "carrier", "shade", "hound", "moa", "diriga", "nautilus", "oxylus", "wyrm", "dethcube", "djinn", "helios", "taxon", "sentinel"];
const MOD_VEHICLES_INC					= ["archwing", "k-drive", "necramech", "elytron", "itzal", "odonata"];
const NECRAMECH_EXCLUDE_END			= ["/NecramechVoidRigDefaultHelmet", "/NecramechSnakeHelmet", "/VoidrigDSChromaHelmet", "/InfestedNecraMechHelmet", "/TefilahIridosHelmet", "/VoidrigDOTDHelmet", "/NecraMechCHelmetB", "/NecraMechCHelmetA", "/ThanomechVoidRigDefaultHelmet"];
const OPERAPOR_DRIFTER_BOTH_INC = ["/MakeupMasks/", "/Accessories/", "/DOTD2025OperatorMask", "/HoodDuviriOperator"];
const PET_ARMOR_EXCLUDE_END			= ["GrnAmphisKubrowArmor", "GrnAmphisKavatArmor", "KubrowArmorTrinityDeluxe", "TnTigrisKavatArmor", "TnTigrisKubrowArmor", "KubrowArmorC", "RevenantKavatArmor", "PrimeKubrowArmorA", "GrineerQueenArmor", "HelminthDeluxeArmor", "LNYKavatBoltorArmor", "Lunar2022KubrowArmor", "KubrowArmorStalker", "KubrowArmorA", "WukongPrimeKubrowArmor", "EmpyreanKavatArmor", "WispKavatArmor", "PacifistKubrowArmor", "UmbraKavatArmor", "KubrowArmorUmbra", "KubrowArmorBJade", "KubrowArmorB", "Twitch2021IfritKubrowArmor", "CatbrowArmorGaraPrime", "CatbrowArmorDuviri", "GrnQueenCatbrowArmor", "CatbrowArmorC", "CatbrowArmorB", "CatbrowArmorPrime", "Twitch2021MyrdinCatbrowArmor", "CatbrowArmorA"];
const POSTER_BARO_END						= ["ParazonPoster", "KubrowKavatLowPolyPoster", "GarvLatroxPoster", "HeartOfDeimosAlbumCoverPoster", "EraHypnosisPoster", "BoredTennoPoster"];
const POSTER_EXCLUDE_END				= ["SolarisPosterA", "SolarisPosterB", "SolarisPosterC", "SolarisPosterD", "SolarisPosterE", "SolarisPosterF", "SolarisPosterG", "ThisIsWhatYouAreAchievement", "TNWGlintTeshinDisplay", "TNWGlintUmbraDisplay", "TNWGlintOperatorDisplay", "CNY2021Poster", "CaliberChicksPoster", "EmpyreanPoster", "YareliQuestComic", "YareliAltCoverPoster", "ExplorationPoster", "VentKidPosterF", "VentKidPosterI", "VentKidPosterG", "VentKidPosterH", "VentKidPosterM", "VentKidPosterN", "VentKidPosterO", "VentKidPosterP", "VentKidPosterL", "VentKidPosterD", "VentKidPosterK", "VentKidPosterJ", "VentKidPosterE", "VentKidPosterA", "VentKidPosterC", "VentKidPosterB", "OrbiterPictureFrameD", "7thAnniversaryPoster", "8thAnniversaryPoster", "/1999OnlyneWallPoster", "/1999BoybandPoster"];
const PREX_CARD_IS_IN_CODEX_END = ["/TarotCardAsh", "/TarotCardAtlas", "/TarotCardBrysko", "/TarotCardCaliban", "/TarotCardCyte", "/TarotCardDagath", "/TarotCardDante", "/TarotCardEmber", "/TarotCardGaruda", "/TarotCardGauss", "/TarotCardGrendel", "/TarotCardGyre", "/TarotCardIvara", "/TarotCardJade", "/TarotCardLavos", "/TarotCardNezha", "/TarotCardNokko", "/TarotCardNova", "/TarotCardOraxia", "/TarotCardProtea", "/TarotCardSiriusOrion", "/TarotCardStyanax", "/TarotCardTemple", "/TarotCardTitania", "/TarotCardVauban", "/TarotCardVoruna"];
const QUEST_SIDE_INC						= ["KubrowQuestKeyChain", "SpyQuestKeyChain", "KahlQuestKeyChain", "InfestedAladVQuestKeyChain", "GetClemQuestKeyChain", "GlassQuestKeyChain"];
const QUEST_WARFRAME_INC				= ["ProteaQuestKeyChain", "WraithQuestKeyChain", "DragonQuestKeyChain", "IndexQuestKeyChain", "BardQuestKeyChain", "MummyQuestKeyChain", "MirageQuestKeyChain", "RevenantQuestKeyChain", "FairyQuestKeyChain", "YareliQuestKeyChain", "LimboQuestKeyChain", "GolemQuestKeyChainItem"];
const RAILJACK_EXCLUDE_END			= ["TierA", "TierB", "TierC"];
const RAILJACK_TIERS_END				= [...RAILJACK_EXCLUDE_END, "TierD"];
const RECLIC_EXCLUDE_END				= ["T5VoidProjectionImmortal", "T5VoidProjectionImmortalOmni", "VoidProjection"];
const SENTINEL_EXCEPTION				= ["ZanukaPetMeleeWeaponPS", "ZanukaPetMeleeWeaponIP", "ZanukaPetMeleeWeaponIS"];
const SHIP_DECO_EXCLUDE_END			= ["/AlbrechtPortrait", "/WitWSupporterPoster", "/KubrowBedA", "/KubrowBedB", "/KubrowBedC", "/KubrowBedD", "/TNWGlintUmbraDisplay", "/ContainerDecoItemAlloyDrum", "/ResourceDecoItemAlloyPlate", "/OceanADiorama", "/TennoPlanterD", "/ORKxLabProtoRoomBookK", "/ResourceDecoItemArgonCrystal", "/ContainerDecoItemArgonPegmatite", "/LisetPropShawzinPrime", "/BaruukPattern", "/BaruukPrimePattern", "/CitrineComboCrystalShipDeco", "/OSTFruitCNew", "/CommunityKullervoPrimeStyanaxPrimeDisplay", "/CommunityTauPremiumPortrait", "/LisetPropBryskoHat", "/KubrowToyA", "/KubrowToyB", "/KubrowToyC", "/KubrowToyD", "/CephalonDiorama", "/StyanaxDeluxeSpearDeco", "/ContainerDecoItemCircuitryLockbox", "/ResourceDecoItemCircuits", "/ContainerDecoItemSalvage", "/QTCC2026CatEarFrame", "/ResourceDecoItemControlModule", "/ORKxPot", "/ORKxPotLid", "/LisetPropMandolinGrineer", "/CorpusCrewmanGunPoseSet", "/CorpusCrewmanReactPoseSet", "/TennoPlanterA", "/LisetPropGradientMandolin", "/UmbraDaxPortrait", "/LisetPropMandolin", "/LisetPropDotDMandolin", "/JadeShadowsDinnerSetting", "/OrbiterPictureFrame", "/StickerPictureFrameChromatic", "/OrbiterPictureFrameE", "/OrbiterPictureFrameF", "/GlyphPictureFrame", "/OrbiterPictureFrameB", "/OrbiterPictureFrameI", "/StickerPictureFrameSparkly", "/OrbiterPictureFrameH", "/Gamification2019Display", "/OrbiterPictureFrameC", "/OrbiterPictureFrameG", "/ORKxLabNecracoil", "/DominitiusThraxThrone", "/LisetPropMuralMezzik", "/EarthADiorama", "/Albrecht2in1Display", "/CorpusIcePlanetDiorama", "/ResourceDecoItemFerrite", "/ContainerDecoItemFerriteDeposit", "/FollieBalloonShipDeco", "/SUCoolantPodA", "/ResourceDecoItemGallium", "/ContainerDecoItemGalliumDeposit", "/LisetPropOstArtisanBulbs", "/LuckyKavatGold", "/GrimoireAltar", "/LisetPropGrineerCrewship", "/GrineerGunPoseSet", "/GrineerReactPoseSet", "/LisetPropGyrePulseDecoration", "/ORKxLabProtoRoomPictureB", "/LisetPropCalibanDeluxeGhosts", "/OSTxMeatChunkA", "/OSTxMeatChunkB", "/OSTxMeatChunkC", "/OSTxMeatChunkD", "/InarosCoffin", "/LisetPropRoatheThrone", "/OroMoonIntact", "/TheNewWarKahlCommunityDisplay", "/DuviriCommunityPortrait", "/LisetPropShawzinZariman", "/LisetPropDUVxKitchenBowlA", "/FortressDiorama", "/KuvaMetaBallOrnament", "/StJudePoster", "/LisetPropShawzinDuviriErsatz", "/OrokinMoonDiorama", "/LisetPropMuralCycle", "/LisetPropMuralVonnel", "/CommunityLyonDisplay", "/InfestationShipMaggot", "/InfestationPrimeShipMaggot", "/CommunityMarieDisplay", "/SettlementDiorama", "/ShawzinPlayableBase", "/MagnoliaTree", "/ResourceDecoItemMorphics", "/ContainerDecoItemMorphicsStabilizer", "/ResourceDecoItemNanoSpore", "/ContainerDecoItemSporeCulture", "/LisetPropNarmerMandolin", "/LisetPropNecraMechDrone", "/LisetPropLotusMandolin", "/ContainerDecoItemSensorArray", "/ResourceDecoItemNeuralSensor", "/ResourceDecoItemNeurodes", "/ContainerDecoItemNeuropticMass", "/TnoLisetTextProjector", "/ORKxLabVesselEyeDeco", "/LisetPropGlassTreasureBox", "/ORKxLabProtoRoomBookF", "/LisetPropOroOperatorSwitch", "/ContainerDecoItemCellArray", "/ResourceDecoItemOrokinCell", "/ORKxNapkin", "/LisetPropOstRugBlue", "/LisetPropOstRugOrange", "/LisetPropOstRugRed", "/LisetPropOstRugGreen", "/LisetPropOstRugYellow", "/TennoPlanterF", "/EidolonADiorama", "/ContainerDecoItemPlastidCarapace", "/ResourceDecoItemPlastids", "/ResourceDecoItemPolymerBundle", "/ContainerDecoItemPolymerCase", "/LisetPropTauPortauTable", "/VanguardCommunityPortrait", "/LisetPropMuralShyur", "/LisetPropOstHaulingBalloonD", "/CommunityRoatheDisplay", "/ContainerDecoItemRoboticsLockbox", "/TennoPlanterB", "/ResourceDecoItemRubedo", "/ContainerDecoItemRubedoFormation", "/ResourceDecoItemSalvage", "/LisetTickerSign", "/ORKxLabBooksC", "/LisetPropOroSpotlight", "/LisetPropNokkoBabyDrone", "/LisetPropWolfHeadStatueADeco", "/LisetPropWolfHeadStatueBDeco", "/LisetPropWolfHeadStatueCDeco", "/LisetPropWolfHeadStatueDDeco", "/StyanaxCommunityDisplay", "/LisetPropMultiport", "/LisetPropHardDrive", "/LisetPropReactor", "/LisetPropStep", "/LisetPropHologram", "/LisetPropCooler", "/LisetPropPillar", "/LisetPropAntenna", "/TennoPlanterC", "/TennoPlanterE", "/LisetPropOstBlubberPileB", "/WarframeGunPoseSet", "/TennoVIP2025Deco", "/TennoVIP2026Deco", "/TheNewWarTeshinCommunityDisplay", "/LisetPropStyanaxSpearShieldDeco", "/Community10YearRoyalPratDisplay", "/Community10YearDasterDisplay", "/OculystStatue", "/TNWGlintTeshinDisplay", "/TNWGlintLotusDisplay", "/LisetPropTauSlotMachine", "/LisetPropMandolinSentient", "/ORKxLabBooksA", "/ORKxLabBooksB", "/LavosDeviceDeco", "/LavosPrimeDeviceDeco", "/LuckyKavat", "/LisetPropMuralFenrus", "/ValaParvosCommunityDisplay", "/VenusADiorama", "/TheNewWarVesoCommunityDisplay", "/LisetPropOldLocker", "/ORKxGoblet", "/LisetPropShawzinZarimanVoid", "/YareliEffectDeco", "/LuckyKavatWhite", "/LisetPropOstLanternGround", "/LisetPropMetalLotusSingle", "/LisetPropMetalLotus1mPatch", "/LisetPropMetalLotus2mPatch", "/YareliCommunityDisplay", "/TNWGlintOperatorDisplay", "/OSTxFishChunkB"];
const SIGIL_EXCLUDE_END					= ["BansheeDeluxeArmLeftArmor", "WukongDeluxeBSigil", "WeGameNewYearTigerSigil", "WeGameNewYearRabbitSigil", "WeGameNewYearDragonSigil", "WeGameNewYearSnakeSigil", "WeGameNewYearHorseSigil", "LavosDeluxeSigil", "GaussDeluxeIISigil", "GaussDeluxeIIDamageSigil", "ColourPickerHeirloom", "ColourPickerEmberHeirloom", "ColourPickerMesaHeirloom", "ColourPickerRhinoHeirloom", "ColourPickerValkyrHeirloom", "ColourPickerVaubanHeirloom", "PrimeAccessSigilSaryn", "PrimeAccessSigilLimbo", "PrimeAccessSigilFive", "StarterPackASigil", "StarterPackLotusSigil", "ArchwingSigil", "TwitchPrimeSigil", "BladeAndGunSigil", "SigilVideoContest", "TennoLive2015Sigil", "TennoLivePromoSigil", "WikiaSigil", "TranslatorSigil", "TennoGenSigil", "LotusGuideSigil", "PS4OneYearSigil", "PS4TwoYearSigil", "PS4ThreeYearSigil", "PS4FourYearSigil", "PS4FiveYearSigil", "PS4RenownXSigil", "ObsidianIndraSigil", "PS4CrowSigil", "XBoneOneYearSigil", "XBoneTwoYearSigil", "XBoneThreeYearSigil", "XBoneFourYearSigil", "XBoneJadeSigil", "XboneJadeTwoSigil", "Community10YearAnniversarySigil", "NewWar2021Sigil", "GeodeSigil", "Cyte09Sigil", "KoumeiSigil", "TempleSigil", "DanteSigil", "HolidaySigilSnowflake", "FireSigil", "SparkSigil", "FormaSigil", "TwoToneSigil", "InktoberSigil", "JadeSigil", "KahlSupporterPackSigil", "BossSigilNefAnyo", "NarmerEyeSigil", "MechEventSigil", "VorDuviriSigil", "NecramechSigilSnake", "SigilSnake", "YareliSigil", "CNYRoosterCYSigil", "ZarimanSupporterPackSigil", "MonquisCYSigil", "MonquisSigil", "CNYRoosterPWSigil", "ClanSigilBasic", "AllianceSigilBasic", "OpticorConclaveVariantSigil", "/BansheeDeluxeSigil", "/FortunaSigil"];
const SIGNA_EXCLUDE_END					= ["DexVinesCrown", "ChoirFrameHaloCrown", "TnTempleSignaCrown", "PrimeSevagothHaloCrown", "SWZamariuSignaCrown", "SWSignaPragmaticaCrown", "SWCenturioSignaCrown", "SWachetaSignaCrown", "/SWGothicaSignaCrown", "/DuelistCrown", "/SWVermisSignaCrown", "/SWCykronoxCrown",
	"/XmasMistletoeSignaCrown"]; // prevent spoil
const SKIN_EXCLUDE_END					= ["/TnRevenantDeluxe2HKatanaSkin", "/PrimeSetThreeC", "/PrimeSetThreeL", "/PrimeSetThreeA", "/DeluxeAcceltraSkin", "/Halloween2023DOTDAcceltraSkin", "/Lunar2020AcceltraSkin", "/AcceltraDeluxe2Skin", "/HalloweenRegorAxeShield", "/AckBruntGrineerUrbanCamo", "/ErsatzHorseTailD", "/KahlEyepatchA", "/TitaniaDeluxeIIArchwingPistolsSkin", "/DuvArmorC", "/DuvArmorL", "/DuvArmorA", "/GaussDeluxeHorseSaddle", "/GaussDeluxeHorseTail", "/ErsatzBodySkinA", "/ErsatzHorseTailDefaultA", "/GrineerForestAfuris", "/BrassAndGoldAkbolto", "/HalloweenAklato", "/KintsukuroiAklato", "/StarryAklato", "/NintendoAklatoSkin", "/AkmagnusDakila", "/AkmagnusHiveLight", "/ObsidianAkmagnus", "/TekeluAkmagnusSkin", "/TekeluAkstilettoSkin", "/HalloweenAkvasto", "/GrineerForestDualVastos", "/AkvastosVoidSkin", "/TekeluAkvastoSkin", "/ExcaliburPrimeAlabasterSkin", "/NovaDeluxeIISniperSkin", "/ValkyrDeluxeArmorC", "/ValkyrDeluxeArmorL", "/ValkyrDeluxeArmorA", "/MotorcycleGraffitiSkin", "/CrpArSniperLichSkin", "/SupportDefaultArchwingSkin", "/WF1999VoltSkin", "/WF1999VoltAuxHat", "/HalloweenAmprex", "/IvaraPrimeCArmor", "/IvaraPrimeLArmor", "/IvaraPrimeAArmor", "/HalloweenAngstrum", "/AnkyrosVoidSkin", "/WF1999MagSkin", "/TnOraxiaArmorA", "/TnOraxiaArmorC", "/TnOraxiaArmorL", "/CrpHighArmorC", "/CrpHighArmorL", "/CrpHighArmorA",  "/ArcataSkinA", "/ZephyrDeluxeShipSkin", "/SWArcosoliumSkin", "/KahlArmourAridFront", "/KahlArmourAridArms", "/KahlArmourWinterPack", "/KahlArmourWinterArmLeft", "/ExcaliburLasriaSkin", "/SWAsakageA", "/CorpusSpearGunSkin", "/NinjaAgileAnims", "/UnlockNinjaAgile", "/SWBaihuSkin", "/SWIchneumonSkin", "/AshAlternateSkin", "/NinjaDeluxeSuit", "/NinjaNobleAnims", "/UnlockNinjaNoble", "/AshPrimeSkin", "/SWRyugaSkin", "/AshDeluxeSkin", "/NinjaSkin", "/SWTsukuyomiSkin", "/SawHeavyUpperBack", "/SWAsteriaChestArmorC", "/EquinoxDeluxeSwordShieldSkin", "/PrimeSetMirageC", "/PrimeSetMirageL", "/PrimeSetMirageA", "/BrawlerAgileAnims", "/UnlockBrawlerAgile", "/SWAtlasBotLSkin", "/SWAtlasGraxxSkin", "/AtlasDeluxeSkin", "/SWMonolithSkin", "/BrawlerNobleAnims", "/UnlockBrawlerNoble", "/AtlasPrimeSkin", "/BrawlerSkin", "/ObsidianAttica", "/VenkraSniperSkin", "/FurisLArmor", "/FurisCArmor", "/PrimeAviaCArmor", "/PrimeAviaLArmor", "/PrimeAviaAArmor", "/FurisAArmor", "/SWAvyrdiShoulderArmorA", "/GrineerForestBallistica", "/OrnateBallistica", "/PaxDuviricusBodyBlades", "/DecreeAgileAnims", "/UnlockDecreeAgile", "/BansheeArmLeftArmor", "/SWBansheeBotLArmLeftArmor", "/SWBansheeBotLSkin", "/BansheeAlternateSkin", "/DecreeNobleAnims", "/UnlockDecreeNoble", "/BansheePrimeArmLeftArmor", "/BansheePrimeSkin", "/BansheeSkin", "/SWSonorityArmLeftArmor", "/SWSonoritySkin", "/BansheeDeluxeArmLeftArmor", "/BansheeDeluxeSuit", "/BansheeVoidShellArmLeftArmor", "/BansheeVoidShellSkin", "/MotorcycleMonsterSkin", "/PacifistAgileAnims", "/UnlockPacifistAgile", "/SWBedouinSkin", "/SWBaruukBotLSkin", "/BaruukDeluxeSkin", "/SWBaruukGraxxSkin", "/BaruukImmortalSkin", "/PacifistNobleAnims", "/UnlockPacifistNoble", "/SWBaruukPeacemakerSkin", "/BaruukPrimeSkin", "/BaruukDeluxeIIAux", "/BaruukDeluxeIISkin", "/SWShiraanSkin", "/PacifistSkin", "/SWBaruukZamariuSkin", "/TekeluBazaSkin", "/SwordWhipLowerBack", "/HildrynDeluxeAxeSkin", "/KintsukuroiStaff", "/StarryStaff", "/VTBoar", "/BrassAndGoldBolto", "/OctaviaDeluxeBoltor", "/HalloweenBoltor", "/GrineerForestBoltor", "/LNY2025BoltorSkin", "/ObsidianBoltor", "/ThanomechVoidRigDefaultSkin", "/OberonDeluxeParis", "/NightwatchBrakk", "/HalloweenBraton", "/GrineerForestBraton", "/KintsukuroiBraton", "/StarryBraton", "/PS4Braton", "/PS4Mk1Braton", "/BratonDazzleCamo", "/KahlArmourAridLegs", "/GyreDeluxeArmorSetCArmor", "/GyreDeluxeArmorSetKArmor", "/GyreDeluxeArmorSetSArmor", "/VeilShoulderArmorA", "/NecraMechCSkin", "/HalloweenBuzlok", "/ErsatzHorseTailA", "/MotorcycleNakedBikeSkin", "/SentientAgileAnims", "/UnlockSentientAgile", "/SentientNobleAnims", "/UnlockSentientNoble", "/CalibanDeluxeAuxFloater", "/CalibanDeluxeSkin", "/CalibanPrimeAuxFloater", "/CalibanPrimeSkin", "/SentientSkin", "/HydroidDeluxeSpearGunSkin", "/JadeCarrier", "/JadeCassowarSkin", "/AlternateArrowA", "/AshDeluxeIIBowSkin", "/Lunar2023CedoSkin", "/TnCeramicArmorC", "/Halloween2024CeramicArmorC", "/Halloween2024CeramicArmorL", "/Halloween2024CeramicArmorA", "/TnCeramicArmorL", "/TnCeramicArmorA", "/CeramicTonfaSkin", "/Lunar2023CernosSkin", "/CestraDazzleCamo", "/InfChargerLisetSkin", "/ValkyrPrimeDangles", "/ChromaAgileAnims", "/UnlockChromaAgile", "/SWRFiveChromaDrevniSkin", "/ChromaDeluxeSkin", "/ChromaDeluxeWings", "/SWGraxxChromaSkin", "/ChromaAlternateSkin", "/SWMorkaiSkin", "/ChromaNobleAnims", "/UnlockChromaNoble", "/ChromaPrimeSkin", "/ChromaSkin", "/SWThyrusSkin", "/SWRSixChromaVojnikSkin", "/ChromaLNYSkin", "/ChromaLNYWings", "/JadeInfestedWings", "/TitaniaPrimeArchwingSkin", "/HoverboardStickerH", "/SevagothDlxWeaponSkin", "/BillowingArmorC", "/BillowingArmorL", "/BillowingArmorA", "/GeodeAgileAnims", "/UnlockGeodeAgile", "/CitrineDeluxeSkin", "/SWCitrineCelestisSkin", "/GeodeNobleAnims", "/UnlockGeodeNoble", "/GeodeSkin", "/Lunar2022HeavyBladeSkin", "/Lunar2022IgnisSkin", "/Lunar2022Zarr", "/ClawsHips", "/ObsidianColtekMask", "/SWCorachrixPauldrons", "/ObsidianCorinth", "/NintendoTnHeavyShotgunSkin", "/XakuBrokenNever", "/Halloween2023DOTDCorvasSkin", "/Halloween2023DOTDCycron", "/FrumentariusAgileAnims", "/UnlockFrumentariusAgile", "/FrumentariusNobleAnims", "/UnlockFrumentariusNoble", "/FrumentariusSkin", "/ProteaDeluxeSkinTonkor", "/SetThreeChestArmor", "/SetThreeArmArmor", "/SetThreeLegArmor", "/DagathAgileAnims", "/UnlockDagathAgile", "/DagathArmArmor", "/DagathImmortalArmArmor", "/DagathNobleAnims", "/UnlockDagathNoble", "/DagathSkin", "/DagathDeluxeLNYSkin", "/SWYhavanDagathAArmor", "/SWYhavanDagathSkin", "/SWCrubbakDaggerSkin", "/DaggerHipsL", "/DaggerLowerBack", "/HalloweenDaikyu", "/BrassAndGoldDaikyu", "/IvaraDeluxeBallisticaSkin", "/PagemasterAgileAnims", "/UnlockPagemasterAgile", "/PagemasterNobleAnims", "/UnlockPagemasterNoble", "/PagemasterSkin", "/DanteDeluxeArmArmor", "/PagemasterDeluxeSkin", "/HalloweenDarkDagger", "/HalloweenDarkSplitSword", "/PCGamerDarkSwordDaggerHybridSkin", "/HorseCrownEphemeraFear", "/PrimeStyanaxCArmor", "/PrimeStyanaxLArmor", "/PrimeStyanaxAArmor", "/VoidrigDOTDSkin", "/RhinoIronSkinDeluxeTwo", "/NidusDeluxeClawsSkin", "/CrpFncLArmor", "/PS4CrpFncLArmor", "/PS4CrpFncAArmor", "/CrpFncAArmor", "/TitaniaDeluxeGunbladeSkin", "/DeraDazzleCamo", "/HoverboardStickerL", "/GrineerForestDethcube", "/JadeDethcube", "/DetronDazzleCamo", "/JadeDexDakra", "/ObsidianDexDakra", "/NintendoDexDakra", "/JadeDexFuris", "/ObsidianDexFuris", "/TitaniaDeluxeArchwingPistolsSkin", "/MotorcycleColourShiftSkin", "/VoltDeluxeMaceSkin", "/SWDivaArmourC", "/TitaniaDeluxeArchwingSwordSkin", "/PrimeGaussArmourC", "/PrimeGaussArmourL", "/PrimeGaussArmourA", "/ErsatzHorseSaddleA", "/HalloweenDragonNikana", "/CYRubedoDrakgoonCamo", "/RubedoDrakgoonCamo", "/DrakgoonFlakCannonSkinPrimaryProjectileSkin", "/ValkyrDeluxeFistSkin", "/DualSwordHips", "/DualSwordStraight", "/DualSwordHighLow", "/DualCestraDazzleCamo", "/NightwatchDualCleavers", "/DualDaggerStraight", "/DualDaggerLowerBack", "/GrineerForestDualHeatSwords", "/JadeDualHeatSwords", "/JadeDualKamas", "/DualKatanaHips", "/DualSkanaInfestedSkin", "/SarynDeluxeSickle", "/FrostDeluxeDualSword", "/LNYHookSword", "/LokiDeluxeDualKamas", "/DualZorenCombustion", "/HalloweenDualZoren", "/GrineerForestDualZoren", "/DualZorenKuberus", "/PumpkinHead", "/SetTwoChestArmor", "/PrimeSetTwoChestArmor", "/PrimeSetTwoLegArmor", "/PrimeSetTwoArmArmor", "/SetTwoLegArmor", "/SetTwoArmArmor", "/EidolonLotusSkin", "/ShieldDeluxeBlastSkin", "/SWEklypsaStaffSkin", "/WF1999NyxSkin", "/DemolitionDefaultArchwingSkin", "/EmberAgileAnims", "/UnlockEmberAgile", "/SWRSixEmberGraxxSkin", "/EmberHeirloomSkin", "/SWIgnitionSkin", "/EmberAlternateSkin", "/SWMagestySkin", "/EmberNobleAnims", "/UnlockEmberNoble", "/EmberPrimeArmArmor", "/EmberPrimeSkin", "/EmberDeluxeIIChestArmor", "/EmberDeluxeIIArmArmor", "/EmberDeluxeIISkin", "/EmberSkin", "/SWTechnopyreSkin", "/EmberDeluxeSkin", "/EmberVoidshellSkin", "/InfEmbolistArmorC", "/InfEmbolistArmorL", "/InfEmbolistArmorA", "/MoaPetPersonalityC", "/MoaPetPersonalityB", "/MoaPetPersonalityA", "/MoaPetPersonalityD", "/SWEndocitosShoulderArmorA", "/HorseCrownEphemeraSnake", "/SphereSwordSkin", "/SetOneChestArmor", "/SetOneArmArmor", "/SetOneLegArmor", "/CosmosEpitaphSkin", "/AnimaAgileAnims", "/EquinoxDeluxeSkin", "/AnimaDayAgileAnims", "/UnlockAnimaDayAgile", "/AnimaDayNobleAnims", "/UnlockAnimaDayNoble", "/SWDivisaSkin", "/SWInsomniaSkin", "/SWMegaeraSkin", "/AnimaNightAgileAnims", "/UnlockAnimaAgile", "/AnimaNightNobleAnims", "/UnlockAnimaNoble", "/AnimaNobleAnims", "/EquinoxPrimeSkin", "/YinYangSkin", "/HoverboardStickerD", "/HarrowDeluxeCArmor", "/HarrowDeluxeLArmor", "/HarrowDeluxeAArmor", "/SWEucyonChestArmor", "/ExcaliburAgileAnims", "/UnlockExcaliburAgile", "/DiscordExcalibur", "/SWRFourExcaliburApexSkin", "/SWExcaliburBotLSkin", "/SWRFourExcaliburCadutoSkin", "/SWCorpraSkin", "/ExcaliburDexSkin", "/SWExaltationSkin", "/SWRFourExcaliburGraxxSkin", "/ExcaliburAlternateSkin", "/SWIonExcaliburSkin", "/ExcaliburXBoneSkin", "/ExcaliburNobleAnims", "/UnlockExcaliburNoble", "/ExcaliburPSPlusSkin", "/ObsidianExcaliburSkinB", "/EsteemExcalibur", "/NintendoExcalibur", "/ExcaliburPrimeSkin", "/VTExcaliburSkin", "/ExcaliburProtoSuit", "/SWRoninSkin", "/SWRThreeSentientSlayerSkin", "/ExcaliburSkin", "/ExcaliburUmbraAgileAnims", "/UnlockExcaliburUmbraAgile", "/ExcaliburUmbraNobleAnims", "/UnlockExcaliburUmbraNoble", "/UmbraSkin", "/SWROneExcaliburSkin", "/ExcaliburVeilBreakerSkin", "/ExcaliburDeluxeAgileAnims", "/UnlockExcaliburDeluxeAgile", "/ExcaliburDeluxeNobleAnims", "/UnlockExcaliburDeluxeNoble", "/ExcaliburDeluxeSkin", "/ErsatzHorseWingsA", "/HoverboardStickerM", "/GaussDeluxeIIArmourC", "/SWFhanEpakArmourC", "/MotorcycleRacingSkin", "/GauntletsInPlace", "/EmberDeluxeIIFlamethrowerSkin", "/WF1999TempleSkin", "/FluxRifleDazzleCamo", "/InkblotAgileAnims", "/UnlockInkblotAgile", "/InkblotNobleAnims", "/UnlockInkblotNoble", "/InkblotSkin", "/JadeFragor", "/NintendoFragor", "/TekeluFragorSkin", "/CaliberChicksIgnisSkin", "/FrostAgileAnims", "/UnlockFrostAgile", "/FrostArmArmor", "/FrostEmperorArmArmor", "/SWRSixFrostEmperorSkin", "/FrostXmasSkin", "/FrostGrostArmArmor", "/SWRThreeFrostGrostSkin", "/SWRThreeFrostHailstormSkin", "/FrostDeluxeSuit", "/FrostHeirloomArmArmor", "/FrostHeirloomSkin", "/SWHisameArmArmor", "/SWHisameSkin", "/FrostAlternateSkin", "/SWIonFrostArmArmor", "/SWIonFrostSkin", "/FrostNobleAnims", "/UnlockFrostNoble", "/NintendoFrost", "/FrostPrimeArmArmor", "/FrostPrimeSkin", "/FrostSkin", "/SWFrostStrigidArmArmor", "/SWFrostStrigidSkin", "/FrostVoidshellArmArmor", "/FrostVoidShellSkin", "/SWRThreeFrostVojnikSkin", "/FrostPrimeBodyCoat", "/FrostPrimeLegsCoat", "/GrineerForestFuris", "/DuviriSwordTowerShieldSkin", "/CYRubedoGalatineCamo", "/GalatineClaymireSkin", "/HalloweenGalatine", "/SWMagestyGalatineSkin", "/ObsidianGalatine", "/RubedoGalatineCamo", "/OrnateGalatine", "/PagemasterDeluxeWarfanSkin", "/GrnAmphisCArmor", "/GrnAmphisLArmor", "/GrnAmphisAArmor", "/Halloween2023SOULGammacorSkin", "/GlassAgileAnims", "/UnlockGlassAgile", "/GlassDeluxeSkin", "/GlassNobleAnims", "/UnlockGlassNoble", "/GaraPrimeSkin", "/GlassSkin", "/SWZamariuSkin", "/SWGarasuEyeAccessory", "/GarudaAgileAnims", "/UnlockGarudaAgile", "/GarudaDeluxeSkin", "/GarudaDeluxeClawsSkin", "/GarudaNobleAnims", "/UnlockGarudaNoble", "/GarudaPrimeSkin", "/GarudaPrimeClawsSkin", "/GarudaSkin", "/SWSuccessorSkin", "/SWSuccessorClawsSkin", "/GarudaClawsSkin", "/SWGarudaTengushinSkin", "/SWGarudaTengushinClawsSkin", "/SWTiamatSkin", "/SWTiamatClawsSkin", "/RunnerAgileAnims", "/UnlockRunnerAgile", "/SWGaussAgitoSkin", "/SWGaussGraxxSkin", "/GaussDeluxeSkin", "/GaussDeluxeIISkin", "/SWGaussNitrolystSkin", "/RunnerNobleAnims", "/UnlockRunnerNoble", "/GaussPrimeSkin", "/SWProfitasSkin", "/RunnerSkin", "/TnPersianCArmor", "/TnPersianLArmor", "/TnPersianAArmor", "/HoverboardStickerK", "/HoverboardStickerJ", "/SevagothDlxFishArmourA", "/SUVentkidsBoomerang", "/HalloweenGlaive", "/ObsidianGlaive", "/ProtoGlaive", "/TekeluGlaiveSkin", "/GlaiveInPlace", "/GlaiveUpperBack", "/SevagothDeluxeRopeAnchor", "/HalloweenGlaxion", "/XmasGlaxion", "/PrimeOctaviaArmourC", "/PrimeOctaviaArmourL", "/PrimeOctaviaArmourA", "/HalloweenGorgon", "/GorgonCamo", "/ObsidianGorgon", "/HalloweenGrakata", "/GrakataCamo", "/JadeGrakata", "/ObsidianGrattler", "/KahlArmourStandardBack", "/KahlArmourStandardFront", "/KahlArmourStandardLegs", "/KahlArmourStandardArms", "/GreatSwordHips", "/GreatSwordCrossed", "/GreatSwordUpperBack", "/HoverboardStickerPromoB", "/HalloweenTwinGremlins", "/GrnAkimboPistolsCamo", "/DevourerAgileAnims", "/UnlockDevourerAgile", "/SWMolochSkin", "/GrendelDeluxeSkin", "/DevourerNobleAnims", "/UnlockDevourerNoble", "/GrendelPrimeSkin", "/DevourerSkin", "/GrendelDeluxeIISkin", "/GrendelVoidshellSkin", "/Halloween2024GrimoireSkin", "/HalloweenGrinlok", "/HarkonarGLARifle", "/NightwatchGrinlok", "/NintendoGaundaoSkin", "/GunbladeHipsL", "/GunbladeLowerBack", "/GunbladeHipsR", "/GunbladeUpperBack", "/TekeluGunsenSkin", "/DagathDeluxeLNYHorseBodySkin", "/DagathDeluxeLNYHorseTail", "/GyreAgileAnims", "/UnlockGyreAgile", "/SWGyreKuvealMonarchSkin", "/GyreNobleAnims", "/UnlockGyreNoble", "/GyrePrimeArmArmor", "/GyrePrimeSkin", "/GyreSkin", "/GyreDeluxeSkin", "/HalberdCrossed", "/SWAxonnakHammerSkin", "/SWJatKittagOgunSkin", "/RhinoDeluxeHammer", "/HoverboardStickerPromoC", "/GrineerTurbinesChestArmor", "/GrineerTurbinesLegArmor", "/GrineerTurbinesArmArmor", "/BaruukDeluxeSparring", "/PriestAgileAnims", "/UnlockPriestAgile", "/SWAlgalystSkin", "/SWGraxxHarrowSkin", "/PriestNobleAnims", "/UnlockPriestNoble", "/HarrowPrimeSkin", "/SWProfitasHarrowSkin", "/HarrowDeluxeSuit", "/PriestSkin", "/SWVelesSkin", "/Halloween2024DOTDHateSkin", "/TitaniaDeluxeIIArchwingSwordSkin", "/TitaniaDeluxeArmorC", "/TitaniaDeluxeArmorL", "/TitaniaDeluxeArmorA", "/GrineerForestHeatDagger", "/JadeHeatDagger", "/GrineerForestHeatSword", "/JadeHeatSword", "/SWArashiGreatswordSkin", "/SWDogmaHeavyBladeSkin", "/ChromaDeluxeSword", "/SWGrimstoneCleaver", "/SWIonGreatswordSkin", "/SWKarvrGreatswordSkin", "/SWKilzorathGreatswordSkin", "/SWKuvaelXimitotixHeavyBladeSkin", "/SWMithraGreatswordSkin", "/SWMizarGreatswordSkin", "/SWObanakk", "/SWSupremaGreatswordSkin", "/SWTengokenGreatswordSkin", "/HeavyHipsL", "/HeavyLowerBack", "/HeavyHipsR", "/HeavyUpperBack", "/NyxDeluxeShotgunSkin", "/RhinoIronSkinHeirloom", "/ObsidianHek", "/SolsticeHeliocor", "/ObsidianHelios", "/ErsatzHorseTailB", "/CNY2025ScytheSkin", "/IronFrameAgileAnims", "/UnlockIronFrameAgile", "/ShieldDeluxeBodySkin", "/IronFrameNobleAnims", "/UnlockIronFrameNoble", "/HildrynPrimeChestArmor", "/HildrynPrimeSkin", "/SWHildrynSarcostemaSkin", "/SWHildrynSigrunSkin", "/IronFrameSkin", "/ErsatzBodySkinDefault", "/ErsatzHorseTailDefault", "/LokiDeluxeAArmor", "/LokiDeluxeCArmor", "/LokiDeluxeLArmor", "/HydroidAgileAnims", "/UnlockHydroidAgile", "/SWGraxxHydroidSkin", "/HydroidAlternateSkin", "/HydroidNobleAnims", "/UnlockHydroidNoble", "/SWPoseidonSkin", "/HydroidPrimeArmArmor", "/HydroidPrimeSkin", "/HydroidDeluxeSuit", "/HydroidSkin", "/IAHGamesBratonSkin", "/InfestedFinsLegArmor", "/InfestedFinsChestArmor", "/InfestedFinsArmArmor", "/VorunaDeluxeAxeSkin", "/SWImpaktorFistsSkin", "/HalloweenImperator", "/OrnateImperator", "/ChromaPrimeArmorC", "/ChromaPrimeArmorL", "/ChromaPrimeArmorA", "/SandmanAgileAnims", "/UnlockSandmanAgile", "/SWHorusSkin", "/SandmanNobleAnims", "/UnlockSandmanNoble", "/SWOzymandiasSkin", "/InarosPrimeSkin", "/InarosDeluxeSkin", "/SandmanSkin", "/SWIncognitoEyeAccessory", "/SWInflatableShoulderArmorA", "/RhinoIronSkinNoEffects", "/SWIonShoulderArmorA", "/TefilahIridosSkin", "/ItzalArmourC", "/ItzalArmourL", "/ItzalArmourA", "/JadeStealthArchwingSkin", "/StealthDefaultArchwingSkin", "/RangerAgileAnims", "/UnlockRangerAgile", "/SWArcuataSkin", "/SWAstreaSkin", "/SWIvaraGraxxSkin", "/SWKuvaelSkin", "/RangerNobleAnims", "/UnlockRangerNoble", "/ObsidianIvaraExaltedBowSkin", "/ObsidianIvaraSkin", "/IvaraPrimeSkin", "/IvaraDeluxeBowSkin", "/IvaraDeluxeSuit", "/RangerSkin", "/SWYoukaiSkin", "/SWIvaraZamariuSkin", "/ChoirAgileAnims", "/UnlockChoirAgile", "/JadeAxaArmourC", "/JadeAxaArmourL", "/JadeAxaArmourA", "/JadeSetThreeChestArmor", "/JadeSetThreeLegArmor", "/JadeSetThreeArmArmor", "/JadeImmortalSkin", "/ChoirNobleAnims", "/UnlockChoirNoble", "/ChoirSkin", "/TnTempleArmorA", "/HalloweenJatKittag", "/NightwatchJatKittag", "/JatKittagNoxiousHammerSkin", "/HarkonarGrnFlameSpear", "/SWJotunheimMusicShoulder", "/HoverboardStickerF", "/CaliberChicksBratonSkin", "/KahlBody", "/JadeKama", "/InfestedNecraMechSkin", "/WF1999NovaSkin", "/WF1999NovaAuxHat", "/SummerSolsticeKesheg", "/KhoraAgileAnims", "/UnlockKhoraAgile", "/SWKhoraGraxxSkin", "/SWKhoraMithraSkin", "/SWKhoraOiranSkin", "/KhoraNobleAnims", "/UnlockKhoraNoble", "/KhoraPrimeSkin", "/KhoraSkin", "/KhoraDeluxeAgileAnims", "/UnlockKhoraDeluxeAgile", "/KhoraDeluxeNobleAnims", "/UnlockKhoraDeluxeNoble", "/KhoraDeluxeSuit", "/BaroMoaPetSkin", "/HoverboardStickerE", "/HoverboardStickerI", "/CaliberChicksArmourA", "/SWKishikamiC", "/GrnGunStockClubSkin", "/HarkonarGrnSpark", "/MotorcycleFlamesSkin", "/KoumeiAgileAnims", "/UnlockKoumeiAgile", "/KoumeiNobleAnims", "/UnlockKoumeiNoble", "/KoumeiSkin", "/KrackenCamo", "/SWRThreeKronenAritSkin", "/HalloweenKronen", "/SWKrtrimaArmorC", "/SWKrtrimaArmorL", "/SWKrtrimaArmorA", "/KahlEyepatchB", "/PrimeGarudaCArmor", "/PrimeGarudaLArmor", "/PrimeGarudaAArmor", "/PaxDuviricusAgileAnims", "/UnlockPaxDuviricusAgile", "/KullervoDeluxeBodyBlades", "/KullervoDeluxeArmArmor", "/KulervoDeluxeSkin", "/SWPaxAscophiliaBodyBlades", "/SWPaxAscophiliaSkin", "/PaxDuviricusNobleAnims", "/UnlockPaxDuviricusNoble", "/PaxDuviricusSkin", "/HalloweenKunai", "/KintsukuroiKunai", "/StarryKunai", "/KuvaLichArmourDChest", "/GrineerQueenArmourC", "/KuvaLichArmourEChest", "/GrineerQueenArmourL", "/KuvaLichArmourAChest", "/SWKuvaPumpChestArmor", "/GrineerQueenArmourA", "/KuvaLichArmourALegs", "/KuvaLichArmourCChest", "/KuvaLichArmourCArms", "/KuvaLichArmourFChest", "/KuvaLichArmourBChest", "/KuvaLichArmourBArms", "/SWLamassuShoulderArmorA", "/LankaDazzleCamo", "/HalloweenLato", "/KintsukuroiLato", "/StarryLato", "/PS4Lato", "/NintendoSemiAutoSkin", "/HalloweenLatoVandal", "/JadeLatron", "/AlchemistAgileAnims", "/UnlockAlchemistAgile", "/AlchemistDeluxeAuxShoulder", "/AlchemistDeluxeSuit", "/SWLavosKuvaelArmArmor", "/SWLavosKuvaelSkin", "/AlchemistNobleAnims", "/UnlockAlchemistNoble", "/LavosPrimeAuxShoulder", "/LavosPrimeArmArmor", "/LavosPrimeSkin", "/LavosArmArmor", "/AlchemistSkin", "/SWLavosYersinArmArmor", "/SWYersinSkin", "/LectaDazzleCamo", "/BunnyEars", "/HoverboardStickerA", "/WF1999TrinitySkin", "/EsteemLex", "/MagicianAgileAnims", "/UnlockMagicianAgile", "/SWLimboGraxxSkin", "/LimboImmortalSkin", "/LimboDeluxeSkin", "/MagicianNobleAnims", "/UnlockMagicianNoble", "/LimboPrimeSkin", "/MagicianSkin", "/SWVasionaSkin", "/SWVistyxioSkin", "/LimboVoidshellSkin", "/LisetSkinHalloween", "/LisetSkinSWROneHellkite", "/SWHerulystLisetSkin", "/LisetSkinFlavourItemB", "/LisetSkinJade", "/LisetSkinKotora", "/LisetSkinGrineerQueens", "/LisetSkinFlavourItemC", "/LisetSkinSWRThreeMaltzurOculus", "/SWMithraLisetSkin", "/LisetSkinObsidian", "/LisetSkinKaboom", "/LisetSkinPrime", "/SWProtegeLisetSkin", "/LisetSkinSWROne", "/SWVammatarLisetSkin", "/LisetSkinFlavourItemD", "/LisetSkinFlavourItemDefault", "/LokiAgileAnims", "/UnlockLokiAgile", "/SWErebusSkin", "/LokiAlternateSkin", "/SWIncubusSkin", "/SWJotunheimSkin", "/LokiDeluxeSuit", "/SWKodamaSkin", "/LokiNobleAnims", "/UnlockLokiNoble", "/NintendoLoki", "/LokiPrimeSkin", "/LokiSkin", "/LokiVoidShellSkin", "/SWAritSkanaSkin", "/SWDeroSwordSkin", "/SWEisenSwordSkin", "/SWEzrielSwordSkin", "/FrostDeluxeSword", "/SWInsidiaSwordSkin", "/SWIonSwordSkin", "/InarosDeluxeSword", "/SWTengushenSwordSkin", "/LotusSkin", "/XakuDeluxeLotusSkin", "/NewWarLotusSkin", "/SWLumisEarAccessory", "/SWLumisLisetSkin", "/WeGameMacheteSkin", "/LNY2024DragonSigil", "/InfGrnWolfShoulderArmorA", "/HarrowGeminiSkin", "/HarrowGeminiAuxHat", "/SWKutherMachete", "/NightwatchMachete", "/SWUdjyatMachete", "/KhoraDeluxeKavatSkin", "/KhoraDeluxeVenariSkin", "/MagAgileAnims", "/UnlockMagAgile", "/SWRThreeAlataSkin", "/DiscordMag", "/SWMagCelestisSkin", "/SWCorpraMagSkin", "/SWFerroSkin", "/SWGraxxMagSkin", "/MagHeirloomSkin", "/MagAlternateSkin", "/SWROneMagSkin", "/MagNobleAnims", "/UnlockMagNoble", "/NintendoMag", "/SWRThreeDipoleSkin", "/MagDeluxeSkin", "/MagPrimeArmArmor", "/MagPrimeSkin", "/MagSkin", "/MagVoidShellSkin", "/GrineerVHC", "/GrineerVHL", "/GrineerVHA", "/SummerSolsticeMaggorC", "/SummerSolsticeMaggorL", "/SummerSolsticeMaggorA", "/MagnusDakila", "/MagnusHiveLight", "/ObsidianMagnus", "/TekeluMagnusSkin", "/LisetInsectSkinCamo", "/LisetInsectSkinHalloween", "/LisetInsectSkinExotic", "/LisetInsectSkinGrineerQueens", "/SWLilieaeSkin", "/LisetInsectSkinNautilus", "/LisetInsectSkinDefault", "/SWMantisVammatarSkin", "/GuideOfTheLotusArmArmor", "/HalloweenMarelok", "/HarkonarGLAPistol", "/NightwatchMarelok", "/UnmaskedLotusSkin", "/WF1999WispSkin", "/WF1999WispAuxHat", "/MagDeluxeTonfaSkin", "/KahlEyepatchE", "/SWMaulleusHammerSkin", "/AlternateArrowC", "/MerulinaBoard", "/MerulinaDeluxe", "/PrimeMerulinaBoard", "/CowgirlAgileAnims", "/UnlockCowgirlAgile", "/SWDevilRangerSkin", "/SWGraxxMesaSkin", "/MesaHeirloomPoncho", "/MesaHeirloomArmGunSkin", "/MesaHeirloomSkin", "/MesaImmortallSkin", "/SWCowgirlInsomniaSkin", "/SWKudegraSkin", "/SWMarletSkin", "/SWMesnificentSkin", "/CowgirlNobleAnims", "/UnlockCowgirlNoble", "/MesaDeluxeArmGunSkin", "/MesaDeluxeSkin", "/MesaPrimeSkin", "/MesaDeluxeV2ArmGunSkin", "/MesaDeluxeV2Skin", "/CowgirlSkin", "/MesaVoidShellSkin", "/WukongDeluxeWhipSkin", "/WF1999SarynSkin", "/WF1999SarynAuxHatClosed", "/WF1999SarynAuxHat", "/HarlequinAgileAnims", "/UnlockHarlequinAgile", "/SWRFourMirageGraxxSkin", "/MirageAlternateSkin", "/SWKitsuneSkin", "/SWMirageKuvaelSkin", "/SWMithraSkin", "/SWMorgaineSkin", "/HarlequinNobleAnims", "/UnlockHarlequinNoble", "/MirageLunarNewYearSkin", "/MirageDeluxeAgileAnims", "/UnlockMirageDeluxeAgile", "/MirageDeluxeNobleAnims", "/UnlockMirageDeluxeNoble", "/MirageDeluxeSkin", "/MiragePrimeSkin", "/SWRFourMirageSigynSkin", "/MirageSkin", "/MirageVoidShellSkin", "/MirageXmasSkin", "/PrimeInarosArmorC", "/PrimeInarosArmorL", "/PrimeInarosArmorA", "/ProteaDeluxeThrowingSkin", "/MotorcycleTennoSkin", "/VaubanDeluxeAxe", "/NecroDangles", "/SolarisHammerSkinA", "/HorseCrownEphemeraFlower", "/HalloweenLotusSkin", "/Halloween2014ArmArmor", "/Lunar2023NagantakaSkin", "/PrimeArmorEquinoxC", "/PrimeArmorEquinoxL", "/PrimeArmorEquinoxA", "/SentientLotusSkin", "/GrimoireSciFiSkin", "/TnLotusRapierSkin", "/NecroAgileAnims", "/UnlockNecroAgile", "/SWNekrosAusirylystSkin", "/SWNekrosGraxxSkin", "/NekrosAlternateSkin", "/NekrosDeluxeDangles", "/NekrosDeluxeSkin", "/NecroNobleAnims", "/UnlockNecroNoble", "/NekrosPrimeSkin", "/NekrosSkin", "/NekrosVoidShellSkin", "/MotorcycleLightsSkin", "/NezhaAgileAnims", "/UnlockNezhaAgile", "/SWDevineSkin", "/SWDracunSkin", "/NezhaDeluxeSkin", "/NezhaNobleAnims", "/UnlockNezhaNoble", "/NezhaPrimeSkin", "/NezhaSkin", "/SWYakshaSkin", "/TnArmorCurveC", "/TnArmorCurveL", "/TnArmorCurveA", "/KompressaDeluxeSkin", "/InfestationAgileAnims", "/UnlockInfestationAgile", "/NidusAlternateSkin", "/SWNidusKuvaelSkin", "/SWNightHunterSkin", "/InfestationNobleAnims", "/UnlockInfestationNoble", "/NidusDeluxeSkin", "/NidusPrimeSkin", "/InfestationSkin", "/SWTechnocystSkin", "/NidusVoidShellSkin", "/NoraShipDefault", "/UmbraDaxNikana", "/HalloweenNikana", "/DragonKatanaSheathLightning", "/KatanaSheathLightning", "/SWKhatuunKatanaSkin", "/SWKrtrimaKatanaSkin", "/KatanaCrossedL", "/SWMinosKatanaSkin", "/SWMithraKatanaSkin", "/ObsidianNikana", "/KatanaCrossedR", "/AshNikana", "/SWShinigamiKatanaSkin", "/KatanaHipsL", "/TekeluNikanaSkin", "/SWUndercutterKatanaSkin", "/UngulataKatana", "/PrimeLavosArmorC", "/PrimeLavosArmorL", "/PrimeLavosArmorA", "/SWNinurtaClawsSkin", "/PagemasterDeluxeGrimoireSkin", "/NokkoAgileAnims", "/UnlockNokkoAgile", "/NokkoNobleAnims", "/UnlockNokkoNoble", "/NokkoSkin", "/AntiMatterAgileAnims", "/UnlockAntiMatterAgile", "/NovaDeluxeAoandonSkin", "/NovaDeluxeSuit", "/NovaDeluxeIISuit", "/SWCorpraSkin", "/SWRThreeCygniSkin", "/SWRThreeDeviceSkin", "/SWRThreeGnovaSkin", "/SWGraxxNovaSkin", "/NovaAlternateSkin", "/SWRThreeLamiaSkin", "/SWNovaMithraSkin", "/SWNetraselleNovaSkin", "/AntiMatterNobleAnims", "/UnlockAntiMatterNoble", "/NovaPrimeSkin", "/NovaSkin", "/SWRThreeStingerSkin", "/SWRThreeVisageSkin", "/NovaVoidShellSkin", "/HalloweenNukor", "/LNY2024Nukor", "/NukorGrineerUrbanCamo", "/NunchakuHips", "/NunchakuCrossed", "/NunchakuLowerBack", "/EmberDeluxeDualPistolSkin", "/EmberDeluxePistolSkin", "/NvidiaBratonSkin", "/JadeAgileAnims", "/UnlockJadeAgile", "/SWAscophiliaSkin", "/SWRFourNyxAthenaSkin", "/SWAureliaSkin", "/SWAuresSkin", "/SWCarnifexSkin", "/SWRSixNyxGraxxSkin", "/NyxAlternateSkin", "/NyxNemesisSuit", "/JadeNobleAnims", "/UnlockJadeNoble", "/NyxDeluxeSuit", "/NyxPrimeSkin", "/SWSaikouSkin", "/NyxSkin", "/SWTechnopsycheSkin", "/PaladinAgileAnims", "/UnlockPaladinAgile", "/OberonArmArmor", "/SWOberonBotLArmArmor", "/SWOberonBotLSkin", "/PaladinDeluxeSuit", "/OberonAlternateSkin", "/PaladinNobleAnims", "/UnlockPaladinNoble", "/OberonPS4Skin", "/OberonPrimeArmArmor", "/PaladinPrimeSkin", "/PaladinSkin", "/SWOberonWendigoArmArmor", "/SWWendigoSkin", "/SWOberonYoukaiArmArmor", "/SWOberonYoukaiSkin", "/ObexDazzleCamo", "/OAArmorC", "/OAArmorL", "/OAArmorA", "/PS5ArmorC", "/PS5ArmorL", "/PS5ArmorA", "/BardAgileAnims", "/UnlockBardAgile", "/SWDivaSkin", "/BardTwitchSkin", "/OctaviaDeluxeSkin", "/SWMandachoralystSkin", "/SWNetrahymnSkin", "/BardNobleAnims", "/UnlockBardNoble", "/OctaviaPrimeSkin", "/BardSkin", "/SWOctaviaYoukaiSkin", "/ObsidianStandardArchwingSkin", "/PrimeDefaultArchwingSkin", "/StandardDefaultArchwingSkin", "/LNY2024Ogris", "/OgrisGrineerUrbanCamo", "/OgrisRocketLauncherSkinPrimaryProjectileSkin", "/PS5OkinaSkin", "/KahlEyepatchF", "/ExcaliburDeluxeNikana", "/HalloweenOpticor", "/SWMithraOpticorSkin", "/OpticorDazzleCamo", "/TnPagemasterArmorC", "/TnPagemasterArmorA", "/OraxiaAgileAnims", "/UnlockOraxiaAgile", "/OraxiaNobleAnims", "/UnlockOraxiaNoble", "/OraxiaSkin", "/OrionSkin", "/HalloweenOrthos", "/GrineerForestOrthos", "/Lunar2020OrthosSkin", "/OrthosMagestySkin", "/EsteemOrthos", "/BlackoutOrthos", "/OrnateOrthos", "/UmbraDaxGlaive", "/NewPlayerXPParisSkin", "/TnNewPlayerCArmor", "/TnNewPlayerLArmor", "/NewPlayerXPSkanaSkin", "/NewPlayerXPLatoSkin", "/NewPlayerXPBratonSkin", "/TnNewPlayerAArmor", "/NewPlayerXPBoSkin", "/NewPlayerXPKunaiSkin", "/PremiumBunnyEars", "/StalkC", "/StalkL", "/StalkA", "/RhinoIronSkinDeluxe", "/CeramicPistolSkin", "/TekeluPantheraSkin", "/XB1BallasSword", "/PS4BallasSword", "/SWIBallasSword", "/TnDeimosSupporterArmorC", "/TnDeimosSupporterArmorL", "/TnDeimosSupporterArmorA", "/LisetZarimanShipSkinD", "/LisetZarimanShipSkinA", "/LisetZarimanShipSkinC", "/LisetZarimanShipSkinB", "/LisetZarimanShipDefault", "/HalloweenParis", "/GrineerForestParis", "/KintsukuroiParis", "/StarryParis", "/SWPaxisArmourC", "/SWPaxisShoulderArmor", "/ObsidianPennant", "/PentaDazzleCamo", "/MesaDeluxeDualPistolSkin", "/MesaDeluxePistolSkin", "/KullervoDeluxeSparringSkin", "/SWPiercingEyeChestArmor", "/SWPiercingEyeShoulderArmor", "/SWAphriaPolearmSkin", "/SWDivaPolearmSkin", "/SWIonPolearmSkin", "/SWJotunheimPolearmSkin", "/SWKalynexPolearmSkin", "/SWLahnssPolearmSkin", "/SWLympharisPolearmSkin", "/SWOsirisPolearm", "/SWPhorcysPolearmSkin", "/SWSkoposPolearm", "/SWUlceratedPolearm", "/HoverboardStickerPromoA", "/CrpCircC", "/HalloweenCrpCircC", "/HalloweenCrpCircL", "/HalloweenCrpCircA", "/CrpCircL", "/CrpCircA", "/RhinoIronSkinPrime", "/WispDeluxeFulminSkin", "/OdaliskAgileAnims", "/UnlockOdaliskAgile", "/ProteaDeluxeSkin", "/SWKollapsarSkin", "/OdaliskNobleAnims", "/UnlockOdaliskNoble", "/ProteaPrimeSkin", "/OdaliskSkin", "/SWTechnochronSkin", "/ProteaVoidShellSkin", "/VoidrigDSChromaSkin", "/SentEvoArmor3C", "/SentEvoArmor3L", "/SentEvoArmor3A", "/SentEvoArmor1C", "/SentEvoArmor2C", "/SentEvoArmor2L", "/SentEvoArmor2A", "/SentEvoArmor1L", "/SentEvoArmor1A", "/ProvaDazzleCamo", "/ObsidianFaceMaskArmour", "/GrnFaceMaskArmour", "/ErsatzBodySkinC", "/ErsatzHorseTailDefaultC", "/HoverboardStickerPromoD", "/Lunar2020PyranaSkin", "/ConcreteAgileAnims", "/UnlockConcreteAgile", "/ConcreteNobleAnims", "/UnlockConcreteNoble", "/ConcreteFrameSkin", "/ObsidianQuanta", "/CrpIndexTwoCArmor", "/CrpIndexTwoLArmor", "/CrpIndexTwoAArmor", "/SummerSolsticeQuartakk", "/WF1999FrumentariusSkin", "/WF1999FrumentariusAuxHat", "/SWRaigoChestArmor", "/PrimeNezhaArmorC", "/PrimeNezhaArmorL", "/PrimeNezhaArmorA", "/MotorcycleMedicSkin", "/SWArashiRapierSkin", "/SWFeritaRapierSkin", "/SWNiDuhlRapierSkin", "/RapierHipsL", "/RapierBack", "/NovaDeluxePolearm", "/BaruukDeluxeIIMaceShield", "/RedeemerTNWNarmerSkin", "/TekeluRedeemerSkin", "/KahlArmourDamagedBack", "/KahlArmourDamagedLegs", "/KahlArmourDamagedArms", "/SpragHammerSkin", "/HarrowDeluxeSpearGun", "/GaraDeluxeSword", "/KahlEyepatchC", "/NidusDeluxeHipCloth", "/RevenantAgileAnims", "/UnlockRevenantAgile", "/SWAhrimanSkin", "/SWDraugenSkin", "/RevenantDeluxeSkin", "/RevenantNobleAnims", "/UnlockRevenantNoble", "/RevenantPrimeArmArmor", "/RevenantPrimeSkin", "/RevenantSkin", "/SWRevenantWightSkin", "/RhinoAgileAnims", "/UnlockRhinoAgile", "/SWRhinoBotLSkin", "/CYRhinoRubedoSkin", "/RhinoDeluxeV2AgileAnims", "/UnlockRhinoDeluxeV2Agile", "/RhinoDeluxeV2NobleAnims", "/UnlockRhinoDeluxeV2Noble", "/RhinoDeluxeV2Skin", "/RhinoDeluxeV2Wings", "/RhinoDexSkin", "/SWRFourRhinoGraxxSkin", "/RhinoHeirloomSkin", "/RhinoAlternateSkin", "/SWIonRhinoSkin", "/JadeRhinoSkin", "/SWMastodonSkin", "/RhinoNobleAnims", "/UnlockRhinoNoble", "/RhinoDeluxeSuit", "/RhinoPrimeSkin", "/RhinoRubedoSkin", "/SWScarabSectSkin", "/RhinoSkin", "/RhinoChameleonASkin", "/SWRFourRhinoVojnikSkin", "/KahlArmourAridBackWithACUnit", "/KahlArmourAridArmLeftWithACUnit", "/RixtyMOLAklatoSkin", "/GeminiDemonFrameSkin", "/GeminiDemonFrameAuxHat", "/SWROneSyandanaItem", "/CitrineDeluxeExaltedScytheSkin", "/MotorcycleRustSkin", "/AshGeminiSkin", "/AshGeminiAux", "/WinterSolsticeSalix", "/HalloweenSarpa", "/AspAgileAnims", "/UnlockAspAgile", "/SWAmalgamaSkin", "/SWBotLSkin", "/SWRSixSarynGraxxSkin", "/SarynAlternateSkin", "/SWIntegraSkin", "/SWSarynIonSkin", "/SWNapellusSkin", "/SWSarynNighthunterSkin", "/SWNitasModaSkin", "/AspNobleAnims", "/UnlockAspNoble", "/SarynDeluxeSuit", "/SarynPrimeSkin", "/SarynSkin", "/SWVelenosaSkin", "/SarynChameleonBSkin", "/SarynLunarNewYearSkin", "/WolfStalkerMask", "/ScarredLotusSkin", "/LisetBlueSkySkinSound", "/LisetBlueSkySkinGrineerQueens", "/LisetBlueSkySkinDeluxe", "/LisetBlueSkySkinSplash", "/LisetBlueSkyDefault", "/LisetBlueSkySkinStalker", "/ScindoCombustion", "/HalloweenScindo", "/GrineerForestScindo", "/ScindoKuberus", "/ObsidianScoliac", "/CalibanDlxScytheSkin", "/SWSeraphimChestArmor", "/MasseterDeluxeGreatswordSkin", "/ObsidianSerro", "/UnlockWraithAgile", "/WraithAgileAnims", "/SWSevagothEzrielSkin", "/SevagothDeluxeShadowClawsSkin", "/SevagothDeluxeShadowSkin", "/SevagothDeluxeArmRightArmor", "/SevagothDeluxeSkin", "/UnlockWraithNoble", "/WraithNobleAnims", "/SevagothPrimeSkin", "/SevagothPrimeShadowSkin", "/WraithSkin", "/SWSevagothEzrielReaperSkin", "/ReaperSkin", "/SevagothPrimeShadowClawsSkin", "/DOTD2025SheduSkin", "/CrpCubinatorArmorC", "/CrpCubinatorArmorL", "/CrpCubinatorArmorA", "/RailjackCArmor", "/RailjackLArmor", "/TnRailjackDataKnife", "/RailjackAArmor", "/HoverboardStickerC", "/SWSilicaiFistsSkin", "/HalloweenSilvaAndAegis", "/ObsidianSilvaAndAegis", "/HalloweenSimulor", "/CYSingleStaffSkin", "/SiriusOrionAgileAnims", "/UnlockSiriusOrionAgile", "/SiriusOrionNobleAnims", "/UnlockSiriusOrionNoble", "/SiriusSkin", "/HalloweenSkana", "/SkanaInfestedSkin", "/KintsukuroiSkana", "/StarrySkana", "/PS4Skana", "/LisetGrineerShipDefault", "/XakuBrokenAlways", "/Halloween2023DOTDSkiajatiSkin", "/HoverboardStickerO", "/NecramechSnakeSkin", "/SnipetronDazzleCamo", "/HalloweenSobek", "/SobekCamo", "/ErsatzHorseSaddleC", "/SolsticeSetThreeChestArmor", "/SolsticeSetThreeLegArmor", "/SolsticeSetThreeArmArmor", "/HalloweenSoma", "/Halloween2024DOTDSomaSkin", "/GrineerForestSoma", "/HuntsmanSoma", "/BansheeDeluxeSonicor", "/HalloweenSonicor", "/XmasSonicor", "/ObsidianSonicor", "/KahlArmourCorpusBack", "/CrpSistersC", "/CrpSistersL", "/CrpSistersA", "/PunchKickInPlace", "/SpectraDazzleCamo", "/SWSpicularisSpursArmorL", "/HalloweenSpira", "/ObsidianSpira", "/PrimeSetFourC", "/PrimeSetFourL", "/PrimeSetFourA", "/HoverboardStickerP", "/StaffLowerBack", "/StaffCrossed", "/StaffStraight", "/StahltaShockRifleSkinPrimaryProjectileSkin", "/StahltaShockRifleSkinSecondaryProjectileSkin", "/MotorcycleDefaultSkin", "/GlassDeluxeWings", "/TrinityDeluxeBo", "/HalloweenStradavar", "/TekeluStradavarSkin", "/BillowingPistolSkin", "/SummerSolsticeStubba", "/HopliteAgileAnims", "/UnlockHopliteAgile", "/SWStyanaxAresSkin", "/SWStyanaxHuzarrSkin", "/HopliteNobleAnims", "/UnlockHopliteNoble", "/StyanaxPrimeSkin", "/SWRaevuzStyanaxSkin", "/HopliteSkin", "/StyanaxDeluxeAuxChest", "/StyanaxDeluxeSkin", "/StyanaxVoidshellSkin", "/Halloween2023DOTDSuparna", "/SupraDazzleCamo", "/OberonDeluxeAckBrunt", "/SwordShieldUpward", "/SwordShieldDownward", "/SwordShieldDefault", "/SwordHipsL", "/SwordHipsR", "/SwordUpperBack", "/SWROneSybaris", "/AlternateArrowB", "/TnHvArmourC", "/TnHvArmourL", "/TnHvArmourA", "/PrimeSetOneChestArmor", "/PrimeSetOneLegArmor", "/PrimeSetOneArmArmor", "/LimboDeluxeCardSkin", "/DaxBowSkin", "/DaxArchgunSkin", "/DaxHammerSkin", "/DaxKatanaSkin", "/DaxLeverRifleSkin", "/DaxMageStaffSkin", "/DaxKunaiSkin", "/KahlEyepatchD", "/AtlasDeluxeSparring", "/TempleAgileAnims", "/UnlockTempleAgile", "/TempleNobleAnims", "/UnlockTempleNoble", "/TempleSkin", "/NezhaDeluxeDaggerSkin", "/NezhaDeluxeDualDaggerSkin", "/StyanaxDeluxeSpearSkin", "/StalkerShipDeluxeSkin", "/TetraDazzleCamo", "/NekrosDeluxeScytheSkin", "/Stache05", "/Stache06", "/Stache", "/Stache08", "/Stache10", "/Stache03", "/Stache09", "/Stache07", "/Stache02", "/Stache04", "/AlternoxDeluxeSkin", "/WukongDeluxeBKatanaSkin", "/WukongDeluxeBDualKatanaSkin", "/PS5TiberonSkin", "/EsteemTigris", "/TigrisVoidSkin", "/OrnateTigris", "/BrassAndGoldTipedo", "/FairyAgileAnims", "/UnlockFairyAgile", "/TitaniaDeluxeIISkin", "/TitaniaDeluxeSkin", "/SWLympharisSkin", "/TitaniaDeluxeIIAuxWings", "/FairyNobleAnims", "/UnlockFairyNoble", "/SWPixialystSkin", "/TitaniaPrimeSkin", "/FairySkin", "/SolsticeFairySkin", "/SWUnseelieSkin", "/SWBaGethTonfaSkin", "/SWHadesTonfaSkin", "/TonfaHips", "/TonfaCrossed", "/TonfaUpperBack", "/SWYamexTonfaSkin", "/HalloweenTonkor", "/JadeTonkor", "/NightwatchTonkor", "/GrendelDeluxeIIArmourC", "/TrinityAgileAnims", "/UnlockTrinityAgile", "/SWTrinityBotLSkin", "/TrinityAlternateSkin", "/SWKnightessSkin", "/SWNightingaleSkin", "/TrinityNobleAnims", "/UnlockTrinityNoble", "/TrinityPrimeSkin", "/TrinitySkin", "/TrinityDeluxeSuit", "/HalloweenTwinGrakatas", "/JadeTwinGrakatas", "/NintendoGrineerAssaultRifleSkin", "/SummerSolsticeTwinRogga", "/AkimboViperCamo", "/ObsidianTwinVipers", "/RubedoAkimboViperCamo", "/SWArashiTwoHandedKatanaSkin", "/SWDogma", "/SWKsaraTwoHandedKatanaSkin", "/LongKatanaUpperBack", "/UmbraAArmor", "/UmbraCArmor", "/UmbraLArmor", "/DemonFrameAgileAnims", "/UnlockDemonFrameAgile", "/DemonFrameNobleAnims", "/UnlockDemonFrameNoble", "/DemonFrameSkin", "/KullervoTwoHandedSwordSkin", "/ErsatzHorseSaddleB", "/BerserkerAgileAnims", "/UnlockBerserkerAgile", "/BerserkerDeluxeAgileAnims", "/UnlockBerserkerDeluxeAgile", "/BerserkerDeluxeNobleAnims", "/UnlockBerserkerDeluxeNoble", "/ValkyrDeluxeSkin", "/SWDelusionSkin", "/BerserkerDeluxeSuit", "/SWRFourValkyrGraxxSkin", "/ValkyrHeirloomSkin", "/ValkyrAlternateSkin", "/JadeValkyrSkin", "/SWLeonessaSkin", "/SWMithraValkyrSkin", "/BerserkerNobleAnims", "/UnlockBerserkerNoble", "/ValkyrPrimeSkin", "/BerserkerSkin", "/BerserkerDangles", "/PrimeGyreArmorC", "/PrimeGyreArmorL", "/PrimeGyreArmorA", "/HalloweenVasto", "/GrineerForestVasto", "/VastoVoidSkin", "/TekeluVastoSkin", "/TrapperAgileAnims", "/UnlockTrapperAgile", "/SWBonaparteSkin", "/VaubanDeluxeSkin", "/SWGraxxVaubanSkin", "/VaubanHeirloomAux", "/VaubanHeirloomSkin", "/VaubanHeirloomAuxSleeveless", "/VaubanAlternateSkin", "/TrapperNobleAnims", "/UnlockTrapperNoble", "/VaubanVoidSkin", "/TrapperPrimeSkin", "/TrapperSkin", "/SWSuppressorSkin", "/GrineerForestVectis", "/VectisSharpshooter", "/VectisSilferer", "/OrnateVectis", "/ErsatzHorseTailC", "/WF1999FrostSkin", "/WF1999FrostAuxHat", "/GarudaGeminiSkin", "/GarudaGeminiChest", "/VenariPrimeSkin", "/VenariSkin", "/AlchemistDeluxeShotgunSkin", "/KhoraDeluxeWhipBladeSkin", "/HalloweenArchSword", "/OrnateArchSword", "/GarudaDeluxeWarfanSkin", "/TwitchArmor2021C", "/TwitchArmor2021L", "/TwitchArmor2021A", "/RevenantArmorL", "/RevenantArmorC", "/Halloween2023DOTDVetalaRevenantArmorL", "/Halloween2023DOTDVetalaRevenantArmorC", "/Halloween2023DOTDVetalaRevenantArmorA", "/PrimeRevenantArmourC", "/PrimeRevenantArmourL", "/PrimeRevenantArmourA", "/RevenantArmorA", "/HorseCrownEphemeraAngry", "/SWVikasaAegisArmorC", "/SWVikasaPlatingShoulderArmor", "/ViperCamo", "/ObsidianViper", "/RubedoViperCamo", "/GrimoireFantasySkin", "/NecramechVoidRigDefaultSkin", "/UnlockVoltAgile", "/VoltAgileAnims", "/DiscordVolt", "/SWROneVoltSkin", "/VoltArmArmor", "/SWCapacitorSkin", "/VoltDeluxeBSkin", "/SWFulgursorSkin", "/SWRFourVoltGraxxSkin", "/VoltAlternateSkin", "/UnlockVoltNoble", "/VoltNobleAnims", "/NintendoVolt", "/VoltPrimeArmArmor", "/VoltPrimeSkin", "/VoltDeluxeSkin", "/VoltDeluxeRaijinSkin", "/VoltDeluxeRaijinAuxChest", "/VoltSkin", "/SWTechnoshockSkin", "/VoltChameleonArmArmor", "/VoltChameleonASkin", "/SWZenerSkin", "/UnlockWerewolfAgile", "/WerewolfAgileAnims", "/WerewolfArmArmor", "/SWWerewolfDemionnaArmArmor", "/VorunaDemionnaSkin", "/SWKuvaelArmArmor", "/SWVorunaKuvaelDrahkaanislSkin", "/VorunaDeluxeArmArmor", "/VorunaDeluxeSkin", "/UnlockWerewolfNoble", "/WerewolfNobleAnims", "/VorunaPrimeArmArmor", "/VorunaPrimeSkin", "/WerewolfSkin", "/WerewolfVoidshellArmArmor", "/VorunaVoidShellSkin", "/VulkarCamo", "/HoverboardStickerN", "/SWJotunheimWhipSkin", "/SWWuushWhipSkin", "/UnlockWispAgile", "/WispAgileAnims", "/SWCelestisWispSkin", "/SWCovenWispSkin", "/SWDelusionSkin", "/DexWispSkin", "/SWWispGraxxSkin", "/WispAlternateSkin", "/UnlockWispNoble", "/WispNobleAnims", "/WispPrimeSkin", "/SWRaevuzSkin", "/WispSkin", "/WispDeluxeSkin", "/SWSycoraxWispSkin", "/SWZamariuWispSkin", "/HorseCrownEphemeraTeardrop", "/HoverboardStickerG", "/MonkeyKingAgileAnims", "/UnlockMonkeyKingAgile", "/SWAumanSkin", "/SWWukongMithraSkin", "/MonkeyKingNobleAnims", "/UnlockMonkeyKingNoble", "/SWPiercingEyeSkin", "/WukongPrimeSkin", "/WukongDeluxeBStaffSkin", "/WukongDeluxeBSkin", "/WukongDeluxeStaffSkin", "/WukongDeluxeArmArmor", "/WukongDeluxeSkin", "/MonkeyKingSkin", "/MonkeyKingChamelionSkin", "/ObsidianWyrm", "/SWXairaksArmorC", "/SWXairaksArmorL", "/BrokenFrameAgileAnims", "/UnlockBrokenFrameAgile", "/SWXakuDeatheaSkin", "/XakuDeluxeSkin", "/BrokenFrameNobleAnims", "/UnlockBrokenFrameNoble", "/XakuPrimeSkin", "/BrokenFrameSkin", "/LisetGyroscopeSkinNekrognos", "/LisetGyroscopeSkinIfrit", "/LisetGyroscopeGrineerQueens", "/SWXiphosLilieaeSkin", "/LisetGyroscopeDefault", "/SWXulatuChestArmor", "/UnlockYareliAgile", "/YareliAgileAnims", "/UnlockYareliNoble", "/YareliNobleAnims", "/YareliDeluxeSkin", "/YareliPrimeSkin", "/YareliSkin", "/HoverboardStickerB", "/SummerSolsticeZarr", "/TnMilitaryDualDaggerSkin", "/ExcaliburDeluxeArmArmor", "/ExcaliburDeluxeSugatra", "/SWZenoriuEarAccessory", "/SWZenoriuFacialAccessory", "/SWZenoriuEyeAccessory", "/TenguAgileAnims", "/UnlockTenguAgile", "/SWZephyrBotLSkin", "/SWZephyrGraxxSkin", "/SWRThreeHagoromoSkin", "/TenguDeluxeAgileAnims", "/UnlockTenguDeluxeAgile", "/TenguDeluxeNobleAnims", "/UnlockTenguDeluxeNoble", "/ZephyrDeluxeSkin", "/ZephyrAlternateSkin", "/TenguNobleAnims", "/UnlockTenguNoble", "/ZephyrPrimeAlternateSkin", "/SWRThreeSkeironSkin", "/TenguSkin", "/SWStrafeSkin", "/SWZhiviraShoulderArmorA", "/TnSubmachinegunDualPistolSkin", "/TnSubmachinegunPistolSkin", "/TattooDuviriC", "/TattooLoveRose", "/TattooCorpusA", "/Hair1999Volt", "/TattooLoveFlower", "/PrimeAccessoriesCEar", "/Hair1999Mag", "/Hair1999Excalibur", "/TattooTennoG", "/SkirtAthletic", "/LeggingsAthletic", "/BodySuitAthletic", "/SleevesAthletic", "/SWAuresCrownFacialAcc", "/SWAuresEarAcc", "/MakeupMaskH", "/BaseOperatorAnims", "/TattooNightwaveCommando", "/MakeupMaskA", "/SWBlazeOculusEyeAcc", "/NewHairB", "/HairE", "/HairUOneBraid", "/NewHairA", "/TattooGrineerA", "/SWButterflyEyeAcc", "/SWCaeruleaVisorEyeAcc", "/TattooLoveFlowerB", "/SWChoroidEyeAcc", "/SkirtLasrianB", "/LeggingsOperatorLasrianB", "/SleevesOperatorLasrianB", "/HoodOperatorLasrianB", "/BodySuitOperatorLasrianB", "/TattooDuviriE", "/HoodPrimeD", "/LeggingsPrimeD", "/SleevesPrimeD", "/BodySuitPrimeD", "/TempleDots", "/TattooCorpusC", "/SkirtPrimeB", "/OperatorPrimeArmourBody", "/OperatorPrimeArmourLegs", "/OperatorPrimeArmourHead", "/OperatorPrimeArmourArms", "/ExtraAlbedoA", "/ExtraAlbedoB", "/AlbedoA", "/AlbedoB", "/AlbedoC", "/AlbedoD", "/AlbedoE", "/AlbedoF", "/AlbedoG", "/AlbedoH", "/AlbedoI", "/AlbedoJ", "/LegacyAlbedo", "/AlbedoK", "/AlbedoM", "/AlbedoN", "/AlbedoQ", "/AlbedoR", "/AlbedoS", "/AlbedoT", "/TattooTennoH", "/TattooTennoI", "/SWCorailDiademFacialAcc", "/HairA", "/HairB", "/HairP", "/HairC", "/Hair001Cap", "/HairZB", "/HairZ", "/HairVThree", "/HairVOne", "/HairVTwo", "/TattooCorpusE", "/EyepieceA", "/Hair1999Nyx", "/PrimeAccessoriesAFacial", "/TattooLoveHeart", "/SWEternaliaEyeAcc", "/TattooGrineerB", "/EyepieceB", "/SW1999F19CondrocEarsAcc", "/FemaleBody", "/Hair1999Temple", "/SWFrameFriendEarAcc", "/SWFrameFriendEarLAcc", "/SWFrameFriendEarRAcc", "/TattooTennoF", "/TattooCorpusD", "/SWGarasuFacialAcc", "/SWGarasuEarAcc", "/TattooGeodeBlack", "/TattooGeodeGrey", "/TattooGeode", "/BodySuitOperatorDemonframe", "/LeggingsOperatorDemonframe", "/HoodOperatorDemonframe", "/SkirtOperatorDemonframe", "/SleevesOperatorDemonframe", "/HoodGrunge", "/BodySuitGrunge", "/LeggingsGrunge", "/SkirtGrunge", "/SleevesGrunge", "/SWHaemadysMaskAcc", "/HoodZephyrDeluxe", "/LeggingsZephyrDeluxe", "/SleevesZephyrDeluxe", "/BodySuitZephyrDeluxe", "/SW1999Y2kEyeCAcc", "/TattooDuviriF", "/TattooGrineerE", "/TattooCorpusB", "/TattooGrineerC", "/SWIryaEyeAcc", "/EyepieceOperatorGlassesSensei", "/CaliberChicksJillianBandana", "/HairCaliberChicksJillian", "/SWJotunheimEyeAcc", "/SW1999Y2kEyeBAcc", "/MakeupMaskI", "/SWKatixEarAcc", "/Hair1999Nova", "/TattooDuviriD", "/SWKiritsuneEyeAcc", "/SWKonvalystEyeAcc", "/SkirtB", "/HoodB", "/LeggingsB", "/SleevesB", "/BodySuitB", "/HipSocketB", "/SW1999Y2kAccCEar", "/Hair1999Trinity", "/TattooTennoB", "/CaliberChicksLillianEyepatch", "/HairCaliberChicksLillian", "/Hair1999Loid", "/SWLumisEyeAcc", "/Hair1999Harrow", "/MaduraiAnims", "/MaleBody", "/HoodD", "/LeggingsD", "/SleevesD", "/BodySuitD", "/TattooDuviriG", "/Hair1999Wisp", "/EarpieceA", "/HairG", "/HairI", "/SWMillenniumVisorFacialAcc", "/Hair1999Saryn", "/Hair1999SarynNoGlasses", "/TattooTennoD", "/NaramonAnims", "/BodySuitPrimeE", "/LeggingsPrimeE", "/HoodPrimeE", "/SleevesPrimeE", "/HoodPrimeEChina", "/NoHood", "/EyepieceC", "/SkirtArabic", "/HoodArabic", "/LeggingsArabic", "/SleevesArabic", "/BodySuitArabic", "/HoodOutfit1A", "/LeggingsOutfit1A", "/SleevesOutfit1A", "/BodySuitOutfit1A", "/HoodOutfit3A", "/LeggingsOutfit3A", "/SleevesOutfit3A", "/BodySuitOutfit3A", "/OperatorCustomization", "/SWOptimaEyeAcc", "/SWPapillonEyeAcc", "/SW1999Y2kAccBEar", "/MakeupMaskF", "/SWPraesidiumFacialAcc", "/Hair1999Quincy", "/PrimeAccessoriesBFacial", "/RevenantDeluxeCrown", "/RevenantDeluxeMask", "/Hair1999Uriel", "/MakeupMaskC", "/MakeupMaskE", "/Hair1999Rusalka", "/Hair1999Ash", "/MakeupMaskJ", "/HoodPrimeA", "/LeggingsPrimeA", "/SleevesPrimeA", "/BodySuitPrimeA", "/TempleHornDouble", "/SWScleraOculusEyeAcc", "/TempleHornSingle", "/TattooDuviriB", "/Hair002Cap", "/HairH", "/HairD", "/HairM", "/HairN", "/Hair029RM", "/TattooGrineerD", "/CircletA", "/SW1999Y2kEyeAAcc", "/SWSpicularisFacialAcc", "/SWSpicularisVisorEyeAcc", "/SleevesOperatorLasrianA", "/BodySuitOperatorLasrianA", "/HoodOperatorLasrianA", "/LeggingsOperatorLasrianA", "/SWStygeanEyeAcc", "/MakeupMaskG", "/LeggingsPrimeF", "/HoodPrimeF", "/BodySuitPrimeF", "/SleevesPrimeF", "/InkSiroccoAmpSkin", "/SkirtPrimeC", "/HoodPrimeC", "/LeggingsPrimeC", "/SleevesPrimeC", "/BodySuitPrimeC", "/HairK", "/HairL", "/PiercingA", "/UmbraBlindfold", "/UmbraCirclet", "/UmbraEarpiece", "/UmbraScarfHood", "/UnairuAnims", "/HairO", "/HairJ", "/HoodC", "/LeggingsC", "/SleevesC", "/BodySuitC", "/VayasPrimeDiadem", "/VayasPrimeEarpiece", "/VayasPrimeMask", "/VazarinAnims", "/Hair1999Frost", "/Hair1999Garuda", "/EarpieceB", "/TattooDuviriA", "/MakeupMaskB", "/OperatorNefAnyoMask", "/SWVuotoEyeAcc", "/CircletLaurel", "/TattooTennoC", "/MakeupMaskD", "/SWYureilystEyeAcc", "/ExcaliburDeluxeEarpiece", "/ExcaliburDeluxeMouthPiece", "/ExcaliburDeluxeEyepiece", "/SkirtG", "/MageArmourBody", "/MageArmourLegs", "/MageArmourHead", "/MageArmourArms", "/ZenurikAnims", "/HoodA", "/LeggingsA", "/SleevesA", "/BodySuitA", "/SkirtAdultAthletic", "/SleevesOperatorDrifterGoth", "/OperatorDrifterGothFaceAccessory", "/LeggingsOperatorDrifterGoth", "/BodySuitOperatorDrifterGoth", "/HoodOperatorDrifterGoth", "/SkirtDrifterGrineer", "/LeggingsAdultAthletic", "/BodySuitAdultAthletic", "/SleevesAdultAthletic", "/HairAdultN", "/SkirtAdultLasrianB", "/LeggingsAdultOperatorLasrianB", "/SleevesAdultOperatorLasrianB", "/HoodAdultOperatorLasrianB", "/BodySuitAdultOperatorLasrianB", "/HoodAdultPrimeD", "/LeggingsAdultPrimeD", "/SleevesAdultPrimeD", "/BodySuitAdultPrimeD", "/SkirtAdultPrimeB", "/BodySuitAdultPrimeB", "/LeggingsAdultPrimeB", "/HoodAdultPrimeB", "/SleevesAdultPrimeB", "/AdultAlbedoA", "/AdultAlbedoB", "/AdultAlbedoC", "/AdultAlbedoD", "/AdultAlbedoE", "/AdultAlbedoF", "/AdultAlbedoG", "/AdultAlbedoH", "/AdultAlbedoI", "/AdultAlbedoJ", "/AdultLegacyAlbedo", "/AdultAlbedoK", "/AdultAlbedoM", "/AdultAlbedoN", "/AdultAlbedoQ", "/AdultAlbedoR", "/AdultAlbedoS", "/AdultAlbedoT", "/AdultOperatorAgileAnims", "/SkirtAdultArabic", "/HoodAdultArabic", "/LeggingsAdultArabic", "/SleevesAdultArabic", "/BodySuitAdultArabic", "/SkirtAdultC", "/HoodAdultDrifterGrineer", "/LeggingsAdultDrifterGrineer", "/SleevesAdultDrifterGrineer", "/BodySuitAdultDrifterGrineer", "/HoodAdultC", "/HoodAdultOutfit1A", "/LeggingsAdultOutfit1A", "/SleevesAdultOutfit1A", "/BodySuitAdultOutfit1A", "/AdultOperatorNobleAnims", "/HoodAdultOutfit3A", "/LeggingsAdultOutfit3A", "/SleevesAdultOutfit3A", "/BodySuitAdultOutfit3A", "/LeggingsAdultC", "/SleevesAdultC", "/BodySuitAdultC", "/HoodAdultOperatorDrifterGoth", "/BodySuitAdultOperatorDrifterGoth", "/LeggingsAdultOperatorDrifterGoth", "/SleevesAdultOperatorDrifterGoth", "/BodySuitAdultOperatorDemonframe", "/LeggingsAdultOperatorDemonframe", "/HoodAdultOperatorDemonframe", "/SkirtAdultOperatorDemonframe", "/SleevesAdultOperatorDemonframe", "/HoodAdultGrunge", "/BodySuitAdultGrunge", "/LeggingsAdultGrunge", "/SkirtAdultGrunge", "/SleevesAdultGrunge", "/HoodAdultDeluxeA", "/LeggingsAdultDeluxeA", "/SleevesAdultDeluxeA", "/BodySuitAdultDeluxeA", "/SkirtAdultB", "/HoodAdultB", "/LeggingsAdultB", "/SleevesAdultB", "/BodySuitAdultB", "/HoodAdultD", "/LeggingsAdultD", "/SleevesAdultD", "/BodySuitAdultD", "/BodySuitAdultPrimeE", "/LeggingsAdultPrimeE", "/HoodAdultPrimeE", "/SleevesAdultPrimeE", "/HoodAdultPrimeEChina", "/HoodAdultPrimeA", "/LeggingsAdultPrimeA", "/SleevesAdultPrimeA", "/BodySuitAdultPrimeA", "/SleevesAdultOperatorLasrianA", "/BodySuitAdultOperatorLasrianA", "/HoodAdultOperatorLasrianA", "/LeggingsAdultOperatorLasrianA", "/LeggingsAdultPrimeF", "/HoodAdultPrimeF", "/BodySuitAdultPrimeF", "/SleevesAdultPrimeF", "/SkirtAdultPrimeC", "/HoodAdultPrimeC", "/LeggingsAdultPrimeC", "/SleevesAdultPrimeC", "/BodySuitAdultPrimeC", "/HoodDuviriAdultOperator", "/AdultUmbraScarfHood", "/HoodAdultNewC", "/LeggingsAdultNewC", "/SleevesAdultNewC", "/BodySuitAdultNewC", "/WolfHoodAdult", "/SkirtAdultG", "/BodySuitAdultG", "/LeggingsAdultG", "/HoodAdultG", "/SleevesAdultG", "/HoodAdultA", "/LeggingsAdultA", "/SleevesAdultA", "/BodySuitAdultA", "/BansheeDeluxeBArmLeftArmor", "/BansheeDeluxeBSkin", "/SWCovenJadeSkin", "/QorvexDeluxeArchGunSkin", "/DuelistAgileAnims", "/UnlockDuelistAgile", "/DuelistNobleAnims", "/UnlockDuelistNoble", "/DuelistSkin", "/CitrinePrimeEarpiece", "/CitrinePrimeMouthPiece", "/CitrinePrimeEyepiece", "/NarinPoemA", "/NarinPoemB", "/NarinPoemC", "/NarinPoemD", "/NarinPoemE", "/NarinPoemF", "/NarinPoemG", "/NarinPoemH", "/QorvexDeluxeSkin", "/CitrinePrimeSkin", "/HelminthDeluxeArmor", "/CitrinePrimeAux", "/Movember2026MasterMustacheFrame", "/Movember2026ShopkeepMustacheFrame", "/Movember2026SiriusOrionDisplay", "/Movember2026TuskerMustacheFrame", "/ZephyrQTCCBodySkin", "/BryskoChimeraHelmet", "/BryskoHelmet", "/BryskoAltHelmet", "/KullervoPrimeHelmet", "/KoumeiDeluxeHelmet", "/SWNokkoMycosecHelmet", "/SWShinwaVorunaHelmet", "/BryskoAgileAnims", "/UnlockBryskoAgile", "/BryskoChimeraSkin", "/BryskoNobleAnims", "/UnlockBryskoNoble", "/BryskoSkin", "/KoumeiDeluxeArmourA", "/KoumeiDeluxeArmourC", "/KoumeiDeluxeArmourL", "/SWIgnakkHeavyBladeSkin", "/PrimeKullervoArmorC", "/PrimeKullervoArmorL", "/PrimeKullervoArmorA", "/KoumeiDeluxeAux", "/KoumeiDeluxeSkin", "/KullervoPrimeArmArmor", "/KullervoPrimeBodyBlades", "/KullervoPrimeShoulderWristArmor", "/KullervoPrimeSkin", "/BryskoHoundSkin", "/SWVorunaDemionnaLegAux", "/SWVorunaKuvaelLegAux", "/WerewolfLegAux", "/VorunaDeluxeLegAux", "/SWShinwaVorunaArmArmor", "/SWShinwasVorunaLegAux", "/SWShinwaVorunaSkin", "/VorunaPrimeLegAux", "/VorunaVoidshellLegAux", "/KoumeiDeluxeNaginata", "/SentBryskoShoulderCapeAArmor", "/SumpDaxHorseTail", "/GrineerAFItem", "/CrewmanAFItem", "/RaverHairA", "/TennoCon2024NinjaStarSkin",
	"/Tennobaum2026ThornbakSkin", "/Tennobaum2026KompressaSkin", "/Tennobaum2026Furax", "/Tennobaum2026RailjackCArmor", "/Tennobaum2026RailjackLArmor", "/Tennobaum2026RailjackAArmor", "/Tennobaum2026DexNouchali"];
const SKIN_EXCLUDE_INC					= ["AdultFemaleHead", "FemaleHead", "MaleHead", "AdultHead", "Heads/Head", "ExtraAdult", "EyeBrows/EyeBrow", "Beards/Beard", "/GrnDesertTiregArmour/"];
const SKIN_EXCLUDE_SW						= ["/Lotus/Types/Game/Lotus", "/Lotus/Upgrades/Skins/RailJack", "/Lotus/Types/Game/CatbrowPet/BodyTypes", "/Lotus/Types/Game/KubrowPet/BodyTypes", "/Lotus/Upgrades/Skins/Operator/FacialMarkings"];
const SKIN_IS_ARCHWING_END			= ["/GrendelArchwingSkin", "/ElixisOdonataSkin"];
const SKIN_IS_WEAPON_INC				= ["WinterSolstice/SolsticeAcceltraSkin", "PvP/Melee/PvPAckBrunt", "Promo/Twitch/Twitch2021AfurisSkin", "Promo/Twitch/AkjagaraIridosSkin", "PvP/Pistols/PvPAklato", "PvP/Pistols/PvPAkLex", "Koumei/KoumeiWarfanSkin", "PvP/Pistols/PvPAkstiletto", "PvP/Pistols/PvPAkvasto", "EliteAlerts/EliteAlertAmprex", "PvP/Pistols/PvPAngstrum", "Promo/Twitch/TwitchAnkyros", "VoidTrader/BaroInarosPolearmSkin", "Promo/Seasonal/TennobaumArcaPlasmorSkin", "Halloween/DOTD2025AtomosSkin", "Promo/Seasonal/TennobaumAtomosSkin", "EliteAlerts/EliteAlertAtomos", "Camo/DesertAtteraxSkin", "EliteAlerts/EliteAlertAtterax", "Halloween/HalloweenBasmu", "VoidTrader/VTBoarExilis", "Promo/Seasonal/TennobaumBoltor", "PvP/LongGuns/PvPBraton", "Promo/Seasonal/TennobaumBrokenWar", "Daybreak/DaybreakBubonicoSkin", "Promo/Seasonal/TennobaumCantare", "Nightwave/DaybreakCedoSkin", "WinterSolstice/SolsticeCorinthSkin", "Promo/Seasonal/XmasGlaiveSkin", "Promo/Seasonal/TennobaumCycronSkin", "PvP/Bows/PvPDaikyu", "VoidTrader/AshLeverianLiosPistol", "PvP/Melee/PvPDragonNikana", "Halloween/HalloweenDread", "Promo/Seasonal/TennobaumDualKeresSkin", "PvP/Melee/PvPDualSkana", "Melee/AxeML/StavikaDualSwordSkin", "DualAxe/DaggerAxe", "Deluxe/CalibanDeluxeBowSkin", "VoidTrader/ElixisLatronPistol", "Scythes/JadelightHate", "ValentinesDay/ValentinesArrow", "Nightwave/InfHeavyClawsSkin", "Dazzle/ShockExergisSkin", "Dazzle/ShockFalcorSkin", "Events/ArchRocketCrossbowGrineer", "Hammer/GrnHammer", "Promo/Seasonal/TennobaumFulminSkin", "PvP/Melee/PvPFurax", "WinterSolstice/SolsticeGalatineSkin", "Promo/Seasonal/Halloween2023DOTDGammacorSkin", "WinterSolstice/WinterSolsticeGammacorSkin", "PvP/Melee/PvPGlaive", "Nightwave/DayBreakGlaiveSkin", "Events/GlaxionPolar", "PvP/LongGuns/PvPGorgon", "SummerSolstice/SummerSolsticeGorgon", "SummerSolstice/SummerSolsticeGrakata", "Halloween/HalloweenGram", "Promo/Seasonal/TennobaumGramSkin", "PvP/LongGuns/PvPGrinlok", "Camo/DesertGrinlokSkin", "WinterSolstice/SolsticeGaundaoSkin", "CephWepSkins/CephGaundaoSkin", "Camo/DesertHekSkin", "Nightwave/CephPolearmSkin", "Halloween/Halloween2024DOTDIgnisSkin", "WinterSolstice/SolsticeIgnisSkin", "SummerSolstice/SummerIgnisSkin", "PvP/Melee/PvPJatKittag", "PvP/LongGuns/PvPKarak", "Camo/DesertKarakSkin", "VoidTrader/BaroArrow", "Yareli/KompressaDaybreakSkin", "PvP/Pistols/PvPKraken", "PvP/Melee/PvPKronen", "Events/AcolyteStalkerMios", "PvP/Pistols/PvPLato", "PvP/LongGuns/PvPLatron", "WinterSolstice/WinterSolsticeLatron", "WinterSolstice/SolsticeLenzSkin", "PvP/Pistols/PvPLex", "VoidTrader/BaroScytheMacheteSkin", "Daybreak/DaybreakMagistarSkin", "PvP/Pistols/PvPMarelok", "Camo/DesertMarelokSkin", "PvP/Melee/PvPNikana", "VoidTrader/ElixisNikana", "Hammer/NoodleHammerSkin", "Nightwave/DaybreakNukorSkin", "Promo/Seasonal/TennobaumOcucor", "Promo/Twitch/OgrisTwitchSkin", "Halloween/DOTD2025OkinaSkin", "PvP/LongGuns/PvPOpticor", "VoidTrader/ElixisOpticor", "VoidTrader/ElixisBallasSword", "Events/InfQuantaInfestedAladV", "Promo/Seasonal/TennobaumParis", "Promo/Twitch/TwitchPentaSkin", "Dazzle/ShockPlinxSkin", "VoidTrader/PrismaArrow", "Promo/Twitch/PyranaTwitchSkin", "CephWepSkins/CephPyranaSkin", "VoidTrader/VTQuanta", "WinterSolstice/SolsticeQuassusSkin", "VoidTrader/VTRedeemerSkin", "Leverian/NezhaLeverian/NezhaLeverianPolearm", "Festivities/JingleKnuckles", "CephWepSkins/CephRubicoSkin", "Axe/DaggerAxe", "HeavyAxe/GrnAxe", "Axe/SolsticeScindo", "PvP/Melee/PvPSkana", "WinterSolstice/SolsticeSkiajatiSkin", "PvP/LongGuns/PvPSoma", "VoidTrader/ElixisSonicor", "Promo/Seasonal/CandyCaneEtherReaperSkin", "Promo/Seasonal/CandyCaneHateSkin", "Promo/Seasonal/CandyCaneReaperPrimeSkin", "Promo/Seasonal/CandyCaneScytheSkin", "PvP/LongGuns/PvPStrun", "PvP/LongGuns/PvPSybaris", "Melee/Swords/TnShinaiSword/TnShinaiSwordSkin", "WinterSolstice/SolsticeTatsuSkin", "VoidTrader/ElixisTiberon", "VoidTrader/ElixisTigris", "PvP/Melee/PvPTipedo", "PvP/LongGuns/PvPTonkor", "Camo/DesertTonkorSkin", "Deluxe/ProteaDeluxeGlaiveSkin", "SummerSolstice/SummerSolsticeTwinGrakatas", "PvP/Pistols/PvPTwinVipers", "Nightwave/InfTwoHandedKatanaSkin", "PvP/Pistols/PvPVasto", "Promo/Twitch/TwitchRubicoSkin", "PvP/Pistols/PvPViper", "Events/OgrisOldSchool", "/Twitch2021FurisSkin", "/RedeemerTwitchSkin", "/MechEventMausolonSkin", "/AshGeminiCaliberChicksRifleSkin", "SumpDaxArchgunSkin", "SumpDaxBowSkin", "SumpDaxHammerSkin", "SumpDaxKatanaSkin", "SumpDaxKunaiSkin", "SumpDaxLeverRifleSkin", "SumpDaxMageStaffSkin", "SumpDaxTeshinGlaiveSkin", "/MechWeapon/", "/Parazon/", "/Weapons/", "Promo/Twitch/TigrisTwitchSkin", "/CosmosArcaTitronSkin", "/CosmosBurstonSkin", "/VTHalloweenDarkSword", "/EvilBaroSilvaAndAegis", "/PromoParis", "/DrifterAmpSkin", "/EntratiAmpSkin"];
const SKIN_SENTINEL_EXCLUDE_END	= ["CapsuleTail", "CarbuncleDethcubeSkin", "DefaultCarrierPrimeSkin", "DefaultCarrierSkin", "InfBatMask", "InfBatTail", "InfBatWings", "InfNightWaveWingsRight", "InfestedWings", "InfestedWingsRight", "GunHeadMask", "ColtekTail", "ColtekWings", "ColtekWingsRight", "DefaultDethcubePrimeSkin", "DefaultDethcubeSkin", "DiamondWings", "DiamondWingsRight", "NightwatchDirigaSkin", "DefaultDirigaSkin", "PersianDjinnSkin", "DefaultDjinnSkin", "DomeWings", "DomeWingsRight", "LNYDragonMask", "LNYDragonSentinelSkin", "LNYDragonTail", "LNYDragonWings", "HeimtPrimeSentinelMask", "HeimtPrimeSentinelTail", "HeimtPrimeSentinelWings", "DefaultHeliosPrimeSkin", "DefaultHeliosSkin", "HunhowMask", "IctusPrimeMask", "IctusPrimeTail", "IctusPrimeWings", "IctusPrimeWingsRight", "IctusMask", "IctusTail", "IctusWings", "IctusWingsRight", "/JetWings", "JetWingsRight", "KavatPetWingsRight", "HeliosDeluxeMask", "HeliosDeluxe", "HeliosDeluxeTail", "HeliosDeluxeWings", "/FishTail", "KubrowMask", "LotusMask", "InfestedMask", "/MechHeadMask", "DefaultNautilusPrimeSentinelSkin", "TnEmpyreanSocketMask", "TnEmpyreanSocketTail", "TnEmpyreanSocketWings", "DefaultEmpyreanSentinelSkin", "NautilusPrimeSentinelMask", "NautilusPrimeSentinelTail", "NautilusPrimeSentinelWings", "DethcubePrimeMask", "DethcubePrimeTail", "DethcubePrimeWings", "DethcubePrimeWingsRight", "OwlSentinelSkin", "DefaultOxylusSkin", "ParrotCarrierSkin", "ParrotMask", "ParrotTail", "ParrotWings", "ParrotWingsRight", "PrismaJetWingsRight", "TnHydroidDlxSentSkin", "TnHydroidDlxSentMask", "TnHydroidDlxSentTail", "TnHydroidDlxSentWings", "DefaultShadePrismaSkin", "DefaultShadeSkin", "SpriteShadeSkin", "OrokinMask", "OrokinTail", "OrokinWings", "OrokinWingsRight", "DefaultTaxonSkin", "InfestedTail", "PrimeSentinelMask", "PrimeSentinelTail", "PrimeSentinelWings", "PrimeSentinelWingsRight", "GardenerWingsRight", "GardenerWingsStatic", "GardenerWingsStaticRight", "DefaultWyrmPrimeSkin", "DefaultWyrmSkin", "/BansheeDlxSentMask", "/BansheeDlxSentSkin", "/BansheeDlxSentTail", "/BansheeDlxSentWings"];
const SUGATRA_EXCLUDE_END				= ["CitrineSugatra", "SurakaPrimeDangle", "LNYBirdSugatra", "ESGrnSugatraMeleeDangle", "GrnMeleeDangle", "CatenoPrimeMeleeDangle", "PrimeDangleF", "LNYSnakeMeleeDangle", "/PrimeMeleeDangle", "PolearmFriendlyMeleeDangle", "ChromaDeluxeMeleeDangle", "WukongDlxSugatra", "LimboDeluxeDangle", "XBoxSugatra2MeleeDangle", "JadePatikaMeleeDangle", "KazeruPrimeMeleeDangle", "GrnQueensMeleeDangle", "WegameChinaKnotDangle", "LNYCarpSugatra", "VaubanDeluxeMeleeDangle", "SarynDeluxeMeleeDangle", "ScrollingPrimeMeleeDangle", "ObsidianSugatraMeleeDangle", "Obsidian2SugatraMeleeDangle", "SugatraNintendo", "TnSugatraNewPlayerXpMeleeDangle", "TennoMeleeDangle", "ChainTridentMeleeDangle", "CorpusMeleeDangle", "YareliDlxSugatra", "PrimeDangleEMeleeDangle", "IceMeleeDangle", "TnRailJackSugatra", "TwitchPrimeMeleeDangle", "SentSugatraNewWarDangle", "LotusPointMeleeDangle", "LNYFireSugatra", "CordsMeleeDangle", "TennoCon2022SugatraMeleeDangle", "EmbolistMeleeDangle", "NekrosDeluxeMeleeDangle", "RazorMeleeDangle", "ValaPrimeMeleeDangle"]; 
const SYANDANA_EXCLUDE_END			= ["/PrimeScarfG", "/HalloweenErosionCape", "/ErosionCape", "/LavosDeluxeSyandana", "/PaxDuviricusSyandana", "/SWAkSuraScarf", "/PacifistSyandana", "/SWAlocanaSyandana", "/PrimeAltraScarf", "/SapientCape", "/GrnAmphisScarf", "/IvaraPrimeCape", "/KazInfestedScarf", "/SWRThreeAquirosScarf", "/SWArcturusScarf", "/SWArmalystSyandana", "/SWAropanexSyandana", "/PrimeArtifexSyandana", "/TnBrokenFrameSyandana", "/EnergyScarfVoidSkin", "/EnergyScarf", "/PrimeAkrabuSyandana", "/PrimeRevenantCape", "/PrimeAviaSyandana", "/InfBatCape", "/SWAlyaScarf", "/EmberDeluxeSyandana", "/SWBodoScarf", "/GaussDeluxeCape", "/SWBoltaraScarf", "/TennoAngleCapeScarf", "/HildrynDeluxeSyandana", "/TnLargeCape", "/HydroidDeluxeBlazers", "/NezhaDeluxeScarf", "/PrimeScarfF", "/NokkoSyandana", "/TnVoltDeluxeSyandana", "/CenturionCape", "/SummerSolsticeCenturionCape", "/SWChemtankSyandana", "/EquinoxDeluxeCape", "/PrimeScarfV", "/MesaDeluxeSyandana", "/CitrineDeluxeSyandana", "/SWCoronaScarf", "/SWCovenantScarf", "/TnAshDeluxe2Syandana", "/NidusPrimeSyandana", "/SWCryonaScarf", "/KulervoDeluxeSyandana", "/BillowingCape", "/PrimeScarfDItem", "/NovaDeluxeScarf", "/UmbraDaxSyandana", "/SWDeruScarf", "/SWDespotScarf", "/GarudaDeluxeSyandana", "/SWDiablilloSyandana", "/SWDisconnectScarf", "/SWDominusCape", "/SWDraugenSyandana", "/SWDueVolpiScarf", "/SWEklisSyandana", "/PrimeWispSyandana", "/NyxDeluxeSyandana", "/SWEzrielSyandana", "/SWFeiSyandana", "/CrpCubinatorScarf", "/TennoFeathersCapeScarf", "/TitaniaPrimeShortSyandana", "/TitaniaPrimeSyandana", "/GlassDeluxeSyandana", "/SWGothicaSyandana", "/SWRSixSpitefireScarf", "/PrimeVorunaSyandana", "/GrineerTurbinesScarf", "/HornSkullScarfDefault", "/StyanaxDeluxeSyandana", "/TnGlassSyandana", "/SWIcariusScarf", "/HalloweenFireFlyScarf", "/FireFlyScarf", "/InfestedFinsScarf", "/HolidayTurtleNeckScarf", "/JadeTurtleNeckScarf", "/TurtleNeckScarf", "/PrimeChromaCape", "/SWIncubusScarf", "/PrimeCapeEquinox", "/Halloween2024U17TnoCapeScarf", "/U17TnoCapeItem", "/JadeSyandana", "/JadeBombyxScarf", "/TnLargeCapeXbox", "/SWRThreeJattukScarf", "/PrimeWukongSyandana", "/SWJotunheimMusic", "/SWJotunheimScarf", "/LasBackpackMedkitSyandana", "/PrimeInarosSyandana", "/KhoraPrimeSyandana", "/QuillCape", "/BaruukDeluxeCape", "/QuillCanistersSyandana", "/DeimosSupporterFireFlyBlueScarf", "/BaroCape2RazzaExilisScarf", "/SWKunshuScarf", "/GrnQueenScarf", "/GrnHoodedCape", "/HalloweenKyropteraScarf", "/BrassAndGoldScarf", "/MixerKyropteraScarf", "/April2015Scarf", "/GrnStrapsScarf", "/PrimeStyanaxSyandana", "/TnStyanaxSyandana", "/SWLaprosysSyandana", "/NefSyandanaScarf", "/GrendelDeluxeIISyandana", "/SWLunariusSyandana", "/DaxSquareCape", "/DaxTwoTailsCape", "/InfGrnWolfCape", "/GrnVhCape", "/SummerSolsticeMaggorCape", "/SWMaharliqaScarf", "/PrimeScarfAtlas", "/PrimeMerulinaSyandana", "/YareliCape", "/PrimeScarf", "/SWMithraScarf", "/TnGuandaoScarf", "/InfTentacleScarf", "/SWMushussuScarf", "/SWNaruScarf", "/PrimeNaveScarf", "/PriestScarf", "/LotusCapeItem", "/NeurovyrePrimeSyandana", "/SentSyandanaB", "/SWNighthunterSyandana", "/NoruPrimeScarf", "/NidusDeluxeScarf", "/SWRThreeNsaruScarf", "/TC2025OrokinScarf", "/TC2025EvolvedOrokinScarf", "/PrimeLimboCape", "/ObsidianAzureScarf", "/ObsidianCrowSyandana", "/ObsidianKyropteraScarf", "/ObsidianSamiaScarf", "/PS5Syandana", "/SWOfficiumScarf", "/NintendoTurtleNeckScarf", "/CrpAladScarf", "/TnNewPlayerSyandana", "/StalkerCapeItem", "/RhinoDeluxeScarf", "/TnLefaucheuxSyandana", "/TnSparrowCape", "/SWPaxisScarf", "/SWPistrisScarf", "/TnConcreteSyandana", "/NarmerEvolvingSyandanaCCape", "/NarmerEvolvingSyandanaBCape", "/NarmerEvolvingSyandanaACape", "/TnKorahSyandanaDeluxe", "/PrimeFlameScarf", "/FlameScarf", "/CrpMBundleSyandana", "/NovaIIDeluxeSyandana", "/SWRaijiScarf", "/SWRanulystSyandana", "/GrnTubeScarf", "/SWRauSyandana", "/TitaniaDeluxeV2Cape", "/TnPagemasterSyandana", "/SWRepalaScarf", "/SWRetrorolystSyandana", "/RevenantDeluxeCape", "/SWRhodoraSyandana", "/PrimeRhoptronSyandana", "/TnOdaliskSyandana", "/ArcherCape", "/TennoLeafDotCapeScarf", "/SWRSixSariScarf", "/SWSarvaHarnessScarf", "/SWScapulisScarf", "/InarosDlxCape", "/SWSciathinScarf", "/SWScyllaScarf", "/SWSenvictisSyandana", "/SWSeraphimScarf", "/PrimeOctaviaSyandana", "/SWSetharSyandana", "/SWSetkaScarf", "/SWShirokuSyandana", "/SWShurihoshiScarf", "/LimboDeluxeCape", "/TnRailjackSyandana", "/SWSildargScarf", "/SWSolidaScarf", "/InfCoralSyandana", "/SWSovereignScarf", "/TwitchPrimeScarf", "/AtlasDeluxeSyandana", "/SWStyxSyandana", "/WukongDeluxeSyandana", "/TnWispDeluxeSyandana", "/PrimeOberonCape", "/PrimeGrendelSyandana", "/TnOniSyandana", "/GarudaCape", "/PrimeSuratorSyandana", "/ShieldFrameCape", "/SWSydekoScarf", "/TnSmallBatteryCape", "/GaussDeluxeIISyandana", "/TennoConScarf", "/TennoCon2017Scarf", "/TennoCon2020Scarf", "/TennoCon2023Cape", "/TennoCon2024Scarf", "/TC2025Scarf", "/TC2025EvolvedScarf", "/SWTenuiSyandana", "/SWTeploScarf", "/IvaraDeluxeSyandana", "/InfScarfRibCage", "/SWTonacaScarf", "/PrimeGyreSyandana", "/TnGyreCape", "/SWTsujinasaSyandana", "/U17IntermScarfItem", "/UruPrimeScarf", "/RazorScarf", "/SWValestiScarf", "/GrnBannerScarfItem", "/HalloweenGrnBannerScarf", "/MagDeluxeScarf", "/TnOctaviaDeluxeCape", "/CrpModularScarf", "/PrimeTwitchScarf", "/VitamPrimeSyandana", "/TnAlchemistSyandana", "/TnWraitheSyandana", "/EmberDeluxeIISyandana", "/WispPrimeDefaultCape", "/SWXikonosSyandana", "/YamakoPrimeScarf", "/RubedoDinoSpikeScarf", "/DinoSpikeScarf", "/PS4ArmScarf", "/ArmScarf", "/SWZaikhyaScarf", "/SWZamariuSyandana", "/DuelistSyandana", "/QorvexDeluxeSyandana", "/SWReliquiaSyandana", "/PrimeCitrineSyandana", "/KullervoPrimeSyandana", "/KoumeiDeluxeSyandana", "/SWShinwaSyandana", "/SentBryskoShoulderCape"]
const WEAPON_FIVE_EVOLUTION			= ["ZarimanPumpShotgun", "ZarimanDaggerWeapon", "ZarimanHeavyPistol", "EntratiWristGunWeapon", "ZarimanSemiAutoRifle", "ZarimanTonfaWeapon", "EntFistIncarnon", "ZarimanHeavyScytheWeapon"];
const WEAPON_INCARNON						= ["ParisScythe", "/Staff/Staff", "PrimeBoWeapon", "DualInfestedAxesWeapon", "Fist/Fist", "FuraxWraith", "LongSword/LongSword", "SkanaPrime", "PrismaSkana", "PaladinMaceWeapon", "NLMagistar", "/TnoRapier", "/DestrezaPrime", "KickAndPunch/KickPunchWeapon", "KickAndPunch/PrismaObex", "/IceHammer", "/TennoCutlass", ...WEAPON_FIVE_EVOLUTION];
const WEAPON_INCARNON_FILTER		= ["Incarnon", "Spectral"];
const WEAPON_IS_NORMAL					= ["/PrimeCorufellScytheWeapon"];
// for big list using END name meaning to be compare with EndsWith, create a set !

const SET_BOBBLEHEAD_EXCLUDE_END		= new Set(BOBBLEHEAD_EXCLUDE_END);
const SET_GLYPH_EXCLUDE_END					= new Set(GLYPH_EXCLUDE_END);
const SET_SKIN_EXCLUDE_END					= new Set(SKIN_EXCLUDE_END);
const SET_HELMET_EXCLUDE_END				= new Set(HELMET_EXCLUDE_END);
const SET_FUR_COLOR_EXCLUDE_END			= new Set(FUR_COLOR_EXCLUDE_END);
const SET_SYANDANA_EXCLUDE_END			= new Set(SYANDANA_EXCLUDE_END);
const SET_SHIP_DECO_EXCLUDE_END			= new Set(SHIP_DECO_EXCLUDE_END);

const SKIN_IGNORED_TYPES = new Set([
	"Themes",
	"Theme Background",
	"Theme Sound",
	"Note Packs",
	"Misc"
]);

// MAPS

const AIRSUPPORT_MAPPING_END = {
	LisetAutoHack:				WF.TYPES.airsupport.liset,
	LisetMedStation:			WF.TYPES.airsupport.mantis,
	LisetStun:						WF.TYPES.airsupport.nightwave,
	LisetGoldenInstinct:	WF.TYPES.airsupport.parallax,
	LisetBarrage:					WF.TYPES.airsupport.scimitar,
	LisetKahl:						WF.TYPES.airsupport.skaut,
	LisetTurret:					WF.TYPES.airsupport.xiphos
};

const ARCHWEAPON_ADVERSARY_MAP = [
	{ tag: "Kuva Lich",		type: WF.TYPES.adversary.kuva },
	{ tag: "Technocyte",	type: WF.TYPES.adversary.coda },
	{ tag: "Tenet",				type: WF.TYPES.adversary.tenet },
];

const NODE_LOCATIONS = {
	"SolNode":				WF.TYPES.node.solar,
	"ClanNode":				WF.TYPES.node.solar,
	"Junction":				WF.TYPES.node.solar,
	"SettlementNode":	WF.TYPES.node.solar,
	"CrewBattleNode":	WF.TYPES.node.empyrean,
	"TauNode":				WF.TYPES.node.tau
};

const NODE_MAPPING = {"SolNode203": 138, "SolNode4": 51, "SolNode181": 177, "SolNode88": 51, "SolNode106": 51, "SolNode97": 51, "SolNode73": 51, "SolNode31": 55, "SolNode2": 18, "SolNode45": 51, "SolNode113": 51, "SolNode33": 69, "SolNode204": 138, "SolNode41": 51, "SolNode16": 51, "SolNode205": 138, "SolNode185": 50, "SolNode132": 163, "SolNode223": 3, "SolNode153": 279, "SolNode907": 69, "SolNode60": 69, "SolNode25": 51, "SolNode119": 3, "SolNode82": 55, "SolNode79": 24, "SolNode74": 51, "SolNode121": 51, "SolNode70": 55, "SolNode149": 163, "SolNode43": 51, "SolNode75": 24, "SolNode196": 177, "SolNode147": 163, "SolNode83": 69, "SolNode56": 51, "SolNode23": 18, "SolNode98": 69, "SolNode6": 52, "SolNode67": 55, "SolNode146": 163, "SolNode128": 18, "SolNode27": 24, "SolNode100": 51, "SolNode12": 3, "SolNode19": 49, "SolNode903": 24, "SolNode59": 24, "SolNode39": 24, "SolNode144": 163, "SolNode104": 41, "SolNode85": 20, "SolNode1": 52, "SolNode905": 51, "SolNode87": 51, "SolNode65": 45, "SettlementNode11": 157, "SolNode51": 51, "SolNode42": 55, "SolNode58": 51, "SolNode76": 51, "SolNode195": 177, "SettlementNode20": 100, "SolNode125": 51, "SolNode61": 24, "SolNode162": 279, "SolNode164": 279, "SolNode177": 177, "SolNode93": 55, "SolNode188": 177, "SettlementNode10": 157, "SolNode141": 163, "SolNode101": 18, "SolNode140": 163, "SolNode220": 138, "SolNode118": 52, "SolNode130": 3, "SolNode49": 52, "SolNode139": 163, "SolNode109": 18, "SolNode26": 24, "SolNode138": 163, "SolNode103": 3, "SolNode63": 24, "SolNode89": 24, "SolNode191": 177, "SolNode36": 51, "SolNode193": 100, "SolNode126": 51, "SolNode38": 51, "SettlementNode12": 157, "SolNode902": 18, "SolNode209": 138, "SolNode210": 138, "SolNode175": 279, "SolNode189": 177, "SolNode190": 177, "SolNode21": 51, "SolNode84": 52, "SolNode62": 52, "SolNode166": 279, "SolNode50": 55, "SolNode137": 163, "SolNode102": 51, "SolNode224": 3, "SolNode167": 279, "SolNode30": 51, "SolNode69": 69, "SolNode129": 24, "SolNode217": 138, "SolNode24": 24, "SolNode211": 138, "SolNode72": 51, "SolNode15": 24, "SolNode212": 138, "SolNode131": 163, "SolNode81": 51, "SolNode906": 55, "SolNode226": 3, "SolNode228": 24, "SolNode17": 52, "SolNode127": 52, "SolNode114": 44, "SolNode48": 51, "SolNode18": 55, "SettlementNode1": 157, "SolNode9": 69, "SolNode184": 177, "SolNode908": 52, "SolNode57": 52, "SolNode171": 279, "SolNode187": 177, "SettlementNode15": 157, "SettlementNode14": 157, "SettlementNode2": 157, "SolNode173": 279, "SolNode214": 138, "SolNode46": 51, "SolNode122": 69, "SettlementNode3": 157, "SolNode225": 3, "SolNode34": 69, "SolNode904": 51, "SolNode20": 55, "SolNode22": 18, "SolNode32": 55, "SolNode11": 51, "SolNode740": 55, "SolNode10": 51, "SolNode53": 51, "SolNode135": 163, "SolNode96": 55, "SolNode105": 69, "SolNode108": 25, "SolNode78": 52, "SolNode450": 18, "SolNode14": 51, "SolNode64": 69, "SolNode66": 18, "SolNode123": 18, "SolNode215": 138, "SolNode216": 138, "SolNode68": 51, "SolNode107": 18, "SolNode239": 50, "SolNode183": 177, "SolNode99": 51, "SolNode172": 279, "SolNode199": 177,"TauNode102": 250, "TauNode104": 150, "TauNode112": 150, "TauNode124": 150, "TauNode122": 150, "TauNode120": 150, "TauNode151": 150, "TauNode152": 150, "TauNode153": 250, "TauNode154": 150, "TauNode155": 150, "TauNode156": 150,};

const PET_CATEGORY_MAP = {
	[WF.TYPES.companion_category.moa]:				WF.TYPES.companion.robotic,
	[WF.TYPES.companion_category.hound]:			WF.TYPES.companion.robotic,
	[WF.TYPES.companion_category.kubrow]:			WF.TYPES.companion.beast,
	[WF.TYPES.companion_category.kavat]:			WF.TYPES.companion.beast,
	[WF.TYPES.companion_category.predasite]:	WF.TYPES.companion.deimos,
	[WF.TYPES.companion_category.vulpaphyla]:	WF.TYPES.companion.deimos
};


// RULES

const EPHEMERA_RULES = [
	{ test: n => n.startsWith("/Lotus/Upgrades/Skins/Effects/Kuva"),					type: WF.TYPES.ephemera.vengeful },
	{ test: n => n.startsWith("/Lotus/Upgrades/Skins/Effects/Corpus"),				type: WF.TYPES.ephemera.sister },
	{ test: n => n.startsWith("/Lotus/Upgrades/Skins/Effects/InfestedLich"),	type: WF.TYPES.ephemera.coda },
	{ test: n => n.startsWith("/Lotus/Upgrades/Skins/Effects/Jade"),					type: WF.TYPES.ephemera.aspirus },
	{ test: n => n.startsWith("/Lotus/Upgrades/Skins/Effects/Ink"),						type: WF.TYPES.ephemera.atramentum },
	{ test: n => n.startsWith("/Lotus/Upgrades/Skins/Effects/Avatar"),				type: WF.TYPES.ephemera.body },
	{ test: n => n.startsWith("/Lotus/Upgrades/Skins/Effects/Conquera"),			type: WF.TYPES.ephemera.conquera },
	{ test: n => n.startsWith("/Lotus/Upgrades/Skins/Effects/Baro"),					type: WF.TYPES.ephemera.baro },

	// these two need to be before "/Footsteps"
	{ test: n => n.endsWith("FootstepsEasterEggs"),														type: WF.TYPES.ephemera.easter },
	{ test: n => n.endsWith("FootstepsEidolon") ||
							 n.endsWith("FootstepsMaple"),																type: WF.TYPES.ephemera.oneoff },

	{ test: n => n.endsWith("GarudaBloodEphemera") ||
							 n.endsWith("AshGeminiEphemera"),															type: WF.TYPES.ephemera.constellation },
	{ test: n => n.endsWith("HydroidDeluxeEphemera") ||
							 n.endsWith("DogDaysEphemera"),																type: WF.TYPES.ephemera.summer },
	{ test: n => n.endsWith("BatsEphemera") ||
							 n.endsWith("BatWingsEphemera") ||
							 n.endsWith("WebEphemera"),																		type: WF.TYPES.ephemera.halloween },
	{ test: n => n.endsWith("CupidWingsEphemera"),														type: WF.TYPES.ephemera.valentine },
	{ test: n => n.endsWith("SnowEphemera"),																	type: WF.TYPES.ephemera.winter },

	{ test: n => n.startsWith("/Lotus/Upgrades/Skins/Effects/Archon"),				type: WF.TYPES.ephemera.shard },
	{ test: n => n.startsWith("/Lotus/Upgrades/Skins/Effects/Footsteps"),			type: WF.TYPES.ephemera.step },
	{ test: n => n.startsWith("/Lotus/Upgrades/Skins/Effects/VoidAngel"),			type: WF.TYPES.ephemera.zariman },
];

const DOMESTIK_RULES = [
	{ test: n => n.endsWith("LisetPropCleaningDroneDaybreak") ||
							 n.endsWith("LisetPropCleaningDroneBeachcomber") ||
							 n.endsWith("DogDays2024LisetPropCleaningDroneBeachcomber") ,	type: WF.TYPES.domestik.dogday },
	{ test: n => n.endsWith("LisetPropCleaningDroneBaroPink") ||
							 n.endsWith("LisetPropCleaningDroneBaro") ||
							 n.endsWith("LisetPropCleaningDroneGrineer") ||
							 n.endsWith("LisetPropCleaningDroneDuviri"),									type: WF.TYPES.domestik.baro },
	{ test: n => n.endsWith("LisetPropCleaningDroneAshGemini") ||
							 n.endsWith("LisetPropCleaningDroneGarudaGemini"),						type: WF.TYPES.domestik.hunhow },
	{ test: n => n.endsWith("LisetPropCleaningDroneTenno"),										type: WF.TYPES.domestik.nightwave },
];

const TROPHY_RULES = [
	{ keyword: "BothRareBootTrophy",type: WF.TYPES.trophy.fish, trophy: WF.TYPES.trophy_fish.poe, suffix: " (Grineer)" },
	{ keyword: "CrewmanBootTrophy",	type: WF.TYPES.trophy.fish, trophy: WF.TYPES.trophy_fish.ov, suffix: " (Corpus)" },
	//{ keyword: "OrokinBootItem",	type: WF.TYPES.trophy.fish, trophy: WF.TYPES.trophy_fish.cd, suffix: " (Orokin)" }, // Trophy does not exist in game files
	{ keyword: "/Venus/",						type: WF.TYPES.trophy.fish, trophy: WF.TYPES.trophy_fish.ov }, // Covers Corpus, Solaris and Orokin fish of Orb Vallis
	{ keyword: "/Deimos/Fish",			type: WF.TYPES.trophy.fish, trophy: WF.TYPES.trophy_fish.cd },
	{ keyword: "/ShipDecos/Both",		type: WF.TYPES.trophy.fish, trophy: WF.TYPES.trophy_fish.poe }, // Eidolon fish have no dedicated folder
	{ keyword: "/ShipDecos/Day",		type: WF.TYPES.trophy.fish, trophy: WF.TYPES.trophy_fish.poe },
	{ keyword: "/ShipDecos/Night",	type: WF.TYPES.trophy.fish, trophy: WF.TYPES.trophy_fish.poe },
	{ keyword: "/Fish/Eidolon/",		type: WF.TYPES.trophy.fish, trophy: WF.TYPES.trophy_fish.poe }, // Legacy path, kept as a fallback
	{ keyword: "/ZARxTrophy",				type: WF.TYPES.trophy.zariman }
];

const FRAGMENT_PREX_RULES = [
	{ test: n => n.includes("/Emotions/"),					type: WF.TYPES.fragment_category.palladino },
	{ test: n => n.endsWith("/TarotCardTennoConI"),	type: WF.TYPES.fragment_category.warframe },
	{ test: n => n.includes("TennoCon"),						type: WF.TYPES.fragment_category.deimos },
	{ test: n => n.includes("Tenno"),								type: WF.TYPES.fragment_category.other },
];

const MISC_RULES = [
	{
		test: n => n.uniqueName.includes("/SUModularSecondarySet1/Barrel/") || 
							 n.uniqueName.includes("/InfKitGun/Barrels/"),
		map: n => mapWeapon(n, [WF.TYPES.weapon.primary, WF.TYPES.weapon.secondary], WF.TYPES.weapon_category.kitgun)
	},
	{
		test: n => n.uniqueName.includes("/Barrel/SentAmpSet") ||
							 n.uniqueName.includes("/Barrel/CorpAmpSet") ||
							 n.uniqueName.includes("SentAmpTrainingBarrel"),
		map: n => mapWeapon(n, WF.TYPES.weapon.primary, WF.TYPES.weapon_category.amp)
	},
	{
		test: n => n.uniqueName.includes("ADeck") ||
							 n.uniqueName.includes("BDeck") ||
							 n.uniqueName.includes("CDeck"),
		map: n => mapVehicle(n, WF.TYPES.vehicle.kdrive, XP60)
	},
	//{
	//	test: n => n.uniqueName.includes("/SongItems/"), // todo WFCD does not contain all songs
	//	map: n => console.log(n.uniqueName + "\t" + n.name)
	//	//map: n => mapSomachord(n)
	//},
	//{ test: n => n.type?.startsWith("Captura"), map: n => mapScene(n) }, // deactivated, WFCD does not provide enougt informations to types and subtypes without mapping everything manually
	{ test: n => n.type?.startsWith("Simulacrum"), map: n => mapSimulacrum(n) }
];

const MOD_COMPAT_RULES = [
	{ test: c => c.startsWith("Parazon"),		resolve: () => [WF.TYPES.mod_category.parazon] },
	{ test: c => c.startsWith("COMPANION"),	resolve: () => [WF.TYPES.mod_category.beast, WF.TYPES.mod_category.robotic] },
	{ test: c => c.startsWith("Archmelee"),	resolve: () => [WF.TYPES.mod_category.archmelee] },
	{ test: c => c.startsWith("Archgun"),		resolve: () => [WF.TYPES.mod_category.archgun] },
	{ test: c => c.startsWith("AURA"),			resolve: (_, subType) => [...subType, WF.TYPES.mod_category.aura] }
];

const MOD_RIVEN_RULES = [
	{ test: (raw) => raw.compatName?.includes("Companion"),	resolve: () => [WF.TYPES.mod_category.beast, WF.TYPES.mod_category.robotic] }, 
	{ test: (_, subType) => subType.includes("Zaw"),				resolve: () => [WF.TYPES.mod_category.melee] },
	{ test: (_, subType) => subType.includes("Kitgun"),			resolve: () => [WF.TYPES.mod_category.secondary] },
	{ test: (raw) => raw.compatName?.includes("Rifle") ||
									 raw.compatName?.includes("Shotgun"),		resolve: () => [WF.TYPES.mod_category.primary] }
];

const PET_RULES = [
	{
		test: n => n.endsWith("ChargerKubrowPetPowerSuit"),
		type: WF.TYPES.companion.beast,
		category: WF.TYPES.companion_category.kubrow
	},
	{
		test: n => n.endsWith("KhoraKavatPowerSuit") || n.endsWith("KhoraPrimeKavatPowerSuit"),
		type: WF.TYPES.companion.beast,
		category: WF.TYPES.companion_category.kavat
	}
];

const POSTER_RULES = [
	{ test: n => n.uniqueName.includes("NokkoMushroomScrawlPoster"),	type: WF.TYPES.poster.deepmines },
	{ test: n => n.uniqueName.includes("ShipDecos/Nokko"),						type: WF.TYPES.poster.nightcap },
	{ test: n => n.uniqueName.includes("ChildDrawing"),								type: WF.TYPES.poster.neewa },
	{ test: n => n.uniqueName.includes("ZarimanApartment"),						type: WF.TYPES.poster.zariman },
	{ test: n => n.uniqueName.includes("ShipDecos/Focus"),						type: WF.TYPES.poster.focus },
	{ test: n => n.uniqueName.includes("ShipDecos/Nightwave1999"),		type: WF.TYPES.poster.fable },
	{ test: n => n.uniqueName.includes("ShipDecos/JS2M"),							type: WF.TYPES.poster.hunhow },
	{ test: n => n.uniqueName.endsWith("YareliComicCoverPoster") ||
							 n.uniqueName.endsWith("DogDays2025Poster"),					type: WF.TYPES.poster.dogday },
	{ test: n => n.uniqueName.endsWith("FrameFighterPoster") ||
							 n.uniqueName.endsWith("FlappyZephyrPoster") ||
							 n.uniqueName.endsWith("OlliesCrashCoursePoster") ||
							 n.uniqueName.endsWith("WyrmiusPoster"),							type: WF.TYPES.poster.minigame },
	{ test: n => n.name.includes("On-Lyne"),													type: WF.TYPES.poster.coda },
	{ test: n => POSTER_BARO_END.some(element => n.uniqueName.endsWith(element)), type: WF.TYPES.poster.baro }
];

const SKIN_TYPE_DISPATCH_RULES = [
	{ test: (type, n) => type === "Fur Pattern" || 
											n.name.endsWith("Pattern"),	map: n => mapPetCosmetic(n, WF.TYPES.companion_cosmetic_type.fur_pattern) },
	{ test: type => type === "Fur Color",						map: n => mapPetCosmetic(n, WF.TYPES.companion_cosmetic_type.fur_color) },
	{ test: type => type === "Color Palette",				map: n => mapColorPalette(n) },
	{ test: type => type === "Emotes",							map: n => mapEmote(n) }
];

const SKIN_DISPATCH_RULES = [
	{ test: n => n.uniqueName.includes("TextureOverrides"),				map: n => mapMaterialStructure(n) },
	{ test: n => n.uniqueName.includes("ShipDecos/TarotCard"),		map: n => mapFragment(n, WF.TYPES.fragment.prex) },
	{ test: n => n.uniqueName.includes("ShipDecos/CorpusGreed"),	map: () => [] },
	{ test: n => n.uniqueName.includes("HoodOrnament"),						map: n => mapSumdali(n) },
	{ test: n => n.uniqueName.includes("MeleeDangles"),						map: n => mapSugatra(n) },
	{ test: n => n.uniqueName.endsWith("Syandana") ||
							 n.uniqueName.endsWith("Cape") ||
							 n.uniqueName.endsWith("Scarf") ||
							 n.uniqueName.includes("/Scarves/") ||
							 n.name.includes("Syandana"),											map: n => mapSyandana(n) },
	{ test: n => n.uniqueName.startsWith("/Lotus/Types/Items/Titles"),	map: () => [] },
	{ test: n => n.uniqueName.startsWith("/Lotus/Upgrades/Skins/Clan") ||
							 n.name.endsWith("Emblem"),															map: n => mapEmblem(n) },
	{ test: n => n.uniqueName.startsWith("/Lotus/Types/Items/ShipDecos/Vignettes"),					map: n => mapArticula(n) },
	{ test: n => n.uniqueName.startsWith("/Lotus/Types/Items/ShipDecos/MasteryTrophies/"),	map: n => mapTrophy(n, WF.TYPES.trophy.mastery) },
	{ test: n => n.uniqueName.startsWith("/Lotus/Types/Items/ShipDecos/PlanetTrophies/"),		map: n => mapTrophy(n, WF.TYPES.trophy.planet) },
	{ test: n => n.uniqueName.startsWith("/Lotus/Types/Items/ShipDecos/Focus/") ||
							 n.uniqueName.includes("NokkoMushroomScrawlPoster") ||
							 n.uniqueName.includes("ChildDrawing"),						map: n => mapPoster(n) },
	{ test: n => n.uniqueName.startsWith("/Lotus/Types/Items/Arcade/"),							map: n => mapArcade(n) },
	{ test: n => n.uniqueName.includes("TauRankMedal/TauRankMedal"),								map: n => mapEvolveCosmetic(n, WF.TYPES.skin_evolve.insign) },
	{ test: n => n.name.includes("Poster"),						map: n => mapPoster(n) },
	{ test: n => n.name.includes("Floof"),						map: n => mapFloof(n) },
	{ test: n => n.name.includes("Ephemera"),					map: n => mapEphemera(n) },
	{ test: n => n.name.includes("Drone"),						map: n => mapDomestik(n) },
	{ test: n => n.name.includes("Signa"),						map: n => mapSigna(n) },
	{ test: n => n.uniqueName.includes("Motorcycle"),	map: n => mapAtomicycleCosmetic(n) },
	{ test: n => n.uniqueName.includes("TennoCon") ||
							 n.uniqueName.includes("Tennocon"),		map: () => [] },
	{ test: n => n.uniqueName.endsWith("BobbleHead"),	map: n => mapBobbleHead(n) },
	{ test: n => n.uniqueName.startsWith("/Lotus/Upgrades/Skins/Liset") ||
							 n.uniqueName.endsWith("LisetSkinTwitch"),	map: n => mapLandingCraftCosmetic(n)},
	{ test: n => n.uniqueName.includes("Trophy"), 					map: n => mapTrophy(n)},
	{ test: n => n.uniqueName.includes("Kubrows/Collars"),	map: n => mapPetCosmetic(n, WF.TYPES.companion_cosmetic_type.collar)},
	{ test: n => n.uniqueName.includes("/Horse/"),					map: n => mapKaithCosmetic(n)},
	{ test: n => n.uniqueName.includes("Helm"),							map: n => mapHelmetCosmetic(n)},
	{ test: n => n.uniqueName.includes("/KDrive/"),					map: n => mapKdriveCosmetic(n, WF.TYPES.kdrive.skin)},
	{ test: n => n.uniqueName.includes("/Hoverboard/"),			map: n => mapKdriveCosmetic(n, WF.TYPES.kdrive.scrawl)},
];

const SKIN_TYPE_MAP_RULES = [
	{ test: n => n.name.endsWith("Animation Set"),	type: WF.TYPES.skin_type.animation },
	{ test: n => n.name.endsWith("Wings"),					type: WF.TYPES.skin_type.wing },
	{ test: n => n.name.endsWith("Mask"),						type: WF.TYPES.skin_type.mask },
	{ test: n => n.name.endsWith("Tail"),						type: WF.TYPES.skin_type.tail },
	{ test: n => n.name.endsWith("Plate") ||
								 n.name.endsWith("Plates"),				type: WF.TYPES.skin_type.plate },
	{ test: n => n.name.endsWith("Guard") ||
								 n.name.endsWith("Guards"),				type: WF.TYPES.skin_type.guard },
	{ test: n => n.name.endsWith("Skin"),						type: WF.TYPES.skin_type.skin },
	{ test: n => n.name.endsWith("Armor"),
		type: WF.TYPES.skin_type.armor,
		onMatch: n => {
			if (n.uniqueName.includes("Kubrows") || n.uniqueName.includes("Catbrows")) {
				return mapPetCosmetic(n, WF.TYPES.companion_cosmetic_type.armor);
			}
		} },
	{ test: n => n.name.endsWith("Holster"),	type: WF.TYPES.skin_type.holster },
	{ test: n => n.name.endsWith("Sleeves"),	type: WF.TYPES.skin_type.sleeve },
	{ test: n => n.name.endsWith("Leggings"),	type: WF.TYPES.skin_type.legging },
	{ test: n => n.name.endsWith("Hood"),			type: WF.TYPES.skin_type.hood },
	{ test: n => n.name.endsWith("Ink"),			type: WF.TYPES.skin_type.ink },
	{ test: n => n.name.endsWith("Oculus"),		type: WF.TYPES.skin_type.oculus },
	{ test: n => n.name.endsWith("Pauldrons") ||
							 n.name.endsWith("Pauldron"),	type: WF.TYPES.skin_type.pauldron },
	{ test: n => n.name.endsWith("Suit"),			type: WF.TYPES.skin_type.suit },
	{ test: n => n.name.endsWith("Greaves"),	type: WF.TYPES.skin_type.greaves }
];

const SIGNA_RULES = [
	{ test: n => n.endsWith("GarudaBloodCrown") || 
							 n.endsWith("ProtoAshCrown"),						type: WF.TYPES.signa.hunhow },
	{ test: n => n.endsWith("KiTeerSignaCrown"),				type: WF.TYPES.signa.baro },
	{ test: n => n.endsWith("OrfeoSignaCrown"),					type: WF.TYPES.signa.nightwave },
	{ test: n => n.endsWith("Dex2026LotusHaloCrown") ||
							 n.endsWith("IsleweaverEventCrownA") ||
							 n.endsWith("IsleweaverEventCrownB") ||
							 n.endsWith("IsleweaverEventCrownC") ||
							 n.endsWith("LaurelHaloCrown"),					type: WF.TYPES.signa.event }
];

const SHIP_DECORATION_RULES = Object.freeze([
	{ test: (item) => item.name.includes("Zariman") || item.uniqueName.includes("Zariman"),	type: WF.TYPES.ship_decoration.zariman, },
	{ test: (item) => item.name.includes("Duviri")  || item.uniqueName.includes("Duviri"),	type: WF.TYPES.ship_decoration.duviri, },
	{ test: (item) => item.name.includes("Solaris") || item.uniqueName.includes("Solaris"),	type: WF.TYPES.ship_decoration.solaris, },
	{ test: (item) => item.name.includes("Entrati") || item.uniqueName.includes("Entrati"),	type: WF.TYPES.ship_decoration.entrati, },
	{ test: (item) => item.uniqueName.includes("Operator/School"),													type: WF.TYPES.ship_decoration.focus, },
	{ test: (item) => item.uniqueName.includes("Nokko"),																		type: WF.TYPES.ship_decoration.nokko, },
	{ test: (item) => item.uniqueName.includes("Conquera"),																	type: WF.TYPES.ship_decoration.conquera, },
	{ test: (item) => item.uniqueName.includes("/TauFornax/"),															type: WF.TYPES.ship_decoration.fornax, },
	{ test: (item) => item.name.includes("Stencil"), category: WF.CATEGORY.stencil.name,		type: null,},
]);

const WEAPON_EXCLUSION_RULES = [
	n => n.uniqueName.includes("TnDoppelgangerGrimoire") || 
			(n.uniqueName.includes("Pets/ZanukaPets") && !SENTINEL_EXCEPTION.some(element => n.uniqueName.includes(element))),
	n => n.uniqueName.includes("/Lotus/Weapons/Ostron/Melee/Modular") && 
			!n.uniqueName.includes("/Tips/PvPVariant") && 
			!n.uniqueName.includes("/Tip/Tip")
];

const WEAPON_RESOLVE_RULES = [
	{ test: n => n.uniqueName.includes("/SentinelWeapons/"),
		resolve: n => mapSentinel(n, WF.TYPES.companion_category.sentinel_weapon, XP30) },
	{ test: n => n.uniqueName.includes("Pets/ZanukaPets"),
		resolve: n => mapSentinel(n, WF.TYPES.companion_category.hound_weapon, XP30) },
	{ test: n => n.uniqueName.includes("/MoaPets/MoaPetComponents/"),
		resolve: n => mapSentinel(n, WF.TYPES.companion_category.moa_weapon, XP30) },
	{ test: n => n.uniqueName.includes("/Melee/Modular"),
		set: () => ({ type: WF.TYPES.weapon.melee, category: WF.TYPES.weapon_category.zaw }) },
	{ test: n => n.uniqueName.includes("/InfKitGun/Barrels/") || n.uniqueName.includes("/SUModularSecondarySet1/Barrel/"),
		set: () => ({ type: WF.TYPES.weapon.secondary, category: WF.TYPES.weapon_category.kitgun }) },
	{ test: n => n.uniqueName.includes("DrifterPistolPlayerWeapon"),
		set: () => ({ type: WF.TYPES.weapon.primary, category: WF.TYPES.weapon_category.amp }) }
];

//

const NULL = null;

//

const CATEGORY_MAPPERS = {
	"Adversary"				: mapAdversary,
	"AirSupport"			: mapAirSupport,
	"Ante"						: mapAnte,
	"Arcade"					: mapArcade,
	"Arcanes"					: mapArcane,
	"Arch-Gun"				: mapArchGun,
	"Arch-Melee"			: mapArchMelee,
	"Archweapon"			: mapArchweapon,
	"Archwing"				: mapArchwing,
	"ArtGallery"			: mapArtGallery,
	"Articula"				: mapArticula,
	"Challenge"				: mapChallenge,
	"Domestik"				: mapDomestik,
	"Emblem"					: mapEmblem,
	"Emote"						: mapEmote,
	"Enemy"						: mapEnemy,
	"EnemyCustom"			: mapEnemyCustom,
	"Ephemera"				: mapEphemera,
	"FieldGuide"			: mapFieldGuide,
	"Fish"						: mapFish,
	"Floof"						: mapFloof,
	"FocusSchool"			: mapFocusSchool,
	"Fragment"				: mapFragment,		
	"Framefighter"		: mapFramefighter,
	"Gear"						: mapGear,
	"Glyphs"					: mapGlyph,
	"Helminth"				: mapHelminth,
	"Honoria"					: mapHonoria,
	"Intrinsic"				: mapIntrinsic,
	"Melee"						: mapMelee,
	"Misc"						: mapMisc,
	"Mods"						: mapMod,
	"Node"						: mapNode,
	"Object"					: mapObject,
	"PeelyPix"				: mapPeelyPix,
	"Pets"						: mapPet,
	"Poster"					: mapPoster,
	"Primary"					: mapPrimary,
	"Quests"					: mapQuest,
	"Railjack"				: mapArmament,
	"Relics"					: mapRelic,
	"ResearchEntries"	: mapResearchEntries,
	"Resources"				: mapResource,
	"Scene"						: mapScene,
	"Secondary"				: mapSecondary,
	"Sentinels"				: mapSentinel,
	"Sigils"					: mapSigil,
	"Signa"						: mapSigna,
	"Simulacrum"			: mapSimulacrum,
	"Skins"						: mapSkin,
	"Somachord"				: mapSomachord,
	"Sugatra"					: mapSugatra,
	"Sumdali"					: mapSumdali,
	"Syandana"				: mapSyandana,
	"Trophy"					: mapTrophy,
	"Vehicle"					: mapVehicle,
	"Warframes"				: mapWarframe,
	"Weapon"					: mapWeapon,
};

//

WF.generators.push({
	id: "all",
	label: "All.json (WFCD)",

	run: function (rawItems) {
		if(!Array.isArray(rawItems)) {
			throw new Error("All.json must be from WFCD.");
		}
		
		const startTime = performance.now();
		
		rawItems = rawItems.concat(CUSTOM_ENTRIES);
		
		const entries = rawItems.flatMap(mapItem);
		
		const endTime = performance.now();
		const duration = (endTime - startTime).toFixed(2);
		
		return buildFileContent(entries, rawItems.length, duration);
	},
});

function mapItem(raw) {
	const isExcluded = GLOBAL_EXCLUDE_INC.some(element => raw.uniqueName.includes(element)); // sorry, no weird items
	if(isExcluded) return [];
	
	const mapper = CATEGORY_MAPPERS[raw.category] || mapUnknown;
	return mapper(raw);
}

//

function mapUnknown(raw) {
	return [entry(raw, WF.CATEGORY.UNKNOWN.name, NULL, { source_category: raw.type || "unknown" })];
}

//

function mapAdversary(raw, type) {
	const newRaw = { ...raw };
	newRaw.uniqueName += "MaxValence";
	newRaw.name += " (60%)";
	return entry(newRaw, WF.CATEGORY.adversary.name, type);
}

function mapAirSupport(raw) {
	const key = raw.uniqueName.split('/').pop();
	const typeField = AIRSUPPORT_MAPPING_END[key] ?? NULL;
	return [entry(raw, WF.CATEGORY.airsupport.name, typeField)];
}

function mapAnte(raw) {
	const typeField = raw.type ? `${cleanText(raw.type)}` : NULL;
	const isUnlocked = raw.unlockAt || NULL; 
	return entry(raw, WF.CATEGORY.ante.name, typeField, { ...(isUnlocked && { unlockAt: isUnlocked }) }); 
}

function mapArcade(raw) {
	return [entry(raw, WF.CATEGORY.arcade.name, NULL)];
}

function mapArcane(raw) {
	let	 rarityField	 = cleanText(raw.rarity) || NULL;
	let	 typeField = raw.type ? `${cleanText(raw.type.split(" ")[0])}` : NULL;
	let	 level				 = raw.levelStats ? raw.levelStats.length - 1 : 0;
	if(typeField === "Bow" || typeField === "Shotgun") typeField = WF.TYPES.arcane.primary;
	const newRaw = { ...raw, name: `${raw.name} [${level}/${level}]` };
	return [entry(newRaw, WF.CATEGORY.arcane.name, typeField, { rarity: rarityField })];
}

function mapArchGun(raw) { return mapArchweapon(raw, WF.TYPES.archweapon.archgun); }

function mapArchMelee(raw) { return mapArchweapon(raw, WF.TYPES.archweapon.archmelee); }

function mapArchweapon(raw, type) {
	const xpReward = raw.name.includes("Kuva") ? XP40 : XP30;
	const isVaulted = getIsVaulted(raw);
	const returnValue = [entry(raw, WF.CATEGORY.archweapon.name, type, { mastery_xp: xpReward, ...(isVaulted && { vaulted: isVaulted }) })];

	if (raw.tags) {
		for (const { tag, type: adversaryType } of ARCHWEAPON_ADVERSARY_MAP) {
			if (raw.tags.includes(tag)) returnValue.push(mapAdversary(raw, adversaryType));
		}
	}
	return returnValue;
}

function mapArchwing(raw) { return mapVehicle(raw, WF.TYPES.vehicle.archwing, XP60); }

function mapArchwingCosmetic(raw) {
	return [entry(raw, WF.CATEGORY.archwing_cosmetic.name, NULL)];
}

function mapArmament(raw) {
	if(ARMAMENT_EXCLUDE_END.some(element => raw.uniqueName.endsWith(element))) return [];
	
	const foundIndex = RAILJACK_TIERS_END.findIndex(tier => raw.uniqueName.endsWith(tier));
	const indexTier = foundIndex === -1 ? 0 : 1;
	let typeField = NULL;
	let armament_type = NULL;
	
	if(indexTier > 0 && RAILJACK_EXCLUDE_END.findIndex(tier => raw.uniqueName.endsWith(tier)) >= 0) return [];
	
	let armamentRaw = raw;
	if(indexTier > 0) { // fix mk tier, Mk Iii => Mk III
		const words = raw.name.split(" ");
		words[words.length - 1] = words[words.length - 1].toUpperCase();
		armamentRaw = { ...raw, name: `${words.join(" ")} (60%)` };
		typeField = words[0];
		armament_type = words[1];
	}
	
	return [entry(armamentRaw, WF.CATEGORY.armament.name, typeField, { ...(armament_type && { armament_type: armament_type }) })];
}

function mapArtGallery(raw) { return [entry(raw, WF.CATEGORY.artgallery.name, NULL)]; }

function mapArticula(raw) { return [entry(raw, WF.CATEGORY.articula.name, NULL)]; }

function mapAtomicycleCosmetic(raw) { return [entry(raw, WF.CATEGORY.atomicycle_cosmetic.name, NULL)]; }

function mapBobbleHead(raw) {
	if(SET_BOBBLEHEAD_EXCLUDE_END.has(getLastSegment(raw.uniqueName))) return[]; // todo Wolf of Saturn Six is WolfBobbleHead ?
	return [entry(raw, WF.CATEGORY.bobblehead.name, NULL)];
}

function mapChallenge(raw) {
	const isUnlocked = raw.unlockAt || NULL; 
	return [entry(raw, WF.CATEGORY.challenge.name, NULL, { ...(isUnlocked && { unlockAt: isUnlocked }) })]; 
}

function mapColorPalette(raw) {
	if(COLOR_EXCLUDE_END.some(element => raw.uniqueName.endsWith(element))) return [];
	return [entry(raw, WF.CATEGORY.color_palette.name, NULL)];
}

function mapDomestik(raw) {
	if (DOMESTIK_EXCLUDE_END.some(element => raw.uniqueName.endsWith(element))) return [];

	const matched = DOMESTIK_RULES.find(rule => rule.test(raw.uniqueName));
	const typeField = matched ? matched.type : NULL;

	return [entry(raw, WF.CATEGORY.domestik.name, typeField)];
}

function mapEmblem(raw) {
	if(EMBLEM_EXCLUDE_END.some(element => raw.uniqueName.endsWith(element))) return [];
	const isFounder = getIsFounder(raw.uniqueName);
	const isTrial		= getIsTrial(raw.uniqueName);
	const isSkull		= getIsSkull(raw.uniqueName);
	let conclaveItem = raw.uniqueName.endsWith("HolidayDeathMatchBadgeItem");
	return [entry(raw, WF.CATEGORY.emblem.name, NULL, 
		{ ...(isFounder && { founder: isFounder }), ...(isTrial && { trial: isTrial }), 
		  ...(isSkull && { skull: isSkull }),				...(conclaveItem && { conclave: conclaveItem }) })];
}

function mapEmote(raw) {
	if(EMOTE_EXCLUDE_END.some(element => raw.uniqueName.endsWith(element))) return [];
	return [entry(raw, WF.CATEGORY.emote.name, NULL)]; 
}

function mapEnemy(raw) { return []; }

function mapEnemyCustom(raw) { 
	const typeField			= raw.type ? `${cleanText(raw.type.split(" ")[0])}` : NULL;
	const isUnlocked		= raw.unlockAt || NULL; 
	const isBrokenCodex	= raw.brokenCodex || NULL; 
	return [entry(raw, WF.CATEGORY.enemy.name, typeField, { ...(isUnlocked && { unlockAt: isUnlocked }), ...(isBrokenCodex && { brokenCodex: isBrokenCodex }) })]; 
}

function mapEphemera(raw) {
	if (EPHEMERA_EXCLUDE_END.some(element => raw.uniqueName.endsWith(element))) return [];

	const matched = EPHEMERA_RULES.find(rule => rule.test(raw.uniqueName));
	const typeField = matched ? matched.type : WF.TYPES.ephemera.oneoff;

	return [entry(raw, WF.CATEGORY.ephemera.name, typeField)];
}

function mapEvolveCosmetic(raw, type) {
	let evolveRaw = raw;

	if (type === WF.TYPES.skin_evolve.insign) {
		const words = raw.name.split(" ");
		if (words.length > 1) words[1] = words[1].toUpperCase();
		evolveRaw = { ...raw, name: words.join(" ") };
	}

	return [entry(evolveRaw, WF.CATEGORY.evolve_cosmetic.name, type)];
}

function mapFieldGuide(raw) {
	const typeField = raw.type ? `${cleanText(raw.type)}` : NULL;
	return [entry(raw, WF.CATEGORY.field_guide.name, typeField)];
}

function mapFish(raw) {	return []; }

function mapFloof(raw) {
	if(FLOOF_EXCLUDE_END.some(element => raw.uniqueName.endsWith(element))) return [];
	return [entry(raw, WF.CATEGORY.floof.name, NULL)];
}

function mapFocusSchool(raw) {
	const schoolField = raw.polarity ? `${cleanText(raw.polarity)}` : NULL;
	const schoolAbility = entry(raw, WF.CATEGORY.focusschool.name, schoolField);
	const isWayBoundAbility = FOCUS_WAYBOUND_END.some(element => raw.uniqueName.endsWith(element));

	if(isWayBoundAbility) {
			const wayBoundRaw = { ...raw, uniqueName: `${raw.uniqueName}WayBound`, name: `${raw.name} (Way-Bound)` };
			return [schoolAbility, entry(wayBoundRaw, WF.CATEGORY.focusschool.name, schoolField)];
	}

	return [schoolAbility];
}

function mapFragment(raw, type) {
	if(FRAGMENT_EXCLUDE_INC.some(element => raw.uniqueName.endsWith(element))) return [];
	
	let subType = null;
	let isFragmentCodex = null;
	const resolvedType = type ?? (raw.type ? cleanText(raw.type) : null);

	if (resolvedType === WF.TYPES.fragment.prex) {
		const matchedRule = FRAGMENT_PREX_RULES.find(rule => rule.test(raw.uniqueName));
		isFragmentCodex = !PREX_CARD_IS_IN_CODEX_END.some(element => raw.uniqueName.endsWith(element)) ? WF.TYPES.fragment_codex.other : WF.TYPES.fragment_codex.codex;
		subType = matchedRule ? matchedRule.type : WF.TYPES.fragment_category.warframe;
	}

	return [entry(raw, WF.CATEGORY.fragment.name, resolvedType, { ...(subType && { fragment_category: subType }), ...(isFragmentCodex && { fragment_codex: isFragmentCodex }) })];
}

function mapFramefighter(raw) {
	const newRaw = { ...raw };
	newRaw.uniqueName += "FrameFighter";
	return entry(newRaw, WF.CATEGORY.framefighter.name, NULL);
}

function mapGear(raw) {
	return [];
}

function mapGlyph(raw) {
	if(SET_GLYPH_EXCLUDE_END.has(getLastSegment(raw.uniqueName))) return[];
	return [entry(raw, WF.CATEGORY.glyph.name, NULL)];
}

function mapHelmetCosmetic(raw) {
	if(SET_HELMET_EXCLUDE_END.has(getLastSegment(raw.uniqueName))) return [];
	const isOldArcaneHelmet = getOldArcaneHelmet(raw.uniqueName);
	return [entry(raw, WF.CATEGORY.helmet_cosmetic.name, NULL, { ...(isOldArcaneHelmet && { oldArcane: isOldArcaneHelmet }) })];
}

function mapHelminth(raw) {
	const typeField = raw.type ? `${cleanText(raw.type)}` : NULL;
	return [entry(raw, WF.CATEGORY.helminth.name, typeField)];
}

function mapHonoria(raw) {
	const typeField = raw.type ? `${cleanText(raw.type)}` : NULL;
	const isUnlocked = raw.unlockAt || NULL; 
	const isFounder = getIsFounder(raw.uniqueName);
	const isTrial		= getIsTrial(raw.uniqueName);
	return [entry(raw, WF.CATEGORY.honoria.name, typeField, { ...(isUnlocked && { unlockAt: isUnlocked }), ...(isTrial && { trial: isTrial }), ...(isFounder && { founder: isFounder }) })];
}

function mapIntrinsic(raw) {
	const typeField = raw.type ? `${cleanText(raw.type)}` : NULL;
	const category = raw.uniqueName.split('/').pop().replace(/\d+$/, '').toLowerCase();
	return [entry(raw, WF.CATEGORY.intrinsic.name, typeField, { intrinsic_category: category, mastery_xp: 1500 })];
}

function mapKaithCosmetic(raw) {
	if(KAITHE_EXCLUDE_END.some(element => raw.uniqueName.endsWith(element))) return[];
	return [entry(raw, WF.CATEGORY.kaithe_cosmetic.name, NULL)];
}

function mapKdriveCosmetic(raw, typeField) {
	return [entry(raw, WF.CATEGORY.kdrive_cosmetic.name, typeField)];
}

function mapLandingCraftCosmetic(raw) {
	const typeField = Object.keys(WF.TYPES.skin_landing).find((key) => raw.name.includes(WF.TYPES.skin_landing[key]));
	return [entry(raw, WF.CATEGORY.landing_cosmetic.name, typeField)];
}

function mapMaterialStructure(raw) {
	if(MATERIAL_EXCLUDE_END.some(element => raw.uniqueName.endsWith(element))) return[];
	return [entry(raw, WF.CATEGORY.material_struct.name, NULL)]; 
}

function mapMelee(raw) {
	return mapWeapon(raw, WF.TYPES.weapon.melee, NULL); 
}

function mapMisc(raw) {
	const matchedRule = MISC_RULES.find(rule => rule.test(raw));
	return matchedRule ? matchedRule.map(raw) : [];
}

function mapMod(raw) { // I know it's a fuc**ng mess
	const isExcludedByEnd = MOD_EXCLUDE_END.some(element => raw.uniqueName.endsWith(element)) && 
												 !MOD_DO_NOT_EXCLUDE.some(element => raw.uniqueName.includes(element));
	if (MOD_EXCLUDE_INC.some(element => raw.uniqueName.includes(element)) || isExcludedByEnd) return [];
	if (raw.name.endsWith("setmod")) return []; // todo : could be temporary; the name might evolve in the future

	if (raw.uniqueName.startsWith("/Lotus/Upgrades/Focus")) return mapFocusSchool(raw); // or should I use subType === "Focus Way" ?

	let typeField = [WF.TYPES.mod.pve];
	let conclaveItem = false;

	if (MOD_PVEVP_END.some(element => raw.uniqueName.endsWith(element))) {
		typeField.push(WF.TYPES.mod.pvp);
	} else if (raw.uniqueName.includes("PvP")) {
		typeField = [WF.TYPES.mod.pvp];
		conclaveItem = true;
	}

	let subType = raw.type ? [cleanText(raw.type.split(" ")[0])] : [null];

	if (MOD_IS_AUGMENT_END.some(element => raw.uniqueName.endsWith(element))) {
		subType.push(WF.TYPES.mod_category.augment);
	}

	if (raw.compatName) {
		const compatLower = raw.compatName.toLowerCase();

		if (raw.uniqueName.includes("/BeastWeapon/") || MOD_IS_MELLE_END.some(element => raw.uniqueName.endsWith(element))) {
			subType = [WF.TYPES.mod_category.beast];
		} else if (raw.uniqueName.startsWith("/Lotus/Upgrades/CosmeticEnhancers/Peculiars")) {
			subType.push(WF.TYPES.mod_category.warframe);
		} else if (subType.includes("Secondary") || MOD_IS_SECONDARY_INC.some(element => compatLower.includes(element))) {
			subType = [WF.TYPES.mod_category.secondary];
		} else if (subType.includes("Shotgun")) {
			subType = [WF.TYPES.mod_category.primary];
		} else if (subType.includes("Warframe") && compatLower.startsWith("melee")) {
			subType.shift();
			subType.push(WF.TYPES.mod_category.melee);
		} else if (subType.includes("Posture") || subType.includes("Stance")) {
			subType = [WF.TYPES.mod_category.stance];
		} else if (raw.compatName.startsWith("COMPANION")) {
			subType = [WF.TYPES.mod_category.beast, WF.TYPES.mod_category.robotic];
		} else if (raw.compatName.startsWith("AURA")) {
			if (!subType.includes(WF.TYPES.mod_category.aura)) {
				subType.push(WF.TYPES.mod_category.aura);
			}
		} else if (raw.compatName.startsWith("Parazon")) {
			subType = [WF.TYPES.mod_category.parazon];
		} else if (raw.compatName.startsWith("Archmelee")) {
			subType = [WF.TYPES.mod_category.archmelee];
		} else if (raw.compatName.startsWith("Archgun")) {
			subType = [WF.TYPES.mod_category.archgun];
		} else if (MOD_BEASTS_INC.some(element => compatLower.includes(element))) {
			subType = [WF.TYPES.mod_category.beast];
		} else if (MOD_ROBOTS_INC.some(element => compatLower.includes(element))) {
			subType = [WF.TYPES.mod_category.robotic];
		} else if (MOD_VEHICLES_INC.some(element => compatLower.includes(element))) {
			subType = [WF.TYPES.mod_category.vehicle];
		} else if (raw.uniqueName.includes("/Randomized/")) {
			if (raw.compatName.includes("Companion")) {
				subType = [WF.TYPES.mod_category.beast, WF.TYPES.mod_category.robotic];
			} else if (subType.includes("Zaw")) {
				subType = [WF.TYPES.mod_category.melee];
			} else if (subType.includes("Kitgun")) {
				subType = [WF.TYPES.mod_category.secondary];
			} else if (raw.compatName.includes("Rifle") || raw.compatName.includes("Shotgun")) {
				subType = [WF.TYPES.mod_category.primary];
			}
		}
	}

	if (raw.isUtility) subType.push(WF.TYPES.mod_category.exilus);

	if (subType[0] === "Tektolyst") {
		subType = [WF.TYPES.mod_category.antique];
	} else if (subType[0] === "Plexus") {
		subType = [WF.TYPES.mod_category.railjack];
		if (raw.uniqueName.endsWith("Matrix") || raw.uniqueName.endsWith("MatrixAura")) {
			subType.push(WF.TYPES.mod_category.aura);
		}
	}

	if (raw.uniqueName.startsWith("/Lotus/Upgrades/Grimoire/")) {
		if (raw.uniqueName.endsWith("AuraMod")) subType = [WF.TYPES.mod_category.exilus, WF.TYPES.mod_category.tome];
		else if (raw.uniqueName.endsWith("StrikeMod")) subType = [WF.TYPES.mod_category.tome];
	}

	const rarityField = (cleanText(raw.rarity) || null)?.toLowerCase() ?? null;
	const returnValue = [];

	if (MOD_IS_ATAGRAPH_END.some(element => raw.uniqueName.endsWith(element))) {
		const atagraph = { ...raw, uniqueName: `${raw.uniqueName}Atagraph`, name: `${raw.name} (Atagraph)` };
		returnValue.push(
			entry(atagraph, WF.CATEGORY.atagraph.name, typeField, {
				mod_category: WF.TYPES.mod_category.atagraph,
				rarity: rarityField,
				...(conclaveItem && { conclave: conclaveItem })
			})
		);
	}

	let fusionLimitField = raw.uniqueName.includes("/Randomized/") ? 0 : (raw.fusionLimit ?? -1);
	const endoCostToMax = getEndoCost(rarityField, fusionLimitField);

	let modRaw = raw;
	if (fusionLimitField !== 0) {
		const maxRank = fusionLimitField < 0 ? "?" : fusionLimitField;
		modRaw = { ...raw, name: `${raw.name} (${maxRank}/${maxRank})` };
	}

	returnValue.push(
		entry(modRaw, WF.CATEGORY.mod.name, typeField, {
			mod_category: subType,
			rarity: rarityField,
			fusionLimit: fusionLimitField,
			endoSpent: endoCostToMax,
			...(conclaveItem && { conclave: conclaveItem })
		})
	);

	return returnValue;
}

function mapNecramechCosmetic(raw) {
	if(NECRAMECH_EXCLUDE_END.some(element => raw.uniqueName.endsWith(element))) return[];
	return [entry(raw, WF.CATEGORY.necramech_cosmetic.name, NULL)];
}

function mapNode(raw) {
	const match = Object.entries(NODE_LOCATIONS).find(([prefix]) => raw.uniqueName.includes(prefix));
	let system = match ? match[1] : NULL;
	const spRaw = { ...raw, uniqueName: `${raw.uniqueName}SP`, name: `${raw.name} (SP)` };
	let planetField = raw.systemName ? raw.systemName.toLowerCase() : NULL;
	let returnValue = [];
	let xpReward = NODE_MAPPING[raw.uniqueName] || 0;
	
	if(planetField && planetField.includes(WF.TYPES.node_solar.dark)) {
		planetField = WF.TYPES.node_solar.dark;
	}
	
	if(raw.uniqueName.includes("Junction")) xpReward = 1000;

	returnValue.push(entry(raw	, WF.CATEGORY.node.name, system, { node_solar: planetField, node_difficulty: WF.TYPES.node_difficulty.normal, ...(xpReward && { mastery_xp: xpReward }) }));
	returnValue.push(entry(spRaw, WF.CATEGORY.node.name, system, { node_solar: planetField, node_difficulty: WF.TYPES.node_difficulty.steel, ...(xpReward && { mastery_xp: xpReward }) }));

	return returnValue;
}

function mapObject(raw) { 
	const typeField	 = raw.type ? `${cleanText(raw.type.split(" ")[0])}` : NULL;
	const isUnlocked = raw.unlockAt || NULL; 
	const isBrokenCodex	= raw.brokenCodex || NULL; 
	return [entry(raw, WF.CATEGORY.object.name, typeField, { ...(isUnlocked && { unlockAt: isUnlocked }), ...(isBrokenCodex && { brokenCodex: isBrokenCodex }) })]; 
}

function mapPeelyPix(raw) { 
	let typeField = raw.type ? [`${cleanText(raw.type.split(" ")[0])}`] : [NULL];
	return [entry(raw, WF.CATEGORY.peelypix.name, typeField)];
}

function mapPet(raw) {
	const rank = getIsPrime(raw);
	let type = null;
	let category = null;

	const matchedException = PET_RULES.find(rule => rule.test(raw.uniqueName));

	if (matchedException) {
		type = matchedException.type;
		category = matchedException.category;
	} else {
		category = raw.name.split(" ")[1]?.toLowerCase() ?? null;
		type = PET_CATEGORY_MAP[category] ?? null;

		if (!type) return [];
	}

	return entry(raw, WF.CATEGORY.companion.name, type, { companion_category: category, rank: rank, mastery_xp: XP60 });
}

function mapPetCosmetic(raw, subType) {
	let type = raw.uniqueName.includes("Kubrow") ? WF.TYPES.companion_cosmetic.kubrow : WF.TYPES.companion_cosmetic.kavat;
	
	switch(subType) {
		case WF.TYPES.companion_cosmetic_type.fur_color:
			 if(SET_FUR_COLOR_EXCLUDE_END.has(getLastSegment(raw.uniqueName))) return[];
			 type = [WF.TYPES.companion_cosmetic.kubrow, WF.TYPES.companion_cosmetic.kavat]; // each one can use the fur color of each other
		break;
		case WF.TYPES.companion_cosmetic_type.fur_pattern:
			 if(FUR_PATTERN_EXCLUDE_END.some(element => raw.uniqueName.endsWith(element))) return[];
		break;
		case WF.TYPES.companion_cosmetic_type.armor:
			if(PET_ARMOR_EXCLUDE_END.some(element => raw.uniqueName.endsWith(element))) return[];
		break;
	}
	
	return [entry(raw, WF.CATEGORY.companion_cosmetic.name, type, { ...(subType && { companion_cosmetic_type: subType }) })];
}

function mapPoster(raw) {
	if (POSTER_EXCLUDE_END.some(element => raw.uniqueName.endsWith(element))) return [];

	const matchedRule = POSTER_RULES.find(rule => rule.test(raw));
	const typeField = matchedRule ? matchedRule.type : WF.TYPES.poster.other;

	return [entry(raw, WF.CATEGORY.poster.name, typeField)];
}

function mapPrimary(raw) { return mapWeapon(raw, WF.TYPES.weapon.primary, NULL); }

function mapQuest(raw) {
	let category = WF.TYPES.quest.main;
	let questRaw = raw;
	
	if(QUEST_SIDE_INC.some(element => raw.uniqueName.includes(element))) category = WF.TYPES.quest.side;
	if(QUEST_WARFRAME_INC.some(element => raw.uniqueName.includes(element))) category = WF.TYPES.quest.warframe;

	if(raw.uniqueName.includes("/NewWarIntroQuest/") || raw.uniqueName.includes("/ChimeraQuest/"))	{
		questRaw = { ...raw, name: `${raw.name} (Prelude to War)` };
	} else if(raw.uniqueName.includes("/TauPrologue/") || raw.uniqueName.includes("/ChimeraQuest/"))	{
		questRaw = { ...raw, name: `${raw.name} (Prologue to Tau)` };
	}
	
	return [entry(questRaw, WF.CATEGORY.quest.name, category)];
}

function mapRelic(raw) {
	const itemName = cleanText(raw.uniqueName);
	const fullName = String(cleanText(raw.name) ?? "").split(" ");
	let type = fullName[0].toLowerCase();
	
	 // i can't put this in the GLOBAL_EXCLUDE_INC
	if(RECLIC_EXCLUDE_END.some(element => itemName.endsWith(element))) return [];
	
	if(type === WF.TYPES.relic_vanguard.vanguard) {
		 type = WF.TYPES.relic.axi;
	}
	
	let rank = fullName[2] || NULL; 
	let displayName = `${fullName[0]} ${fullName[1]}`;

	if(rank !== NULL && rank !== "Relic") { displayName += ` (${rank})`; }
	else { rank = WF.TYPES.relic_rank.other; }
	
	rank = rank.toLowerCase();
	if(!Object.values(WF.TYPES.relic_rank).some((element) => rank.includes(element))) return [];

	return [entry({ ...raw, name: displayName }, WF.CATEGORY.relic.name, type, { relic_rank: rank })];
}

function mapResearchEntries(raw, type) {
	return [entry(raw, WF.CATEGORY.research_entries.name, type)];
}

function mapResource(raw) { 
	return [];
}

function mapScene(raw) {
	if(raw.uniqueName.endsWith("PhotoboothTile")) return [];
	const typeField = WF.TYPES.scene[raw.type] || NULL;
	return [entry(raw, WF.CATEGORY.scene.name, typeField)]
}

function mapSecondary(raw) {
	return mapWeapon(raw, WF.TYPES.weapon.secondary, NULL);
}

function mapSentinel(raw, category, xpReward) {
	const rank			= getIsPrime(raw);
	const isVaulted = getIsVaulted(raw);
	if(!category) category = WF.TYPES.companion_category.sentinel;
	if(!xpReward) xpReward = XP60;
	return [entry(raw, WF.CATEGORY.companion.name, WF.TYPES.companion.robotic, { companion_category: category, rank: rank, mastery_xp: xpReward, ...(isVaulted && { vaulted: isVaulted }) })];
}

function mapShipDecoration(raw) {
	let typeField = null;

	if (SET_SHIP_DECO_EXCLUDE_END.has(getLastSegment(raw.uniqueName))) return [];

	if (raw.uniqueName.includes("NarinPoem/NarinPoem")) {
		const lastChar = raw.uniqueName.slice(-1).toUpperCase();
		const charCode = lastChar.charCodeAt(0);

		if (charCode >= 65 && charCode <= 90) {
			const number = charCode - 64; // A (65) - 64 = 1, B (66) - 64 = 2...
			raw = { ...raw, name: `${raw.name} (${number}/8)` };
		}
	}

	const matched = SHIP_DECORATION_RULES.find((rule) => {
		try {
			return rule.test(raw);
		} catch (error) {
			return false;
		}
	});

	if (matched?.category) {
		return [entry(raw, matched.category, matched.type)];
	}

	typeField = matched ? matched.type : null;
	return [entry(raw, WF.CATEGORY.ship_decoration.name, typeField)];
}
function mapSigil(raw) {
	let conclaveItem = false;
	if(raw.uniqueName.includes("Heirloom") || raw.uniqueName.includes("TennoVIP") || raw.uniqueName.includes("TennoCon")) return [];
	if(SIGIL_EXCLUDE_END.some(element => raw.uniqueName.endsWith(element))) return [];
	if(raw.uniqueName.includes("SyndicateSigilConclave")) conclaveItem = true;
	const isFounder = getIsFounder(raw.uniqueName);
	return [entry(raw, WF.CATEGORY.sigil.name, NULL, { ...(isFounder && { founder: isFounder }), ...(conclaveItem && { conclave: conclaveItem })} )];
}

function mapSigna(raw) {
	if (raw.uniqueName.includes("Deluxe") || raw.uniqueName.includes("Heirloom")) return [];
	if (SIGNA_EXCLUDE_END.some(element => raw.uniqueName.endsWith(element))) return [];

	const matchedRule = SIGNA_RULES.find(rule => rule.test(raw.uniqueName));
	const typeField = matchedRule ? matchedRule.type : NULL;

	return [entry(raw, WF.CATEGORY.signa.name, typeField)];
}

function mapSimulacrum(raw) {
	if(raw.uniqueName.endsWith("DangerRoomTile")) return []; // we can't put this in the GLOBAL_EXCLUDE_INC, it'll remove all of them
	return [entry(raw, WF.CATEGORY.simulacrum.name, NULL)];
}

function mapSkin(raw) {
	if (SKIN_EXCLUDE_SW.some(element => raw.uniqueName.startsWith(element)))	return [];
	if (SKIN_EXCLUDE_INC.some(element => raw.uniqueName.includes(element)))		return [];
	if (SET_SKIN_EXCLUDE_END.has(getLastSegment(raw.uniqueName)))							return [];

	const conclaveItem = raw.uniqueName.startsWith("/Lotus/Upgrades/Skins/PvP") || raw.uniqueName.includes("LunaroSet");

	if (SKIN_IS_WEAPON_INC.some(element => raw.uniqueName.includes(element))) return mapWeaponCosmetic(raw, conclaveItem);
	if (SKIN_IS_ARCHWING_END.some(element => raw.uniqueName.includes(element))) return mapArchwingCosmetic(raw);
	if (raw.uniqueName.includes("/Necramech/")) return mapNecramechCosmetic(raw);

	let typeField = raw.type ? cleanText(raw.type) : NULL;
	if (SKIN_IGNORED_TYPES.has(typeField)) return [];

	if (raw.uniqueName.endsWith("/ExtraOperatorSkinColors") || raw.uniqueName.endsWith("/OperatorScleraTinter")) 
		return mapOperatorDrifterCosmetic(raw)

	const matchedTypeRule = SKIN_TYPE_DISPATCH_RULES.find(rule => rule.test(typeField, raw));
	if (matchedTypeRule) return matchedTypeRule.map(raw);

	const matchedDispatchRule = SKIN_DISPATCH_RULES.find(rule => rule.test(raw));
	if (matchedDispatchRule) return matchedDispatchRule.map(raw);

	if (typeField === "Ship Decoration")						return mapShipDecoration(raw); // don't move this
	
	let skinType = null;
	const matchedSkinTypeRule = SKIN_TYPE_MAP_RULES.find(rule => rule.test(raw));

	if (matchedSkinTypeRule) {
		if (matchedSkinTypeRule.onMatch) {
			const directResult = matchedSkinTypeRule.onMatch(raw);
			if (directResult) return directResult;
		}
		skinType = matchedSkinTypeRule.type;
	}

	let category = WF.CATEGORY.warframe_cosmetic.name;

	if (raw.uniqueName.includes("Sentinel") || raw.uniqueName.endsWith("DesertDirigaSkin") || raw.uniqueName.endsWith("DOTD2025TaxonSkin")) {
		if (SKIN_SENTINEL_EXCLUDE_END.some(element => raw.uniqueName.endsWith(element))) return [];
		category = WF.CATEGORY.sentinel_cosmetic.name;
	} else if (OPERAPOR_DRIFTER_BOTH_INC.some(element => raw.uniqueName.includes(element))) {
		typeField = [WF.TYPES.operator_drifter.operator, WF.TYPES.operator_drifter.drifter];
		return mapOperatorDrifterCosmetic(raw, typeField, skinType);
	} else if (raw.uniqueName.startsWith("/Lotus/Upgrades/Skins/Operator") || raw.uniqueName.endsWith("/DOTD2025OperatorMask")) {
		typeField = (raw.uniqueName.includes("Adult") || raw.uniqueName.includes("Drifter"))
			? WF.TYPES.operator_drifter.drifter
			: WF.TYPES.operator_drifter.operator;
		return mapOperatorDrifterCosmetic(raw, typeField, skinType);
	}

	return [entry(raw, category, typeField, { ...(skinType && { skin_type: skinType }), ...(conclaveItem && { conclave: conclaveItem })})];
}

function mapOperatorDrifterCosmetic(raw, type, skinType)
{
	return [entry(raw, WF.CATEGORY.operator_drifter.name, type, { ...(skinType && { skin_type: skinType })})];
}

function mapSomachord(raw) {
	const typeField = raw.type ? `${cleanText(raw.type)}` : NULL;
	return [entry(raw, WF.CATEGORY.somachord.name, typeField)];
}

function mapSugatra(raw) {
	if(SUGATRA_EXCLUDE_END.some(element => raw.uniqueName.endsWith(element))) return [];
	return [entry(raw, WF.CATEGORY.sugatra.name, NULL)];
}

function mapSumdali(raw) {
	return [entry(raw, WF.CATEGORY.sumdali.name, NULL)];
}

function mapSyandana(raw) {
	if(SET_SYANDANA_EXCLUDE_END.has(getLastSegment(raw.uniqueName))) return [];
	let conclaveItem = raw.uniqueName.endsWith("ConclaveCape");
	return [entry(raw, WF.CATEGORY.syandana.name, NULL, { ...(conclaveItem && { conclave: conclaveItem }) })];
}

function mapTrophy(raw, type) {
	if (!type) {
		let trophy_fish = null;
		const matchedRule = TROPHY_RULES.find(rule => raw.uniqueName.includes(rule.keyword));

		if (matchedRule) {
			trophy_fish = matchedRule.trophy;
			type = matchedRule.type;
			const finalRaw = matchedRule.suffix ? { ...raw, name: `${raw.name}${matchedRule.suffix}` } : raw;
			return [entry(finalRaw, WF.CATEGORY.trophy.name, type, { trophy_fish })];
		}
	}
	return [entry(raw, WF.CATEGORY.trophy.name, type)];
}

function mapVehicle(raw, type, masteryxp) {
	if(raw.uniqueName.endsWith("/DefaultHarness")) { type = WF.TYPES.vehicle.plexus; masteryxp = XP60;}
	return [entry(raw, WF.CATEGORY.vehicle.name, type, { mastery_xp: masteryxp })];
}

function mapWarframe(raw) {
	if(raw.uniqueName.includes("PowersuitAbilities/Helminth")) return [];
		
	const productCategory = cleanText(raw.productCategory).toLowerCase();
	if(productCategory === "mechsuits") return mapVehicle(raw, WF.TYPES.vehicle.necramech, XP80);
	
	let returnValue = [];
	if(FRAMEFIGHTER_INCLUDE.includes(raw.name)) returnValue.push(mapFramefighter(raw));
	
	const rank			= getIsPrime(raw);
	const isFounder = getIsFounder(raw.uniqueName);
	const isVaulted = getIsVaulted(raw);
	
	returnValue.push(entry(raw, WF.CATEGORY.warframe.name, productCategory, { rank: rank, mastery_xp: XP60, ...(isFounder && { founder: isFounder }), ...(isVaulted && { vaulted: isVaulted }) }));
	
	return returnValue;
}

function mapWeapon(raw, type, category) {
	if (WEAPON_EXCLUSION_RULES.some(rule => rule(raw))) return [];

	const uniqueName = typeof raw.uniqueName === "string" ? raw.uniqueName.replaceAll("PvPVariant", "") : "";
	const normalizedRaw = { ...raw, uniqueName };

	const rank = getIsPrime(normalizedRaw);
	const isFounder = getIsFounder(normalizedRaw.uniqueName);
	const isVaulted = getIsVaulted(normalizedRaw);

	let xpReward = normalizedRaw.uniqueName.endsWith("BallasSwordWeapon") ? XP40 : XP30;
	let resolvedType = type;
	let resolvedCategory = category;

	if (resolvedCategory === NULL) {
		const matchedRule = WEAPON_RESOLVE_RULES.find(rule => rule.test(normalizedRaw));
		if (matchedRule) {
			if (matchedRule.resolve) {
				return matchedRule.resolve(normalizedRaw);
			}
			const resolved = matchedRule.set();
			resolvedType = resolved.type;
			resolvedCategory = resolved.category;
		} else {
			resolvedCategory = WF.TYPES.weapon_category.normal;
		}
	}

	const returnValue = [];

	if (normalizedRaw.tags) {
		const lowercaseTags = normalizedRaw.tags.map(tag => tag.toLowerCase());
		const adversaryType = [
			WF.TYPES.adversary.kuva,
			WF.TYPES.adversary.tenet,
			WF.TYPES.adversary.coda
		].find(advType => lowercaseTags.some(tag => tag.includes(advType)));

		if (adversaryType) {
			xpReward = XP40;
			returnValue.push(mapAdversary(normalizedRaw, adversaryType));
		}
	}

	returnValue.push(
		entry(normalizedRaw, WF.CATEGORY.weapon.name, resolvedType, {
			weapon_category: resolvedCategory,
			rank: rank,
			mastery_xp: xpReward,
			...(isFounder && { founder: isFounder }),
			...(isVaulted && { vaulted: isVaulted })
		})
	);

	const hasIncarnonAttack = normalizedRaw.attacks?.some(({ name }) => WEAPON_INCARNON_FILTER.some(prefix => name.startsWith(prefix)));
	const isIncarnonWeapon = WEAPON_INCARNON.some(element => normalizedRaw.uniqueName.endsWith(element));

	if (hasIncarnonAttack || isIncarnonWeapon) {
		const isFiveEvolution = WEAPON_FIVE_EVOLUTION.some(element => normalizedRaw.uniqueName.endsWith(element));
		const incarnonCap = isFiveEvolution ? " (5/5)" : " (4/4)";
		const incarnonBase = isFiveEvolution ? " (0/5)" : " (0/4)";

		const rankMax = { ...normalizedRaw, uniqueName: `${normalizedRaw.uniqueName}Incarnon`, name: `${normalizedRaw.name}${incarnonCap}` };
		const rankZero = { ...normalizedRaw, uniqueName: `${normalizedRaw.uniqueName}IncarnonBase`, name: `${normalizedRaw.name}${incarnonBase}` };
		const incarnonType = isFiveEvolution ? WF.TYPES.incarnon.five : WF.TYPES.incarnon.four;

		returnValue.push(entry(rankMax, WF.CATEGORY.incarnon.name, incarnonType, { ...(isFounder && { founder: isFounder }) }));
		returnValue.push(entry(rankZero, WF.CATEGORY.incarnon.name, WF.TYPES.incarnon.zero, { ...(isFounder && { founder: isFounder }) }));
	}

	return returnValue;
}

function mapWeaponCosmetic(raw, conclaveItem) {
	return [entry(raw, WF.CATEGORY.weapon_cosmetic.name, NULL, { ...(conclaveItem && { conclave: conclaveItem }) })];
}

//

function getEndoCost(rarity, maxRank) {
	const baseCost = WF.ENDO[String(rarity ?? "").toLowerCase()];
	if (!baseCost || maxRank < 0) return 0;
	return baseCost * (Math.pow(2, maxRank) - 1);
}

function getLastSegment(path) {
	const idx = path.lastIndexOf('/');
	return idx === -1 ? path : path.substring(idx);
}

function getIsFounder(raw) {
	return FOUNDER_EXCLUSIVE_INC.some(element => raw.includes(element));
}

function getIsPrime(raw) {
	return raw.isPrime ? WF.TYPES.rank.prime : WF.TYPES.rank.normal;
}

function getIsVaulted(raw) {
	return (raw.vaulted ? (raw.vaultDate ? raw.vaultDate : "No Data") : false );
}

function getIsCodexHidden(raw) {
	return (raw.codexSecret ? raw.codexSecret : false );
}

function getIsCodexExcluded(raw) {
	return (raw.excludeFromCodex ? raw.excludeFromCodex : false );
}

function getIsTrial(raw) {
	return (raw.includes("Trials") || raw.includes("HaloBadge"));
}

function getOldArcaneHelmet(raw) {
	return HELMET_IS_OLD_ARCANE_END.some(element => raw.endsWith(element));
}

function getIsSkull(raw) {
	return (raw.includes("SkullBadge"));
}

function formatFieldValue(value) {
	return JSON.stringify(value === undefined ? null : value);
}

function cleanText(value) {
	if (value === null || value === undefined) return null;
	return String(value).replace(/[\u0000-\u001F\u007F]/g, "");
}

function entry(raw, category, type, extraFields = {}) {
	const isHidden	 = getIsCodexHidden(raw);
	const isExcluded = getIsCodexExcluded(raw);
	return { item_name: raw.uniqueName, display_name: { en: cleanText(raw.name) }, category: category, type: type ?? null, ...((isHidden && !isExcluded) && { hidden: true }), ...extraFields };
}

function serializeEntry(fields) {
	const formatted = Object.entries(fields).filter(([, value]) => value !== undefined).map(([key, value]) => `${key}: ${formatFieldValue(value)}`).join(", ");
	return `\t{ ${formatted} },`;
}

function dedupeEntries(entries) {
	const seen = new Set();
	const duplicates = [];
	const unique = entries.filter((item) => {
		if (!item || !item.item_name) return false;
		if (seen.has(item.item_name)) { duplicates.push(item.item_name); return false; }
		seen.add(item.item_name);
		return true;
	});
	if (duplicates.length > 0) {
		console.log("Duplicate item_name keys:", duplicates);
		WF.logs.AddLog(`Dropped ${duplicates.length} duplicate item_name`);
	}
	return unique;
}

function buildFileContent(entries, totalRawCount, duration) {
	const dateET = new Date().toLocaleString("sv-SE", { timeZone: "America/New_York" });

	return [ // same date format as Digital Extremes' communication
		`// Generated with "generate.html" on ${dateET} ET in ${duration}ms - ${totalRawCount} items source, ${entries.length} lines created.`,
		`// Dont change this by hand, use my "generated.html" and download "all.json" from WFCD, or for custom data, use "js/generate/custom_data.js".`,
		`// If you don't know what you're doing, PLEASE do nothing.`,
		"WF.data = WF.data || [];",
		"",
		"WF.data.push(",
		dedupeEntries(entries).map(serializeEntry).join("\n"),
		");",
		"",
	].join("\n");
}
