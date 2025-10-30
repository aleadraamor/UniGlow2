export default function SchoolInfo() {
  const submit = (e: Event) => {
    e.preventDefault();
    alert('School info saved (MVP)');
  };

  return (
    <section class="glow-card" style={{ padding: '28px', display: 'grid', gap: '16px', 'max-width': '720px' }}>
      <h2 style={{ margin: 0 }}>Enter your school info</h2>
      <form onSubmit={submit as any}>
        <label for="school">School</label>
        <input id="school" placeholder="e.g. NYU" required />

        <label for="email">.edu Email</label>
        <input id="email" type="email" placeholder="you@school.edu" required />

        <label for="grad">Expected Graduation</label>
        <select id="grad">
          <option>2025</option>
          <option>2026</option>
          <option>2027</option>
          <option>2028</option>
        </select>

        <div style={{ display: 'flex', gap: '10px', 'flex-wrap': 'wrap' }}>
          <button class="btn btn-primary" type="submit">Save & Continue</button>
        </div>
      </form>
    </section>
  );
}


