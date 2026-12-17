// priority: -10000
const ResourceLocation = Java.loadClass('net.minecraft.resources.ResourceLocation');
const Registries = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries');
const DefaultAttributes = Java.loadClass('net.minecraft.world.entity.ai.attributes.DefaultAttributes');
const Attributes = Java.loadClass('net.minecraft.world.entity.ai.attributes.Attributes');

const CUSTOM_DROPS = {
  'arphex:millipede_marauder': ['arphex:chitin'],
  'arphex:beetle_bulwark': ['arphex:chitin'],
  'arphex:arthropleura_abomination': ['arphex:heavy_chitin'],
  'arphex:ant_arsonist': ['arphex:burning_glands'],
  'arphex:ant_arsonist_worker': ['arphex:burning_glands'],
  'arphex:termite_tunneler_queen': ['arphex:tectonic_tunneler', 'arphex:termite_tunneler_king_egg'],
  'arphex:termite_tunneler_king': ['arphex:hedonic_gem', 'arphex:decadent_dust'],
  'arphex:spider_moth': ['arphex:abyssal_crystal', 'arphex:ectoplasm'],
  'arphex:sky_stalker': ['arphex:fly_appendage'],
  'arphex:scorpioid_bloodluster': ['arphex:fire_opal'],
  'arphex:draconic_voidlasher': ['arphex:void_geode'],
  'arphex:arachnoid_trisector': ['arphex:time_prism'],
  'arphex:diabolos_decimator': ['arphex:entropy_matrix'],
  'arphex:tormentor': ['arphex:core_of_eternal_suffering'],
  'arphex:spider_prowler': ['arphex:abyssal_shard'],
  'arphex:centipede_evictor': ['arphex:fire_opal_shard', 'arphex:chitin', 'arphex:venomous_appendage'],
  'arphex:spider_reaper': ['arphex:void_geode_shard'],
  'arphex:spider_infestor': ['arphex:time_prism_shard'],
  'arphex:spider_matriarch': ['arphex:entropy_matrix_shard'],
  'arphex:solifuge_skulker': ['arphex:scarab_seal'],
  'arphex:spider_snatcher': ['arphex:giant_spinneret'],
  'arphex:crab_constrictor': ['arphex:crusher_claw'],
  'arphex:mantis_mutilator': ['arphex:crusher_claw', 'arphex:raw_hemolymph'],
  'arphex:wasp_nemesis': ['arphex:oversized_stinger'],
  'arphex:hornet_harbinger_giant': ['arphex:necrotic_fang'],
  'arphex:silverfish_spectre': ['arphex:ectoplasm'],
  'arphex:butterfly_bewitcher': ['arphex:fly_appendage'],
  'arphex:long_legs_fly': ['arphex:fly_appendage'],
  'arphex:moth_moontracker': ['arphex:antenna'],
  'arphex:dragonfly_dreadnought': ['arphex:mangled_fly_flesh'],
  'arphex:fly_festerer': ['arphex:maggot_grub'],
  'arphex:roach_riverspawn': ['arphex:roach_nymph'],
  'arphex:locust_landscourge': ['arphex:locust_larvae'],
  'arphex:blood_worm': ['arphex:bloodworm_grub'],
  'arphex:venus_flytrap': ['arphex:flytrap_cutting'],
  'arphex:spider_goliath': ['arphex:mangled_spider_flesh', 'arphex:raw_hemolymph'],
  'arphex:giant_enemy_spider': ['arphex:mangled_spider_flesh', 'arphex:raw_hemolymph'],
  'arphex:scorpion_striker': ['arphex:mangled_scorpion_flesh', 'arphex:venomous_appendage'],
  'arphex:centipede_stalker': ['arphex:venomous_appendage', 'arphex:raw_hemolymph'],
  'born_in_chaos_v1:supreme_bonescaller': [
    'born_in_chaos_v1:bonescaller_staff',
    'born_in_chaos_v1:orbofthe_summoner',
    'born_in_chaos_v1:seedof_chaos',
    'minecraft:bone',
    'born_in_chaos_v1:death_totem'
  ],
  'born_in_chaos_v1:bonescaller': ['born_in_chaos_v1:staff_of_magic_arrows', 'born_in_chaos_v1:seedof_chaos', 'minecraft:bone', 'born_in_chaos_v1:ethereal_spirit', 'born_in_chaos_v1:shattered_skull'],
  'born_in_chaos_v1:decrepit_skeleton': ['minecraft:bone'],
  'born_in_chaos_v1:skeleton_demoman': ['minecraft:gunpowder', 'born_in_chaos_v1:damned_demomans_hat_helmet'],
  'born_in_chaos_v1:skeleton_thrasher': ['born_in_chaos_v1:pieceofdarkmetal', 'born_in_chaos_v1:shattered_skull', 'minecraft:bone'],
  'born_in_chaos_v1:siamese_skeletons': ['minecraft:bone', 'born_in_chaos_v1:fused_bone'],
  'born_in_chaos_v1:bone_imp': ['minecraft:bone', 'born_in_chaos_v1:fire_dust'],
  'born_in_chaos_v1:decaying_zombie': ['minecraft:rotten_flesh'],
  'born_in_chaos_v1:barrel_zombie': ['minecraft:rotten_flesh', 'minecraft:gunpowder'],
  'born_in_chaos_v1:zombie_clown': ['minecraft:rotten_flesh', 'born_in_chaos_v1:intoxicating_decoction', 'born_in_chaos_v1:stimulating_decoction'],
  'born_in_chaos_v1:zombie_fisherman': ['born_in_chaos_v1:rotten_fish', 'minecraft:rotten_flesh'],
  'born_in_chaos_v1:zombie_bruiser': ['minecraft:iron_ingot', 'born_in_chaos_v1:pieceofdarkmetal', 'born_in_chaos_v1:monster_flesh'],
  'born_in_chaos_v1:zombie_lumberjack': ['minecraft:rotten_flesh', 'born_in_chaos_v1:wood_splitter_axe'],
  'born_in_chaos_v1:door_knight': ['minecraft:iron_ingot', 'born_in_chaos_v1:trident_hayfork', 'born_in_chaos_v1:hayfork', 'born_in_chaos_v1:mesh_door'],
  'born_in_chaos_v1:fallen_chaos_knight': ['born_in_chaos_v1:pileof_dark_metal', 'born_in_chaos_v1:pieceofdarkmetal', 'born_in_chaos_v1:seedof_chaos'],
  'born_in_chaos_v1:phantom_creeper': ['born_in_chaos_v1:phantom_powder', 'minecraft:gunpowder'],
  'born_in_chaos_v1:restless_spirit': ['born_in_chaos_v1:ethereal_spirit'],
  'born_in_chaos_v1:seared_spirit': ['born_in_chaos_v1:ethereal_spirit', 'born_in_chaos_v1:smoldering_infernal_ember'],
  'born_in_chaos_v1:infernal_spirit': ['born_in_chaos_v1:ethereal_spirit', 'born_in_chaos_v1:smoldering_infernal_ember'],
  'born_in_chaos_v1:spiritof_chaos': ['born_in_chaos_v1:ethereal_spirit', 'born_in_chaos_v1:seedof_chaos'],
  'born_in_chaos_v1:spirit_guide': ['born_in_chaos_v1:ethereal_spirit', 'born_in_chaos_v1:spiritual_dust'],
  'born_in_chaos_v1:firelight': ['born_in_chaos_v1:fire_dust', 'born_in_chaos_v1:ethereal_spirit'],
  'born_in_chaos_v1:diamond_termite': ['born_in_chaos_v1:diamond_termite_shard'],
  'born_in_chaos_v1:dark_vortex': ['born_in_chaos_v1:dark_rod', 'born_in_chaos_v1:ethereal_spirit'],
  'born_in_chaos_v1:dread_hound': ['born_in_chaos_v1:monster_skin', 'born_in_chaos_v1:monster_flesh'],
  'born_in_chaos_v1:dire_hound_leader': ['born_in_chaos_v1:fangofthe_hound_leader', 'born_in_chaos_v1:monster_skin', 'born_in_chaos_v1:monster_flesh'],
  'born_in_chaos_v1:scarlet_persecutor': ['born_in_chaos_v1:pieceofdarkmetal', 'born_in_chaos_v1:ethereal_spirit'],
  'born_in_chaos_v1:nightmare_stalker': ['born_in_chaos_v1:nightmare_claw', 'born_in_chaos_v1:nightmare_stalker_skull', 'born_in_chaos_v1:pieceofdarkmetal'],
  'born_in_chaos_v1:lifestealer': ['born_in_chaos_v1:lifestealer_bone', 'born_in_chaos_v1:pieceofdarkmetal', 'born_in_chaos_v1:seedof_chaos', 'born_in_chaos_v1:lifestealer_skull'],
  'born_in_chaos_v1:missioner': ['born_in_chaos_v1:pieceofdarkmetal', 'born_in_chaos_v1:ethereal_spirit', 'born_in_chaos_v1:missionary_hat_helmet'],
  'born_in_chaos_v1:mother_spider': ['born_in_chaos_v1:spider_mandible', 'minecraft:string', 'minecraft:spider_eye'],
  'born_in_chaos_v1:corpse_fly': ['born_in_chaos_v1:corpse_maggot', 'minecraft:rotten_flesh'],
  'born_in_chaos_v1:bloody_gadfly': ['born_in_chaos_v1:bloody_gadfly_eye', 'born_in_chaos_v1:monster_flesh'],
  'born_in_chaos_v1:corpse_fish': ['born_in_chaos_v1:rotten_fish', 'minecraft:bone'],
  'born_in_chaos_v1:glutton_fish': ['born_in_chaos_v1:rotten_fish', 'born_in_chaos_v1:sea_terror_eye', 'born_in_chaos_v1:sea_terror_stomach'],
  'born_in_chaos_v1:thornshell_crab': ['born_in_chaos_v1:spiny_shell', 'born_in_chaos_v1:rotten_fish'],
  'born_in_chaos_v1:swarmer': ['born_in_chaos_v1:corpse_maggot', 'minecraft:rotten_flesh'],
  'born_in_chaos_v1:pumpkin_spirit': ['born_in_chaos_v1:ethereal_spirit', 'minecraft:carved_pumpkin', 'minecraft:hay_block'],
  'born_in_chaos_v1:sir_pumpkinhead': ['born_in_chaos_v1:soul_saber', 'born_in_chaos_v1:pumpkinstaffa', 'born_in_chaos_v1:fel_lamp', 'born_in_chaos_v1:holiday_candy'],
  'born_in_chaos_v1:lord_pumpkinhead': ['born_in_chaos_v1:soulsbane', 'born_in_chaos_v1:pumpkinhandgun', 'born_in_chaos_v1:lord_pumpkinheads_lamp', 'born_in_chaos_v1:lord_pumpkinheads_hat_helmet', 'born_in_chaos_v1:smoldering_infernal_ember', 'born_in_chaos_v1:magical_holiday_candy'],
  'born_in_chaos_v1:krampus': ['born_in_chaos_v1:krampuss_bag', 'born_in_chaos_v1:stormcallers_horn', 'born_in_chaos_v1:birch_branches', 'born_in_chaos_v1:icy_sweetness'],
  'fathomless:undaunted': ['fathomless:deer_skull', 'fathomless:crimson_tendon', 'fathomless:core_of_hatred'],
  'fathomless:executioner': ['fathomless:crimson_ingot', 'fathomless:crimson_dust', 'fathomless:basalt_claw'],
  'fathomless:the_devoted': ['fathomless:crimson_ingot', 'fathomless:crimson_tendon', 'fathomless:core_of_hatred'],
  'fathomless:archbishop': ['fathomless:fragment_of_divinity', 'fathomless:divine_grace', 'fathomless:lazurite_ingot'],
  'fathomless:herald': ['fathomless:fragment_of_divinity', 'fathomless:crimson_ingot', 'fathomless:speckled_fabric'],
  'fathomless:scarlet_golem': ['fathomless:crimson_ingot', 'fathomless:crimson_nugget', 'fathomless:basalt_bone'],
  'fathomless:cultist': ['fathomless:crimson_dust', 'fathomless:speckled_fabric'],
  'fathomless:priest': ['fathomless:crimson_dust', 'fathomless:speckled_fabric', 'fathomless:fragment_of_divinity'],
  'fathomless:bishop': ['fathomless:crimson_dust', 'fathomless:crimson_nugget', 'fathomless:core_of_hatred'],
  'fathomless:accursed': ['fathomless:crimson_tendon', 'fathomless:basalt_bone'],
  'fathomless:cave_critter': ['fathomless:critter_leg', 'fathomless:basalt_bone'],
  'fathomless:petrified_skeleton': ['fathomless:basalt_bone', 'minecraft:bone'],
  'fathomless:archivist': ['fathomless:plundered_manuscript', 'fathomless:blue_linen', 'fathomless:ink_filled_onyx'],
  'fathomless:machination': ['fathomless:machination_gear', 'fathomless:machination_wheel', 'fathomless:circulated_illagium'],
  'fathomless:revenant': ['fathomless:resonant_soul', 'fathomless:basalt_bone'],
  'fathomless:smitten': ['fathomless:resonant_soul', 'fathomless:crimson_ingot'],
  'fathomless:betrayed': ['fathomless:resonant_soul', 'fathomless:crimson_ingot'],
  'cave_dweller:cave_dweller': ['chpcore:dweller_claw', 'chpcore:torn_hide', 'minecraft:rotten_flesh'],
  'man:manfromthefog': ['chpcore:fog_fragment', 'man:tearoftheman', 'minecraft:rotten_flesh'],
  'apollyon:the_damned': ['apollyon:sustenance', 'minecraft:rotten_flesh'],
  'apollyon:the_infector': ['apollyon:sustenance', 'minecraft:spider_eye'],
  'apollyon:the_fallen': ['apollyon:rose_of_life', 'minecraft:bone'],
  'graveyard:ghoul': ['graveyard:corruption', 'minecraft:rotten_flesh'],
  'graveyard:revenant': ['graveyard:corruption', 'minecraft:bone'],
  'graveyard:nightmare': ['graveyard:corruption'],
  'graveyard:lich': ['graveyard:white_bone_staff', 'graveyard:black_bone_staff', 'graveyard:bone_staff', 'graveyard:dark_iron_ingot'],
  'graveyard:acolyte': ['graveyard:bone_dagger', 'graveyard:corruption'],
  'graveyard:corrupted_vindicator': ['graveyard:corruption', 'minecraft:emerald'],
  'graveyard:corrupted_pillager': ['graveyard:corruption', 'minecraft:emerald'],
  'graveyard:corrupted_evoker': ['graveyard:corruption', 'minecraft:totem_of_undying'],
  'graveyard:skeleton_creeper': ['graveyard:corruption', 'minecraft:bone'],
  'alexscaves:tremorsaurus': ['alexscaves:heavy_bone', 'alexscaves:tough_hide'],
  'alexscaves:grottoceratops': ['alexscaves:heavy_bone', 'alexscaves:tough_hide'],
  'alexscaves:trilocaris': ['alexscaves:trilocaris_tail'],
  'alexscaves:subterranodon': ['alexscaves:heavy_bone', 'minecraft:feather'],
  'alexscaves:vallumraptor': ['alexscaves:heavy_bone', 'minecraft:feather'],
  'alexscaves:relicheirus': ['alexscaves:heavy_bone', 'minecraft:feather'],
  'alexscaves:atlatitan': ['alexscaves:heavy_bone', 'alexscaves:tough_hide'],
  'alexscaves:luxtructosaurus': ['alexscaves:tectonic_shard', 'alexscaves:amber_curiosity', 'alexscaves:heavy_bone', 'alexscaves:tough_hide'],
  'alexscaves:nucleeper': ['alexscaves:fissile_core', 'minecraft:gunpowder'],
  'alexscaves:radgill': ['alexscaves:radgill'],
  'alexscaves:brainiac': ['alexscaves:charred_remnant', 'minecraft:rotten_flesh'],
  'alexscaves:gammaroach': ['minecraft:rotten_flesh'],
  'alexscaves:raycat': ['alexscaves:uranium_shard'],
  'alexscaves:tremorzilla': ['alexscaves:tectonic_shard', 'alexscaves:tremorzilla_egg', 'alexscaves:fissile_core', 'alexscaves:uranium_shard'],
  'alexscaves:teletor': ['alexscaves:telecore', 'alexscaves:ferrouslime_ball'],
  'alexscaves:magnetron': ['alexscaves:heart_of_iron', 'alexscaves:notor_gizmo', 'alexscaves:telecore'],
  'alexscaves:boundroid': ['alexscaves:heavyweight', 'alexscaves:ferrouslime_ball'],
  'alexscaves:ferrouslime': ['alexscaves:ferrouslime_ball'],
  'alexscaves:notor': ['alexscaves:notor_gizmo'],
  'alexscaves:hullbreaker': ['alexscaves:enigmatic_engine', 'alexscaves:submarine', 'alexscaves:sea_glass_shards'],
  'alexscaves:gossamer_worm': ['alexscaves:bioluminesscence'],
  'alexscaves:lanternfish': ['alexscaves:lanternfish'],
  'alexscaves:sea_pig': ['alexscaves:sea_pig'],
  'alexscaves:tripodfish': ['alexscaves:tripodfish'],
  'alexscaves:deep_one': ['alexscaves:pearl', 'alexscaves:depth_charge'],
  'alexscaves:deep_one_knight': ['alexscaves:pearl', 'alexscaves:ortholance', 'alexscaves:marine_snow'],
  'alexscaves:deep_one_mage': ['alexscaves:pearl', 'alexscaves:sea_staff', 'alexscaves:ink_bomb'],
  'alexscaves:mine_guardian': ['alexscaves:depth_charge', 'minecraft:prismarine_shard'],
  'alexscaves:corrodent': ['alexscaves:corrodent_teeth'],
  'alexscaves:vesper': ['alexscaves:vesper_wing'],
  'alexscaves:forsaken': ['alexscaves:pure_darkness', 'alexscaves:occult_gem', 'alexscaves:dark_tatters', 'alexscaves:shadow_silk'],
  'alexscaves:watcher': ['alexscaves:dark_tatters', 'alexscaves:shadow_silk', 'alexscaves:occult_gem'],
  'alexscaves:underzealot': ['alexscaves:dark_tatters', 'alexscaves:shadow_silk'],
  'alexscaves:gloomoth': ['alexscaves:moth_dust'],
  'alexscaves:sweetish_fish': ['alexscaves:sweetish_fish_red', 'alexscaves:sweetish_fish_green', 'alexscaves:sweetish_fish_yellow'],
  'alexscaves:caniac': ['alexscaves:candy_cane', 'minecraft:sugar'],
  'alexscaves:gumbeeper': ['alexscaves:gumball_pile', 'minecraft:gunpowder'],
  'alexscaves:candicorn': ['alexscaves:sweet_tooth', 'alexscaves:candy_cane'],
  'alexscaves:gum_worm': ['alexscaves:sweet_tooth', 'alexscaves:gumball_pile', 'alexscaves:gelatin_pink', 'alexscaves:gelatin_blue'],
  'alexscaves:gingerbread_man': ['alexscaves:gingerbread_crumbs'],
  'alexscaves:caramel_cube': ['alexscaves:caramel'],
  'alexscaves:gummy_bear': ['alexscaves:gelatin_red', 'alexscaves:gelatin_green'],
  'alexscaves:licowitch': ['alexscaves:radiant_essence', 'alexscaves:sugar_staff', 'alexscaves:licoroot'],
  'mutantmonsters:mutant_zombie': ['mutantmonsters:hulk_hammer', 'minecraft:rotten_flesh'],
  'mutantmonsters:mutant_skeleton': ['mutantmonsters:mutant_skeleton_skull', 'mutantmonsters:mutant_skeleton_rib', 'minecraft:bone'],
  'mutantmonsters:mutant_creeper': ['mutantmonsters:creeper_shard', 'minecraft:gunpowder'],
  'mutantmonsters:creeper_minion': ['minecraft:gunpowder'],
  'mutantmonsters:mutant_enderman': ['mutantmonsters:endersoul_hand', 'minecraft:ender_pearl'],
  'mutantmonsters:mutant_snow_golem': ['minecraft:snowball', 'minecraft:carved_pumpkin'],
  'mutantmonsters:spider_pig': ['minecraft:porkchop', 'minecraft:string', 'minecraft:spider_eye'],
  'friendsandfoes:barnacle': ['friendsandfoes:barnacle_tooth', 'minecraft:prismarine_shard'],
  'friendsandfoes:copper_golem': ['minecraft:copper_ingot'],
  'friendsandfoes:crab': ['friendsandfoes:crab_claw', 'friendsandfoes:crab_egg'],
  'friendsandfoes:glare': ['minecraft:glow_berries', 'minecraft:moss_block'],
  'friendsandfoes:moobloom': ['minecraft:dandelion', 'minecraft:leather', 'minecraft:beef'],
  'friendsandfoes:iceologer': ['minecraft:emerald', 'minecraft:packed_ice', 'friendsandfoes:totem_of_freezing'],
  'friendsandfoes:illusioner': ['minecraft:emerald', 'friendsandfoes:totem_of_illusion'],
  'friendsandfoes:mauler': ['minecraft:bone', 'minecraft:rotten_flesh'],
  'friendsandfoes:penguin': ['friendsandfoes:penguin_feather', 'friendsandfoes:penguin_egg'],
  'friendsandfoes:wildfire': ['friendsandfoes:wildfire_crown', 'friendsandfoes:wildfire_crown_fragment', 'minecraft:blaze_rod'],
  'friendsandfoes:rascal': ['minecraft:iron_pickaxe', 'minecraft:emerald'],
  'friendsandfoes:tuff_golem': ['minecraft:tuff'],
  'undergarden:rotling': ['undergarden:utheric_shard'],
  'undergarden:rotwalker': ['undergarden:utheric_shard'],
  'undergarden:rotbeast': ['undergarden:utherium_crystal', 'undergarden:utheric_shard'],
  'undergarden:dweller': ['undergarden:raw_dweller_meat', 'minecraft:leather'],
  'undergarden:gwibling': ['undergarden:raw_gwibling'],
  'undergarden:gwib': ['undergarden:raw_gwibling', 'undergarden:twistytwig'],
  'undergarden:brute': ['undergarden:brute_tusk'],
  'undergarden:scintling': ['undergarden:goo_ball'],
  'undergarden:gloomper': ['undergarden:raw_gloomper_leg'],
  'undergarden:stoneborn': ['undergarden:depthrock_pebble', 'undergarden:regalium_crystal'],
  'undergarden:nargoyle': ['undergarden:depthrock_pebble'],
  'undergarden:muncher': ['undergarden:cloggrum_nugget', 'undergarden:froststeel_nugget'],
  'undergarden:sploogie': ['undergarden:depthrock_pebble'],
  'undergarden:mog': ['undergarden:mogmoss', 'undergarden:depthrock_pebble'],
  'undergarden:smog_mog': ['undergarden:blue_mogmoss', 'undergarden:depthrock_pebble'],
  'undergarden:minion': ['undergarden:forgotten_nugget'],
  'undergarden:forgotten_guardian': ['undergarden:forgotten_nugget', 'undergarden:forgotten_ingot'],
  'undergarden:forgotten': ['undergarden:forgotten_nugget', 'minecraft:bone'],
  'deeperdarker:angler_fish': ['deeperdarker:soul_dust', 'minecraft:cod'],
  'deeperdarker:sculk_snapper': ['minecraft:sculk', 'deeperdarker:soul_dust'],
  'deeperdarker:sculk_leech': ['deeperdarker:soul_dust'],
  'deeperdarker:sculk_centipede': ['deeperdarker:soul_dust', 'deeperdarker:sculk_bone'],
  'deeperdarker:shattered': ['deeperdarker:soul_crystal', 'deeperdarker:sculk_bone', 'deeperdarker:soul_dust'],
  'deeperdarker:shriek_worm': ['deeperdarker:sculk_bone', 'deeperdarker:soul_crystal'],
  'deeperdarker:stalker': ['deeperdarker:heart_of_the_deep', 'deeperdarker:soul_crystal', 'deeperdarker:reinforced_echo_shard'],
  'deeperdarker:sludge': ['deeperdarker:soul_dust', 'minecraft:slime_ball'],
  'aether:aerwhale': ['minecraft:string'],
  'aether:cockatrice': ['minecraft:feather'],
  'aether:zephyr': ['aether:aerogel'],
  'aether:blue_swet': ['aether:swet_ball'],
  'aether:golden_swet': ['aether:golden_amber', 'aether:swet_ball'],
  'aether:aechor_plant': ['aether:aechor_petal'],
  'aether:sentry': ['aether:carved_stone', 'aether:sentry_stone'],
  'aether:mimic': ['aether:golden_amber'],
  'aether:valkyrie': ['aether:victory_medal'],
  'aether:valkyrie_queen': ['aether:golden_feather', 'aether:valkyrie_lance', 'aether:silver_dungeon_key', 'aether:victory_medal'],
  'aether:slider': ['aether:bronze_dungeon_key', 'aether:carved_stone'],
  'aether:sun_spirit': ['aether:gold_dungeon_key', 'aether:sun_altar', 'aether:hellfire_stone'],
  'aether:fire_minion': ['aether:hellfire_stone'],
  'aether:flying_cow': ['minecraft:leather', 'minecraft:beef'],
  'aether:phyg': ['minecraft:feather', 'minecraft:porkchop'],
  'aether:sheepuff': ['minecraft:white_wool', 'minecraft:mutton'],
  'aether:moa': ['minecraft:feather'],
  'aether:aerbunny': ['minecraft:string'],
  'lost_aether_content:aerwhale_king': ['lost_aether_content:platinum_key', 'lost_aether_content:sentry_shield'],
  'irons_spellbooks:necromancer': ['irons_spellbooks:arcane_essence', 'minecraft:bone'],
  'irons_spellbooks:dead_king': ['irons_spellbooks:arcane_essence', 'irons_spellbooks:blood_staff', 'irons_spellbooks:eldritch_manuscript', 'irons_spellbooks:scroll', 'irons_spellbooks:blank_rune'],
  'irons_spellbooks:pyromancer': ['irons_spellbooks:arcane_essence', 'irons_spellbooks:cinder_essence'],
  'irons_spellbooks:cryomancer': ['irons_spellbooks:arcane_essence', 'irons_spellbooks:frozen_bone'],
  'irons_spellbooks:archevoker': ['irons_spellbooks:arcane_essence', 'minecraft:emerald'],
  'irons_spellbooks:priest': ['irons_spellbooks:arcane_essence', 'irons_spellbooks:divine_pearl'],
  'irons_spellbooks:apothecarist': ['irons_spellbooks:arcane_essence', 'irons_spellbooks:nature_rune'],
  'irons_spellbooks:citadel_keeper': ['irons_spellbooks:arcane_essence', 'irons_spellbooks:cinder_essence', 'irons_spellbooks:ancient_knowledge_fragment', 'irons_spellbooks:cinderous_soulcaller'],
  'irons_spellbooks:fire_boss': ['irons_spellbooks:pyrium_ingot', 'irons_spellbooks:cinderous_soul_rune', 'irons_spellbooks:music_disc_flame_still_burns', 'irons_spellbooks:cinder_essence'],
  'irons_spellbooks:cultist': ['irons_spellbooks:arcane_essence', 'irons_spellbooks:blood_vial'],
  'irons_spellbooks:ice_spider': ['irons_spellbooks:ice_venom_vial', 'irons_spellbooks:icy_fang', 'minecraft:string'],
  'irons_spellbooks:catacombs_zombie': ['irons_spellbooks:arcane_essence', 'minecraft:rotten_flesh'],
  'irons_spellbooks:magehunter_vindicator': ['irons_spellbooks:arcane_essence', 'minecraft:emerald'],
  'trials:breeze': ['trials:breeze_rod', 'trials:wind_charge'],
  'trials:bogged': ['minecraft:bone', 'minecraft:arrow'],
  'jeg:ghoul': ['jeg:scrap', 'minecraft:rotten_flesh'],
  'jeg:boo': ['jeg:ectoplasm', 'jeg:gunmetal_nugget'],
  'jeg:terror_phantom': ['jeg:ectoplasm', 'jeg:tech_trash'],
  'jeg:phantom_gunner': ['jeg:scrap', 'jeg:gunmetal_nugget'],
  'jeg:splash': ['jeg:scrap', 'minecraft:gunpowder'],
  'jeg:bubble': ['jeg:ectoplasm'],
  'endergetic:booflo': ['endergetic:booflo_hide'],
  'endergetic:puff_bug': ['endergetic:puffbug_hive', 'endergetic:portaplasm'],
  'endergetic:charger_eetle': ['endergetic:eetle_egg'],
  'endergetic:glider_eetle': ['endergetic:eetle_egg'],
  'endergetic:brood_eetle': ['endergetic:eetle_egg'],
  'endergetic:purpoid': ['endergetic:portaplasm'],
  'outer_end:purpur_golem': ['minecraft:purpur_block', 'outer_end:cobalt_crystal_shard'],
  'outer_end:stalker': ['outer_end:stalker_meat'],
  'outer_end:entombed': ['outer_end:ancient_stone', 'minecraft:bone'],
  'outer_end:himmelite': ['outer_end:cobalt_crystal_shard'],
  'outer_end:spectrafly': ['outer_end:spectragel', 'outer_end:floral_paste'],
  'outer_end:sinker': ['outer_end:sinker_tooth', 'outer_end:levitation_core'],
  'buzzier_bees:moobloom': ['minecraft:dandelion', 'minecraft:leather', 'minecraft:beef'],
  'buzzier_bees:grizzly_bear': ['minecraft:honeycomb', 'minecraft:cod'],
  'neapolitan:chimpanzee': ['neapolitan:banana'],
  'neapolitan:plantain_spider': ['neapolitan:banana', 'minecraft:string', 'minecraft:spider_eye'],
  'snuffles:snuffle': ['snuffles:snuffle_fluff', 'snuffles:frosty_fluff', 'minecraft:snowball'],
  'trapcraft:dummy': ['minecraft:iron_ingot'],
  'untitledduckmod:duck': ['untitledduckmod:raw_duck', 'untitledduckmod:duck_feather', 'untitledduckmod:duck_egg'],
  'untitledduckmod:goose': ['untitledduckmod:raw_goose', 'untitledduckmod:goose_feather', 'untitledduckmod:goose_egg'],
  'iceandfire:fire_dragon': ['iceandfire:dragonscales_red', 'iceandfire:dragonbone', 'iceandfire:fire_dragon_blood', 'iceandfire:fire_dragon_heart', 'iceandfire:fire_dragon_flesh'],
  'iceandfire:ice_dragon': ['iceandfire:dragonscales_blue', 'iceandfire:dragonbone', 'iceandfire:ice_dragon_blood', 'iceandfire:ice_dragon_heart', 'iceandfire:ice_dragon_flesh'],
  'iceandfire:lightning_dragon': ['iceandfire:dragonscales_electric', 'iceandfire:dragonbone', 'iceandfire:lightning_dragon_blood', 'iceandfire:lightning_dragon_heart', 'iceandfire:lightning_dragon_flesh'],
  'iceandfire:hippogryph': ['iceandfire:hippogryph_talon', 'minecraft:feather'],
  'iceandfire:gorgon': ['iceandfire:gorgon_head', 'iceandfire:shiny_scales'],
  'iceandfire:pixie': ['iceandfire:pixie_dust', 'iceandfire:pixie_wings'],
  'iceandfire:cyclops': ['iceandfire:cyclops_eye', 'minecraft:leather', 'minecraft:mutton'],
  'iceandfire:siren': ['iceandfire:siren_tear', 'iceandfire:shiny_scales'],
  'iceandfire:hippocampus': ['iceandfire:hippocampus_fin', 'iceandfire:shiny_scales'],
  'iceandfire:deathworm': ['iceandfire:deathworm_chitin_yellow', 'iceandfire:deathworm_tounge'],
  'iceandfire:cockatrice': ['iceandfire:cockatrice_eye', 'iceandfire:witherbone', 'minecraft:feather'],
  'iceandfire:stymphalian_bird': ['iceandfire:stymphalian_bird_feather'],
  'iceandfire:troll': ['iceandfire:troll_tusk', 'iceandfire:troll_leather_forest'],
  'iceandfire:myrmex_worker': ['iceandfire:myrmex_desert_chitin', 'iceandfire:myrmex_desert_resin'],
  'iceandfire:myrmex_soldier': ['iceandfire:myrmex_desert_chitin', 'iceandfire:myrmex_stinger'],
  'iceandfire:myrmex_sentinel': ['iceandfire:myrmex_desert_chitin', 'iceandfire:myrmex_stinger'],
  'iceandfire:myrmex_royal': ['iceandfire:myrmex_desert_chitin', 'iceandfire:myrmex_desert_resin'],
  'iceandfire:myrmex_queen': ['iceandfire:myrmex_desert_egg', 'iceandfire:myrmex_desert_chitin', 'iceandfire:myrmex_stinger'],
  'iceandfire:myrmex_swarmer': ['iceandfire:myrmex_desert_chitin'],
  'iceandfire:amphithere': ['iceandfire:amphithere_feather'],
  'iceandfire:sea_serpent': ['iceandfire:sea_serpent_scales_blue', 'iceandfire:sea_serpent_fang'],
  'iceandfire:dread_thrall': ['iceandfire:dread_shard', 'minecraft:bone'],
  'iceandfire:dread_ghoul': ['iceandfire:dread_shard', 'minecraft:rotten_flesh'],
  'iceandfire:dread_beast': ['iceandfire:dread_shard'],
  'iceandfire:dread_scuttler': ['iceandfire:dread_shard', 'minecraft:spider_eye'],
  'iceandfire:dread_lich': ['iceandfire:lich_staff', 'iceandfire:dread_key', 'iceandfire:dread_shard'],
  'iceandfire:dread_knight': ['iceandfire:dread_knight_sword', 'iceandfire:dread_shard'],
  'iceandfire:dread_horse': ['iceandfire:dread_shard', 'minecraft:bone'],
  'iceandfire:hydra': ['iceandfire:hydra_heart', 'iceandfire:hydra_fang'],
  'iceandfire:ghost': ['iceandfire:ectoplasm'],
  'mowziesmobs:foliaath': ['mowziesmobs:foliaath_seed'],
  'mowziesmobs:baby_foliaath': ['mowziesmobs:foliaath_seed'],
  'mowziesmobs:ferrous_wroughtnaut': ['mowziesmobs:wrought_axe', 'mowziesmobs:wrought_helmet'],
  'mowziesmobs:umvuthana': ['mowziesmobs:umvuthana_mask_fury'],
  'mowziesmobs:umvuthana_raptor': ['mowziesmobs:umvuthana_mask_fear', 'mowziesmobs:umvuthana_mask_rage'],
  'mowziesmobs:umvuthana_crane': ['mowziesmobs:umvuthana_mask_bliss', 'mowziesmobs:umvuthana_mask_misery'],
  'mowziesmobs:umvuthi': ['mowziesmobs:sol_visage', 'mowziesmobs:grant_suns_blessing'],
  'mowziesmobs:frostmaw': ['mowziesmobs:ice_crystal'],
  'mowziesmobs:grottol': ['minecraft:diamond'],
  'mowziesmobs:lantern': ['mowziesmobs:glowing_jelly'],
  'mowziesmobs:naga': ['mowziesmobs:naga_fang'],
  'mowziesmobs:sculptor': ['mowziesmobs:earthrend_gauntlet', 'mowziesmobs:bluff_rod'],
  'mowziesmobs:bluff': ['mowziesmobs:bluff_rod'],
  'mowziesmobs:elokosa_howler': ['mowziesmobs:elokosa_paw_full', 'mowziesmobs:elokosa_paw_half'],
  'cataclysm:ender_golem': ['cataclysm:void_core', 'minecraft:obsidian'],
  'cataclysm:ender_guardian': ['cataclysm:gauntlet_of_guard', 'cataclysm:enderite_ingot', 'cataclysm:void_core', 'cataclysm:music_disc_ender_guardian'],
  'cataclysm:netherite_monstrosity': ['cataclysm:infernal_forge', 'cataclysm:monstrous_horn', 'cataclysm:monstrous_helm', 'cataclysm:lava_power_cell', 'cataclysm:music_disc_netherite_monstrosity'],
  'cataclysm:netherite_ministrosity': ['minecraft:netherite_scrap', 'minecraft:magma_cream'],
  'cataclysm:ignis': ['cataclysm:ignitium_ingot', 'cataclysm:ignitium_upgrade_smithing_template', 'cataclysm:burning_ashes', 'cataclysm:dying_ember', 'cataclysm:music_disc_ignis'],
  'cataclysm:endermaptera': ['cataclysm:void_shard', 'minecraft:ender_pearl'],
  'cataclysm:deepling': ['cataclysm:crystallized_coral_fragments', 'cataclysm:athame'],
  'cataclysm:deepling_brute': ['cataclysm:crystallized_coral', 'cataclysm:coral_chunk'],
  'cataclysm:deepling_angler': ['cataclysm:crystallized_coral_fragments', 'cataclysm:lionfish'],
  'cataclysm:deepling_priest': ['cataclysm:crystallized_coral', 'cataclysm:athame'],
  'cataclysm:deepling_warlock': ['cataclysm:crystallized_coral', 'cataclysm:athame'],
  'cataclysm:lionfish': ['cataclysm:lionfish', 'cataclysm:lionfish_spike'],
  'cataclysm:coral_golem': ['cataclysm:crystallized_coral', 'cataclysm:coral_chunk'],
  'cataclysm:coralssus': ['cataclysm:crystallized_coral', 'cataclysm:coral_chunk'],
  'cataclysm:ignited_revenant': ['cataclysm:burning_ashes', 'cataclysm:blazing_bone'],
  'cataclysm:ignited_berserker': ['cataclysm:burning_ashes', 'cataclysm:dying_ember', 'cataclysm:blazing_bone'],
  'cataclysm:the_harbinger': ['cataclysm:witherite_ingot', 'cataclysm:laser_gatling', 'cataclysm:music_disc_the_harbinger'],
  'cataclysm:the_watcher': ['cataclysm:witherite_ingot', 'minecraft:redstone'],
  'cataclysm:the_prowler': ['cataclysm:witherite_ingot', 'cataclysm:mech_eye'],
  'cataclysm:the_leviathan': ['cataclysm:void_jaw', 'cataclysm:tidal_claws', 'cataclysm:abyssal_egg', 'cataclysm:music_disc_the_leviathan'],
  'cataclysm:the_baby_leviathan': ['cataclysm:crystallized_coral_fragments'],
  'cataclysm:amethyst_crab': ['cataclysm:amethyst_crab_shell', 'cataclysm:amethyst_crab_meat', 'minecraft:amethyst_shard'],
  'cataclysm:ancient_remnant': ['cataclysm:sandstorm_in_a_bottle', 'cataclysm:remnant_skull', 'cataclysm:ancient_metal_ingot', 'cataclysm:music_disc_ancient_remnant'],
  'cataclysm:modern_remnant': ['cataclysm:ancient_metal_nugget', 'minecraft:bone'],
  'cataclysm:koboleton': ['cataclysm:koboleton_bone', 'cataclysm:ancient_metal_nugget'],
  'cataclysm:kobolediator': ['cataclysm:kobolediator_skull', 'cataclysm:ancient_metal_ingot', 'cataclysm:koboleton_bone'],
  'cataclysm:wadjet': ['cataclysm:ancient_metal_ingot', 'cataclysm:koboleton_bone'],
  'cataclysm:maledictus': ['cataclysm:cursium_ingot', 'cataclysm:cursium_upgrade_smithing_template', 'cataclysm:black_steel_ingot', 'cataclysm:music_disc_maledictus'],
  'cataclysm:draugr': ['cataclysm:black_steel_nugget', 'minecraft:rotten_flesh'],
  'cataclysm:royal_draugr': ['cataclysm:black_steel_nugget', 'cataclysm:draugr_head'],
  'cataclysm:elite_draugr': ['cataclysm:black_steel_ingot', 'cataclysm:draugr_head'],
  'cataclysm:aptrgangr': ['cataclysm:aptrgangr_head', 'cataclysm:black_steel_ingot'],
  'cataclysm:hippocamtus': ['cataclysm:coral_spear', 'cataclysm:black_steel_ingot'],
  'cataclysm:cindaria': ['cataclysm:crystallized_coral_fragments'],
  'cataclysm:clawdian': ['cataclysm:essence_of_the_storm', 'cataclysm:lacrima'],
  'cataclysm:scylla': ['cataclysm:essence_of_the_storm', 'cataclysm:lacrima', 'cataclysm:ceraunus', 'cataclysm:music_disc_scylla'],
  'cataclysm:urchinkin': ['cataclysm:urchin_spike'],
  'cataclysm:drowned_host': ['cataclysm:urchin_spike', 'minecraft:rotten_flesh'],
  'cataclysm:symbiocto': ['cataclysm:urchin_spike', 'minecraft:ink_sac'],
  'twilightforest:naga': ['twilightforest:naga_scale', 'twilightforest:naga_trophy'],
  'twilightforest:lich': ['twilightforest:twilight_scepter', 'twilightforest:lifedrain_scepter', 'twilightforest:zombie_scepter', 'twilightforest:fortification_scepter', 'twilightforest:lich_trophy'],
  'twilightforest:minoshroom': ['twilightforest:diamond_minotaur_axe', 'twilightforest:meef_stroganoff', 'twilightforest:minoshroom_trophy'],
  'twilightforest:hydra': ['twilightforest:fiery_blood', 'twilightforest:hydra_chop', 'twilightforest:hydra_trophy'],
  'twilightforest:knight_phantom': ['twilightforest:knightmetal_ingot', 'twilightforest:phantom_helmet', 'twilightforest:knight_phantom_trophy'],
  'twilightforest:ur_ghast': ['twilightforest:fiery_tears', 'twilightforest:carminite', 'twilightforest:ur_ghast_trophy'],
  'twilightforest:alpha_yeti': ['twilightforest:alpha_yeti_fur', 'twilightforest:ice_bomb', 'twilightforest:alpha_yeti_trophy'],
  'twilightforest:snow_queen': ['twilightforest:triple_bow', 'twilightforest:seeker_bow', 'twilightforest:snow_queen_trophy', 'minecraft:packed_ice'],
  'twilightforest:quest_ram': ['twilightforest:crumble_horn', 'twilightforest:quest_ram_trophy'],
  'twilightforest:yeti': ['twilightforest:arctic_fur'],
  'twilightforest:winter_wolf': ['twilightforest:arctic_fur'],
  'twilightforest:minotaur': ['twilightforest:raw_meef', 'twilightforest:maze_map_focus'],
  'twilightforest:death_tome': ['twilightforest:magic_map_focus', 'minecraft:book', 'minecraft:paper'],
  'twilightforest:wraith': ['minecraft:glowstone_dust'],
  'twilightforest:skeleton_druid': ['twilightforest:torchberries', 'minecraft:bone'],
  'twilightforest:redcap': ['minecraft:coal', 'minecraft:iron_boots'],
  'twilightforest:kobold': ['minecraft:wheat', 'minecraft:gold_nugget'],
  'twilightforest:fire_beetle': ['minecraft:gunpowder'],
  'twilightforest:slime_beetle': ['minecraft:slime_ball'],
  'twilightforest:pinch_beetle': ['minecraft:leather'],
  'twilightforest:helmet_crab': ['twilightforest:armor_shard', 'minecraft:cod'],
  'twilightforest:blockchain_goblin': ['twilightforest:armor_shard'],
  'twilightforest:lower_goblin_knight': ['twilightforest:armor_shard'],
  'twilightforest:upper_goblin_knight': ['twilightforest:armor_shard'],
  'twilightforest:carminite_golem': ['twilightforest:carminite', 'twilightforest:towerwood', 'minecraft:iron_ingot'],
  'twilightforest:carminite_ghastguard': ['twilightforest:carminite', 'minecraft:ghast_tear'],
  'twilightforest:towerwood_borer': ['twilightforest:borer_essence'],
  'twilightforest:troll': ['twilightforest:magic_beans'],
  'twilightforest:giant_miner': ['twilightforest:giant_pickaxe', 'twilightforest:giant_cobblestone'],
  'twilightforest:armored_giant': ['twilightforest:giant_sword', 'twilightforest:giant_cobblestone'],
  'twilightforest:deer': ['twilightforest:raw_venison', 'minecraft:leather'],
  'twilightforest:bighorn_sheep': ['minecraft:white_wool', 'minecraft:mutton'],
  'twilightforest:boar': ['minecraft:porkchop', 'minecraft:leather'],
  'twilightforest:raven': ['twilightforest:raven_feather'],
  'blue_skies:summoner': ['blue_skies:loot_bag_summoner', 'blue_skies:blinding_key', 'blue_skies:summoner_trophy', 'blue_skies:ethereal_arc'],
  'blue_skies:alchemist': ['blue_skies:loot_bag_alchemist', 'blue_skies:blinding_key', 'blue_skies:alchemist_trophy', 'blue_skies:dusk_arc'],
  'blue_skies:starlit_crusher': ['blue_skies:loot_bag_starlit_crusher', 'blue_skies:nature_key', 'blue_skies:starlit_crusher_trophy', 'blue_skies:nature_arc'],
  'blue_skies:arachnarch': ['blue_skies:loot_bag_arachnarch', 'blue_skies:poison_key', 'blue_skies:arachnarch_trophy', 'blue_skies:poison_arc'],
  'blue_skies:azulfo': ['blue_skies:carabeef', 'blue_skies:azulfo_horn'],
  'blue_skies:stardust_ram': ['minecraft:white_wool', 'minecraft:mutton'],
  'blue_skies:reindeer': ['blue_skies:venison', 'minecraft:leather'],
  'blue_skies:frost_spirit': ['blue_skies:soul_fragment', 'minecraft:snowball'],
  'blue_skies:armored_frost_spirit': ['blue_skies:soul_fragment', 'blue_skies:falsite_nugget'],
  'blue_skies:crynocerous': ['blue_skies:carabeef', 'minecraft:leather'],
  'blue_skies:polargeist': ['blue_skies:soul_fragment'],
  'blue_skies:whistleshell_crab': ['blue_skies:pearl'],
  'blue_skies:diophyde_prowler': ['blue_skies:fox_pelt'],
  'blue_skies:cosmic_fox': ['blue_skies:fox_pelt'],
  'blue_skies:crystal_camel': ['minecraft:leather'],
  'blue_skies:shade_monitor': ['blue_skies:monitor_tail'],
  'blue_skies:venom_spider': ['blue_skies:venom_sac', 'blue_skies:bug_guts'],
  'blue_skies:emberback': ['blue_skies:bug_guts', 'minecraft:blaze_powder'],
  'blue_skies:infested_swarmer': ['blue_skies:bug_guts'],
  'blue_skies:nested_spider': ['blue_skies:bug_guts', 'minecraft:string'],
  'blue_skies:nyctofly': ['blue_skies:bug_guts'],
  'blue_skies:grittle_flatfish': ['blue_skies:grittle_flatfish'],
  'blue_skies:municipal_monkfish': ['blue_skies:municipal_monkfish'],
  'blue_skies:charscale_moki': ['blue_skies:charscale_moki'],
  'blue_skies:horizofin_tunid': ['blue_skies:horizofin_tunid'],
  'bosses_of_mass_destruction:lich': ['bosses_of_mass_destruction:ancient_anima'],
  'bosses_of_mass_destruction:obsidilith': ['bosses_of_mass_destruction:obsidian_heart'],
  'bosses_of_mass_destruction:gauntlet': ['bosses_of_mass_destruction:blazing_eye'],
  'bosses_of_mass_destruction:void_blossom': ['bosses_of_mass_destruction:void_thorn', 'bosses_of_mass_destruction:crystal_fruit'],
  'aquamirae:captain_cornelia': ['aquamirae:frozen_key', 'aquamirae:treasure_pouch', 'aquamirae:music_disc_forsaken_drownage', 'aquamirae:pirate_pouch'],
  'aquamirae:maze_mother': ['aquamirae:abyssal_amethyst', 'aquamirae:fin', 'aquamirae:sharp_bones'],
  'aquamirae:anglerfish': ['aquamirae:angler_fang', 'aquamirae:esca', 'aquamirae:sharp_bones'],
  'aquamirae:maw': ['aquamirae:sharp_bones', 'aquamirae:fin'],
  'aquamirae:spinefish': ['aquamirae:spinefish', 'aquamirae:sharp_bones'],
  'aquamirae:abyssal_scyphoid': ['aquamirae:jellyfish_jelly'],
  'aquamirae:eel': ['aquamirae:fin', 'aquamirae:sharp_bones'],
  'aquamirae:tortured_soul': ['aquamirae:ship_graveyard_echo'],
  'aquamirae:scuttler': ['aquamirae:sharp_bones'],
  'aquamirae:shellback': ['aquamirae:sharp_bones', 'minecraft:nautilus_shell'],
  'aquamirae:golden_moth': ['aquamirae:oxyhelium'],
  'goblintraders:goblin_trader': ['minecraft:emerald', 'minecraft:apple'],
  'goblintraders:vein_goblin_trader': ['minecraft:emerald', 'minecraft:nether_wart'],
  'endermanoverhaul:badlands_enderman': ['endermanoverhaul:badlands_hood', 'endermanoverhaul:enderman_tooth', 'minecraft:ender_pearl'],
  'endermanoverhaul:cave_enderman': ['endermanoverhaul:enderman_tooth', 'minecraft:ender_pearl', 'minecraft:coal'],
  'endermanoverhaul:crimson_forest_enderman': ['endermanoverhaul:crimson_pearl', 'endermanoverhaul:enderman_tooth'],
  'endermanoverhaul:dark_oak_enderman': ['endermanoverhaul:enderman_tooth', 'minecraft:ender_pearl'],
  'endermanoverhaul:desert_enderman': ['endermanoverhaul:enderman_tooth', 'minecraft:ender_pearl'],
  'endermanoverhaul:end_enderman': ['endermanoverhaul:corrupted_pearl', 'endermanoverhaul:corrupted_blade', 'endermanoverhaul:enderman_tooth'],
  'endermanoverhaul:end_islands_enderman': ['endermanoverhaul:ancient_pearl', 'endermanoverhaul:summoner_pearl', 'endermanoverhaul:enderman_tooth'],
  'endermanoverhaul:flower_fields_enderman': ['minecraft:ender_pearl'],
  'endermanoverhaul:ice_spikes_enderman': ['endermanoverhaul:icy_pearl', 'endermanoverhaul:enderman_tooth'],
  'endermanoverhaul:mushroom_fields_enderman': ['minecraft:ender_pearl', 'minecraft:red_mushroom'],
  'endermanoverhaul:nether_wastes_enderman': ['endermanoverhaul:enderman_tooth', 'minecraft:ender_pearl'],
  'endermanoverhaul:coral_enderman': ['endermanoverhaul:bubble_pearl', 'minecraft:ender_pearl'],
  'endermanoverhaul:savanna_enderman': ['endermanoverhaul:savanna_hood', 'endermanoverhaul:enderman_tooth', 'minecraft:ender_pearl'],
  'endermanoverhaul:snowy_enderman': ['endermanoverhaul:snowy_hood', 'endermanoverhaul:icy_pearl', 'endermanoverhaul:enderman_tooth'],
  'endermanoverhaul:soulsand_valley_enderman': ['endermanoverhaul:soul_pearl', 'endermanoverhaul:enderman_tooth'],
  'endermanoverhaul:swamp_enderman': ['endermanoverhaul:summoner_pearl', 'endermanoverhaul:enderman_tooth'],
  'endermanoverhaul:warped_forest_enderman': ['endermanoverhaul:warped_pearl', 'endermanoverhaul:enderman_tooth'],
  'endermanoverhaul:windswept_hills_enderman': ['endermanoverhaul:enderman_tooth', 'minecraft:ender_pearl'],
  'endermanoverhaul:scarab': ['minecraft:ender_pearl'],
  'endermanoverhaul:spirit': ['endermanoverhaul:soul_pearl'],
  'creeperoverhaul:jungle_creeper': ['minecraft:gunpowder'],
  'creeperoverhaul:bamboo_creeper': ['minecraft:gunpowder', 'minecraft:bamboo'],
  'creeperoverhaul:desert_creeper': ['minecraft:gunpowder', 'minecraft:sand'],
  'creeperoverhaul:badlands_creeper': ['minecraft:gunpowder', 'minecraft:terracotta'],
  'creeperoverhaul:hills_creeper': ['minecraft:gunpowder'],
  'creeperoverhaul:savannah_creeper': ['minecraft:gunpowder'],
  'creeperoverhaul:mushroom_creeper': ['minecraft:gunpowder', 'minecraft:red_mushroom'],
  'creeperoverhaul:swamp_creeper': ['minecraft:gunpowder', 'minecraft:slime_ball'],
  'creeperoverhaul:dripstone_creeper': ['minecraft:gunpowder', 'minecraft:pointed_dripstone'],
  'creeperoverhaul:cave_creeper': ['minecraft:gunpowder', 'minecraft:raw_iron'],
  'creeperoverhaul:dark_oak_creeper': ['minecraft:gunpowder'],
  'creeperoverhaul:spruce_creeper': ['minecraft:gunpowder'],
  'creeperoverhaul:beach_creeper': ['minecraft:gunpowder', 'minecraft:sand'],
  'creeperoverhaul:snowy_creeper': ['minecraft:gunpowder', 'minecraft:snowball'],
  'creeperoverhaul:ocean_creeper': ['minecraft:gunpowder', 'minecraft:prismarine_shard'],
  'vampirism:vampire': ['vampirism:vampire_fang', 'vampirism:vampire_blood_bottle'],
  'vampirism:advanced_vampire': ['vampirism:vampire_fang', 'vampirism:pure_blood_0', 'vampirism:vampire_blood_bottle'],
  'vampirism:vampire_baron': ['vampirism:pure_blood_4', 'vampirism:vampire_clothing_crown', 'vampirism:soul_orb_vampire', 'vampirism:vampire_fang'],
  'vampirism:hunter': ['vampirism:human_heart', 'vampirism:item_garlic'],
  'vampirism:advanced_hunter': ['vampirism:human_heart', 'vampirism:pure_salt', 'vampirism:hunter_intel_0'],
  'vampirism:ghost': ['vampirism:soul_orb_vampire'],
  'werewolves:werewolf_beast': ['werewolves:werewolf_tooth', 'werewolves:pelt', 'werewolves:liver'],
  'werewolves:werewolf_survivalist': ['werewolves:werewolf_tooth', 'werewolves:pelt', 'werewolves:cracked_bone'],
  'werewolves:human_werewolf': ['werewolves:werewolf_tooth', 'werewolves:liver'],
  'werewolves:alpha_werewolf': ['werewolves:white_pelt', 'werewolves:werewolf_tooth', 'werewolves:dream_catcher', 'werewolves:bone_necklace'],
  'divinerpg:ancient_entity': ['divinerpg:divine_shards', 'divinerpg:sandslash'],
  'divinerpg:the_watcher': ['divinerpg:watching_eye', 'divinerpg:molten_shards', 'divinerpg:soulfire_stone'],
  'divinerpg:king_of_scorchers': ['divinerpg:fury_fire', 'divinerpg:molten_shards', 'divinerpg:infernal_flame'],
  'divinerpg:ayeraco': ['divinerpg:divine_shards', 'divinerpg:ender_shards'],
  'divinerpg:dramix': ['divinerpg:dungeon_tokens'],
  'divinerpg:parasecta': ['divinerpg:dungeon_tokens'],
  'divinerpg:twilight_demon': ['divinerpg:mortum_soul', 'divinerpg:halite_blade'],
  'divinerpg:densos': ['divinerpg:mortum_soul', 'divinerpg:halite_helmet'],
  'divinerpg:reyvor': ['divinerpg:mortum_soul', 'divinerpg:halite_chestplate'],
  'divinerpg:soul_fiend': ['divinerpg:mortum_soul', 'divinerpg:halite_leggings'],
  'divinerpg:vamacheron': ['divinerpg:mortum_soul', 'divinerpg:halite_boots'],
  'divinerpg:karot': ['divinerpg:mortum_soul'],
  'divinerpg:hive_queen': ['divinerpg:honeychunk', 'divinerpg:hive_egg'],
  'divinerpg:lady_luna': ['divinerpg:arksiane_lump', 'divinerpg:moon_clock'],
  'divinerpg:quadro': ['divinerpg:quadrotic_lump'],
  'divinerpg:raglok': ['divinerpg:arksiane_lump'],
  'divinerpg:wreck': ['divinerpg:arksiane_lump']
};
const MANUAL_TIER_MODS = new Set(Object.keys(CUSTOM_DROPS).map(id => id.split(':')[0]));

