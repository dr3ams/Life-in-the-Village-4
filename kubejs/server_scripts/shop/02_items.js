/**
 * Superior Shop — Minecraft 1.20.1 Forge
 */

// --- Helper utilities ---

function slugPart(str) {
  return String(str || '').replace(/[^a-z0-9_]/gi, '_').toLowerCase()
}

function hashString(str) {
  let h = 0
  for (let i = 0; i < str.length; i++) {
    h = Math.imul(31, h) + str.charCodeAt(i) | 0
  }
  return (h >>> 0).toString(16).padStart(8, '0')
}

function defaultTradeEntryId(categoryId, entry, defaults, normalizedSide, index) {
  const hoverTheme = entry.hoverTheme !== undefined ? entry.hoverTheme : (defaults.hoverTheme || '')
  const quantity = entry.quantity !== undefined ? entry.quantity : 1
  const signature = JSON.stringify({
    index: index,
    item: entry.item,
    nbt: entry.nbt || '',
    quantity: quantity,
    side: normalizedSide,
    price: entry.price,
    buyPrice: entry.buyPrice,
    sellPrice: entry.sellPrice,
    hoverTheme: hoverTheme === undefined || hoverTheme === null ? '' : hoverTheme,
    entryTag: '',
    limit: '',
    scalingPrice: '',
    scalingMin: '',
    scalingMax: '',
  })
  return `${slugPart(categoryId)}__${slugPart(entry.item)}__${index}__${hashString(signature)}`
}

function applyTradeEntry(builder, categoryId, entry, index, defaults, normalizedSide) {
  builder.id(entry.id || defaultTradeEntryId(categoryId, entry, defaults, normalizedSide, index))
  if (entry.nbt) builder.nbt(entry.nbt)

  const hoverTheme = entry.hoverTheme !== undefined ? entry.hoverTheme : defaults.hoverTheme
  const quantity = entry.quantity !== undefined ? entry.quantity : 1

  if (hoverTheme !== undefined) builder.hoverTheme(hoverTheme)
  if (quantity !== undefined) builder.previewCount(quantity)

  builder.order(entry.order !== undefined ? entry.order : index)
}

function applyTradeAction(actionBuilder, entry, defaults) {
  if (entry.limit !== undefined) {
    if (Array.isArray(entry.limit)) {
      if (entry.limit.length === 3) actionBuilder.limit(entry.limit[0], entry.limit[1], entry.limit[2])
      else if (entry.limit.length === 2) actionBuilder.limit(entry.limit[0], entry.limit[1])
      else if (entry.limit.length === 1) actionBuilder.limit(entry.limit[0], 'daily')
    } else {
      actionBuilder.limit(entry.limit, 'daily')
    }
  }
}

// --- Shop data ---

