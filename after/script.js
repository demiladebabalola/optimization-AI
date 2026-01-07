// Reusable Card component
function Card(title, price, features) {
  const card = document.createElement('div');
  card.className = 'pricing';

  const h2 = document.createElement('h2');
  h2.className = 'title';
  h2.textContent = title;

  const p = document.createElement('p');
  p.className = 'price';
  p.textContent = price;

  const ul = document.createElement('ul');
  ul.className = 'features';
  features.forEach(f => {
    const li = document.createElement('li');
    li.textContent = f;
    ul.appendChild(li);
  });

  const btn = document.createElement('button');
  btn.className = 'btn';
  btn.textContent = 'Start Trial';
  btn.addEventListener('click', () => alert(`Starting trial for ${title}`));

  card.appendChild(h2);
  card.appendChild(p);
  card.appendChild(ul);
  card.appendChild(btn);

  return card;
}

// Usage example
const pricingContainer = document.getElementById('pricing-container');

pricingContainer.appendChild(Card('Basic Plan', '$9.99 /month', ['1 GB Storage', 'Basic Support', 'All Core Features']));
pricingContainer.appendChild(Card('Pro Plan', '$19.99 /month', ['10 GB Storage', 'Priority Support', 'Advanced Features']));
pricingContainer.appendChild(Card('Enterprise Plan', '$49.99 /month', ['Unlimited Storage', '24/7 Support', 'All Features']));
