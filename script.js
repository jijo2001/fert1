// Fertilizer Products Database with Images
const products = [
    { id: 1, name: 'Urea', price: 25, unit: 'per kg', image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=400&h=300&fit=crop&q=80' },
    { id: 2, name: 'DAP (Di-Ammonium Phosphate)', price: 35, unit: 'per kg', image: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=400&h=300&fit=crop&q=80' },
    { id: 3, name: 'NPK (Nitrogen Phosphorus Potassium)', price: 30, unit: 'per kg', image: 'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?w=400&h=300&fit=crop&q=80' },
    { id: 4, name: 'Potash (MOP)', price: 28, unit: 'per kg', image: 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?w=400&h=300&fit=crop&q=80' },
    { id: 5, name: 'SSP (Single Super Phosphate)', price: 22, unit: 'per kg', image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=300&fit=crop&q=80' },
    { id: 6, name: 'Ammonium Sulphate', price: 26, unit: 'per kg', image: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=400&h=300&fit=crop&q=80' },
    { id: 7, name: 'Calcium Nitrate', price: 40, unit: 'per kg', image: 'https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=400&h=300&fit=crop&q=80' },
    { id: 8, name: 'Zinc Sulphate', price: 45, unit: 'per kg', image: 'https://images.unsplash.com/photo-1615811361523-6bd03d7748e7?w=400&h=300&fit=crop&q=80' },
    { id: 9, name: 'Magnesium Sulphate', price: 38, unit: 'per kg', image: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=400&h=300&fit=crop&q=80' },
    { id: 10, name: 'Organic Compost', price: 15, unit: 'per kg', image: 'https://images.unsplash.com/photo-1628352081506-83c43123ed6d?w=400&h=300&fit=crop&q=80' }
];

// Cart and Sales Data
let cart = [];
let salesHistory = JSON.parse(localStorage.getItem('salesHistory')) || [];

// Initialize the application
function init() {
    displayProducts();
    populateProductSelect();
    updateDashboard();
    displaySalesHistory();
    
    // Add event listener for amount paid input
    document.getElementById('amountPaid').addEventListener('input', calculateBalance);
}

// Display products in grid
function displayProducts() {
    const productGrid = document.getElementById('productGrid');
    productGrid.innerHTML = products.map(product => `
        <div class="product-card">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <div class="price">₹${product.price}</div>
                <div class="unit">${product.unit}</div>
            </div>
        </div>
    `).join('');
}

// Populate product select dropdown
function populateProductSelect() {
    const select = document.getElementById('productSelect');
    select.innerHTML = '<option value="">Choose a product...</option>' +
        products.map(product => 
            `<option value="${product.id}">${product.name} - ₹${product.price}/kg</option>`
        ).join('');
}

// Add item to cart
function addToCart() {
    const productId = parseInt(document.getElementById('productSelect').value);
    const quantity = parseFloat(document.getElementById('quantity').value);

    if (!productId) {
        alert('Please select a product');
        return;
    }
    
    if (!quantity || quantity <= 0) {
        alert('Please enter a valid quantity');
        return;
    }
    
    const product = products.find(p => p.id === productId);
    const totalPrice = product.price * quantity;
    
    // Check if product already in cart
    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += quantity;
        existingItem.totalPrice = existingItem.quantity * existingItem.price;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: quantity,
            totalPrice: totalPrice
        });
    }
    
    updateCart();
    
    // Clear inputs
    document.getElementById('productSelect').value = '';
    document.getElementById('quantity').value = '';
}

// Update cart display
function updateCart() {
    const cartItems = document.getElementById('cartItems');
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="color: #666; text-align: center;">Cart is empty</p>';
    } else {
        cartItems.innerHTML = cart.map((item, index) => `
            <div class="cart-item">
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-details">
                        ${item.quantity} kg × ₹${item.price} = ₹${item.totalPrice.toFixed(2)}
                    </div>
                </div>
                <div class="cart-item-price">₹${item.totalPrice.toFixed(2)}</div>
                <button class="btn-remove" onclick="removeFromCart(${index})">Remove</button>
            </div>
        `).join('');
    }
    
    updateCartSummary();
}

// Update cart summary
function updateCartSummary() {
    const subtotal = cart.reduce((sum, item) => sum + item.totalPrice, 0);
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    document.getElementById('subtotal').textContent = `₹${subtotal.toFixed(2)}`;
    document.getElementById('totalItems').textContent = `${totalItems.toFixed(2)} kg`;
    document.getElementById('totalAmount').textContent = `₹${subtotal.toFixed(2)}`;
    
    calculateBalance();
}

// Remove item from cart
function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
}

// Clear cart
function clearCart() {
    if (cart.length === 0) {
        alert('Cart is already empty');
        return;
    }
    
    if (confirm('Are you sure you want to clear the cart?')) {
        cart = [];
        updateCart();
        document.getElementById('amountPaid').value = '';
        document.getElementById('balance').textContent = '₹0';
    }
}

// Calculate balance
function calculateBalance() {
    const totalAmount = cart.reduce((sum, item) => sum + item.totalPrice, 0);
    const amountPaid = parseFloat(document.getElementById('amountPaid').value) || 0;
    const balance = amountPaid - totalAmount;
    
    const balanceElement = document.getElementById('balance');
    balanceElement.textContent = `₹${balance.toFixed(2)}`;
    
    if (balance < 0) {
        balanceElement.style.color = '#dc3545';
    } else {
        balanceElement.style.color = '#28a745';
    }
}

// Complete sale
function completeSale() {
    if (cart.length === 0) {
        alert('Cart is empty. Add items to complete a sale.');
        return;
    }
    
    const totalAmount = cart.reduce((sum, item) => sum + item.totalPrice, 0);
    const amountPaid = parseFloat(document.getElementById('amountPaid').value) || 0;

    if (amountPaid < totalAmount) {
        alert('Insufficient payment. Please enter the full amount.');
        return;
    }
    
    const balance = amountPaid - totalAmount;
    
    // Create sale record
    const sale = {
        id: Date.now(),
        date: new Date().toISOString(),
        items: [...cart],
        totalAmount: totalAmount,
        amountPaid: amountPaid,
        balance: balance
    };
    
    // Add to sales history
    salesHistory.unshift(sale);
    localStorage.setItem('salesHistory', JSON.stringify(salesHistory));
    
    // Show success message
    alert(`Sale completed successfully!\nTotal: ₹${totalAmount.toFixed(2)}\nPaid: ₹${amountPaid.toFixed(2)}\nBalance: ₹${balance.toFixed(2)}`);
    
    // Clear cart and form
    cart = [];
    updateCart();
    document.getElementById('amountPaid').value = '';
    
    // Update dashboard and history
    updateDashboard();
    displaySalesHistory();
}

// Update dashboard statistics
function updateDashboard() {
    const today = new Date().toDateString();
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();
    
    // Calculate today's sales
    const todaySales = salesHistory
        .filter(sale => new Date(sale.date).toDateString() === today)
        .reduce((sum, sale) => sum + sale.totalAmount, 0);
    
    // Calculate monthly revenue
    const monthlyRevenue = salesHistory
        .filter(sale => {
            const saleDate = new Date(sale.date);
            return saleDate.getMonth() === currentMonth && saleDate.getFullYear() === currentYear;
        })
        .reduce((sum, sale) => sum + sale.totalAmount, 0);
    
    // Total orders
    const totalOrders = salesHistory.length;
    
    document.getElementById('todaySales').textContent = `₹${todaySales.toFixed(2)}`;
    document.getElementById('monthlyRevenue').textContent = `₹${monthlyRevenue.toFixed(2)}`;
    document.getElementById('totalOrders').textContent = totalOrders;
}

// Display sales history
function displaySalesHistory() {
    const historyContainer = document.getElementById('salesHistory');
    
    if (salesHistory.length === 0) {
        historyContainer.innerHTML = '<p style="color: #666; text-align: center;">No sales history yet</p>';
        return;
    }
    
    historyContainer.innerHTML = salesHistory.slice(0, 10).map(sale => {
        const date = new Date(sale.date);
        const formattedDate = date.toLocaleDateString('en-IN', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
        
        const itemsList = sale.items.map(item => 
            `${item.name} (${item.quantity} kg)`
        ).join(', ');
        
        return `
            <div class="history-item">
                <div class="history-header">
                    <span class="history-time">${formattedDate}</span>
                    <span class="history-amount">₹${sale.totalAmount.toFixed(2)}</span>
                </div>
                <div class="history-items">Items: ${itemsList}</div>
                <div class="history-items">Paid: ₹${sale.amountPaid.toFixed(2)} | Balance: ₹${sale.balance.toFixed(2)}</div>
            </div>
        `;
    }).join('');
}

// Initialize app when page loads
window.addEventListener('DOMContentLoaded', init);


// Sales Report Functions

// Open report modal
function openReportModal() {
    document.getElementById('reportModal').style.display = 'block';
    generateReport();
}

// Close report modal
function closeReportModal() {
    document.getElementById('reportModal').style.display = 'none';
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('reportModal');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
}

// Handle report type change
document.addEventListener('DOMContentLoaded', function() {
    const reportType = document.getElementById('reportType');
    if (reportType) {
        reportType.addEventListener('change', function() {
            const customDateRange = document.getElementById('customDateRange');
            if (this.value === 'custom') {
                customDateRange.style.display = 'grid';
            } else {
                customDateRange.style.display = 'none';
            }
        });
    }
});

// Generate report based on selected type
function generateReport() {
    const reportType = document.getElementById('reportType').value;
    let filteredSales = [];
    let periodText = '';
    
    const now = new Date();
    
    switch(reportType) {
        case 'today':
            const today = now.toDateString();
            filteredSales = salesHistory.filter(sale => 
                new Date(sale.date).toDateString() === today
            );
            periodText = `Today - ${now.toLocaleDateString('en-IN')}`;
            break;
            
        case 'week':
            const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
            filteredSales = salesHistory.filter(sale => 
                new Date(sale.date) >= weekAgo
            );
            periodText = `Last 7 Days (${weekAgo.toLocaleDateString('en-IN')} - ${now.toLocaleDateString('en-IN')})`;
            break;
            
        case 'month':
            filteredSales = salesHistory.filter(sale => {
                const saleDate = new Date(sale.date);
                return saleDate.getMonth() === now.getMonth() && 
                       saleDate.getFullYear() === now.getFullYear();
            });
            periodText = `${now.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}`;
            break;
            
        case 'custom':
            const startDate = document.getElementById('startDate').value;
            const endDate = document.getElementById('endDate').value;
            
            if (startDate && endDate) {
                const start = new Date(startDate);
                const end = new Date(endDate);
                end.setHours(23, 59, 59);
                
                filteredSales = salesHistory.filter(sale => {
                    const saleDate = new Date(sale.date);
                    return saleDate >= start && saleDate <= end;
                });
                periodText = `${start.toLocaleDateString('en-IN')} - ${end.toLocaleDateString('en-IN')}`;
            } else {
                document.getElementById('reportContent').innerHTML = 
                    '<p style="text-align: center; color: #666;">Please select both start and end dates</p>';
                return;
            }
            break;
            
        case 'all':
        default:
            filteredSales = salesHistory;
            periodText = 'All Time';
            break;
    }
    
    displayReport(filteredSales, periodText);
}


// Display report content
function displayReport(sales, period) {
    const reportContent = document.getElementById('reportContent');
    
    if (sales.length === 0) {
        reportContent.innerHTML = '<p style="text-align: center; color: #666;">No sales data available for this period</p>';
        return;
    }
    
    // Calculate statistics
    const totalRevenue = sales.reduce((sum, sale) => sum + sale.totalAmount, 0);
    const totalOrders = sales.length;
    const averageOrderValue = totalRevenue / totalOrders;
    
    // Product breakdown
    const productStats = {};
    sales.forEach(sale => {
        sale.items.forEach(item => {
            if (!productStats[item.name]) {
                productStats[item.name] = {
                    quantity: 0,
                    revenue: 0,
                    orders: 0
                };
            }
            productStats[item.name].quantity += item.quantity;
            productStats[item.name].revenue += item.totalPrice;
            productStats[item.name].orders += 1;
        });
    });
    
    // Sort products by revenue
    const sortedProducts = Object.entries(productStats)
        .sort((a, b) => b[1].revenue - a[1].revenue);
    
    // Generate report HTML
    reportContent.innerHTML = `
        <div class="report-header">
            <h3>🌾 Fertilizer Shop Sales Report</h3>
            <p class="report-period">${period}</p>
            <p style="color: #666; margin-top: 10px;">Generated on: ${new Date().toLocaleString('en-IN')}</p>
        </div>
        
        <div class="report-summary">
            <div class="summary-card">
                <h4>Total Revenue</h4>
                <div class="value">₹${totalRevenue.toFixed(2)}</div>
            </div>
            <div class="summary-card">
                <h4>Total Orders</h4>
                <div class="value">${totalOrders}</div>
            </div>
            <div class="summary-card">
                <h4>Average Order</h4>
                <div class="value">₹${averageOrderValue.toFixed(2)}</div>
            </div>
        </div>
        
        <div class="product-breakdown">
            <h4>📊 Product-wise Sales Breakdown</h4>
            <table class="report-table">
                <thead>
                    <tr>
                        <th>Product Name</th>
                        <th>Quantity Sold (kg)</th>
                        <th>Number of Orders</th>
                        <th>Total Revenue</th>
                    </tr>
                </thead>
                <tbody>
                    ${sortedProducts.map(([name, stats]) => `
                        <tr>
                            <td>${name}</td>
                            <td>${stats.quantity.toFixed(2)} kg</td>
                            <td>${stats.orders}</td>
                            <td>₹${stats.revenue.toFixed(2)}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
        
        <div class="product-breakdown">
            <h4>📋 Recent Transactions</h4>
            <table class="report-table">
                <thead>
                    <tr>
                        <th>Date & Time</th>
                        <th>Items</th>
                        <th>Amount</th>
                    </tr>
                </thead>
                <tbody>
                    ${sales.slice(0, 20).map(sale => {
                        const date = new Date(sale.date);
                        const itemsList = sale.items.map(item => 
                            `${item.name} (${item.quantity}kg)`
                        ).join(', ');
                        
                        return `
                            <tr>
                                <td>${date.toLocaleString('en-IN')}</td>
                                <td>${itemsList}</td>
                                <td>₹${sale.totalAmount.toFixed(2)}</td>
                            </tr>
                        `;
                    }).join('')}
                </tbody>
            </table>
        </div>
    `;
}


// Print report
function printReport() {
    window.print();
}

// Download report as PDF (using browser's print to PDF)
function downloadReport() {
    alert('To download as PDF:\n\n1. Click OK\n2. In the print dialog, select "Save as PDF" or "Microsoft Print to PDF"\n3. Choose location and save\n\nNote: The report will open in print preview mode.');
    window.print();
}
