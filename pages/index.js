import { useState, useEffect } from 'react'; 
 
export default function Home() { 
  const [status, setStatus] = useState(null); 
  const [loading, setLoading] = useState(true); 
 
  useEffect(() => { 
    fetchStatus(); 
    // Auto-refresh every 30 seconds 
    const interval = setInterval(fetchStatus, 30000); 
    return () => clearInterval(interval); 
  }, []); 
 
  const fetchStatus = async () => { 
    try { 
      const response = await fetch('/api/status'); 
      const data = await response.json(); 
      setStatus(data); 
    } catch (error) { 
      console.error('Error fetching status:', error); 
      setStatus({ alive: false }); 
    } finally { 
      setLoading(false); 
    } 
  }; 
 
  return ( 
    <div style={styles.container}> 
      <div style={styles.card}> 
        {loading ? ( 
          <p style={styles.loading}>Checking server status...</p> 
        ) : ( 
          <> 
            <h1 style={{ 
              ...styles.message, 
              color: status?.alive ? '#4ade80' : '#f87171' 
            }}> 
              {status?.alive 
                ? 'yes, the DATUM server is alive and well' 
                : 'no, the server is down'} 
            </h1> 
            <div style={styles.details}> 
              <p>Status: {status?.state || 'unknown'}</p> 
              {status?.lastUpdated && ( 
                <p>Last updated: {new Date(status.lastUpdated).toLocaleString()}</p> 
              )} 
            </div> 
          </> 
        )} 
      </div> 
    </div> 
  ); 
} 
 
const styles = { 
  container: { 
    minHeight: '100vh', 
    display: 'flex', 
    alignItems: 'center', 
    justifyContent: 'center', 
    backgroundColor: '#0a0a0a', 
    fontFamily: 'system-ui, -apple-system, sans-serif', 
  }, 
  card: { 
    padding: '3rem', 
    textAlign: 'center', 
    maxWidth: '600px', 
  }, 
  message: { 
    fontSize: '2rem', 
    fontWeight: 'bold', 
    margin: '0 0 1.5rem 0', 
  }, 
  details: { 
    color: '#999', 
    fontSize: '0.9rem', 
  }, 
  loading: { 
    color: '#999', 
    fontSize: '1.2rem', 
  }, 
}; 