const IGNORED_MODS = new Set([
  'minecraft', 'projecte', 'exposure', 'corpse',
  'biomesoplenty', 'securitycraft', 'sophisticatedbackpacks',
  'farmersdelight', 'refurbished_furniture', 'obscure_api',
  'decorative_blocks', 'dixtas_armory', 'vtaw_mw', 'simpleradio',
  'the_obsessed', 'the_knocker', 'eyesinthedarkness', 'anomaly', 'weeping_angels',
  'kubejs', 'cagedmobs', 'create', 'supplementaries', 'blueprint',
  'citadel', 'dustydecorations', 'nexuslayer'
]);

const BLACKLISTED_MOBS = new Set([
  'arphex:giant_enemy_spider',
  'divinerpg:fake_vhraak',
  'blue_skies:supporter_pet',
  'blue_skies:boss_item'
]);

const COOKED_MAP = {
  'born_in_chaos_v1:rotten_fish': 'minecraft:cooked_cod',
  'minecraft:cod': 'minecraft:cooked_cod',
  'minecraft:salmon': 'minecraft:cooked_salmon',
  'minecraft:beef': 'minecraft:cooked_beef',
  'minecraft:porkchop': 'minecraft:cooked_porkchop',
  'minecraft:chicken': 'minecraft:cooked_chicken',
  'minecraft:mutton': 'minecraft:cooked_mutton',
  'minecraft:rabbit': 'minecraft:cooked_rabbit',
  'twilightforest:raw_meef': 'twilightforest:cooked_meef',
  'twilightforest:raw_venison': 'twilightforest:cooked_venison',
  'blue_skies:carabeef': 'blue_skies:cooked_carabeef',
  'blue_skies:venison': 'blue_skies:cooked_venison',
  'blue_skies:monitor_tail': 'blue_skies:cooked_monitor_tail',
  'aquamirae:spinefish': 'aquamirae:cooked_spinefish',
  'divinerpg:raw_seng_meat': 'divinerpg:seng_steak',
  'divinerpg:raw_wolpertinger_meat': 'divinerpg:wolpertinger_steak',
  'divinerpg:raw_empowered_meat': 'divinerpg:empowered_meat'
};

