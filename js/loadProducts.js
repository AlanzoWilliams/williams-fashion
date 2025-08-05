
fetch('products.json')
    .then(response => response.json())
    .then(products => {
        const grid = document.getElementById('product-grid');
        products.forEach(product => {
            const card = document.createElement('div');
            card.className = 'product-card';
            card.innerHTML = `
                <img src="${product.image}" alt="${product.name}" />
                <h3>${product.name}</h3>
                <p>R${product.price}</p>
            `;
            grid.appendChild(card);
        });
    })
    .catch(error => console.error('Error loading products:', error));
