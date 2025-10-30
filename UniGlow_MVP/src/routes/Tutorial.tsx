export default function Tutorial() {
  return (
    <section class="glow-card" style={{ padding: '28px', display: 'grid', gap: '16px' }}>
      <h2 style={{ margin: 0 }}>How UniGlow works</h2>

      <div style={{ display: 'grid', gap: '16px' }}>
        <div>
          <h3 style={{ margin: '0 0 6px 0' }}>For Clients</h3>
          <ul style={{ margin: 0 }}>
            <li>Discover exclusive on-campus services and experiences.</li>
            <li>Book seamlessly. Verified with your .edu.</li>
            <li>Glow up your routine with trusted providers.</li>
          </ul>
        </div>

        <div>
          <h3 style={{ margin: '0 0 6px 0' }}>For Providers</h3>
          <ul style={{ margin: 0 }}>
            <li>Create your provider profile and list offerings.</li>
            <li>Accept bookings and manage availability.</li>
            <li>Get paid securely. Build your campus brand.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}