const IGNORED_TOKENS = new Set([
  'projectile', 'arrow', 'bullet', 'orb', 'effect', 'cloud',
  'boat', 'minecart', 'tnt', 'falling', 'item', 'area',
  'beam', 'slash', 'wave', 'summon', 'marker', 'part', 'hitbox',
  'renderer', 'dummy', 'helper', 'spawner', 'laser', 'aura',
  'clone', 'hallucination', 'display', 'anim', 'test', 'controller',
  'expander', 'shield', 'anchor', 'conduit', 'spark', 'popup',
  'despawn', 'stage', 'horse', 'riding',
  'left', 'right', 'charge', 'bomb', 'static', 'behind', 'stalk',
  'swim', 'flee', 'tree', 'abduct', 'deposit',
  'jealous', 'unhappy', 'intrude', 'sleep', 'targeter', 'follow',
  'sprint', 'surprise', 'protective', 'tamed', 'opportunistic',
  'saviour', 'trap', 'enraged', 'ceiling', 'threatening',
  'build', 'checker', 'lurker', 'pointer', 'buffer', 'prephaser',
  'shockwave', 'monolith', 'overgrowth', 'statue', 'generator',
  'light', 'eyes', 'larvae', 'tiny', 'initial', 'hunting',
  'stalking', 'shot', 'sphere', 'web', 'eflame',
  'segment', 'mount', 'rider', 'seat', 'hook', 'camera',
  'henchman', 'without', 'head', 'multipart', 'echo', 'portal',
  'spit', 'ball', 'strike', 'fissure', 'spike', 'platform',
  'swapper', 'shake', 'breath', 'mortar', 'root', 'wall', 'leaf',
  'knot', 'balloon', 'cluster', 'sack', 'bubble', 'flare',
  'grenade', 'rocket', 'crate', 'raid', 'imob', 'sit', 'remains'
]);

