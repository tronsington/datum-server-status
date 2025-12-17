export default async function handler(req, res) { 
  try { 
    const { HA_URL, HA_TOKEN, HA_ENTITY_ID } = process.env; 
 
    // Validate environment variables 
    if (!HA_URL || !HA_TOKEN || !HA_ENTITY_ID) { 
      return res.status(500).json({ 
        error: 'Missing required environment variables', 
        alive: false 
      }); 
    } 
 
    // Fetch entity state from Home Assistant 
    const response = await fetch(`${HA_URL}/api/states/${HA_ENTITY_ID}`, { 
      headers: { 
        'Authorization': `Bearer ${HA_TOKEN}`, 
        'Content-Type': 'application/json', 
      }, 
    }); 
 
    if (!response.ok) { 
      throw new Error(`Home Assistant API error: ${response.status}`); 
    } 
 
    const data = await response.json(); 
    const state = data.state; 
 
    // Check if the entity state indicates connection 
    const isAlive = state === 'connected' || state === 'on'; 
 
    return res.status(200).json({ 
      alive: isAlive, 
      state: state, 
      lastUpdated: data.last_updated 
    }); 
 
  } catch (error) { 
    console.error('Error checking server status:', error); 
    return res.status(500).json({ 
      error: error.message, 
      alive: false 
    }); 
  } 
}
