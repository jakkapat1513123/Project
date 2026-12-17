(() => {
  'use strict';
  const { products, quote, submit } = window.CampusSupply;
  const pick = id => document.getElementById(id);
  const dialog = pick('cart');
  const format = value => value.toLocaleString('en-US') + ' THB';
  let inventory = Object.fromEntries(products.map(product => [product.id, product.stock]));
  let currentCategory = 'All';
  let bag = {};
  let nextOrder = 1;
  const pickups = [];
  let toastTimer;

  function notice(message) {
    clearTimeout(toastTimer);
    const node = dialog.open ? pick('cart-status') : pick('status-toast');
    node.textContent = message;
    toastTimer = setTimeout(() => { node.textContent = ''; }, 2600);
  }

  function displayProducts() {
    const shown = currentCategory === 'All'
      ? products
      : products.filter(product => product.category === currentCategory);
    pick('results').textContent = shown.length + ' products · ' + currentCategory;
    pick('catalog').innerHTML = shown.map(product => (
      '<article><div class="product-art ' + product.tone + '" aria-hidden="true">' + product.glyph +
      '</div><div class="product-meta"><h3>' + product.name + '</h3><p>' + format(product.price) +
      '</p><button data-add="' + product.id + '" ' + (inventory[product.id] ? '' : 'disabled') +
      ' aria-label="Add ' + product.name + ' to bag">' + (inventory[product.id] ? 'Add to bag' : 'Sold out') +
      '</button></div></article>'
    )).join('');
  }

  function displayBag() {
    const result = quote(bag, inventory);
    pick('basket').innerHTML = result.items.map(({ item, count }) => (
      '<div class="bagline"><div><strong>' + item.name + '</strong><br>' + format(item.price) +
      '</div><div><button data-dec="' + item.id + '" aria-label="Remove one ' + item.name +
      '">−</button> ' + count + ' <button data-add="' + item.id + '" aria-label="Add one ' +
      item.name + '">+</button></div></div>'
    )).join('') || '<p>Your bag is empty.</p>';
    pick('cart-count').textContent = result.items.reduce((sum, item) => sum + item.count, 0);
    pick('subtotal').textContent = format(result.total);
    pick('place-order').disabled = !result.items.length;
  }

  function displayPickups() {
    pick('pickup-list').innerHTML = pickups.map(order => (
      '<div class="bagline"><div><strong>Order #' + order.id + '</strong><br>' + order.count +
      ' items · ' + format(order.total) + '</div>' + (order.collected ? 'Collected' :
      '<button data-collect="' + order.id + '">Mark collected</button>') + '</div>'
    )).join('') || '<p>No demo orders yet.</p>';
  }

  document.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.dataset.category) {
      currentCategory = button.dataset.category;
      displayProducts();
      pick('products').scrollIntoView();
    }
    const id = button.dataset.add || button.dataset.dec;
    if (id) {
      const count = (bag[id] || 0) + (button.dataset.add ? 1 : -1);
      if (count > inventory[id]) return notice('No additional units in stock.');
      if (count > 0) bag[id] = count;
      else delete bag[id];
      displayBag();
      notice(button.dataset.add ? 'Added to bag.' : 'Bag updated.');
    }
    if (button.dataset.collect) {
      const order = pickups.find(item => item.id === +button.dataset.collect);
      if (order) {
        order.collected = true;
        displayPickups();
        notice('Pickup marked as collected.');
      }
    }
  });

  pick('all-products').addEventListener('click', () => {
    currentCategory = 'All';
    displayProducts();
  });
  pick('cart-open').addEventListener('click', () => dialog.showModal());
  pick('place-order').addEventListener('click', () => {
    const result = submit(bag, inventory, nextOrder);
    if (result.error) return notice(result.error);
    nextOrder++;
    inventory = result.inventory;
    pickups.unshift({ ...result, collected: false });
    bag = {};
    displayProducts();
    displayBag();
    displayPickups();
    notice('Order #' + result.id + ' is ready for demo pickup.');
  });

  displayProducts();
  displayBag();
  displayPickups();
})();