const BOSS_TOKENS = new Set([
  'boss', 'lord', 'king', 'queen', 'dragon', 'titan', 'avatar', 'monarch',
  'archbishop', 'supreme', 'tormentor', 'voidlasher', 'trisector', 'decimator',
  'matriarch', 'krampus', 'lich', 'herald', 'devoted', 'undaunted',
  'moth', 'bloodluster', 'goliath', 'giant', 'abomination',
  'dreadnought', 'evictor', 'prowler', 'reaper', 'infestor',
  'pumpkinhead', 'leader', 'executioner', 'guardian', 'monstrosity',
  'harbinger', 'leviathan', 'remnant', 'maledictus', 'scylla',
  'hydra', 'minoshroom', 'ghast', 'yeti', 'crusher', 'arachnarch',
  'obsidilith', 'gauntlet', 'blossom', 'cornelia', 'wroughtnaut',
  'frostmaw', 'umvuthi', 'sculptor', 'baron', 'alpha', 'entity', 'watcher',
  'dramix', 'parasecta', 'demon', 'fiend', 'raglok', 'wreck', 'quadro', 'luna'
]);

const TIER1_TOKENS = new Set([
  'worker', 'festerer', 'fly', 'worm', 'butterfly', 'moontracker',
  'roach', 'locust', 'silverfish', 'flytrap', 'critter', 'decrepit',
  'decaying', 'corpse', 'swarmer', 'firelight', 'guide', 'imp',
  'crab', 'termite', 'pumpkin', 'restless', 'baby', 'pixie', 'lantern',
  'squirrel', 'rabbit', 'bird', 'raven', 'deer', 'boar', 'sheep', 'duck', 'goose'
]);

