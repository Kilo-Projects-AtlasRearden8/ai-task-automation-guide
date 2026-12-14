import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { buildShoppingList } from '../tools/shopping-list.js';

const list = buildShoppingList({
  categories: {
    Produce: ['Apples', 'Bananas', 'Spinach'],
    Dairy: ['Milk', 'Eggs'],
    Pantry: ['Rice'],
    Household: ['Dish soap', 'Trash bags']
  }
});

test('buildShoppingList renders a checkbox list grouped by category', (t) => {
  assert.ok(list.includes('# Shopping list'));
  assert.ok(list.includes('## Produce'));
  assert.ok(list.includes('- [ ] Apples'));
  assert.ok(list.includes('- [ ] Bananas'));
  assert.ok(list.includes('- [ ] Spinach'));
  assert.ok(list.includes('## Dairy'));
  assert.ok(list.includes('- [ ] Milk'));
  assert.ok(list.includes('- [ ] Eggs'));
  assert.ok(list.includes('- [ ] Rice'));
  assert.ok(list.includes('- [ ] Dish soap'));
});

test('buildShoppingList includes store, date, and budget fields', (t) => {
  assert.ok(list.includes('Store: ____________________'));
  assert.ok(list.includes('Date: ____________________'));
  assert.ok(list.includes('Budget: $____________'));
});

test('buildShoppingList skips empty items and empty categories', (t) => {
  const clean = buildShoppingList({
    categories: {
      Produce: ['Apples', '', '   '],
      Empty: [],
      Dairy: ['Milk']
    }
  });
  assert.ok(clean.includes('## Produce'));
  assert.ok(clean.includes('- [ ] Apples'));
  assert.ok(clean.includes('## Dairy'));
  assert.ok(clean.includes('## Empty') === false);
});

test('buildShoppingList requires a categories object', (t) => {
  assert.throws(() => buildShoppingList({ categories: null }), /categories object is required/);
  assert.throws(() => buildShoppingList({ categories: 'not an object' }), /categories object is required/);
  assert.throws(() => buildShoppingList({ categories: {} }), /at least one category/);
});
