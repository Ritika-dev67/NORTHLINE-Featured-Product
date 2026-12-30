'use strict';


const SIZES = ['XS', 'S', 'M', 'L', 'XL'];

const COLORS = {
  sand: {
    name: 'Sand',
    hex: '#c9b08a',
    image: 'https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQmrrXHs54Vilq4NaT10SCvRXJJ6XhJwtJpB-cizWerBpC7n31_X8Uf04ojcp4TlVLTax5j8NXli9b8Dd9Ax-6B7f8_igpKBmFPFysa8vo',
    fallback: 'images/shirt-sand.svg',
    stock: { XS: 4, S: 6, M: 2, L: 5, XL: 0 }
  },
  olive: {
    name: 'Olive',
    hex: '#66704a',
    image: 'https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcQDEDLN4sXCcBPhUPPM_0ZlnAfYnhz9mrdW_ns27F2-jki8BfWfVEQnzx8plfxFOYpAqafVLsrzBe3gXQODmpxdyR_40fRTDkLPKjj2bbP6aFKlqFYx33S1',
    fallback: 'images/shirt-olive.svg',
    stock: { XS: 0, S: 3, M: 7, L: 0, XL: 4 }
  },
  navy: {
    name: 'Navy',
    hex: '#2c3a57',
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=1200&q=85',
    fallback: 'images/shirt-navy.svg',
    stock: { XS: 5, S: 0, M: 4, L: 3, XL: 2 }
  },
  rust: {
    name: 'Rust',
    hex: '#a5512f',
    image: 'https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcQalja36r2vpjSFwLnYZSkUHtyF_taYbzW6DmpvvWPQ36Qh5YZkAA6cJCU9NZUc1fN3Y03gBn4TP4WFyrE3PpxyznRThdcSa-AJGg7Z4gY',
    fallback: 'images/shirt-rust.svg',
    stock: { XS: 2, S: 4, M: 0, L: 1, XL: 0 }
  }
};

const state = {
  color: 'sand',
  size: null,
  cart: {}
};

const elements = {
  form: document.getElementById('product-form'),
  image: document.getElementById('product-image'),
  colorName: document.getElementById('color-name'),
  colorOptions: document.getElementById('color-options'),
  sizeOptions: document.getElementById('size-options'),
  stockNote: document.getElementById('stock-note'),
  feedback: document.getElementById('feedback'),
  cartCount: document.getElementById('cart-count'),
  addButton: document.getElementById('add-to-cart'),
  carousel: document.getElementById('carousel'),
  previousButton: document.getElementById('prev'),
  nextButton: document.getElementById('next')
};

const cartKey = (color, size) => `${color}-${size}`;

function remainingStock(color, size) {
  const key = cartKey(color, size);
  return COLORS[color].stock[size] - (state.cart[key] || 0);
}

function createOption(type, value, labelText, colorHex) {
  const wrapper = document.createElement('div');
  wrapper.className = `option ${type === 'color' ? 'swatch' : 'size'}`;

  const input = document.createElement('input');
  input.type = 'radio';
  input.name = type;
  input.id = `${type}-${value}`;
  input.value = value;

  const label = document.createElement('label');
  label.htmlFor = input.id;
  label.textContent = labelText;

  if (type === 'color') {
    wrapper.classList.add(`swatch--${value}`);
    wrapper.style.setProperty('--swatch-color', colorHex);
  }

  wrapper.append(input, label);
  return wrapper;
}

function buildSelectors() {
  Object.entries(COLORS).forEach(([key, color]) => {
    elements.colorOptions.append(
      createOption('color', key, color.name, color.hex)
    );
  });

  SIZES.forEach((size) => {
    elements.sizeOptions.append(createOption('size', size, size));
  });
}

function setProductImage(color) {
  const product = COLORS[color];
  elements.image.dataset.fallback = product.fallback;
  elements.image.alt = `Linen overshirt in ${product.name}`;
  elements.image.src = product.image;
}

function renderCartCount() {
  const quantity = Object.values(state.cart).reduce(
    (total, itemQuantity) => total + itemQuantity,
    0
  );
  elements.cartCount.textContent = quantity;
  elements.cartCount.setAttribute('aria-label', `${quantity} items in cart`);
}

