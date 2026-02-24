export default function HomePage() {
  return (
    <main style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      flexDirection: 'column',
      alignItems: 'center', 
      justifyContent: 'center',
      padding: '2rem',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    }}>
      <h1 style={{ fontSize: '3rem', marginBottom: '1rem', fontWeight: 'bold' }}>
        Welcome to Repair Station
      </h1>
      <p style={{ fontSize: '1.25rem', color: '#666', textAlign: 'center', maxWidth: '600px' }}>
        Your website is now powered by Next.js and includes Vercel Web Analytics 
        to track visitors and page views automatically.
      </p>
      <div style={{ marginTop: '2rem', padding: '1rem', backgroundColor: '#f5f5f5', borderRadius: '8px' }}>
        <p style={{ fontSize: '0.875rem', color: '#333' }}>
          ✅ Next.js App Router configured<br/>
          ✅ TypeScript enabled<br/>
          ✅ Vercel Analytics integrated
        </p>
      </div>
    </main>
  );
}
