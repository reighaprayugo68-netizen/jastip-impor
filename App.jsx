export default function App() {
  return (
    <div style={{
      minHeight: "100vh",
      background: "#f3f4f6",
      padding: "40px",
      fontFamily: "Arial"
    }}>
      <h1 style={{
        fontSize: "48px",
        color: "#2563eb"
      }}>
        ImportGo
      </h1>

      <p style={{
        fontSize: "20px",
        marginTop: "10px"
      }}>
        Jasa Titip Barang Impor
      </p>

      <div style={{
        marginTop: "40px",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
        gap: "20px"
      }}>
        <div style={{
          background: "white",
          padding: "20px",
          borderRadius: "20px"
        }}>
          <img
            src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200&auto=format&fit=crop"
            style={{
              width: "100%",
              borderRadius: "15px"
            }}
          />

          <h2>Sneakers Import</h2>
          <p>Rp1.250.000</p>

          <button style={{
            background: "#2563eb",
            color: "white",
            border: "none",
            padding: "10px 20px",
            borderRadius: "10px",
            cursor: "pointer"
          }}>
            Tambah ke Keranjang
          </button>
        </div>

        <div style={{
          background: "white",
          padding: "20px",
          borderRadius: "20px"
        }}>
          <img
            src="https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=1200&auto=format&fit=crop"
            style={{
              width: "100%",
              borderRadius: "15px"
            }}
          />

          <h2>Tas Fashion Import</h2>
          <p>Rp980.000</p>

          <button style={{
            background: "#2563eb",
            color: "white",
            border: "none",
            padding: "10px 20px",
            borderRadius: "10px",
            cursor: "pointer"
          }}>
            Tambah ke Keranjang
          </button>
        </div>
      </div>
    </div>
  )
}