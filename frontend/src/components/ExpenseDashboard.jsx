export function ExpenseDashboard({ totalSpent, dailyLimit, remaining, percentageUsed }) {
  return (
    <div style={{ background: 'white', padding: '20px', marginBottom: '20px', border: '1px solid #ddd', borderRadius: '4px' }}>
      <h2 style={{ marginBottom: '15px', fontSize: '20px' }}>Budget Summary</h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '15px', marginBottom: '15px' }}>
        <div style={{ padding: '15px', background: '#f9f9f9', borderRadius: '4px' }}>
          <div style={{ fontSize: '14px', color: '#666', marginBottom: '5px' }}>Spent</div>
          <div style={{ fontSize: '24px', fontWeight: 'bold' }}>Rs {Math.round(totalSpent)}</div>
        </div>
        <div style={{ padding: '15px', background: '#f9f9f9', borderRadius: '4px' }}>
          <div style={{ fontSize: '14px', color: '#666', marginBottom: '5px' }}>Limit</div>
          <div style={{ fontSize: '24px', fontWeight: 'bold' }}>Rs {Math.round(dailyLimit)}</div>
        </div>
        <div style={{ padding: '15px', background: '#f9f9f9', borderRadius: '4px' }}>
          <div style={{ fontSize: '14px', color: '#666', marginBottom: '5px' }}>Remaining</div>
          <div style={{ fontSize: '24px', fontWeight: 'bold', color: remaining < 0 ? '#d32f2f' : '#333' }}>
            Rs {Math.round(Math.max(remaining, 0))}
          </div>
        </div>
      </div>

      <div>
        <div style={{ marginBottom: '8px', fontSize: '14px' }}>
          Budget Usage: {Math.min(percentageUsed, 100).toFixed(1)}%
        </div>
        <div style={{ width: '100%', height: '20px', background: '#e0e0e0', borderRadius: '4px', overflow: 'hidden' }}>
          <div style={{ 
            width: `${Math.min(percentageUsed, 100)}%`, 
            height: '100%', 
            background: percentageUsed >= 100 ? '#d32f2f' : percentageUsed >= 80 ? '#ff9800' : '#4caf50'
          }} />
        </div>
      </div>

      {remaining < 0 && (
        <div style={{ marginTop: '15px', padding: '10px', background: '#ffebee', border: '1px solid #ffcdd2', borderRadius: '4px' }}>
          Over budget by Rs {Math.abs(remaining).toFixed(2)}
        </div>
      )}
    </div>
  )
}