const TRUE_BOSS_DROPS = [
  'abyssal_crystal', 'fire_opal', 'void_geode', 'time_prism', 'entropy_matrix',
  'core_of_eternal_suffering', 'tectonic_tunneler', 'termite_tunneler_king_egg',
  'hedonic_gem', 'bonescaller_staff', 'death_totem', 'soulsbane', 'soul_saber',
  'pumpkinhandgun', 'lord_pumpkinheads_lamp', 'lord_pumpkinheads_hat_helmet',
  'krampuss_bag', 'stormcallers_horn', 'divine_grace', 'fragment_of_divinity',
  'core_of_hatred', 'white_bone_staff', 'black_bone_staff', 'bone_staff', 'tearoftheman',
  'tectonic_shard', 'tremorzilla_egg', 'fissile_core', 'pure_darkness', 'enigmatic_engine',
  'masticator_scales', 'forgotten_ingot', 'heart_of_the_deep',
  'bronze_dungeon_key', 'silver_dungeon_key', 'gold_dungeon_key', 'platinum_key', 'sun_altar',
  'blood_staff', 'ancient_knowledge_fragment', 'cinderous_soul_rune', 'tech_trash', 'levitation_core',
  'hulk_hammer', 'mutant_skeleton_skull', 'creeper_shard', 'endersoul_hand', 'wildfire_crown',
  'fire_dragon_heart', 'ice_dragon_heart', 'lightning_dragon_heart', 'gorgon_head',
  'lich_staff', 'dread_key', 'hydra_heart', 'wrought_axe', 'wrought_helmet',
  'sol_visage', 'grant_suns_blessing', 'ice_crystal', 'earthrend_gauntlet',
  'gauntlet_of_guard', 'enderite_ingot', 'infernal_forge', 'monstrous_horn',
  'ignitium_ingot', 'ignitium_upgrade_smithing_template', 'witherite_ingot', 'laser_gatling',
  'void_jaw', 'tidal_claws', 'abyssal_egg', 'sandstorm_in_a_bottle', 'remnant_skull',
  'cursium_ingot', 'cursium_upgrade_smithing_template', 'essence_of_the_storm', 'ceraunus',
  'naga_trophy', 'lich_trophy', 'twilight_scepter', 'lifedrain_scepter', 'zombie_scepter',
  'fortification_scepter', 'minoshroom_trophy', 'hydra_trophy', 'fiery_blood',
  'knight_phantom_trophy', 'ur_ghast_trophy', 'fiery_tears', 'alpha_yeti_trophy',
  'snow_queen_trophy', 'quest_ram_trophy', 'loot_bag_summoner', 'loot_bag_alchemist',
  'loot_bag_starlit_crusher', 'loot_bag_arachnarch', 'ancient_anima', 'obsidian_heart',
  'blazing_eye', 'void_thorn', 'frozen_key', 'abyssal_amethyst', 'pure_blood_4',
  'vampire_clothing_crown', 'watching_eye', 'infernal_flame', 'soulfire_stone', 'mortum_soul',
  'arksiane_lump', 'quadrotic_lump', 'hive_egg', 'void_worm_eye', 'void_worm_mandible', 'warped_muscle'
];

const RARE_LOOT_KEYS = [
  'staff_of_magic_arrows', 'pumpkinstaffa', 'fel_lamp', 'splitter_axe',
  'hat_helmet', 'bone_dagger', 'rose_of_life', 'orbofthe_summoner', 'dark_rod',
  'totem_of_freezing', 'totem_of_illusion', 'ortholance', 'sea_staff', 'sugar_staff',
  'amber_curiosity', 'cinderous_soulcaller', 'eldritch_manuscript', 'cyclops_eye',
  'siren_tear', 'cockatrice_eye', 'myrmex_desert_egg', 'elokosa_paw', 'music_disc',
  'blinding_key', 'nature_key', 'poison_key', 'treasure_pouch', 'pirate_pouch',
  'corrupted_blade', 'ancient_pearl', 'dream_catcher', 'capsid', 'mimicream'
];

const MEDIUM_LOOT_KEYS = [
  'shard', 'ingot', 'skull', 'pieceofdarkmetal', 'pileof_dark_metal',
  'stinger', 'spinneret', 'seal', 'fang', 'claw', 'fangofthe',
  'mandible', 'fragment', 'manuscript', 'soul', 'elixir', 'decoction',
  'ember', 'component', 'rune', 'essence', 'telecore', 'gizmo', 'pearl', 'vial', 'tooth',
  'dragonscales', 'dragonbone', 'dragon_blood', 'scales', 'tusk', 'mask', 'bluff_rod',
  'void_core', 'burning_ashes', 'lacrima', 'carminite', 'armor_shard', 'arctic_fur',
  'trophy', 'arc', 'pure_blood', 'human_heart', 'pelt', 'liver', 'scute', 'antler', 'rattle'
];

const JUNK_GEAR_PREFIXES = [
  'minecraft:leather_', 'minecraft:chainmail_', 'minecraft:iron_sword',
  'minecraft:iron_shovel', 'minecraft:iron_pickaxe', 'minecraft:iron_axe',
  'minecraft:iron_hoe', 'minecraft:iron_helmet', 'minecraft:iron_chestplate',
  'minecraft:iron_leggings', 'minecraft:iron_boots', 'minecraft:golden_',
  'minecraft:stone_sword', 'minecraft:wooden_', 'minecraft:bow', 'minecraft:crossbow'
];

const JUNK_GEAR_SUFFIXES = [
  '_helmet', '_chestplate', '_leggings', '_boots',
  '_sword', '_shovel', '_pickaxe', '_axe', '_hoe'
];

let bootReloadDone = false;
let skippedLootTables = false;
let currentConfig = null;
let lastStats = { total: 0, tier1: 0, tier2: 0, tier3: 0, bosses: [], regularMobs: [], mobTiers: {}, mods: [], activeEnvs: [] };
const itemExistsCache = {};

function writeFormattedConfig(cfg) {
  let doc = {
    _info: 'Caged Mobs Auto-Compat Config | Edit here and run /reload, or use /caged_help in-game',
    overrideExisting: Boolean(cfg.overrideExisting),
    _overrideExisting_desc: 'true = IN PRIORITY / В ПРИОРИТЕТЕ (overrides other mods/scripts), false = NOT IN PRIORITY / НЕ В ПРИОРИТЕТЕ (yields to them)',
    customDrops: Boolean(cfg.customDrops),
    _customDrops_desc: 'true = AUTHOR PRESETS & DROPS / АВТОРСКИЕ ДРОПЫ И РЕЙТЫ, false = RAW PARSER / ГОЛЫЙ ПАРСЕР (native loot tables only)',
    hardRecipes: Boolean(cfg.hardRecipes),
    _hardRecipes_desc: 'true = hard cage recipes (netherite/diamond blocks), false = default mod recipes',
    customEnvs: Boolean(cfg.customEnvs),
    _customEnvs_desc: 'true = custom themed environment blocks, false = default mod environments',
    autoReload: Boolean(cfg.autoReload),
    _autoReload_desc: 'true = auto-reload loot tables on cold world boot (recommended)'
  };
  try {
    JsonIO.write('config/caged_autocompat.json', doc);
  } catch (e) {}
}

function getScriptConfig(forceReload) {
  if (!forceReload && currentConfig !== null) return currentConfig;
  let defaults = {
    overrideExisting: true,
    customDrops: true,
    hardRecipes: false,
    customEnvs: true,
    autoReload: true
  };
  try {
    let parsed = JsonIO.read('config/caged_autocompat.json');
    if (parsed) {
      let readBool = (key, defVal) => {
        let val = parsed.get ? parsed.get(key) : parsed[key];
        if (val === null || val === undefined) return defVal;
        return String(val) === 'true';
      };
      currentConfig = {
        overrideExisting: readBool('overrideExisting', true),
        customDrops: readBool('customDrops', true),
        hardRecipes: readBool('hardRecipes', false),
        customEnvs: readBool('customEnvs', true),
        autoReload: readBool('autoReload', true)
      };
      let hasNewKeys = (parsed.get ? parsed.get('overrideExisting') !== null && parsed.get('customDrops') !== null : parsed.overrideExisting !== undefined && parsed.customDrops !== undefined);
      if (!hasNewKeys) writeFormattedConfig(currentConfig);
      return currentConfig;
    } else {
      writeFormattedConfig(defaults);
    }
  } catch (e) {}
  currentConfig = defaults;
  return currentConfig;
}

function saveScriptConfig(cfg) {
  currentConfig = {
    overrideExisting: Boolean(cfg.overrideExisting),
    customDrops: Boolean(cfg.customDrops),
    hardRecipes: Boolean(cfg.hardRecipes),
    customEnvs: Boolean(cfg.customEnvs),
    autoReload: Boolean(cfg.autoReload)
  };
  writeFormattedConfig(currentConfig);
}

function getEntityMaxHealth(entityId) {
  try {
    let entityType = Registries.ENTITY_TYPE.get(entityId);
    if (entityType && DefaultAttributes.hasSupplier(entityType)) {
      let supplier = DefaultAttributes.getSupplier(entityType);
      if (supplier && supplier.hasAttribute(Attributes.MAX_HEALTH)) {
        return Number(supplier.getBaseValue(Attributes.MAX_HEALTH));
      }
    }
  } catch (e) {}
  return -1;
}

function hasItem(itemId) {
  if (!itemId || itemId === 'minecraft:air' || itemId.endsWith(':air')) return false;
  if (Object.prototype.hasOwnProperty.call(itemExistsCache, itemId)) {
    return itemExistsCache[itemId];
  }
  let exists = Boolean(Item.exists(itemId));
  itemExistsCache[itemId] = exists;
  return exists;
}

function getSamplerForTier(tier) {
  let candidates = tier === 3
    ? ['cagedmobs:netherite_dna_sampler', 'cagedmobs:dna_sampler_netherite']
    : (tier === 2
      ? ['cagedmobs:diamond_dna_sampler', 'cagedmobs:dna_sampler_diamond']
      : ['cagedmobs:iron_dna_sampler', 'cagedmobs:dna_sampler']);

  let found = candidates.find(id => hasItem(id));
  return found || 'cagedmobs:iron_dna_sampler';
}

function resolveCookedItem(itemId) {
  if (Object.prototype.hasOwnProperty.call(COOKED_MAP, itemId) && hasItem(COOKED_MAP[itemId])) {
    return COOKED_MAP[itemId];
  }
  let colonIdx = itemId.indexOf(':');
  if (colonIdx !== -1) {
    let mod = itemId.slice(0, colonIdx);
    let path = itemId.slice(colonIdx + 1);
    let cleanPath = path.replace(/^(raw|mangled)_/, '');
    if (cleanPath !== path) {
      let cookedClean = `${mod}:cooked_${cleanPath}`;
      if (hasItem(cookedClean)) return cookedClean;
    }
    if (path.includes('flesh') || path.includes('meat') || path.includes('duck') || path.includes('goose')) {
      let cookedRaw = `${mod}:cooked_${path}`;
      if (hasItem(cookedRaw)) return cookedRaw;
      let cookedStripped = `${mod}:cooked_${cleanPath}`;
      if (hasItem(cookedStripped)) return cookedStripped;
    }
  }
  return null;
}

function readJsonResource(resourceManager, loc, cache) {
  let key = String(loc.toString());
  if (Object.prototype.hasOwnProperty.call(cache, key)) return cache[key];
  let reader = null;
  try {
    let resOpt = resourceManager.getResource(loc);
    if (resOpt.isPresent()) {
      reader = resOpt.get().openAsReader();
      let lines = [];
      let line;
      while ((line = reader.readLine()) !== null) {
        lines.push(String(line));
      }
      let parsed = JSON.parse(lines.join('\n'));
      cache[key] = parsed;
      return parsed;
    }
  } catch (e) {
  } finally {
    if (reader !== null) {
      try { reader.close(); } catch (e) {}
    }
  }
  cache[key] = null;
  return null;
}

function parseLootJson(obj, itemSet, resourceManager, visited, cache) {
  if (!obj || typeof obj !== 'object') return;
  if (Array.isArray(obj)) {
    obj.forEach(el => parseLootJson(el, itemSet, resourceManager, visited, cache));
    return;
  }
  if ((obj.type === 'minecraft:item' || obj.type === 'item') && typeof obj.name === 'string') {
    if (obj.name !== 'minecraft:air' && !obj.name.endsWith(':air')) {
      itemSet.add(obj.name);
    }
  } else if ((obj.type === 'minecraft:loot_table' || obj.type === 'loot_table') && typeof obj.name === 'string') {
    let subTableId = obj.name;
    if (!visited.has(subTableId) && subTableId.includes(':')) {
      visited.add(subTableId);
      let parts = subTableId.split(':');
      let subJson = readJsonResource(resourceManager, new ResourceLocation(parts[0], `loot_tables/${parts[1]}.json`), cache)
                 || readJsonResource(resourceManager, new ResourceLocation(parts[0], `loot_table/${parts[1]}.json`), cache);
      if (subJson) parseLootJson(subJson, itemSet, resourceManager, visited, cache);
    }
  }
  for (let key in obj) {
    if (key === 'conditions' || key === 'functions') continue;
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      parseLootJson(obj[key], itemSet, resourceManager, visited, cache);
    }
  }
}

function matchLootKey(itemPath, pathTokens, keys) {
  return keys.some(k => k.includes('_') ? itemPath.includes(k) : pathTokens.includes(k));
}

