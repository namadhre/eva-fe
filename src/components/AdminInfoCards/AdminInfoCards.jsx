import { useSelector } from 'react-redux';
import './AdminInfoCards.css';

const AdminInfoCards = () => {
  const aiProcessing = useSelector((state) => state.admin.aiProcessing);
  const inventoryStatus = useSelector((state) => state.admin.inventoryStatus);
  const orders = useSelector((state) => state.admin.orders);

  return (
    <div className="admin-info-cards-grid">
      <div className="admin-info-card">
        <h3 className="info-card-title">AI Processing</h3>
        <div className="info-card-content">
          <div className="info-card-row">
            <span className="info-card-label">Queue Size</span>
            <span className="info-card-value">{aiProcessing.queueSize} {aiProcessing.unit}</span>
          </div>
        </div>
      </div>

      <div className="admin-info-card">
        <h3 className="info-card-title">Inventory Status</h3>
        <div className="info-card-content">
          <div className="info-card-row">
            <span className="info-card-label">Total Products</span>
            <span className="info-card-value">{inventoryStatus.totalProducts}</span>
          </div>
        </div>
      </div>

      <div className="admin-info-card">
        <h3 className="info-card-title">Orders</h3>
        <div className="info-card-content">
          <div className="info-card-row">
            <span className="info-card-label">Today</span>
            <span className="info-card-value">{orders.today} {orders.unit}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminInfoCards;

