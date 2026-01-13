import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { deleteProduct } from '../store';

export default function ListPage() {
  const products = useSelector((state) => state.inventory.products);
  const dispatch = useDispatch();

  return (
    <div className="container">
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
        <h1>Pune Inventory List</h1>
        <Link to="/add" className="btn btn-primary">+ Add Product</Link>
      </div>
      <div className="card">
        <table>
          <thead>
            <tr>
              <th>Product Name</th>
              <th>Category</th>
              <th>Total Cost</th>
              <th>Materials</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {products.map(p => (
              <tr key={p.id}>
                <td><Link to={`/edit/${p.id}`} style={{color: 'var(--primary)', fontWeight: 'bold'}}>{p.name}</Link></td>
                <td><span className={`badge ${p.category.replace(' ', '-')}`}>{p.category}</span></td>
                <td>₹{p.totalCost.toLocaleString()}</td>
                <td>{p.materials.length} Items</td>
                <td><button className="btn btn-danger" onClick={() => dispatch(deleteProduct(p.id))}>Delete</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}