(function () {
  const products = Object.freeze([
    { id: 'notebook', name: 'Campus Notebook', category: 'Paper', price: 25, stock: 12, glyph: '▤', tone: 'rose' },
    { id: 'sketchbook', name: 'Studio Sketchbook', category: 'Paper', price: 75, stock: 5, glyph: '▣', tone: 'lavender' },
    { id: 'pencil', name: 'Graphite Pencil', category: 'Desk', price: 5, stock: 24, glyph: '✎', tone: 'cream' },
    { id: 'ruler', name: 'Clear Study Ruler', category: 'Desk', price: 12, stock: 9, glyph: '▭', tone: 'mint' },
    { id: 'folder', name: 'Document Folder', category: 'Carry', price: 18, stock: 9, glyph: '▱', tone: 'rose' },
    { id: 'pouch', name: 'Everyday Pen Pouch', category: 'Carry', price: 95, stock: 4, glyph: '▰', tone: 'lavender' }
  ]);

  function quote(lines, inventory) {
    const items = [];
    for (const [id, count] of Object.entries(lines)) {
      const item = products.find(product => product.id === id);
      if (!item || !Number.isInteger(count) || count <= 0 || count > inventory[id]) {
        return { error: 'An item exceeds the available quantity.' };
      }
      items.push({ item, count, amount: count * item.price });
    }
    return { items, total: items.reduce((sum, line) => sum + line.amount, 0) };
  }

  function submit(order, inventory, id) {
    const result = quote(order, inventory);
    if (result.error) return result;
    if (!result.items.length) return { error: 'Add a product before checkout.' };
    const remaining = { ...inventory };
    for (const line of result.items) remaining[line.item.id] -= line.count;
    return { id, inventory: remaining, total: result.total, count: result.items.reduce((n, line) => n + line.count, 0) };
  }

  const api = { products, quote, submit };
  if (typeof module !== 'undefined') module.exports = api;
  else window.CampusSupply = api;
}());
