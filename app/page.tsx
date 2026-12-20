export default function Home() {
  return (
    <main style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
      <header style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '3rem', color: '#2d5016', marginBottom: '0.5rem' }}>
          🌱 Mavuno Farm
        </h1>
        <p style={{ fontSize: '1.25rem', color: '#666' }}>
          Fresh Vegetables from Nairobi & Kiambu
        </p>
      </header>

      <section style={{ marginBottom: '3rem' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '1rem', color: '#2d5016' }}>
          About Us
        </h2>
        <p style={{ fontSize: '1.1rem', lineHeight: '1.8' }}>
          Welcome to Mavuno Farm! &ldquo;Mavuno&rdquo; means harvest in Swahili, and that&apos;s exactly what we bring to you - 
          the freshest harvest of vegetables grown with care near Nairobi and Kiambu. We sell directly to 
          households, schools, and small buyers, ensuring you get farm-fresh produce at the best prices.
        </p>
      </section>

      <section style={{ marginBottom: '3rem' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '1rem', color: '#2d5016' }}>
          Our Products
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
          <div style={{ padding: '1.5rem', backgroundColor: '#f0f7f0', borderRadius: '8px' }}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>🥬 Leafy Greens</h3>
            <p>Sukuma wiki, spinach, cabbage, and more fresh greens</p>
          </div>
          <div style={{ padding: '1.5rem', backgroundColor: '#f0f7f0', borderRadius: '8px' }}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>🥕 Root Vegetables</h3>
            <p>Carrots, potatoes, beetroot, and onions</p>
          </div>
          <div style={{ padding: '1.5rem', backgroundColor: '#f0f7f0', borderRadius: '8px' }}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>🍅 Fresh Produce</h3>
            <p>Tomatoes, peppers, and seasonal vegetables</p>
          </div>
        </div>
      </section>

      <section style={{ 
        padding: '2rem', 
        backgroundColor: '#2d5016', 
        color: 'white', 
        borderRadius: '8px',
        textAlign: 'center'
      }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>
          Place Your Weekly Order
        </h2>
        <p style={{ fontSize: '1.1rem', marginBottom: '1.5rem' }}>
          Ready to enjoy fresh, locally-grown vegetables? Send us your order request and we&apos;ll get back to you soon!
        </p>
        <button style={{
          padding: '1rem 2rem',
          fontSize: '1.1rem',
          backgroundColor: '#5ca030',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer',
          fontWeight: 'bold'
        }}>
          Contact Us to Order
        </button>
      </section>

      <footer style={{ marginTop: '3rem', textAlign: 'center', color: '#666', paddingTop: '2rem', borderTop: '1px solid #ddd' }}>
        <p>© 2024 Mavuno Farm - Fresh from our fields to your table</p>
        <p style={{ marginTop: '0.5rem' }}>Serving Nairobi & Kiambu</p>
      </footer>
    </main>
  );
}