function getDropStats(itemId) {
  let colonIdx = itemId.indexOf(':');
  let itemPath = colonIdx !== -1 ? itemId.slice(colonIdx + 1) : itemId;
  let pathTokens = itemPath.split('_');
  let cookedId = resolveCookedItem(itemId);

  if (matchLootKey(itemPath, pathTokens, TRUE_BOSS_DROPS)) {
    return { chance: 0.15, min: 1, max: 1, promoteToBoss: true, cookedOutput: cookedId };
  }
  if (matchLootKey(itemPath, pathTokens, RARE_LOOT_KEYS)) {
    return { chance: 0.2, min: 1, max: 1, promoteToBoss: false, cookedOutput: cookedId };
  }
  if (matchLootKey(itemPath, pathTokens, MEDIUM_LOOT_KEYS)) {
    return { chance: 0.35, min: 1, max: 1, promoteToBoss: false, cookedOutput: cookedId };
  }
  return { chance: 0.75, min: 1, max: 2, promoteToBoss: false, cookedOutput: cookedId };
}

function getSmartEnvironments(modId, tokens, isBoss, useCustomEnvs) {
  if (isBoss) {
    return { envs: useCustomEnvs ? ['boss_env'] : ['nether', 'end', 'cave', 'sculk'], water: false };
  }
  if (tokens.includes('fish') || tokens.includes('crab') || tokens.includes('riverspawn') || tokens.includes('gwib') || tokens.includes('gwibling') || tokens.includes('lanternfish') || tokens.includes('radgill') || tokens.includes('tripodfish') || tokens.includes('squid') || tokens.includes('barnacle') || tokens.includes('penguin') || tokens.includes('whale') || tokens.includes('shark') || tokens.includes('seal') || tokens.includes('orca') || tokens.includes('lobster') || tokens.includes('octopus') || tokens.includes('jelly') || tokens.includes('serpent') || tokens.includes('siren') || tokens.includes('hippocampus') || modId === 'aquamirae') {
    return { envs: useCustomEnvs ? ['water', 'boss_env'] : ['water'], water: true };
  }
  if (tokens.includes('ice') || tokens.includes('snow') || tokens.includes('frost') || tokens.includes('frozen') || tokens.includes('cryo') || tokens.includes('yeti') || tokens.includes('winter') || tokens.includes('glacon') || modId === 'snuffles') {
    return { envs: useCustomEnvs ? ['snow', 'boss_env'] : ['snow'], water: false };
  }
  if (tokens.includes('lightning') || tokens.includes('thunder') || tokens.includes('storm') || tokens.includes('sky') || tokens.includes('zephyr') || tokens.includes('breeze') || tokens.includes('cloud') || modId === 'aether' || modId === 'lost_aether_content') {
    return { envs: useCustomEnvs ? ['sky_env', 'boss_env'] : ['end', 'farm'], water: false };
  }
  if (tokens.includes('fire') || tokens.includes('infernal') || tokens.includes('seared') || tokens.includes('arsonist') || tokens.includes('imp') || tokens.includes('wildfire') || tokens.includes('pyromancer') || tokens.includes('magma') || tokens.includes('ignited') || tokens.includes('scorcher') || tokens.includes('lava') || tokens.includes('laviathan')) {
    return { envs: useCustomEnvs ? ['nether', 'obsidian_env', 'boss_env'] : ['nether'], water: false };
  }
  if (tokens.includes('sand') || tokens.includes('desert') || tokens.includes('deathworm') || tokens.includes('koboleton') || tokens.includes('wadjet') || tokens.includes('scarab') || tokens.includes('camel') || tokens.includes('rattlesnake') || tokens.includes('roadrunner')) {
    return { envs: useCustomEnvs ? ['sand', 'boss_env'] : ['sand'], water: false };
  }
  if (modId === 'deeperdarker' || tokens.includes('sculk') || tokens.includes('skreecher') || tokens.includes('murmur')) {
    return { envs: useCustomEnvs ? ['sculk', 'cave', 'boss_env'] : ['sculk', 'cave'], water: false };
  }
  if (modId === 'irons_spellbooks' || modId === 'vampirism') {
    return { envs: useCustomEnvs ? ['soul_sand', 'sculk', 'boss_env'] : ['soul_sand', 'sculk'], water: false };
  }
  if (modId === 'endergetic' || modId === 'outer_end' || modId === 'endermanoverhaul' || tokens.includes('void') || tokens.includes('ender') || tokens.includes('enderman') || tokens.includes('farseer') || tokens.includes('cosmaw') || tokens.includes('mimicube')) {
    return { envs: useCustomEnvs ? ['end', 'sculk', 'boss_env'] : ['end', 'sculk'], water: false };
  }
  if (modId === 'graveyard' || modId === 'fathomless' || modId === 'cave_dweller' || modId === 'man' || modId === 'undergarden' || modId === 'alexscaves' || tokens.includes('cave') || tokens.includes('troll') || tokens.includes('grottol')) {
    return { envs: useCustomEnvs ? ['cave', 'sculk', 'boss_env'] : ['cave', 'sculk'], water: false };
  }
  return { envs: useCustomEnvs ? ['farm', 'wood', 'boss_env'] : ['farm', 'wood'], water: false };
}

const FORCE_BOSS_MOBS = new Set([
  'aether:slider', 'aether:valkyrie_queen', 'aether:sun_spirit',
  'lost_aether_content:aerwhale_king',
  'irons_spellbooks:dead_king', 'irons_spellbooks:citadel_keeper', 'irons_spellbooks:fire_boss',
  'undergarden:masticator', 'undergarden:forgotten_guardian',
  'deeperdarker:stalker',
  'alexscaves:forsaken', 'alexscaves:hullbreaker', 'alexscaves:tremorzilla',
  'alexscaves:luxtructosaurus', 'alexscaves:gum_worm',
  'born_in_chaos_v1:sir_pumpkinhead', 'born_in_chaos_v1:lord_pumpkinhead',
  'born_in_chaos_v1:krampus', 'born_in_chaos_v1:supreme_bonescaller',
  'fathomless:the_devoted', 'fathomless:undaunted', 'fathomless:archbishop', 'fathomless:herald',
  'graveyard:lich', 'jeg:terror_phantom', 'outer_end:sinker',
  'iceandfire:fire_dragon', 'iceandfire:ice_dragon', 'iceandfire:lightning_dragon',
  'iceandfire:gorgon', 'iceandfire:cyclops', 'iceandfire:dread_lich', 'iceandfire:hydra',
  'mowziesmobs:ferrous_wroughtnaut', 'mowziesmobs:umvuthi', 'mowziesmobs:frostmaw', 'mowziesmobs:sculptor',
  'cataclysm:ender_guardian', 'cataclysm:netherite_monstrosity', 'cataclysm:ignis',
  'cataclysm:the_harbinger', 'cataclysm:the_leviathan', 'cataclysm:ancient_remnant',
  'cataclysm:maledictus', 'cataclysm:scylla', 'cataclysm:clawdian',
  'twilightforest:naga', 'twilightforest:lich', 'twilightforest:minoshroom', 'twilightforest:hydra',
  'twilightforest:knight_phantom', 'twilightforest:ur_ghast', 'twilightforest:alpha_yeti',
  'twilightforest:snow_queen', 'twilightforest:quest_ram',
  'blue_skies:summoner', 'blue_skies:alchemist', 'blue_skies:starlit_crusher', 'blue_skies:arachnarch',
  'bosses_of_mass_destruction:lich', 'bosses_of_mass_destruction:obsidilith',
  'bosses_of_mass_destruction:gauntlet', 'bosses_of_mass_destruction:void_blossom',
  'aquamirae:captain_cornelia', 'aquamirae:maze_mother',
  'vampirism:vampire_baron', 'werewolves:alpha_werewolf',
  'alexsmobs:void_worm', 'alexsmobs:warped_mosco',
  'divinerpg:ancient_entity', 'divinerpg:the_watcher', 'divinerpg:king_of_scorchers',
  'divinerpg:ayeraco', 'divinerpg:dramix', 'divinerpg:parasecta',
  'divinerpg:twilight_demon', 'divinerpg:densos', 'divinerpg:reyvor',
  'divinerpg:soul_fiend', 'divinerpg:vamacheron', 'divinerpg:karot',
  'divinerpg:hive_queen', 'divinerpg:lady_luna', 'divinerpg:quadro',
  'divinerpg:raglok', 'divinerpg:wreck'
]);

