# Caged All Mobs Experimental v1.0

> **⚠️ EXPERIMENTAL ADDON / ЭКСПЕРИМЕНТАЛЬНЫЙ АДДОН**  
> This is an experimental KubeJS addon for **Caged Mobs** (Minecraft 1.20.1 Forge). **It is provided "as is" and will NOT receive future updates.**  
> Это экспериментальный KubeJS-аддон для **Caged Mobs** (Minecraft 1.20.1 Forge). **Проект выложен «как есть» и обновляться больше не будет.**

---

## About / О проекте

**Caged All Mobs Experimental** is a universal compatibility addon that adds **38+ major mods** (with hand-tuned drops, boss tiers, and themed environments) to **Caged Mobs**, along with an automatic loot-table parser for every other mod in your modpack.

If some of the listed mods are not installed in your modpack, the addon will safely skip them without errors.

---

## Hand-Tuned Supported Mods / Моды с ручной настройкой (38)

*(All other mods in your pack are handled automatically via the built-in JSON loot-table parser / Все остальные моды в сборке подхватываются автоматически через встроенный парсер лут-таблиц).*

* **Alex's Caves** (`alexscaves`)
* **Alex's Mobs** (`alexsmobs`)
* **Apollyon** (`apollyon`)
* **Aquamirae** (`aquamirae`)
* **ArPhEx (Arthropod Phobia Expansions)** (`arphex`)
* **Blue Skies** (`blue_skies`)
* **Born in Chaos** (`born_in_chaos_v1`)
* **Bosses of Mass Destruction** (`bosses_of_mass_destruction`)
* **Buzzier Bees** (`buzzier_bees`)
* **Cave Dweller** (`cave_dweller`)
* **Creeper Overhaul** (`creeperoverhaul`)
* **Deeper and Darker** (`deeperdarker`)
* **DivineRPG** (`divinerpg`)
* **Enderman Overhaul** (`endermanoverhaul`)
* **Fathomless** (`fathomless`)
* **Friends & Foes** (`friendsandfoes`)
* **Goblin Traders** (`goblintraders`)
* **Ice and Fire: Dragons** (`iceandfire`)
* **Iron's Spells 'n Spellbooks** (`irons_spellbooks`)
* **Just Enough Guns** (`jeg`)
* **L_Ender's Cataclysm** (`cataclysm`)
* **Lost Aether Content** (`lost_aether_content`)
* **Mowzie's Mobs** (`mowziesmobs`)
* **Mutant Monsters** (`mutantmonsters`)
* **Neapolitan** (`neapolitan`)
* **Snuffles** (`snuffles`)
* **The Aether** (`aether`)
* **The Endergetic Expansion** (`endergetic`)
* **The Graveyard** (`graveyard`)
* **The Man From The Fog** (`man`)
* **The Outer End** (`outer_end`)
* **The Twilight Forest** (`twilightforest`)
* **Trapcraft** (`trapcraft`)
* **Trials Chambers Backport** (`trials`)
* **The Undergarden** (`undergarden`)
* **Untitled Duck Mod** (`untitledduckmod`)
* **Vampirism** (`vampirism`)
* **Werewolves** (`werewolves`)

---

## Key Features / Основные особенности

* **3-Tier Progression:**
  * **Tier 1 (800 ticks):** Critters, insects, and low-HP mobs (*Iron DNA Sampler*).
  * **Tier 2 (1200 ticks):** Standard & mid-game monsters (*Diamond DNA Sampler*).
  * **Tier 3 (2400 ticks):** Bosses & mini-bosses with low-HP/high-armor protection (*Netherite DNA Sampler*).
* **Themed Vanilla Environments:** Uses solid vanilla blocks (`obsidian`, `blue_ice`, `lightning_rod`, `sculk_catalyst`, `netherite_block`, etc.) — no broken water or lava buckets.
* **Switchable Modes:** Toggle between author presets and raw loot-table parsing (`/caged_mode`), or switch recipe priority (`/caged_priority`).
* **Bilingual Support (EN / RU):** Automatically adapts chat messages and command help to the player's client language.

---

## Commands / Команды

### Player Commands / Для игроков
* `/caged_help` — Show available commands / Справка по командам.
* `/caged_stats` — View registered mobs, tiers, and active modes / Статистика мобов и режимов.
* `/caged_envs` — List environment blocks and growth speed bonuses / Список блоков-ускорителей.

### Admin Commands (OP Level 2+) / Для админов
* `/caged_mobs [page]` — Browse Tier 1–2 mobs and grab filled samplers / Список обычных мобов.
* `/caged_bosses [page]` — Browse Tier 3 bosses and grab filled samplers / Список боссов.
* `/caged_give <mob>` — Give a filled DNA sampler for a specific mob / Выдать шприц с мобом.
* `/caged_priority` — Toggle priority (`IN PRIORITY` vs `NOT IN PRIORITY`) / Переключить приоритет.
* `/caged_mode` — Toggle between `AUTHOR PRESETS` and `RAW PARSER` / Переключить режим дропа.
* `/caged_hard_recipes` — Toggle hard cage crafting recipes / Усложнённые крафты клеток.
* `/caged_custom_envs` — Toggle custom themed environments / Свои тематические среды.
* `/caged_autoreload` — Toggle auto-reload on cold world boot / Авто-релоад при старте мира.
* `/caged_dump [modid]` — Export entity/item registry dump to `logs/kubejs/server.log` / Дамп реестра в лог.

---

## Requirements / Зависимости

* **Minecraft:** 1.20.1 (Forge)
* **KubeJS** (`kubejs`)
* **Caged Mobs** (`cagedmobs`)

## License / Лицензия

Licensed under the **MIT License**.