const SHOP_ITEMS = {

  // ── Starter Supplies ────────────────────────────────────────────────────────
  'starter_supplies': {
    defaults: { side: 'buy', hoverTheme: 'dark_red' },
    entries: [
      { item: 'minecraft:bread',          side: 'buy', price: 5,  quantity: 8  },
      { item: 'minecraft:torch',          side: 'buy', price: 3,  quantity: 16 },
      { item: 'minecraft:crafting_table', side: 'buy', price: 8  },
      { item: 'minecraft:stone_pickaxe',  side: 'buy', price: 2 },
      { item: 'minecraft:iron_pickaxe',   side: 'buy', price: 20 },
	  { item: 'minecraft:iron_hoe',   side: 'buy', price: 15 },
	  { item: 'minecraft:iron_sword',   side: 'buy', price: 15 },
      { item: 'minecraft:shield',         side: 'buy', price: 25 },
    ],
  },

  // ── Building Blocks ──────────────────────────────────────────────────────────
  'building_blocks': {
    defaults: { side: 'buy', hoverTheme: 'light_blue' },
    entries: [
      { item: 'minecraft:cobblestone', side: 'buy', price: 1, quantity: 16 },
      { item: 'minecraft:stone',       side: 'buy', price: 2, quantity: 16 },
      { item: 'minecraft:dirt',        side: 'buy', price: 1, quantity: 16 },
      { item: 'minecraft:sand',        side: 'buy', price: 2, quantity: 16 },
      { item: 'minecraft:gravel',      side: 'buy', price: 2, quantity: 16 },
      { item: 'minecraft:glass',       side: 'buy', price: 3, quantity: 8  },
      { item: 'minecraft:bricks',      side: 'buy', price: 8, quantity: 8  },
      // Vanilla woods (log + planks)
      { item: 'minecraft:oak_log',        side: 'buy', price: 4, quantity: 8 },
      { item: 'minecraft:spruce_log',     side: 'buy', price: 4, quantity: 8 },
      { item: 'minecraft:birch_log',      side: 'buy', price: 4, quantity: 8 },
      { item: 'minecraft:jungle_log',     side: 'buy', price: 4, quantity: 8 },
      { item: 'minecraft:acacia_log',     side: 'buy', price: 4, quantity: 8 },
      { item: 'minecraft:dark_oak_log',   side: 'buy', price: 4, quantity: 8 },
      { item: 'minecraft:mangrove_log',   side: 'buy', price: 5, quantity: 8 },
      { item: 'minecraft:cherry_log',     side: 'buy', price: 5, quantity: 8 },
      { item: 'minecraft:oak_planks',     side: 'buy', price: 2, quantity: 16 },
      { item: 'minecraft:spruce_planks',  side: 'buy', price: 2, quantity: 16 },
      { item: 'minecraft:birch_planks',   side: 'buy', price: 2, quantity: 16 },
      { item: 'minecraft:jungle_planks',  side: 'buy', price: 2, quantity: 16 },
      { item: 'minecraft:acacia_planks',  side: 'buy', price: 2, quantity: 16 },
      { item: 'minecraft:dark_oak_planks',side: 'buy', price: 2, quantity: 16 },
      { item: 'minecraft:mangrove_planks',side: 'buy', price: 3, quantity: 16 },
      { item: 'minecraft:cherry_planks',  side: 'buy', price: 3, quantity: 16 },
      { item: 'minecraft:bamboo_block',   side: 'buy', price: 2, quantity: 16 },
    ],
  },

  // ── Resources ────────────────────────────────────────────────────────────────
  'resources': {
    defaults: { side: 'both', hoverTheme: 'gray' },
    entries: [
      { item: 'minecraft:coal',         side: 'both', buyPrice: 4,   sellPrice: 1  },
      { item: 'minecraft:raw_iron',     side: 'both', buyPrice: 8,   sellPrice: 3  },
      { item: 'minecraft:iron_ingot',   side: 'both', buyPrice: 12,  sellPrice: 5  },
      { item: 'minecraft:copper_ingot', side: 'both', buyPrice: 5,   sellPrice: 2  },
      { item: 'minecraft:gold_ingot',   side: 'both', buyPrice: 20,  sellPrice: 8  },
      { item: 'minecraft:emerald',      side: 'both', buyPrice: 35,  sellPrice: 8 },
	  { item: 'minecraft:lapis_lazuli', side: 'both', buyPrice: 4,   sellPrice: 2  },
	  { item: 'minecraft:redstone',     side: 'both', buyPrice: 2,   sellPrice: 1  },
      // Create resources
      { item: 'create:zinc_ingot',           side: 'both', buyPrice: 10,  sellPrice: 4  },
      { item: 'create:brass_ingot',          side: 'both', buyPrice: 18,  sellPrice: 7  },
      { item: 'create:raw_zinc',             side: 'both', buyPrice: 6,   sellPrice: 2  },
      { item: 'create:rose_quartz',          side: 'both', buyPrice: 20,  sellPrice: 8  },
      { item: 'create:polished_rose_quartz', side: 'both', buyPrice: 30,  sellPrice: 8 },
      { item: 'create:crushed_raw_iron',     side: 'sell', price: 2 },
      { item: 'create:crushed_raw_copper',   side: 'sell', price: 2 },
      { item: 'create:crushed_raw_zinc',     side: 'sell', price: 2 },
      { item: 'create:crushed_raw_gold',     side: 'sell', price: 4 },
    ],
  },
  
    // ── Magic Resources ──────────────────────────────────────────────────────────────── 
  'magic': {
    defaults: { side: 'both', hoverTheme: 'light_purple' },
    entries: [
      { item: 'enchanted:alder_sapling',          side: 'both', buyPrice: 12, sellPrice: 4 },
	  { item: 'enchanted:hawthorn_sapling',       side: 'both', buyPrice: 12, sellPrice: 4 },
      { item: 'enchanted:rowan_sapling',          side: 'both', buyPrice: 12, sellPrice: 4 },
      { item: 'enchanted:water_artichoke_seeds',  side: 'both', buyPrice: 6,  sellPrice: 2 },
      { item: 'enchanted:belladonna_seeds',       side: 'both', buyPrice: 8,  sellPrice: 2 },
      { item: 'enchanted:mandrake_seeds',         side: 'both', buyPrice: 10, sellPrice: 3 },
      { item: 'enchanted:snowbell_seeds',         side: 'both', buyPrice: 8,  sellPrice: 2 },
      { item: 'enchanted:wolfsbane_seeds',        side: 'both', buyPrice: 14, sellPrice: 4 },
      { item: 'enchanted:wolfsbane_flower',       side: 'both', buyPrice: 20, sellPrice: 6 },
      { item: 'enchanted:blood_poppy',            side: 'both', buyPrice: 24, sellPrice: 8 },
      { item: 'enchanted:spanish_moss',           side: 'both', buyPrice: 16, sellPrice: 5 },
      { item: 'enchanted:belladonna_flower',      side: 'both', buyPrice: 18, sellPrice: 5 },
      { item: 'enchanted:mandrake_root',          side: 'both', buyPrice: 22, sellPrice: 7 },
      { item: 'enchanted:water_artichoke',        side: 'both', buyPrice: 15, sellPrice: 5 },
      { item: 'enchanted:glint_weed',             side: 'both', buyPrice: 28, sellPrice: 9 },
      { item: 'enchanted:ember_moss',             side: 'both', buyPrice: 25, sellPrice: 8 },
    ],
  },

  // ── Create Machines & Addons ─────────────────────────────────────────────────
  'create': {
    defaults: { side: 'buy', hoverTheme: 'yellow' },
    entries: [
      // Tools & components
      { item: 'create:wrench',                    side: 'buy', price: 25  },
      { item: 'create:shaft',                     side: 'buy', price: 10  },
      { item: 'create:belt_connector',            side: 'buy', price: 5   },
      { item: 'create:super_glue',                side: 'buy', price: 15, nbt: '{Damage:0}' },
      { item: 'create:cogwheel',                  side: 'buy', price: 25  },
      { item: 'create:large_cogwheel',            side: 'buy', price: 30  },
      { item: 'create:gearbox',                   side: 'buy', price: 75  },
      { item: 'create:vertical_gearbox',          side: 'buy', price: 100 },
      { item: 'create:clutch',                    side: 'buy', price: 100 },
      { item: 'create:encased_chain_drive',       side: 'buy', price: 100 },
      { item: 'create:gearshift',                 side: 'buy', price: 100 },
      { item: 'create:rotation_speed_controller', side: 'buy', price: 150 },
      { item: 'create:sequenced_gearshift',       side: 'buy', price: 150 },
      // Kinetics
      { item: 'create:mechanical_press',          side: 'buy', price: 100 },
      { item: 'create:millstone',                 side: 'buy', price: 100 },
      { item: 'create:crushing_wheel',            side: 'buy', price: 200 },
      { item: 'create:mechanical_mixer',          side: 'buy', price: 150 },
      { item: 'create:basin',                     side: 'buy', price: 100 },
      { item: 'create:mechanical_drill',          side: 'buy', price: 100 },
      { item: 'create:mechanical_saw',            side: 'buy', price: 100 },
      { item: 'create:mechanical_harvester',      side: 'buy', price: 50  },
      { item: 'create:mechanical_roller',         side: 'buy', price: 150 },
      { item: 'create:deployer',                  side: 'buy', price: 150 },
      { item: 'create:encased_fan',               side: 'buy', price: 100 },
      // Pistons & motion
      { item: 'create:piston_extension_pole',     side: 'buy', price: 30  },
      { item: 'create:mechanical_piston',         side: 'buy', price: 75  },
      { item: 'create:sticky_mechanical_piston',  side: 'buy', price: 100 },
      { item: 'create:windmill_bearing',          side: 'buy', price: 75  },
      { item: 'create:mechanical_bearing',        side: 'buy', price: 75  },
      { item: 'create:clockwork_bearing',         side: 'buy', price: 200 },
      { item: 'create:gantry_carriage',           side: 'buy', price: 125 },
      { item: 'create:rope_pulley',               side: 'buy', price: 100 },
      { item: 'create:elevator_pulley',           side: 'buy', price: 150 },
      { item: 'create:cart_assembler',            side: 'buy', price: 50  },
      // Fluids
      { item: 'create:fluid_pipe',                side: 'buy', price: 50  },
      { item: 'create:mechanical_pump',           side: 'buy', price: 75  },
      { item: 'create:fluid_tank',                side: 'buy', price: 150 },
      { item: 'create:hose_pulley',               side: 'buy', price: 150 },
      { item: 'create:item_drain',                side: 'buy', price: 75  },
      { item: 'create:spout',                     side: 'buy', price: 50  },
      { item: 'create:empty_blaze_burner',        side: 'buy', price: 150 },
      // Logistics
      { item: 'create:chute',                     side: 'buy', price: 75  },
      { item: 'create:smart_chute',               side: 'buy', price: 100 },
      { item: 'create:depot',                     side: 'buy', price: 50  },
      { item: 'create:weighted_ejector',          side: 'buy', price: 75  },
      { item: 'create:portable_storage_interface',side: 'buy', price: 150 },
      { item: 'create:chain_conveyor',            side: 'buy', price: 50  },
      // Structure
      { item: 'create:linear_chassis',            side: 'buy', price: 50  },
      { item: 'create:radial_chassis',            side: 'buy', price: 30  },
      // Power
      { item: 'create:water_wheel',               side: 'buy', price: 50  },
      { item: 'create:large_water_wheel',         side: 'buy', price: 50  },
      // Redstone
      { item: 'create:analog_lever',              side: 'buy', price: 15  },
      { item: 'create:pulse_repeater',            side: 'buy', price: 35  },
      { item: 'create:redstone_link',             side: 'buy', price: 35  },
      { item: 'create:pulse_extender',            side: 'buy', price: 35  },
      { item: 'create:powered_latch',             side: 'buy', price: 35  },
      { item: 'create:powered_toggle_latch',      side: 'buy', price: 35  },
      { item: 'create:linked_controller',         side: 'buy', price: 15  },
      { item: 'create:redstone_contact',          side: 'buy', price: 50  },
    ],
  },

  // ── Mob Drops ────────────────────────────────────────────────────────────────
  'mob_drops': {
    defaults: { side: 'sell', hoverTheme: 'blue' },
    entries: [
      { item: 'minecraft:rotten_flesh', side: 'both', buyPrice: 2,  sellPrice: 1, quantity: 2  },
      { item: 'minecraft:bone',         side: 'both', buyPrice: 5,  sellPrice: 3  },
      { item: 'minecraft:string',       side: 'both', buyPrice: 5,  sellPrice: 3  },
      { item: 'minecraft:spider_eye',   side: 'both', buyPrice: 5,  sellPrice: 3  },
      { item: 'minecraft:gunpowder',    side: 'both', buyPrice: 10,  sellPrice: 5  },
      { item: 'minecraft:ender_pearl',  side: 'both', buyPrice: 25,  sellPrice: 12 },
      { item: 'minecraft:blaze_rod',    side: 'both', buyPrice: 20,  sellPrice: 10 },
      { item: 'minecraft:slime_ball',   side: 'both', buyPrice: 10,  sellPrice: 4  },
    ],
  },

  // ── Farming ──────────────────────────────────────────────────────────────────
  'farming': {
    defaults: { side: 'buy', hoverTheme: 'green' },
    entries: [
      // Vanilla crops
      { item: 'minecraft:carrot',      side: 'both', buyPrice: 2, sellPrice: 1, quantity: 8  },
      { item: 'minecraft:potato',      side: 'both', buyPrice: 2, sellPrice: 1, quantity: 8  },
      { item: 'minecraft:wheat',       side: 'both', buyPrice: 3, sellPrice: 1 },
      { item: 'minecraft:wheat_seeds', side: 'buy',  price: 1, quantity: 16 },
      { item: 'minecraft:beef',        side: 'buy',  price: 5 },
      { item: 'minecraft:leather',     side: 'sell', price: 4 },
      // Farmer's Delight crops
      { item: 'farmersdelight:rice',           side: 'both', buyPrice: 3, sellPrice: 1, quantity: 8  },
      { item: 'farmersdelight:cabbage',        side: 'both', buyPrice: 3, sellPrice: 1, quantity: 4  },
      { item: 'farmersdelight:cabbage_seeds',  side: 'buy',  price: 1, quantity: 16 },
      { item: 'farmersdelight:tomato',         side: 'both', buyPrice: 3, sellPrice: 1, quantity: 4  },
      { item: 'farmersdelight:tomato_seeds',   side: 'buy',  price: 1, quantity: 16 },
      { item: 'farmersdelight:onion',          side: 'both', buyPrice: 3, sellPrice: 1, quantity: 4  },
      { item: 'farmersdelight:straw',          side: 'both', buyPrice: 2, sellPrice: 1, quantity: 16 },
      { item: 'farmersdelight:organic_compost',side: 'buy',  price: 8 },
      // Croptopia seeds
      { item: 'croptopia:artichoke_seed',    side: 'buy', price: 1, quantity: 16 },
      { item: 'croptopia:asparagus_seed',    side: 'buy', price: 1, quantity: 16 },
      { item: 'croptopia:bellpepper_seed',   side: 'buy', price: 1, quantity: 16 },
      { item: 'croptopia:blackbean_seed',    side: 'buy', price: 1, quantity: 16 },
      { item: 'croptopia:blackberry_seed',   side: 'buy', price: 1, quantity: 16 },
      { item: 'croptopia:blueberry_seed',    side: 'buy', price: 1, quantity: 16 },
      { item: 'croptopia:broccoli_seed',     side: 'buy', price: 1, quantity: 16 },
      { item: 'croptopia:cabbage_seed',      side: 'buy', price: 1, quantity: 16 },
      { item: 'croptopia:cantaloupe_seed',   side: 'buy', price: 1, quantity: 16 },
      { item: 'croptopia:cauliflower_seed',  side: 'buy', price: 1, quantity: 16 },
      { item: 'croptopia:celery_seed',       side: 'buy', price: 1, quantity: 16 },
      { item: 'croptopia:coffee_seed',       side: 'buy', price: 2, quantity: 16 },
      { item: 'croptopia:corn_seed',         side: 'buy', price: 1, quantity: 16 },
      { item: 'croptopia:cranberry_seed',    side: 'buy', price: 1, quantity: 16 },
      { item: 'croptopia:cucumber_seed',     side: 'buy', price: 1, quantity: 16 },
      { item: 'croptopia:currant_seed',      side: 'buy', price: 1, quantity: 16 },
      { item: 'croptopia:eggplant_seed',     side: 'buy', price: 1, quantity: 16 },
      { item: 'croptopia:elderberry_seed',   side: 'buy', price: 1, quantity: 16 },
      { item: 'croptopia:garlic_seed',       side: 'buy', price: 1, quantity: 16 },
      { item: 'croptopia:grape_seed',        side: 'buy', price: 1, quantity: 16 },
      { item: 'croptopia:greenbean_seed',    side: 'buy', price: 1, quantity: 16 },
      { item: 'croptopia:greenonion_seed',   side: 'buy', price: 1, quantity: 16 },
      { item: 'croptopia:honeydew_seed',     side: 'buy', price: 1, quantity: 16 },
      { item: 'croptopia:hops_seed',         side: 'buy', price: 1, quantity: 16 },
      { item: 'croptopia:kale_seed',         side: 'buy', price: 1, quantity: 16 },
      { item: 'croptopia:kiwi_seed',         side: 'buy', price: 1, quantity: 16 },
      { item: 'croptopia:leek_seed',         side: 'buy', price: 1, quantity: 16 },
      { item: 'croptopia:lettuce_seed',      side: 'buy', price: 1, quantity: 16 },
      { item: 'croptopia:olive_seed',        side: 'buy', price: 1, quantity: 16 },
      { item: 'croptopia:onion_seed',        side: 'buy', price: 1, quantity: 16 },
      { item: 'croptopia:peanut_seed',       side: 'buy', price: 1, quantity: 16 },
      { item: 'croptopia:pineapple_seed',    side: 'buy', price: 1, quantity: 16 },
      { item: 'croptopia:radish_seed',       side: 'buy', price: 1, quantity: 16 },
      { item: 'croptopia:raspberry_seed',    side: 'buy', price: 1, quantity: 16 },
      { item: 'croptopia:rhubarb_seed',      side: 'buy', price: 1, quantity: 16 },
      { item: 'croptopia:rice_seed',         side: 'buy', price: 1, quantity: 16 },
      { item: 'croptopia:rutabaga_seed',     side: 'buy', price: 1, quantity: 16 },
      { item: 'croptopia:saguaro_seed',      side: 'buy', price: 1, quantity: 16 },
      { item: 'croptopia:spinach_seed',      side: 'buy', price: 1, quantity: 16 },
      { item: 'croptopia:squash_seed',       side: 'buy', price: 1, quantity: 16 },
      { item: 'croptopia:strawberry_seed',   side: 'buy', price: 1, quantity: 16 },
      { item: 'croptopia:sweetpotato_seed',  side: 'buy', price: 1, quantity: 16 },
      { item: 'croptopia:tomatillo_seed',    side: 'buy', price: 1, quantity: 16 },
      { item: 'croptopia:tomato_seed',       side: 'buy', price: 1, quantity: 16 },
      { item: 'croptopia:turnip_seed',       side: 'buy', price: 1, quantity: 16 },
      { item: 'croptopia:yam_seed',          side: 'buy', price: 1, quantity: 16 },
      { item: 'croptopia:zucchini_seed',     side: 'buy', price: 1, quantity: 16 },
      { item: 'croptopia:mustard_seed',      side: 'buy', price: 1, quantity: 16 },
      { item: 'croptopia:chile_pepper_seed', side: 'buy', price: 1, quantity: 16 },
      { item: 'croptopia:turmeric_seed',     side: 'buy', price: 1, quantity: 16 },
      { item: 'croptopia:ginger_seed',       side: 'buy', price: 1, quantity: 16 },
      { item: 'croptopia:basil_seed',        side: 'buy', price: 1, quantity: 16 },
      { item: 'croptopia:oat_seed',          side: 'buy', price: 1, quantity: 16 },
      { item: 'croptopia:barley_seed',       side: 'buy', price: 1, quantity: 16 },
      { item: 'croptopia:vanilla_seeds',     side: 'buy', price: 2, quantity: 16 },
      { item: 'croptopia:pepper_seed',       side: 'buy', price: 1, quantity: 16 },
      { item: 'croptopia:tea_seed',          side: 'buy', price: 2, quantity: 16 },
      // Croptopia saplings
      { item: 'croptopia:almond_sapling',     side: 'buy', price: 5 },
      { item: 'croptopia:apple_sapling',      side: 'buy', price: 5 },
      { item: 'croptopia:apricot_sapling',    side: 'buy', price: 5 },
      { item: 'croptopia:avocado_sapling',    side: 'buy', price: 5 },
      { item: 'croptopia:banana_sapling',     side: 'buy', price: 5 },
      { item: 'croptopia:cashew_sapling',     side: 'buy', price: 5 },
      { item: 'croptopia:cherry_sapling',     side: 'buy', price: 5 },
      { item: 'croptopia:coconut_sapling',    side: 'buy', price: 5 },
      { item: 'croptopia:date_sapling',       side: 'buy', price: 5 },
      { item: 'croptopia:dragonfruit_sapling',side: 'buy', price: 6 },
      { item: 'croptopia:fig_sapling',        side: 'buy', price: 5 },
      { item: 'croptopia:grapefruit_sapling', side: 'buy', price: 5 },
      { item: 'croptopia:kumquat_sapling',    side: 'buy', price: 5 },
      { item: 'croptopia:lemon_sapling',      side: 'buy', price: 5 },
      { item: 'croptopia:lime_sapling',       side: 'buy', price: 5 },
      { item: 'croptopia:mango_sapling',      side: 'buy', price: 6 },
      { item: 'croptopia:nectarine_sapling',  side: 'buy', price: 5 },
      { item: 'croptopia:nutmeg_sapling',     side: 'buy', price: 6 },
      { item: 'croptopia:orange_sapling',     side: 'buy', price: 5 },
      { item: 'croptopia:peach_sapling',      side: 'buy', price: 5 },
      { item: 'croptopia:pear_sapling',       side: 'buy', price: 5 },
      { item: 'croptopia:pecan_sapling',      side: 'buy', price: 5 },
      { item: 'croptopia:persimmon_sapling',  side: 'buy', price: 5 },
      { item: 'croptopia:plum_sapling',       side: 'buy', price: 5 },
      { item: 'croptopia:starfruit_sapling',  side: 'buy', price: 6 },
      { item: 'croptopia:walnut_sapling',     side: 'buy', price: 5 },
      { item: 'croptopia:cinnamon_sapling',   side: 'buy', price: 6 },
    ],
  },

  // ── Food ─────────────────────────────────────────────────────────────────────
  'food': {
    defaults: { side: 'both', hoverTheme: 'light_green' },
    entries: [
      { item: 'minecraft:cooked_beef',                       side: 'both', buyPrice: 8,  sellPrice: 4 },
      { item: 'farmersdelight:cooked_rice',                  side: 'both', buyPrice: 4,  sellPrice: 2 },
      { item: 'farmersdelight:beef_stew',                    side: 'both', buyPrice: 15, sellPrice: 7 },
      { item: 'farmersdelight:roast_chicken',                side: 'both', buyPrice: 18, sellPrice: 9 },
      { item: 'farmersdelight:bacon_and_eggs',               side: 'both', buyPrice: 14, sellPrice: 7 },
      { item: 'farmersdelight:stuffed_potato',               side: 'both', buyPrice: 12, sellPrice: 6 },
      { item: 'farmersdelight:pumpkin_soup',                 side: 'both', buyPrice: 12, sellPrice: 6 },
      { item: 'farmersdelight:melon_juice',                  side: 'both', buyPrice: 8,  sellPrice: 4 },
      { item: 'farmersdelight:chicken_soup',                 side: 'both', buyPrice: 14, sellPrice: 7 },
      // Desserts & baked
      { item: 'farmersdelight:apple_pie',                    side: 'both', buyPrice: 20, sellPrice: 10 },
      { item: 'farmersdelight:sweet_berry_cheesecake',        side: 'both', buyPrice: 22, sellPrice: 11 },
      { item: 'farmersdelight:cake_slice',                   side: 'both', buyPrice: 6,  sellPrice: 3 },
      { item: 'farmersdelight:apple_pie_slice',              side: 'both', buyPrice: 6,  sellPrice: 3 },
      { item: 'farmersdelight:sweet_berry_cheesecake_slice', side: 'both', buyPrice: 7,  sellPrice: 3 },
      { item: 'farmersdelight:sweet_berry_cookie',           side: 'both', buyPrice: 4,  sellPrice: 2 },
      { item: 'farmersdelight:honey_cookie',                 side: 'both', buyPrice: 4,  sellPrice: 2 },
      { item: 'farmersdelight:melon_popsicle',               side: 'both', buyPrice: 5,  sellPrice: 2 },
      { item: 'farmersdelight:glow_berry_custard',           side: 'both', buyPrice: 8,  sellPrice: 4 },
      // Salads
      { item: 'farmersdelight:fruit_salad',                  side: 'both', buyPrice: 12, sellPrice: 6 },
      { item: 'farmersdelight:mixed_salad',                  side: 'both', buyPrice: 10, sellPrice: 5 },
      { item: 'farmersdelight:nether_salad',                 side: 'both', buyPrice: 14, sellPrice: 7 },
      // Sandwiches & wraps
      { item: 'farmersdelight:barbecue_stick',               side: 'both', buyPrice: 10, sellPrice: 5 },
      { item: 'farmersdelight:egg_sandwich',                 side: 'both', buyPrice: 10, sellPrice: 5 },
      { item: 'farmersdelight:chicken_sandwich',             side: 'both', buyPrice: 12, sellPrice: 6 },
      { item: 'farmersdelight:hamburger',                    side: 'both', buyPrice: 14, sellPrice: 7 },
      { item: 'farmersdelight:bacon_sandwich',               side: 'both', buyPrice: 12, sellPrice: 6 },
      { item: 'farmersdelight:mutton_wrap',                  side: 'both', buyPrice: 12, sellPrice: 6 },
      { item: 'farmersdelight:dumplings',                    side: 'both', buyPrice: 10, sellPrice: 5 },
      { item: 'farmersdelight:cabbage_rolls',                side: 'both', buyPrice: 12, sellPrice: 6 },
      // Fish rolls
      { item: 'farmersdelight:salmon_roll',                  side: 'both', buyPrice: 10, sellPrice: 5 },
      { item: 'farmersdelight:cod_roll',                     side: 'both', buyPrice: 8,  sellPrice: 4 },
      { item: 'farmersdelight:kelp_roll',                    side: 'both', buyPrice: 6,  sellPrice: 3 },
      { item: 'farmersdelight:kelp_roll_slice',              side: 'both', buyPrice: 4,  sellPrice: 2 },
    ],
  },

  // ── Rare Items ───────────────────────────────────────────────────────────────
  'rare_items': {
    defaults: { side: 'buy', hoverTheme: 'purple' },
    entries: [
      { item: 'minecraft:golden_apple',          side: 'buy',  price: 150  },
      { item: 'minecraft:obsidian',              side: 'buy',  price: 50   },
      { item: 'minecraft:experience_bottle',     side: 'buy',  price: 25   },
      { item: 'minecraft:enchanted_golden_apple',side: 'buy',  price: 1000 },
      { item: 'tconstruct:sky_slime_ball',       side: 'both', buyPrice: 100,  sellPrice: 5 },
      { item: 'tconstruct:ichor_slime_ball',     side: 'both', buyPrice: 150, sellPrice: 15 },
      { item: 'tconstruct:ender_slime_ball',     side: 'both', buyPrice: 200, sellPrice: 20 },
      // Collector's Album card packs
      { item: 'collectorsalbum:common_card_pack',    side: 'buy', price: 100   },
      { item: 'collectorsalbum:uncommon_card_pack',  side: 'buy', price: 300   },
      { item: 'collectorsalbum:rare_card_pack',      side: 'buy', price: 500  },
      { item: 'collectorsalbum:epic_card_pack',      side: 'buy', price: 1000  },
      { item: 'collectorsalbum:legendary_card_pack', side: 'buy', price: 2000 },
      { item: 'collectorsalbum:mythical_card_pack',  side: 'buy', price: 4000 },
      // Titles scrolls
      { item: 'titles:title_scroll_common',   side: 'buy', price: 50  },
      { item: 'titles:title_scroll_uncommon', side: 'buy', price: 500 },
      { item: 'titles:title_scroll_rare',     side: 'buy', price: 1000 },
      // Simple Hats bags
      { item: 'simplehats:hatbag_common',   side: 'buy', price: 200  },
      { item: 'simplehats:hatbag_uncommon', side: 'buy', price: 1000 },
      { item: 'simplehats:hatbag_rare',     side: 'buy', price: 2000 },
      { item: 'simplehats:hatbag_epic',     side: 'buy', price: 4000},
    ],
  },

  // ── Loot Crates ─────────────────────────────────────────────────────────────
  'lootboxes': {
    defaults: { side: 'buy', hoverTheme: 'gold' },
    entries: [
      { item: 'ftbquests:lootcrate', side: 'buy', price: 10,  nbt: '{type:"junk_1"}'             },
      { item: 'ftbquests:lootcrate', side: 'buy', price: 50,  nbt: '{type:"junk_2"}'             },
      { item: 'ftbquests:lootcrate', side: 'buy', price: 150,  nbt: '{type:"junk_3"}'             },
      { item: 'ftbquests:lootcrate', side: 'buy', price: 300,  nbt: '{type:"junk_4"}'             },
      { item: 'ftbquests:lootcrate', side: 'buy', price: 40,  nbt: '{type:"logs"}'               },
      { item: 'ftbquests:lootcrate', side: 'buy', price: 200,  nbt: '{type:"spawn_eggs"}'         },
      { item: 'ftbquests:lootcrate', side: 'buy', price: 100, nbt: '{type:"ores_1"}'             },
      { item: 'ftbquests:lootcrate', side: 'buy', price: 150, nbt: '{type:"ores_2"}'             },
      { item: 'ftbquests:lootcrate', side: 'buy', price: 200, nbt: '{type:"ores_3"}'             },
      { item: 'ftbquests:lootcrate', side: 'buy', price: 300, nbt: '{type:"ores_4"}'             },
      { item: 'ftbquests:lootcrate', side: 'buy', price: 100, nbt: '{type:"materials_1"}'        },
      { item: 'ftbquests:lootcrate', side: 'buy', price: 200, nbt: '{type:"materials_2"}'        },
      { item: 'ftbquests:lootcrate', side: 'buy', price: 350, nbt: '{type:"materials_3"}'        },
      { item: 'ftbquests:lootcrate', side: 'buy', price: 500, nbt: '{type:"materials_4"}'        },
      { item: 'ftbquests:lootcrate', side: 'buy', price: 200, nbt: '{type:"resource_loot_crate_1"}'},
      { item: 'ftbquests:lootcrate', side: 'buy', price: 400, nbt: '{type:"resource_loot_crate_2"}'},
      { item: 'ftbquests:lootcrate', side: 'buy', price: 600, nbt: '{type:"resource_loot_crate_3"}'},
      { item: 'ftbquests:lootcrate', side: 'buy', price: 200, nbt: '{type:"set_of_golden_tools"}'  },
      { item: 'ftbquests:lootcrate', side: 'buy', price: 300, nbt: '{type:"hat_loot_crate"}'       },
    ],
  },

  // ── Enchanted Books ──────────────────────────────────────────────────────────
  'enchanted_books': {
    defaults: { side: 'buy', hoverTheme: 'light_purple' },
    entries: [
      // Protection
      { item: 'minecraft:enchanted_book', side: 'buy', price: 800,   nbt: '{StoredEnchantments:[{id:"minecraft:protection",lvl:3s}]}'            },
      { item: 'minecraft:enchanted_book', side: 'buy', price: 800,   nbt: '{StoredEnchantments:[{id:"minecraft:fire_protection",lvl:3s}]}'        },
      { item: 'minecraft:enchanted_book', side: 'buy', price: 800,   nbt: '{StoredEnchantments:[{id:"minecraft:blast_protection",lvl:3s}]}'       },
      { item: 'minecraft:enchanted_book', side: 'buy', price: 800,   nbt: '{StoredEnchantments:[{id:"minecraft:projectile_protection",lvl:3s}]}'  },
      { item: 'minecraft:enchanted_book', side: 'buy', price: 1000,  nbt: '{StoredEnchantments:[{id:"minecraft:feather_falling",lvl:3s}]}'        },
      { item: 'minecraft:enchanted_book', side: 'buy', price: 600,   nbt: '{StoredEnchantments:[{id:"minecraft:thorns",lvl:3s}]}'                 },
      { item: 'minecraft:enchanted_book', side: 'buy', price: 600,   nbt: '{StoredEnchantments:[{id:"minecraft:respiration",lvl:3s}]}'            },
      { item: 'minecraft:enchanted_book', side: 'buy', price: 500,   nbt: '{StoredEnchantments:[{id:"minecraft:aqua_affinity",lvl:1s}]}'          },
      { item: 'minecraft:enchanted_book', side: 'buy', price: 600,   nbt: '{StoredEnchantments:[{id:"minecraft:depth_strider",lvl:3s}]}'          },
      { item: 'minecraft:enchanted_book', side: 'buy', price: 800,   nbt: '{StoredEnchantments:[{id:"minecraft:frost_walker",lvl:2s}]}'           },
      { item: 'minecraft:enchanted_book', side: 'buy', price: 500,   nbt: '{StoredEnchantments:[{id:"minecraft:soul_speed",lvl:3s}]}'             },
      { item: 'minecraft:enchanted_book', side: 'buy', price: 800,   nbt: '{StoredEnchantments:[{id:"minecraft:swift_sneak",lvl:3s}]}'            },
      // Weapons
      { item: 'minecraft:enchanted_book', side: 'buy', price: 1000,  nbt: '{StoredEnchantments:[{id:"minecraft:sharpness",lvl:3s}]}'              },
      { item: 'minecraft:enchanted_book', side: 'buy', price: 800,   nbt: '{StoredEnchantments:[{id:"minecraft:smite",lvl:3s}]}'                  },
      { item: 'minecraft:enchanted_book', side: 'buy', price: 800,   nbt: '{StoredEnchantments:[{id:"minecraft:bane_of_arthropods",lvl:3s}]}'     },
      { item: 'minecraft:enchanted_book', side: 'buy', price: 800,   nbt: '{StoredEnchantments:[{id:"minecraft:knockback",lvl:2s}]}'              },
      { item: 'minecraft:enchanted_book', side: 'buy', price: 800,   nbt: '{StoredEnchantments:[{id:"minecraft:fire_aspect",lvl:2s}]}'            },
      { item: 'minecraft:enchanted_book', side: 'buy', price: 1000,  nbt: '{StoredEnchantments:[{id:"minecraft:looting",lvl:3s}]}'                },
      { item: 'minecraft:enchanted_book', side: 'buy', price: 600,   nbt: '{StoredEnchantments:[{id:"minecraft:sweeping",lvl:3s}]}'               },
      // Tools
      { item: 'minecraft:enchanted_book', side: 'buy', price: 1000,  nbt: '{StoredEnchantments:[{id:"minecraft:efficiency",lvl:3s}]}'             },
      { item: 'minecraft:enchanted_book', side: 'buy', price: 800,   nbt: '{StoredEnchantments:[{id:"minecraft:silk_touch",lvl:1s}]}'             },
      { item: 'minecraft:enchanted_book', side: 'buy', price: 1000,  nbt: '{StoredEnchantments:[{id:"minecraft:fortune",lvl:3s}]}'                },
      { item: 'minecraft:enchanted_book', side: 'buy', price: 600,   nbt: '{StoredEnchantments:[{id:"minecraft:unbreaking",lvl:3s}]}'             },
      { item: 'minecraft:enchanted_book', side: 'buy', price: 2000,  nbt: '{StoredEnchantments:[{id:"minecraft:mending",lvl:1s}]}'                },
      // Bow
      { item: 'minecraft:enchanted_book', side: 'buy', price: 1000,  nbt: '{StoredEnchantments:[{id:"minecraft:power",lvl:3s}]}'                  },
      { item: 'minecraft:enchanted_book', side: 'buy', price: 800,   nbt: '{StoredEnchantments:[{id:"minecraft:punch",lvl:2s}]}'                  },
      { item: 'minecraft:enchanted_book', side: 'buy', price: 600,   nbt: '{StoredEnchantments:[{id:"minecraft:flame",lvl:1s}]}'                  },
      { item: 'minecraft:enchanted_book', side: 'buy', price: 800,   nbt: '{StoredEnchantments:[{id:"minecraft:infinity",lvl:1s}]}'               },
      // Crossbow
      { item: 'minecraft:enchanted_book', side: 'buy', price: 800,   nbt: '{StoredEnchantments:[{id:"minecraft:multishot",lvl:1s}]}'              },
      { item: 'minecraft:enchanted_book', side: 'buy', price: 800,   nbt: '{StoredEnchantments:[{id:"minecraft:quick_charge",lvl:3s}]}'           },
      { item: 'minecraft:enchanted_book', side: 'buy', price: 600,   nbt: '{StoredEnchantments:[{id:"minecraft:piercing",lvl:3s}]}'               },
      // Fishing rod
      { item: 'minecraft:enchanted_book', side: 'buy', price: 800,   nbt: '{StoredEnchantments:[{id:"minecraft:luck_of_the_sea",lvl:3s}]}'        },
      { item: 'minecraft:enchanted_book', side: 'buy', price: 800,   nbt: '{StoredEnchantments:[{id:"minecraft:lure",lvl:3s}]}'                   },
      // Trident
      { item: 'minecraft:enchanted_book', side: 'buy', price: 1000,  nbt: '{StoredEnchantments:[{id:"minecraft:loyalty",lvl:3s}]}'                },
      { item: 'minecraft:enchanted_book', side: 'buy', price: 1000,  nbt: '{StoredEnchantments:[{id:"minecraft:impaling",lvl:5s}]}'               },
      { item: 'minecraft:enchanted_book', side: 'buy', price: 800,   nbt: '{StoredEnchantments:[{id:"minecraft:riptide",lvl:3s}]}'                },
      { item: 'minecraft:enchanted_book', side: 'buy', price: 800,   nbt: '{StoredEnchantments:[{id:"minecraft:channeling",lvl:1s}]}'             },
    ],
  },

}

