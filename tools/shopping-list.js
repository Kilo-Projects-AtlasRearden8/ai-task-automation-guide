export function buildShoppingList({ categories }) {
  if (!categories || typeof categories !== 'object') {
    throw new Error('categories object is required');
  }

  const catEntries = Object.entries(categories).filter(([, items]) => {
    return Array.isArray(items) && items.some((item) => String(item).trim());
  });

  if (catEntries.length === 0) {
    throw new Error('at least one category with items is required');
  }

  const lines = [];
  lines.push('# Shopping list');
  lines.push('');
  lines.push('Store: ____________________   Date: ____________________   Budget: $____________');
  lines.push('');

  catEntries.forEach(([category, items]) => {
    lines.push(`## ${category}`);
    items.forEach((item) => {
      const text = String(item).trim();
      if (text) lines.push(`- [ ] ${text}`);
    });
    lines.push('');
  });

  lines.push('Notes: _______________________________________________________');
  lines.push('_______________________________________________________');
  lines.push('');
  lines.push('---');
  lines.push('Created with the AI Task Automation Guide by Asdale Dynamics, LLC.');

  return lines.join('\n');
}

const isMain = import.meta.url === `file://${process.argv[1]}`;
if (isMain) {
  console.log(buildShoppingList({
    categories: {
      Produce: ['Apples', 'Bananas', 'Spinach', 'Carrots'],
      Dairy: ['Milk', 'Eggs', 'Greek yogurt'],
      Pantry: ['Rice', 'Peanut butter', 'Canned beans'],
      Household: ['Dish soap', 'Trash bags']
    }
  }));
}
