import React, { useState } from 'react'

type GeneratePayload = {
  uiFieldName: string
  policyType: string
  naturalLanguageQuery: string
}

export function App() {
  const [uiFieldName, setUiFieldName] = useState<string>('Identity provider name')
  const [policyType, setPolicyType] = useState<string>('48,52')
  const [naturalLanguageQuery, setNaturalLanguageQuery] = useState<string>(
    "get me a list of all sets which are using provided policy and setting provided json path parameter to 'false'"
  )
  const [error, setError] = useState<string>('')
  const [loading, setLoading] = useState<boolean>(false)
  const [response, setResponse] = useState<string>('')
  const [elapsedMs, setElapsedMs] = useState<number>(0)

  // Track elapsed time while loading
  React.useEffect(() => {
    let timer: number | undefined
    let start = 0
    if (loading) {
      start = Date.now()
      timer = window.setInterval(() => {
        setElapsedMs(Date.now() - start)
      }, 100)
    } else {
      setElapsedMs(0)
    }
    return () => {
      if (timer) window.clearInterval(timer)
    }
  }, [loading])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setResponse('')
    const payload: GeneratePayload = { uiFieldName, policyType, naturalLanguageQuery }
    setLoading(true)
    try {
      const res = await fetch('/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const contentType = res.headers.get('content-type') || ''
      if (!res.ok) {
        const text = await res.text()
        throw new Error(`Erreur ${res.status}: ${text}`)
      }
      if (contentType.includes('application/json')) {
        const data = await res.json()
        setResponse(JSON.stringify(data, null, 2))
      } else {
        const text = await res.text()
        setResponse(text)
      }
    } catch (err: any) {
      setError(err?.message || 'Une erreur est survenue')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ fontFamily: 'system-ui, sans-serif', padding: 24, maxWidth: 900 }}>
      <h1 style={{ textTransform: 'uppercase', textAlign: 'center', fontSize: 40, letterSpacing: 1 }}>
        EPM Query Generator
      </h1>
      <p>Fill in the fields</p>

      <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 12 }}>
        <label htmlFor="uiFieldName">Screen field name</label>
        <input
          id="uiFieldName"
          type="text"
          value={uiFieldName}
          onChange={(e) => setUiFieldName(e.target.value)}
          style={{ width: '100%', padding: 8, borderRadius: 6, border: '1px solid #1f2937' }}
        />

        <label htmlFor="policyType">Policy Type</label>
        <input
          id="policyType"
          type="text"
          value={policyType}
          onChange={(e) => setPolicyType(e.target.value)}
          style={{ width: '100%', padding: 8, borderRadius: 6, border: '1px solid #1f2937' }}
        />

        <label htmlFor="nlq">Natural Language Query</label>
        <textarea
          id="nlq"
          value={naturalLanguageQuery}
          onChange={(e) => setNaturalLanguageQuery(e.target.value)}
          rows={6}
          style={{ width: '100%', fontFamily: 'monospace', fontSize: 14, padding: 10, borderRadius: 6 }}
        />

        <div style={{ display: 'flex', gap: 8 }}>
          <button type="submit" disabled={loading}>
            {loading ? 'Sending…' : 'Send request'}
          </button>
          <button
            type="button"
            onClick={() => {
              setResponse('')
              setError('')
            }}
          >
            Clear
          </button>
        </div>
      </form>

      {loading && (
        <div style={{ marginTop: 12, padding: 10, background: '#1f2937', color: '#e2e8f0', borderRadius: 6 }}>
          Loading... · {Math.floor(elapsedMs / 1000)}s {String(Math.floor((elapsedMs % 1000) / 100))}00ms
        </div>
      )}

      {error && (
        <div style={{ marginTop: 12, padding: 10, background: '#7f1d1d', color: '#fecaca', borderRadius: 6 }}>
          {error}
        </div>
      )}

      <h2 style={{ marginTop: 24 }}>Answer</h2>
      <pre
        style={{
          background: '#0b1220',
          padding: 12,
          borderRadius: 6,
          overflowX: 'auto',
          minHeight: 120,
        }}
      >
        {response || '—'}
      </pre>
    </div>
  )
}
