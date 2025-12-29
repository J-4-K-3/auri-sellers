import React, { useState } from 'react'
import './SellerStoreScreen.css'

// Mock data - will be replaced with real data later
const mockProducts = [
  { id: 1, name: 'Wireless Headphones', status: 'Active', price: 89.99, stock: 15 },
  { id: 2, name: 'Smart Watch', status: 'Active', price: 199.99, stock: 8 },
  { id: 3, name: 'Phone Case', status: 'Out of Stock', price: 24.99, stock: 0 },
  { id: 4, name: 'Bluetooth Speaker', status: 'Draft', price: 59.99, stock: 20 }
]

const mockOrders = [
  { id: 'ORD-001', customer: 'John Doe', total: 89.99, status: 'Placed', date: '2024-01-15' },
  { id: 'ORD-002', customer: 'Jane Smith', total: 199.99, status: 'Paid', date: '2024-01-14' },
  { id: 'ORD-003', customer: 'Mike Johnson', total: 124.98, status: 'Shipped', date: '2024-01-13' }
]

function SellerStoreScreen() {
  const [activeTab, setActiveTab] = useState('Products')

  const renderProductsTab = () => (
    <div>
      <div className="tab-header">
        <button className="btn add-button" onClick={() => {}}>
          Add Product
        </button>
      </div>
      
      <div className="card list-card">
        <div className="table-header">
          <div className="table-cell header-cell">Name</div>
          <div className="table-cell header-cell">Status</div>
          <div className="table-cell header-cell">Price</div>
          <div className="table-cell header-cell">Stock</div>
        </div>
        
        {mockProducts.map((product) => (
          <div key={product.id} className="table-row">
            <div className="table-cell">{product.name}</div>
            <div className={`table-cell ${product.status === 'Active' ? 'status-active' : 
                      product.status === 'Draft' ? 'status-draft' : 'status-out'}`}>
              {product.status}
            </div>
            <div className="table-cell">${product.price}</div>
            <div className={`table-cell ${product.stock === 0 ? 'stock-warning' : ''}`}>
              {product.stock}
            </div>
          </div>
        ))}
      </div>
    </div>
  )

  const renderOrdersTab = () => (
    <div>
      <div className="tab-header">
        <div className="tab-description">Order timeline and status management</div>
      </div>
      
      <div className="card list-card">
        <div className="order-header">
          <div className="order-title">Recent Orders</div>
          <button className="btn btn-outline view-all-button" onClick={() => {}}>
            View All
          </button>
        </div>
        
        {mockOrders.map((order) => (
          <div key={order.id} className="order-card">
            <div className="order-info">
              <div className="order-id">{order.id}</div>
              <div className="customer-name">{order.customer}</div>
              <div className="order-date">{order.date}</div>
            </div>
            <div className="order-status">
              <div className={`status-badge ${order.status.toLowerCase()}`}>
                {order.status}
              </div>
              <div className="order-total">${order.total}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )

  const renderInventoryTab = () => (
    <div>
      <div className="card section-card">
        <div className="section-title">Inventory Overview</div>
        <div className="inventory-stats">
          <div className="stat-box">
            <div className="stat-number">4</div>
            <div className="stat-label">Total Products</div>
          </div>
          <div className="stat-box">
            <div className="stat-number">43</div>
            <div className="stat-label">Total Stock</div>
          </div>
          <div className="stat-box">
            <div className="stat-number stock-warning">1</div>
            <div className="stat-label">Low Stock Items</div>
          </div>
        </div>
      </div>

      <div className="card list-card">
        <div className="section-title">Low Stock Alert</div>
        <div className="low-stock-item">
          <div className="product-name">Phone Case</div>
          <div className="stock-warning">Out of Stock</div>
          <button className="btn restock-button" onClick={() => {}}>
            Restock
          </button>
        </div>
      </div>
    </div>
  )

  const renderShippingTab = () => (
    <div>
      <div className="card section-card">
        <div className="section-title">Shipping Regions</div>
        <div className="region-list">
          <div className="region-item">
            <div className="region-name">Local Delivery</div>
            <div className="region-status">Active</div>
          </div>
          <div className="region-item">
            <div className="region-name">Nationwide</div>
            <div className="region-status">Active</div>
          </div>
          <div className="region-item">
            <div className="region-name">International</div>
            <div className="region-status">Inactive</div>
          </div>
        </div>
      </div>

      <div className="card section-card">
        <div className="section-title">Delivery Methods</div>
        <div className="delivery-method">
          <div className="method-name">Standard Shipping (3-5 days)</div>
          <div className="method-price">$5.99</div>
        </div>
        <div className="delivery-method">
          <div className="method-name">Express Shipping (1-2 days)</div>
          <div className="method-price">$12.99</div>
        </div>
      </div>
    </div>
  )

  const renderContent = () => {
    switch (activeTab) {
      case 'Products':
        return renderProductsTab()
      case 'Orders':
        return renderOrdersTab()
      case 'Inventory':
        return renderInventoryTab()
      case 'Shipping':
        return renderShippingTab()
      default:
        return renderProductsTab()
    }
  }

  return (
    <div className="seller-store-container">
      <div className="header">
        <div className="header-title">Store Management</div>
        <div className="header-subtitle">Manage your products, orders, and shipping</div>
      </div>

      <div className="tab-container">
        {['Products', 'Orders', 'Inventory', 'Shipping'].map((tab) => (
          <button
            key={tab}
            className={`tab ${activeTab === tab ? 'active-tab' : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            <span className={`tab-text ${activeTab === tab ? 'active-tab-text' : ''}`}>
              {tab}
            </span>
          </button>
        ))}
      </div>

      {renderContent()}
    </div>
  )
}

export default SellerStoreScreen