// --- Event registration ---

ServerEvents.superiorShopTrades(event => {
  Object.entries(SHOP_ITEMS).forEach(([categoryId, categoryData]) => {
    const defaults = categoryData.defaults || {}

    categoryData.entries.forEach((entry, index) => {
      const side = entry.side !== undefined ? entry.side : (defaults.side || 'buy')
      const normalizedSide = String(side).toLowerCase()
      const quantity = entry.quantity !== undefined ? entry.quantity : 1
      const sellMatch = entry.sellMatch || 'ITEM'
      const itemNbt = entry.nbt || ''

      event.entry(categoryId, entry.item, builder => {
        applyTradeEntry(builder, categoryId, entry, index, defaults, normalizedSide)

        if (normalizedSide === 'buy' || normalizedSide === 'both') {
          builder.action(action => {
            action.id('buy')
            action.label('Buy')
            action.allowCart(true)
            applyTradeAction(action, entry, defaults)
            action.option(option => {
              option.id('default_buy')
              option.label('Default')
              option.requireCurrency('internal:coins', Math.round((entry.buyPrice !== undefined ? entry.buyPrice : entry.price) || 0))
              option.rewardItemLine(entry.item, quantity, 'EXACT_STACK', itemNbt)
            })
          })
        }

        if (normalizedSide === 'sell' || normalizedSide === 'both') {
          builder.action(action => {
            action.id('sell')
            action.label('Sell')
            action.allowCart(true)
            applyTradeAction(action, entry, defaults)
            action.option(option => {
              option.id('default_sell')
              option.label('Default')
              option.requireItemLine(entry.item, quantity, sellMatch, itemNbt)
              option.rewardCurrency('internal:coins', Math.round((entry.sellPrice !== undefined ? entry.sellPrice : entry.price) || 0))
            })
          })
        }
      })
    })
  })
})