const NOT_BOSS_MOBS = new Set([
  'alexscaves:gloomoth', 'alexscaves:atlatitan', 'alexscaves:grottoceratops',
  'aquamirae:golden_moth', 'alexsmobs:cachalot_whale', 'alexsmobs:elephant',
  'alexsmobs:bison', 'alexsmobs:moose', 'alexsmobs:grizzly_bear',
  'alexsmobs:crocodile', 'alexsmobs:giant_squid', 'alexsmobs:orca',
  'alexsmobs:anaconda', 'alexsmobs:guster', 'alexsmobs:laviathan',
  'alexsmobs:straddler', 'alexsmobs:tusklin',
  'divinerpg:whale', 'divinerpg:liopleurodon', 'divinerpg:mamoth',
  'divinerpg:cyclops', 'divinerpg:caveclops', 'divinerpg:stone_golem',
  'divinerpg:smelter', 'divinerpg:behemoth', 'divinerpg:wildwood_golem',
  'divinerpg:apalachia_golem', 'divinerpg:skythern_golem', 'divinerpg:megalith',
  'divinerpg:ent', 'divinerpg:gorgosion', 'divinerpg:bohemite',
  'divinerpg:helio', 'divinerpg:zone', 'divinerpg:zoragon'
]);
ServerEvents.recipes(event => {
  for (let k in itemExistsCache) delete itemExistsCache[k];
  skippedLootTables = false;
  let cfg = getScriptConfig(true);
  let server = event.server || Utils.server;
  let resourceManager = server ? server.getResourceManager() : null;
  let jsonCache = {};
  let recipesToAdd = [];
  let registeredMods = new Set();
  let stats = { total: 0, tier1: 0, tier2: 0, tier3: 0, bosses: [], regularMobs: [], mobTiers: {}, mods: [], activeEnvs: [] };
    if (hasItem('farmersdelight:barbecue_stick') && hasItem('alexsdelight:cooked_loose_moose_rib')) {
    event.remove({ id: 'alexsdelight:barbecue_on_a_stick' });
    event.shapeless(Item.of('farmersdelight:barbecue_stick', 2), [
      'farmersdelight:tomato',
      'farmersdelight:onion',
      'alexsdelight:cooked_loose_moose_rib',
      'minecraft:cooked_chicken',
      'minecraft:stick',
      'minecraft:stick'
    ]).id('kubejs:fix_alexsdelight_barbecue_on_a_stick');
  }

  let existingEntities = new Set();
  if (!cfg.overrideExisting) {
    try {
      event.forEachRecipe({ type: 'cagedmobs:entity_data' }, r => {
        if (r && r.json) {
          let ent = r.json.get('entity');
          if (ent) existingEntities.add(String(ent.getAsString()));
        }
      });
    } catch (e) {}
  }

  if (cfg.hardRecipes) {
    event.remove({ output: 'cagedmobs:mob_cage' });
    event.remove({ output: 'cagedmobs:hopping_mob_cage' });

    event.shaped('cagedmobs:mob_cage', [
      ' N ',
      'GSG',
      'DDD'
    ], {
      N: 'minecraft:netherite_ingot',
      G: 'minecraft:gold_block',
      S: 'minecraft:soul_sand',
      D: 'minecraft:diamond_block'
    }).id('kubejs:custom_mob_cage');

    event.shaped('cagedmobs:hopping_mob_cage', [
      'DCD',
      'IHI',
      'III'
    ], {
      D: 'minecraft:diamond_block',
      C: 'cagedmobs:mob_cage',
      I: 'minecraft:iron_block',
      H: 'minecraft:hopper'
    }).id('kubejs:custom_hopping_mob_cage');
  }

  if (cfg.customEnvs) {
    event.remove({ type: 'cagedmobs:environment_data' });

    let EXTRA_ENVS = [
      { id: 'redstone_block', item: 'minecraft:redstone_block', render: 'minecraft:redstone_block', mod: 1.05, cats: ['boss_env'] },
      { id: 'gold_block', item: 'minecraft:gold_block', render: 'minecraft:gold_block', mod: 1.08, cats: ['boss_env'] },
      { id: 'diamond_block', item: 'minecraft:diamond_block', render: 'minecraft:diamond_block', mod: 1.1, cats: ['boss_env'] },
      { id: 'emerald_block', item: 'minecraft:emerald_block', render: 'minecraft:emerald_block', mod: 1.15, cats: ['boss_env'] },
      { id: 'crying_obsidian', item: 'minecraft:crying_obsidian', render: 'minecraft:crying_obsidian', mod: 1.18, cats: ['boss_env'] },
      { id: 'ancient_debris', item: 'minecraft:ancient_debris', render: 'minecraft:ancient_debris', mod: 1.2, cats: ['boss_env'] },
      { id: 'conduit', item: 'minecraft:conduit', render: 'minecraft:sea_lantern', mod: 1.25, cats: ['boss_env'] },
      { id: 'shulker_box', item: 'minecraft:shulker_box', render: 'minecraft:shulker_box', mod: 1.35, cats: ['boss_env'] },
      { id: 'beacon', item: 'minecraft:beacon', render: 'minecraft:beacon', mod: 1.45, cats: ['boss_env'] },
      { id: 'netherite_block', item: 'minecraft:netherite_block', render: 'minecraft:netherite_block', mod: 1.6, cats: ['boss_env'] },
      { id: 'grass_block', item: 'minecraft:grass_block', render: 'minecraft:grass_block', mod: 1.0, cats: ['farm'] },
      { id: 'oak_log', item: 'minecraft:oak_log', render: 'minecraft:oak_log', mod: 1.0, cats: ['wood'] },
      { id: 'sand_block', item: 'minecraft:sand', render: 'minecraft:sand', mod: 1.0, cats: ['sand'] },
      { id: 'terracotta', item: 'minecraft:terracotta', render: 'minecraft:terracotta', mod: 1.0, cats: ['sand'] },
      { id: 'sandstone', item: 'minecraft:sandstone', render: 'minecraft:sandstone', mod: 1.05, cats: ['sand'] },
      { id: 'end_stone', item: 'minecraft:end_stone', render: 'minecraft:end_stone', mod: 1.0, cats: ['end'] },
      { id: 'sculk_sensor', item: 'minecraft:sculk_sensor', render: 'minecraft:sculk_sensor', mod: 1.05, cats: ['sculk'] },
      { id: 'netherrack', item: 'minecraft:netherrack', render: 'minecraft:netherrack', mod: 1.05, cats: ['nether'] },
      { id: 'prismarine', item: 'minecraft:prismarine', render: 'minecraft:prismarine', mod: 1.05, cats: ['water'] },
      { id: 'beehive', item: 'minecraft:beehive', render: 'minecraft:beehive', mod: 1.05, cats: ['farm', 'wood'] },
      { id: 'copper_block', item: 'minecraft:copper_block', render: 'minecraft:copper_block', mod: 1.05, cats: ['sky_env'] },
      { id: 'lightning_rod', item: 'minecraft:lightning_rod', render: 'minecraft:lightning_rod', mod: 1.1, cats: ['sky_env'] },
      { id: 'sculk_block', item: 'minecraft:sculk', render: 'minecraft:sculk', mod: 1.1, cats: ['sculk'] },
      { id: 'bone_block', item: 'minecraft:bone_block', render: 'minecraft:bone_block', mod: 1.1, cats: ['cave'] },
      { id: 'amethyst_block', item: 'minecraft:amethyst_block', render: 'minecraft:amethyst_block', mod: 1.1, cats: ['cave'] },
      { id: 'sea_lantern', item: 'minecraft:sea_lantern', render: 'minecraft:sea_lantern', mod: 1.1, cats: ['water'] },
      { id: 'purpur_block', item: 'minecraft:purpur_block', render: 'minecraft:purpur_block', mod: 1.1, cats: ['end'] },
      { id: 'honey_block', item: 'minecraft:honey_block', render: 'minecraft:honey_block', mod: 1.1, cats: ['farm', 'wood'] },
      { id: 'wet_sponge', item: 'minecraft:wet_sponge', render: 'minecraft:wet_sponge', mod: 1.15, cats: ['water'] },
      { id: 'magma_block', item: 'minecraft:magma_block', render: 'minecraft:magma_block', mod: 1.15, cats: ['nether'] },
      { id: 'obsidian', item: 'minecraft:obsidian', render: 'minecraft:obsidian', mod: 1.18, cats: ['obsidian_env'] },
      { id: 'sculk_catalyst', item: 'minecraft:sculk_catalyst', render: 'minecraft:sculk_catalyst', mod: 1.2, cats: ['sculk'] },
      { id: 'snow_block', item: 'minecraft:snow_block', render: 'minecraft:snow_block', mod: 1.0, cats: ['snow'] },
      { id: 'packed_ice', item: 'minecraft:packed_ice', render: 'minecraft:packed_ice', mod: 1.1, cats: ['snow'] },
      { id: 'blue_ice', item: 'minecraft:blue_ice', render: 'minecraft:blue_ice', mod: 1.15, cats: ['snow'] },
      { id: 'soul_sand', item: 'minecraft:soul_sand', render: 'minecraft:soul_sand', mod: 1.05, cats: ['soul_sand', 'nether'] },
      { id: 'soul_soil', item: 'minecraft:soul_soil', render: 'minecraft:soul_soil', mod: 1.05, cats: ['soul_sand', 'nether'] }
    ];

    EXTRA_ENVS.forEach(env => {
      if (hasItem(env.item)) {
        stats.activeEnvs.push(env);
        event.custom({
          type: 'cagedmobs:environment_data',
          input: { item: env.item },
          render: env.render,
          growModifier: env.mod,
          categories: env.cats
        }).id(`kubejs:auto_env/${env.id}`);
      }
    });
  }
  Registries.ENTITY_TYPE.keySet().forEach(entityId => {
    let modId = String(entityId.getNamespace());
    let mobName = String(entityId.getPath());
    let fullId = String(entityId.toString());
    if (IGNORED_MODS.has(modId) || BLACKLISTED_MOBS.has(fullId)) return;
    if (!cfg.overrideExisting && existingEntities.has(fullId)) return;

    let isExplicit = cfg.customDrops && Object.prototype.hasOwnProperty.call(CUSTOM_DROPS, fullId);
    if (!isExplicit) {
      try {
        let eType = Registries.ENTITY_TYPE.get(entityId);
        if (eType) {
          if (String(eType.getCategory().getName()) === 'misc') return;
          let dims = eType.getDimensions();
          if (dims && (dims.width <= 0 || dims.height <= 0)) return;
        }
      } catch (e) {}
    }

    let tokens = mobName.split('_');
    if (!isExplicit && tokens.some(t => IGNORED_TOKENS.has(t))) return;

    let lootItems = [];
    if (isExplicit && CUSTOM_DROPS[fullId]) {
      lootItems = CUSTOM_DROPS[fullId].filter(id => hasItem(id));
    }
    if (lootItems.length === 0) {
      if (!resourceManager) {
        skippedLootTables = true;
      } else {
        let paths = [
          `loot_tables/entities/${mobName}.json`,
          `loot_tables/entities/mobs/${mobName}.json`,
          `loot_tables/entity/${mobName}.json`,
          `loot_table/entities/${mobName}.json`
        ];
        paths.some(p => {
          let loc = new ResourceLocation(modId, p);
          let json = readJsonResource(resourceManager, loc, jsonCache);
          if (json) {
            let itemSet = new Set();
            parseLootJson(json, itemSet, resourceManager, new Set([String(loc.toString())]), jsonCache);
            lootItems = Array.from(itemSet).filter(id => {
              if (!hasItem(id)) return false;
              if (JUNK_GEAR_PREFIXES.some(pref => id.startsWith(pref))) return false;
              let cIdx = id.indexOf(':');
              let iPath = cIdx !== -1 ? id.slice(cIdx + 1) : id;
              let isProtected = cfg.customDrops && (TRUE_BOSS_DROPS.some(k => iPath.includes(k)) || RARE_LOOT_KEYS.some(k => iPath.includes(k)));
              if (!isProtected && JUNK_GEAR_SUFFIXES.some(suf => iPath.endsWith(suf))) return false;
              return true;
            });
            return lootItems.length > 0;
          }
          return false;
        });
      }
    }

    let results = [];
    let hasTrueBossDrop = false;

    lootItems.forEach(itemId => {
      if (hasItem(itemId)) {
        if (cfg.customDrops) {
          let dropStats = getDropStats(itemId);
          if (dropStats.promoteToBoss) hasTrueBossDrop = true;
          let entry = {
            chance: dropStats.chance,
            output: { item: itemId },
            minAmount: dropStats.min,
            maxAmount: dropStats.max
          };
          if (dropStats.cookedOutput) {
            entry.cooking = true;
            entry.cookedOutput = { item: dropStats.cookedOutput };
          }
          results.push(entry);
        } else {
          let cookedId = resolveCookedItem(itemId);
          let entry = {
            chance: 0.5,
            output: { item: itemId },
            minAmount: 1,
            maxAmount: 1
          };
          if (cookedId) {
            entry.cooking = true;
            entry.cookedOutput = { item: cookedId };
          }
          results.push(entry);
        }
      }
    });

    if (results.length === 0) return;

    results.sort((a, b) => a.chance - b.chance);
    if (results.length > 8) {
      results = results.slice(0, 7).concat(results[results.length - 1]);
    }

    registeredMods.add(modId);

    let tier = 2;
    let isManualMod = cfg.customDrops && (MANUAL_TIER_MODS.has(modId) || isExplicit);
    let maxHp = getEntityMaxHealth(entityId);

    if (cfg.customDrops && FORCE_BOSS_MOBS.has(fullId)) {
      tier = 3;
    } else if (cfg.customDrops && NOT_BOSS_MOBS.has(fullId)) {
      tier = maxHp > 0 && maxHp <= 20 ? 1 : 2;
    } else if (isManualMod) {
      let isBossManual = hasTrueBossDrop || tokens.some(t => BOSS_TOKENS.has(t)) || maxHp >= 100;
      if (isBossManual && !hasTrueBossDrop && maxHp > 0 && maxHp < 50) {
        isBossManual = false;
      }
      let isTier1Manual = !isBossManual && (tokens.some(t => TIER1_TOKENS.has(t)) || (maxHp > 0 && maxHp <= 16));
      tier = isBossManual ? 3 : (isTier1Manual ? 1 : 2);
    } else {
      if (maxHp > 0) {
        if (maxHp <= 20) {
          tier = 1;
        } else if (maxHp <= 60) {
          tier = 2;
        } else {
          tier = 3;
        }
      } else {
        let isBossFallback = (cfg.customDrops && hasTrueBossDrop) || tokens.some(t => BOSS_TOKENS.has(t));
        let isTier1Fallback = !isBossFallback && tokens.some(t => TIER1_TOKENS.has(t));
        tier = isBossFallback ? 3 : (isTier1Fallback ? 1 : 2);
      }
    }

    let isBoss = tier === 3;
    let growTime = tier === 3 ? 2400 : (tier === 1 ? 800 : 1200);
    let envData = getSmartEnvironments(modId, tokens, isBoss, cfg.customEnvs);

    stats.total++;
    stats.mobTiers[fullId] = tier;
    if (tier === 1) {
      stats.tier1++;
      stats.regularMobs.push(fullId);
    } else if (tier === 2) {
      stats.tier2++;
      stats.regularMobs.push(fullId);
    } else {
      stats.tier3++;
      stats.bosses.push(fullId);
    }

    let recipeData = {
      type: 'cagedmobs:entity_data',
      entity: fullId,
      samplerTier: tier,
      environments: envData.envs,
      growTicks: growTime,
      results: results
    };
    if (envData.water) recipeData.requiresWater = true;

    recipesToAdd.push({
      id: `kubejs:auto_caged/${modId}_${mobName}`,
      data: recipeData
    });
  });

  if (cfg.overrideExisting && registeredMods.size > 0) {
    stats.mods = Array.from(registeredMods);
    let modsPattern = stats.mods.map(m => m.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
    event.remove({
      type: 'cagedmobs:entity_data',
      not: { mod: 'kubejs' },
      id: new RegExp(`^(${modsPattern}):|:(entities|mobs)/(${modsPattern})[:_/]`)
    });
  } else {
    stats.mods = Array.from(registeredMods);
  }

  recipesToAdd.forEach(item => {
    event.custom(item.data).id(item.id);
  });

  lastStats = stats;
  if (stats.total > 0) {
    console.info(`[CagedMobs Auto-Compat] Registered mobs: ${stats.total} (T1: ${stats.tier1}, T2: ${stats.tier2}, T3: ${stats.tier3})`);
  }
});
ServerEvents.commandRegistry(event => {
  const { commands: Commands, arguments: Arguments } = event;

  function isRu(ctx) {
    try {
      let player = ctx.source.player;
      if (!player) return false;
      let lang = String(player.language || player.getLanguage() || '').toLowerCase();
      return lang.startsWith('ru');
    } catch (e) {
      return false;
    }
  }

  function giveFilledSampler(ctx, rawMobId) {
    let player = ctx.source.player;
    if (!player) return 0;
    let ru = isRu(ctx);
    let mobId = String(rawMobId).replace(/^"|"$/g, '').trim();

    if (!Object.prototype.hasOwnProperty.call(lastStats.mobTiers, mobId)) {
      ctx.source.sendFailure(
        Text.red(ru ? `Моб не найден в клетках: ${mobId}` : `Mob not registered in cages: ${mobId}`)
      );
      return 0;
    }

    let tier = lastStats.mobTiers[mobId] || 2;
    let samplerId = getSamplerForTier(tier);
    let filledSampler = Item.of(samplerId, { entity: mobId });
    player.give(filledSampler);

    ctx.source.sendSuccess(
      Text.green(ru ? `Выдан шприц (Тир ${tier}): ${mobId}` : `Given sampler (Tier ${tier}): ${mobId}`),
      false
    );
    return 1;
  }

  function sendMobList(ctx, titleRu, titleEn, mobList, pageNum, cmdName) {
    let ru = isRu(ctx);
    let perPage = 15;
    let totalPages = Math.max(1, Math.ceil(mobList.length / perPage));
    let page = Math.min(Math.max(1, pageNum || 1), totalPages);
    let startIdx = (page - 1) * perPage;
    let slice = mobList.slice(startIdx, startIdx + perPage);

    ctx.source.sendSuccess(
      Text.gold(
        ru
          ? `${titleRu} (${mobList.length}) — стр. ${page}/${totalPages}:`
          : `${titleEn} (${mobList.length}) — page ${page}/${totalPages}:`
      ),
      false
    );

    let btnSampler = ru ? '[Шприц]' : '[Sampler]';
    let btnSpawn = ru ? '[Спавн]' : '[Spawn]';

    slice.forEach(mobId => {
      let parts = mobId.split(':');
      let entityLangKey = parts.length === 2 ? `entity.${parts[0]}.${parts[1]}` : mobId;
      let nameComponent = mobId === 'fathomless:the_devoted'
        ? Text.yellow(ru ? 'Преданный (The Devoted)' : 'The Devoted')
        : Text.translatable(entityLangKey).yellow();

      ctx.source.sendSuccess(
        Text.yellow('• ')
          .append(nameComponent)
          .append(Text.yellow(' '))
          .hover(Text.gray(mobId))
          .append(Text.lightPurple(btnSampler).clickRunCommand(`/caged_give ${mobId}`))
          .append(Text.gray(' '))
          .append(Text.lightPurple(btnSpawn).clickSuggestCommand(`/summon ${mobId}`)),
        false
      );
    });

    if (totalPages !== 1) {
      let nav = Text.gray('--- ');
      if (page !== 1) {
        nav = nav.append(Text.aqua(ru ? '[◀ Назад] ' : '[◀ Prev] ').clickRunCommand(`/${cmdName} ${page - 1}`));
      }
      if (page !== totalPages) {
        nav = nav.append(Text.aqua(ru ? '[Вперёд ▶]' : '[Next ▶]').clickRunCommand(`/${cmdName} ${page + 1}`));
      }
      ctx.source.sendSuccess(nav, false);
    }
  }
  event.register(
    Commands.literal('caged_help').executes(ctx => {
      let ru = isRu(ctx);
      let isAdmin = ctx.source.hasPermission(2);

      ctx.source.sendSuccess(
        Text.gold(ru ? '[CagedMobs] Доступные команды:' : '[CagedMobs] Available Commands:'),
        false
      );

      let sendHelpLine = (cmd, descRu, descEn) => {
        ctx.source.sendSuccess(
          Text.yellow('• ')
            .append(Text.aqua(cmd).clickSuggestCommand(cmd.split(' ')[0]))
            .append(Text.gray(' — '))
            .append(Text.white(ru ? descRu : descEn)),
          false
        );
      };

      sendHelpLine('/caged_stats', 'статистика мобов, тиров и активных режимов', 'statistics of mobs, tiers and active modes');
      sendHelpLine('/caged_envs', 'список блоков-ускорителей сред и их бонусы', 'list of environment blocks and growth bonuses');
      sendHelpLine('/caged_help', 'показать эту справку по командам', 'show this command help');

      if (isAdmin) {
        ctx.source.sendSuccess(
          Text.lightPurple(ru ? '--- Админ-команды (OP 2+) ---' : '--- Admin Commands (OP 2+) ---'),
          false
        );
        sendHelpLine('/caged_mobs [стр]', 'список обычных мобов (Тир 1–2) с выдачей шприца', 'list regular mobs (Tier 1–2) with sampler button');
        sendHelpLine('/caged_bosses [стр]', 'список боссов (Тир 3) с выдачей шприца', 'list bosses (Tier 3) with sampler button');
        sendHelpLine('/caged_give <моб>', 'выдать заполненный шприц нужного тира', 'give filled DNA sampler of required tier');
        sendHelpLine('/caged_priority', 'переключить приоритет (В ПРИОРИТЕТЕ / НЕ В ПРИОРИТЕТЕ)', 'toggle priority (IN PRIORITY / NOT IN PRIORITY)');
        sendHelpLine('/caged_mode', 'переключить режим (АВТОРСКИЕ ДРОПЫ / ГОЛЫЙ ПАРСЕР)', 'toggle mode (AUTHOR PRESETS / RAW PARSER)');
        sendHelpLine('/caged_hard_recipes', 'вкл/выкл усложнённые крафты клеток', 'toggle hard cage recipes');
        sendHelpLine('/caged_custom_envs', 'вкл/выкл кастомные тематические среды', 'toggle custom themed environments');
        sendHelpLine('/caged_autoreload', 'вкл/выкл авто-релоад при холодном запуске мира', 'toggle auto-reload on cold world boot');
        sendHelpLine('/caged_dump [мод]', 'выгрузить дамп мобов и предметов в server.log', 'dump mobs and items to server.log');
      }
      return 1;
    })
  );

  event.register(
    Commands.literal('caged_stats').executes(ctx => {
      let ru = isRu(ctx);
      let cfg = getScriptConfig(false);
      ctx.source.sendSuccess(
        Text.green(
          ru
            ? `[CagedMobs] Всего мобов: ${lastStats.total} | Тир 1: ${lastStats.tier1} | Тир 2: ${lastStats.tier2} | Боссы (Тир 3): ${lastStats.tier3}`
            : `[CagedMobs] Total mobs: ${lastStats.total} | Tier 1: ${lastStats.tier1} | Tier 2: ${lastStats.tier2} | Bosses (Tier 3): ${lastStats.tier3}`
        ),
        false
      );
      ctx.source.sendSuccess(
        Text.gray(
          ru
            ? `Приоритет: ${cfg.overrideExisting ? 'В ПРИОРИТЕТЕ' : 'НЕ В ПРИОРИТЕТЕ'} | Режим: ${cfg.customDrops ? 'АВТОРСКИЕ ДРОПЫ' : 'ГОЛЫЙ ПАРСЕР'}`
            : `Priority: ${cfg.overrideExisting ? 'IN PRIORITY' : 'NOT IN PRIORITY'} | Mode: ${cfg.customDrops ? 'AUTHOR PRESETS' : 'RAW PARSER'}`
        ),
        false
      );
      ctx.source.sendSuccess(
        Text.gray(
          ru
            ? `Сложные крафты: ${cfg.hardRecipes ? 'ВКЛ' : 'ВЫКЛ'} | Свои среды: ${cfg.customEnvs ? 'ВКЛ' : 'ВЫКЛ'} | Авто-релоад: ${cfg.autoReload ? 'ВКЛ' : 'ВЫКЛ'}`
            : `Hard recipes: ${cfg.hardRecipes ? 'ON' : 'OFF'} | Custom envs: ${cfg.customEnvs ? 'ON' : 'OFF'} | Auto-reload: ${cfg.autoReload ? 'ON' : 'OFF'}`
        ),
        false
      );
      ctx.source.sendSuccess(
        Text.gray(
          ru
            ? `Подключённые моды (${lastStats.mods.length}): ${lastStats.mods.join(', ')}`
            : `Loaded mods (${lastStats.mods.length}): ${lastStats.mods.join(', ')}`
        ),
        false
      );
      return 1;
    })
  );

  event.register(
    Commands.literal('caged_envs').executes(ctx => {
      let ru = isRu(ctx);
      let cfg = getScriptConfig(false);
      if (!cfg.customEnvs) {
        ctx.source.sendSuccess(
          Text.yellow(
            ru
              ? '[CagedMobs] Кастомные блоки-ускорители сейчас выключены (используются стандартные из модов). Включить: /caged_custom_envs'
              : '[CagedMobs] Custom environment blocks are currently disabled (using mod defaults). Enable: /caged_custom_envs'
          ),
          false
        );
        return 1;
      }

      ctx.source.sendSuccess(
        Text.gold(ru ? '[CagedMobs] Модификаторы скорости сред:' : '[CagedMobs] Environment Growth Modifiers:'),
        false
      );

      let sortedEnvs = lastStats.activeEnvs.slice().sort((a, b) => {
        if (a.mod !== b.mod) return a.mod - b.mod;
        let aBoss = a.cats.includes('boss_env') ? 1 : 0;
        let bBoss = b.cats.includes('boss_env') ? 1 : 0;
        return aBoss - bBoss;
      });

      sortedEnvs.forEach(env => {
        let pct = Math.round((env.mod - 1.0) * 100);
        let pctStr = pct > 0 ? `+${pct}%` : `+0%`;
        let itemStack = Item.of(env.item);
        let isUniversalTop = env.cats.includes('boss_env');
        let tagText = isUniversalTop
          ? (ru ? ' [Все тиры Т1–3]' : ' [All Tiers T1–3]')
          : (ru ? ' [Старт Т1–2]' : ' [Starter T1–2]');

        ctx.source.sendSuccess(
          Text.yellow('• ')
            .append(Text.translatable(itemStack.descriptionId).white())
            .append(Text.gray(' — '))
            .append(pct > 0 ? Text.green(pctStr) : Text.white(pctStr))
            .append(isUniversalTop ? Text.lightPurple(tagText) : Text.aqua(tagText))
            .hover(itemStack),
          false
        );
      });
      return 1;
    })
  );
  event.register(
    Commands.literal('caged_priority')
      .requires(s => s.hasPermission(2))
      .executes(ctx => {
        let ru = isRu(ctx);
        let cfg = getScriptConfig(false);
        let nextState = !cfg.overrideExisting;
        saveScriptConfig({
          overrideExisting: nextState,
          customDrops: cfg.customDrops,
          hardRecipes: cfg.hardRecipes,
          customEnvs: cfg.customEnvs,
          autoReload: cfg.autoReload
        });
        ctx.source.sendSuccess(
          Text.gold(
            ru
              ? `[CagedMobs] Приоритет скрипта: ${nextState ? 'В ПРИОРИТЕТЕ (перезаписывает другие моды и скрипты)' : 'НЕ В ПРИОРИТЕТЕ (уступает другим модам и скриптам)'}. Обновляю рецепты...`
              : `[CagedMobs] Script priority: ${nextState ? 'IN PRIORITY (overrides other mods & scripts)' : 'NOT IN PRIORITY (yields to other mods & scripts)'}. Reloading recipes...`
          ),
          false
        );
        if (ctx.source.server) {
          ctx.source.server.scheduleInTicks(1, () => {
            ctx.source.server.runCommandSilent('reload');
          });
        }
        return 1;
      })
  );

  event.register(
    Commands.literal('caged_mode')
      .requires(s => s.hasPermission(2))
      .executes(ctx => {
        let ru = isRu(ctx);
        let cfg = getScriptConfig(false);
        let nextState = !cfg.customDrops;
        saveScriptConfig({
          overrideExisting: cfg.overrideExisting,
          customDrops: nextState,
          hardRecipes: cfg.hardRecipes,
          customEnvs: cfg.customEnvs,
          autoReload: cfg.autoReload
        });
        ctx.source.sendSuccess(
          Text.gold(
            ru
              ? `[CagedMobs] Режим скрипта: ${nextState ? 'АВТОРСКИЕ ДРОПЫ И РЕЙТЫ (ручной баланс + автопарсер)' : 'ГОЛЫЙ АВТОПАРСЕР (только родные таблицы лута)'}. Обновляю рецепты...`
              : `[CagedMobs] Script mode: ${nextState ? 'AUTHOR PRESETS & DROPS (custom balance + parser)' : 'RAW PARSER (native loot tables only)'}. Reloading recipes...`
          ),
          false
        );
        if (ctx.source.server) {
          ctx.source.server.scheduleInTicks(1, () => {
            ctx.source.server.runCommandSilent('reload');
          });
        }
        return 1;
      })
  );

  event.register(
    Commands.literal('caged_hard_recipes')
      .requires(s => s.hasPermission(2))
      .executes(ctx => {
        let ru = isRu(ctx);
        let cfg = getScriptConfig(false);
        let nextState = !cfg.hardRecipes;
        saveScriptConfig({
          overrideExisting: cfg.overrideExisting,
          customDrops: cfg.customDrops,
          hardRecipes: nextState,
          customEnvs: cfg.customEnvs,
          autoReload: cfg.autoReload
        });
        ctx.source.sendSuccess(
          Text.gold(
            ru
              ? `[CagedMobs] Усложнённые крафты клеток: ${nextState ? 'ВКЛЮЧЕНЫ' : 'ВЫКЛЮЧЕНЫ (ванильные)'}. Обновляю рецепты...`
              : `[CagedMobs] Hard cage recipes: ${nextState ? 'ENABLED' : 'DISABLED (default)'}. Reloading recipes...`
          ),
          false
        );
        if (ctx.source.server) {
          ctx.source.server.scheduleInTicks(1, () => {
            ctx.source.server.runCommandSilent('reload');
          });
        }
        return 1;
      })
  );

  event.register(
    Commands.literal('caged_autoreload')
      .requires(s => s.hasPermission(2))
      .executes(ctx => {
        let ru = isRu(ctx);
        let cfg = getScriptConfig(false);
        let nextState = !cfg.autoReload;
        saveScriptConfig({
          overrideExisting: cfg.overrideExisting,
          customDrops: cfg.customDrops,
          hardRecipes: cfg.hardRecipes,
          customEnvs: cfg.customEnvs,
          autoReload: nextState
        });
        ctx.source.sendSuccess(
          Text.gold(
            ru
              ? `[CagedMobs] Авто-релоад при запуске мира: ${nextState ? 'ВКЛЮЧЁН' : 'ВЫКЛЮЧЕН'}.`
              : `[CagedMobs] Auto-reload on world load: ${nextState ? 'ENABLED' : 'DISABLED'}.`
          ),
          false
        );
        return 1;
      })
  );

  event.register(
    Commands.literal('caged_custom_envs')
      .requires(s => s.hasPermission(2))
      .executes(ctx => {
        let ru = isRu(ctx);
        let cfg = getScriptConfig(false);
        let nextState = !cfg.customEnvs;
        saveScriptConfig({
          overrideExisting: cfg.overrideExisting,
          customDrops: cfg.customDrops,
          hardRecipes: cfg.hardRecipes,
          customEnvs: nextState,
          autoReload: cfg.autoReload
        });
        ctx.source.sendSuccess(
          Text.gold(
            ru
              ? `[CagedMobs] Кастомные блоки-ускорители: ${nextState ? 'ВКЛЮЧЕНЫ' : 'ВЫКЛЮЧЕНЫ (стандартные из модов)'}. Обновляю рецепты...`
              : `[CagedMobs] Custom environment blocks: ${nextState ? 'ENABLED' : 'DISABLED (mod defaults)'}. Reloading recipes...`
          ),
          false
        );
        if (ctx.source.server) {
          ctx.source.server.scheduleInTicks(1, () => {
            ctx.source.server.runCommandSilent('reload');
          });
        }
        return 1;
      })
  );
  event.register(
    Commands.literal('caged_give')
      .requires(s => s.hasPermission(2))
      .executes(ctx => {
        sendMobList(ctx, '[Обычные мобы Тир 1–2]', '[Regular Mobs Tier 1–2]', lastStats.regularMobs, 1, 'caged_mobs');
        return 1;
      })
      .then(
        Commands.argument('mob', Arguments.GREEDY_STRING.create(event))
          .suggests((ctx, builder) => {
            let input = String(builder.remainingLowerCase || '').replace(/^"/, '');
            let allMobs = lastStats.regularMobs.concat(lastStats.bosses);
            allMobs.forEach(id => {
              let colonIdx = id.indexOf(':');
              let shortName = colonIdx !== -1 ? id.slice(colonIdx + 1) : id;
              if (!input || id.startsWith(input) || shortName.startsWith(input)) {
                builder.suggest(id);
              }
            });
            return builder.buildFuture();
          })
          .executes(ctx => giveFilledSampler(ctx, Arguments.GREEDY_STRING.getResult(ctx, 'mob')))
      )
  );

  event.register(
    Commands.literal('caged_mobs')
      .requires(s => s.hasPermission(2))
      .executes(ctx => {
        sendMobList(ctx, '[Обычные мобы Тир 1–2]', '[Regular Mobs Tier 1–2]', lastStats.regularMobs, 1, 'caged_mobs');
        return 1;
      })
      .then(
        Commands.argument('page', Arguments.INTEGER.create(event)).executes(ctx => {
          sendMobList(ctx, '[Обычные мобы Тир 1–2]', '[Regular Mobs Tier 1–2]', lastStats.regularMobs, Arguments.INTEGER.getResult(ctx, 'page'), 'caged_mobs');
          return 1;
        })
      )
  );

  event.register(
    Commands.literal('caged_bosses')
      .requires(s => s.hasPermission(2))
      .executes(ctx => {
        sendMobList(ctx, '[Боссы Тир 3]', '[Tier 3 Bosses]', lastStats.bosses, 1, 'caged_bosses');
        return 1;
      })
      .then(
        Commands.argument('page', Arguments.INTEGER.create(event)).executes(ctx => {
          sendMobList(ctx, '[Боссы Тир 3]', '[Tier 3 Bosses]', lastStats.bosses, Arguments.INTEGER.getResult(ctx, 'page'), 'caged_bosses');
          return 1;
        })
      )
  );

  event.register(
    Commands.literal('caged_dump')
      .requires(s => s.hasPermission(2))
      .executes(ctx => {
        let dump = { entities: {}, items: {} };
        Registries.ENTITY_TYPE.keySet().forEach(id => {
          let mod = String(id.getNamespace());
          if (!IGNORED_MODS.has(mod)) {
            if (!dump.entities[mod]) dump.entities[mod] = [];
            dump.entities[mod].push(String(id.toString()));
          }
        });
        Registries.ITEM.keySet().forEach(id => {
          let mod = String(id.getNamespace());
          if (!IGNORED_MODS.has(mod)) {
            if (!dump.items[mod]) dump.items[mod] = [];
            dump.items[mod].push(String(id.toString()));
          }
        });
        console.info('=== CAGED DUMP START ===\n' + JSON.stringify(dump, null, 2) + '\n=== CAGED DUMP END ===');
        ctx.source.sendSuccess(Text.green('Full dump written to logs/kubejs/server.log!'), false);
        return 1;
      })
      .then(
        Commands.argument('modid', Arguments.WORD.create(event)).executes(ctx => {
          let targetMod = String(Arguments.WORD.getResult(ctx, 'modid')).trim();
          let dump = { entities: [], items: [] };
          Registries.ENTITY_TYPE.keySet().forEach(id => {
            if (String(id.getNamespace()) === targetMod) dump.entities.push(String(id.toString()));
          });
          Registries.ITEM.keySet().forEach(id => {
            if (String(id.getNamespace()) === targetMod) dump.items.push(String(id.toString()));
          });
          console.info(`=== CAGED DUMP (${targetMod}) START ===\n` + JSON.stringify(dump, null, 2) + `\n=== CAGED DUMP (${targetMod}) END ===`);
          ctx.source.sendSuccess(Text.green(`Dump for ${targetMod} written to logs/kubejs/server.log!`), false);
          return 1;
        })
      )
  );
});

PlayerEvents.loggedIn(event => {
  let player = event.player;
  if (!player) return;
  if (!player.persistentData.getBoolean('kubejs_caged_hint_shown')) {
    player.persistentData.putBoolean('kubejs_caged_hint_shown', true);
    event.server.scheduleInTicks(40, () => {
      if (!player || player.hasDisconnected()) return;
      let lang = String(player.language || player.getLanguage() || '').toLowerCase();
      let ru = lang.startsWith('ru');
      player.tell(
        Text.gray(ru ? '[CagedMobs] Справка по командам и блокам-ускорителям: ' : '[CagedMobs] Command help and growth modifier blocks: ')
          .append(Text.aqua('[/caged_help]').clickRunCommand('/caged_help'))
      );
    });
  }
});

ServerEvents.loaded(event => {
  let cfg = getScriptConfig(false);
  if (cfg.autoReload && !bootReloadDone && skippedLootTables && event.server) {
    bootReloadDone = true;
    event.server.scheduleInTicks(100, () => {
      event.server.runCommandSilent('reload');
    });
  }
});







