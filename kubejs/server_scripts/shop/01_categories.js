
/**
 * Superior Shop
 * Minecraft 1.20.1 Forge
 *
 * Registers all shop categories.
 */

const SHOP_CATEGORIES = {
  starter_supplies: {
    title: 'Starter Supplies',
    icon: 'minecraft:bread',
    order: 0,
    hidden: false,
  },

  building_blocks: {
    title: 'Building Blocks',
    icon: 'minecraft:bricks',
    order: 1,
    hidden: false,
  },

  resources: {
    title: 'Resources & Ores',
    icon: 'minecraft:iron_ingot',
    order: 2,
    hidden: false,
  },
  
   magic: {
    title: 'Magic Resources',
    icon: 'gag:hearthstone',
    order: 3,
    hidden: false,
  },

  create: {
    title: 'Create Machines',
    icon: 'create:wrench',
    order: 4,
    hidden: false,
  },

  mob_drops: {
    title: 'Mob Drops',
    icon: 'minecraft:bone',
    order: 5,
    hidden: false,
  },

  farming: {
    title: 'Farming',
    icon: 'minecraft:carrot',
    order: 6,
    hidden: false,
  },

  food: {
    title: 'Food',
    icon: 'minecraft:cake',
    order: 7,
    hidden: false,
  },

  rare_items: {
    title: 'Rare & Special Items',
    icon: 'minecraft:diamond',
    order: 8,
    hidden: false,
  },
  
   enchanted_books: {
    title: 'Enchanted Books',
    icon: 'minecraft:book',
    order: 9,
    hidden: false,
  },
  
   lootboxes: {
    title: 'Loot Boxes',
    icon: 'create:white_toolbox',
    order: 10,
    hidden: false,
  },
}

ServerEvents.superiorShopCategories(event => {
  Object.entries(SHOP_CATEGORIES).forEach(([id, data]) => {
    event.category(id, category => {
      category.title(data.title)
      category.icon(data.icon)
      category.order(data.order)
      category.hidden(data.hidden)
    })
  })
})
