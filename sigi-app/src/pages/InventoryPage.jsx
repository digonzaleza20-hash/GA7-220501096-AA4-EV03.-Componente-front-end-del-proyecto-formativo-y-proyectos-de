// Módulo de inventarios conectado a la base de datos MySQL

import { useState, useEffect } from "react";
import Header from "../components/shared/Header";
import InventoryActionsGrid from "../components/inventory/InventoryActionsGrid";
import ProductForm from "../components/inventory/ProductForm";
import StockUpdateForm from "../components/inventory/StockUpdateForm";
import TransferForm from "../components/inventory/TransferForm";
import MovementsTable from "../components/inventory/MovementsTable";
import { getProductos, crearProducto, actualizarStock, registrarTraslado, getMovimientos, getCategorias } from "../services/productosService";

export default function InventoryPage() {
  const [activeView,   setActiveView]   = useState(null);
  const [productos,    setProductos]    = useState([]);
  const [movimientos,  setMovimientos]  = useState([]);
  const [categorias,   setCategorias]   = useState([]);
  const [feedback,     setFeedback]     = useState(null);
  const [loading,      setLoading]      = useState(true);

  // Carga datos iniciales desde la BD
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [prods, movs, cats] = await Promise.all([
        getProductos(), getMovimientos(), getCategorias()
      ]);
      if (prods.ok) setProductos(prods.data);
      if (movs.ok)  setMovimientos(movs.data);
      if (cats.ok)  setCategorias(cats.data);
    } catch (err) {
      showMsg("❌ Error al conectar con el servidor.", "error");
    } finally {
      setLoading(false);
    }
  };

  // Crea un producto nuevo en la BD
  const handleNewProduct = async (data) => {
    try {
      const result = await crearProducto(data);
      if (result.ok) {
        showMsg("✅ Producto registrado correctamente.");
        setActiveView(null);
        fetchData();
      } else {
        showMsg(`❌ ${result.message}`, "error");
      }
    } catch (err) {
      showMsg("❌ Error al crear producto.", "error");
    }
  };

  // Actualiza el stock de un producto en la BD
  const handleUpdateStock = async (data) => {
    try {
      const result = await actualizarStock(data);
      if (result.ok) {
        showMsg("✅ Stock actualizado correctamente.");
        setActiveView(null);
        fetchData();
      } else {
        showMsg(`❌ ${result.message}`, "error");
      }
    } catch (err) {
      showMsg("❌ Error al actualizar stock.", "error");
    }
  };

  // Registra un traslado entre ubicaciones en la BD
  const handleTransfer = async (data) => {
    try {
      const result = await registrarTraslado(data);
      if (result.ok) {
        showMsg("✅ Traslado registrado correctamente.");
        setActiveView(null);
        fetchData();
      } else {
        showMsg(`❌ ${result.message}`, "error");
      }
    } catch (err) {
      showMsg("❌ Error al registrar traslado.", "error");
    }
  };

  const showMsg = (msg, type = "success") => {
    setFeedback({ msg, type });
    setTimeout(() => setFeedback(null), 3000);
  };

  return (
    <div style={pageStyle}>
      <Header />
      <main style={mainStyle}>

        {feedback && (
          <div style={feedback.type === "success" ? successStyle : errorStyle}>
            {feedback.msg}
          </div>
        )}

        <InventoryActionsGrid
          onNewProduct={()  => setActiveView("product")}
          onUpdateStock={()  => setActiveView("stock")}
          onTransfer={()    => setActiveView("transfer")}
        />

        {/* Formulario activo según la acción seleccionada */}
        {activeView && (
          <div style={panelStyle}>
            {activeView === "product"  && <ProductForm     productos={productos} categorias={categorias} onSubmit={handleNewProduct}   />}
            {activeView === "stock"    && <StockUpdateForm  productos={productos}                         onSubmit={handleUpdateStock}  />}
            {activeView === "transfer" && <TransferForm     productos={productos}                         onSubmit={handleTransfer}     />}
            <button onClick={() => setActiveView(null)} style={backBtnStyle}>← Volver</button>
          </div>
        )}

        {/* Tabla de movimientos cargada desde la BD */}
        <div style={panelStyle}>
          <h2 style={{ marginBottom:"20px", fontSize:"20px", fontWeight:700 }}>
            Historial de Movimientos
          </h2>
          {loading
            ? <p style={{ textAlign:"center", color:"#94a3b8" }}>Cargando movimientos...</p>
            : <MovementsTable movements={movimientos} />
          }
        </div>

      </main>
    </div>
  );
}

const pageStyle    = { minHeight:"100vh", background:"linear-gradient(rgba(0,0,0,0.45),rgba(0,0,0,0.55))", display:"flex", flexDirection:"column", alignItems:"center" };
const mainStyle    = { width:"100%", maxWidth:"1180px", padding:"40px 20px" };
const panelStyle   = { background:"rgba(255,255,255,0.96)", borderRadius:"20px", padding:"35px 40px", marginTop:"30px", boxShadow:"0 20px 50px rgba(0,0,0,0.18)" };
const backBtnStyle = { marginTop:"16px", background:"none", border:"1px solid #cbd5e1", borderRadius:"8px", padding:"8px 18px", cursor:"pointer", color:"#64748b", fontSize:"14px" };
const successStyle = { background:"#f0fdf4", border:"1px solid #86efac", borderRadius:"10px", padding:"14px 20px", marginBottom:"20px", color:"#166534", fontWeight:500 };
const errorStyle   = { background:"#fef2f2", border:"1px solid #fca5a5", borderRadius:"10px", padding:"14px 20px", marginBottom:"20px", color:"#991b1b", fontWeight:500 };