function renderStockNote() {
  const unavailableSizes = SIZES.filter(
    (size) => remainingStock(state.color, size) <= 0
  );

  elements.stockNote.className = 'stock-note';
  elements.addButton.disabled = false;
  elements.addButton.textContent = 'Add to Cart';

  if (unavailableSizes.length === SIZES.length) {
    elements.stockNote.textContent = `${COLORS[state.color].name} is sold out in every size.`;
    elements.addButton.disabled = true;
    elements.addButton.textContent = 'Sold out';
    return;
  }

  const stockSummary = unavailableSizes.length
    ? ` Out of stock: ${unavailableSizes.join(', ')}.`
    : ' All sizes are in stock.';

  if (!state.size) {
    elements.stockNote.textContent = `Select a size to check availability.${stockSummary}`;
    return;
  }

  const quantityLeft = remainingStock(state.color, state.size);
  elements.stockNote.classList.add(quantityLeft <= 2 ? 'is-low' : 'is-in');
  elements.stockNote.textContent = quantityLeft <= 2
    ? `Only ${quantityLeft} left in size ${state.size}.${stockSummary}`
    : `Size ${state.size} is in stock.${stockSummary}`;
}

function render() {
  const selectedColor = COLORS[state.color];

  setProductImage(state.color);
  elements.colorName.textContent = selectedColor.name;

  SIZES.forEach((size) => {
    const input = document.getElementById(`size-${size}`);
    const isSoldOut = remainingStock(state.color, size) <= 0;

    input.disabled = isSoldOut;
    input.checked = state.size === size;
    input.setAttribute('aria-label', `${size}, ${isSoldOut ? 'out of stock' : 'in stock'}`);
    input.nextElementSibling.title = isSoldOut ? 'Out of stock' : 'In stock';
  });

  Object.entries(COLORS).forEach(([key, color]) => {
    const input = document.getElementById(`color-${key}`);
    const isUnavailable = state.size !== null && remainingStock(key, state.size) <= 0;
    const description = isUnavailable
      ? `${color.name}, out of stock in size ${state.size}`
      : color.name;

    input.checked = key === state.color;
    input.setAttribute('aria-label', description);
    input.parentElement.classList.toggle('is-unavailable', isUnavailable);
    input.nextElementSibling.title = description;
  });

  renderStockNote();
  renderCartCount();
}

function handleOptionChange(event) {
  const input = event.target;
  if (input.type !== 'radio') return;

  elements.feedback.textContent = '';

  if (input.name === 'color') {
    state.color = input.value;

    if (state.size && remainingStock(state.color, state.size) <= 0) {
      elements.feedback.textContent = `Size ${state.size} is unavailable in ${COLORS[state.color].name}. Please choose another size.`;
      state.size = null;
    }
  }

  if (input.name === 'size') {
    state.size = input.value;
  }

  render();
}

function handleAddToCart(event) {
  event.preventDefault();

  if (!state.size) {
    elements.feedback.textContent = 'Please select an available size before adding this item to your cart.';
    return;
  }

  const { color, size } = state;
  const key = cartKey(color, size);

  if (remainingStock(color, size) <= 0) {
    state.size = null;
    elements.feedback.textContent = 'That size has just sold out. Please choose another size.';
    render();
    return;
  }

  state.cart[key] = (state.cart[key] || 0) + 1;
  elements.feedback.textContent = `${COLORS[color].name}, size ${size}, added to your cart.`;

  if (remainingStock(color, size) <= 0) {
    state.size = null;
  }

  render();
}

function scrollCarousel(direction) {
  const firstCard = elements.carousel.querySelector('.card');
  if (!firstCard) return;

  const carouselStyles = window.getComputedStyle(elements.carousel);
  const gap = Number.parseFloat(carouselStyles.columnGap) || 0;
  const distance = firstCard.getBoundingClientRect().width + gap;

  elements.carousel.scrollBy({
    left: direction * distance,
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 'auto'
      : 'smooth'
  });
}

function updateCarouselControls() {
  const maxScroll = elements.carousel.scrollWidth - elements.carousel.clientWidth;
  elements.previousButton.disabled = elements.carousel.scrollLeft <= 1;
  elements.nextButton.disabled = elements.carousel.scrollLeft >= maxScroll - 1;
}

function addImageFallbacks() {
  document.querySelectorAll('img[data-fallback]').forEach((image) => {
    image.addEventListener('error', () => {
      const fallback = image.dataset.fallback;
      if (fallback && image.src !== new URL(fallback, document.baseURI).href) {
        image.src = fallback;
      }
    });
  });
}

function initialise() {
  buildSelectors();
  addImageFallbacks();

  elements.form.addEventListener('change', handleOptionChange);
  elements.form.addEventListener('submit', handleAddToCart);
  elements.previousButton.addEventListener('click', () => scrollCarousel(-1));
  elements.nextButton.addEventListener('click', () => scrollCarousel(1));
  elements.carousel.addEventListener('scroll', updateCarouselControls, { passive: true });
  window.addEventListener('resize', updateCarouselControls);

  render();
  updateCarouselControls();
}

initialise();
