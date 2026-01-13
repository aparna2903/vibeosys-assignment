import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams, Link } from "react-router-dom";
import { saveProduct } from "../store";

export default function FormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const existingProduct = useSelector((state) =>
    state.inventory.products.find((p) => p.id === id)
  );

  const [product, setProduct] = useState({
    id: id || "",
    name: "",
    uom: "units",
    category: "Finished",
    expiry: "",
    materials: [],
  });

  useEffect(() => {
    if (existingProduct) setProduct(existingProduct);
  }, [existingProduct]);

  const updateMaterial = (index, field, value) => {
    const updatedMats = [...product.materials];
    const mat = { ...updatedMats[index], [field]: value };
    const qty = field === "qty" ? Number(value) : mat.qty;
    const price = field === "price" ? Number(value) : mat.price;

    const totalPrice = qty * price;
    mat.tax = totalPrice * 0.1;
    mat.totalAmount = totalPrice + mat.tax;

    updatedMats[index] = mat;
    setProduct((prev) => ({ ...prev, materials: updatedMats }));
  };

  const addMaterial = () => {
    const newMat = {
      matId: crypto.randomUUID(),
      name: "",
      qty: 0,
      price: 0,
      tax: 0,
      totalAmount: 0,
    };
    setProduct((prev) => ({ ...prev, materials: [...prev.materials, newMat] }));
  };

  const subTotal = product.materials.reduce((sum, m) => sum + m.totalAmount, 0);

  return (
    <div className="container">
      <div className="no-print">
        <Link to="/" style={{ display: "inline-block", marginBottom: "15px" }}>
          ← Back to Dashboard
        </Link>
      </div>

      <div className="card">
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <h2>{id ? "Product Specification" : "New Inventory Entry"}</h2>
          {id && (
            <button
              className="btn no-print"
              style={{ background: "#64748b", color: "white" }}
              onClick={() => window.print()}
            >
              Print Report
            </button>
          )}
        </div>

        <div
          className="grid-form"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "20px",
            marginBottom: "20px",
          }}
        >
          <div>
            <label>Product Name</label>
            <input
              value={product.name}
              onChange={(e) => setProduct({ ...product, name: e.target.value })}
            />
          </div>
          <div>
            <label>Category</label>
            <select
              value={product.category}
              onChange={(e) =>
                setProduct({ ...product, category: e.target.value })
              }
            >
              <option>Finished</option>
              <option>Semi finished</option>
              <option>Subsidiary</option>
            </select>
          </div>
        </div>

        <h3>Raw Material Breakdown</h3>
        {product.materials.map((m, i) => (
          <div key={m.matId} className="material-row">
            <input
              placeholder="Material"
              value={m.name}
              onChange={(e) => updateMaterial(i, "name", e.target.value)}
            />
            <input
              type="number"
              placeholder="Qty"
              value={m.qty}
              onChange={(e) => updateMaterial(i, "qty", e.target.value)}
            />
            <input
              type="number"
              placeholder="Price"
              value={m.price}
              onChange={(e) => updateMaterial(i, "price", e.target.value)}
            />
            <div style={{ textAlign: "right" }}>
              <small>Tax (10%): ₹{m.tax.toFixed(2)}</small>
              <br />
              <strong>₹{m.totalAmount.toFixed(2)}</strong>
            </div>
          </div>
        ))}

        <button
          className="btn btn-primary no-print"
          onClick={addMaterial}
          style={{ fontSize: "12px", marginTop: "10px" }}
        >
          + Add Material
        </button>

        <div
          style={{
            marginTop: "30px",
            textAlign: "right",
            borderTop: "2px solid #eee",
            paddingTop: "20px",
          }}
        >
          <h2 style={{ margin: 0 }}>
            Total Manufacturing Cost: ₹{subTotal.toFixed(2)}
          </h2>
          <button
            className="btn btn-success no-print"
            style={{ marginTop: "20px", width: "250px" }}
            onClick={() => {
              dispatch(
                saveProduct({
                  ...product,
                  id: product.id || crypto.randomUUID(),
                  totalCost: subTotal,
                })
              );
              navigate("/");
            }}
          >
            Save to Pune Inventory
          </button>
        </div>
      </div>
    </div>
  );
}
