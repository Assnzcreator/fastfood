import { useState } from 'react'
import './index.css'

function Dashboard() {
  return (
    <div className="dashboard-layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-brand">
          <span style={{ fontSize: '1.5rem' }}>🍔</span> Lanchonete IA
        </div>
        <nav className="sidebar-nav">
          <a href="#" className="nav-item active">Início</a>
          <a href="#" className="nav-item">Pedidos <span className="badge">3</span></a>
          <a href="#" className="nav-item">Cardápio</a>
          <a href="#" className="nav-item">Robô do WhatsApp</a>
          <a href="#" className="nav-item">Configurações</a>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="dashboard-main">
        <header className="dashboard-header">
          <h2>Visão Geral do Balcão</h2>
          <div className="user-profile">
            <span style={{ color: 'var(--text-muted)' }}>Admin Lanchonete</span>
            <div className="avatar">AL</div>
          </div>
        </header>

        <div className="kpi-grid">
          <div className="kpi-card">
            <h3>Pedidos Hoje</h3>
            <div className="kpi-value">42</div>
          </div>
          <div className="kpi-card">
            <h3>Atendimentos da IA</h3>
            <div className="kpi-value">56</div>
          </div>
          <div className="kpi-card">
            <h3>Faturamento (Hoje)</h3>
            <div className="kpi-value">R$ 1.250,00</div>
          </div>
        </div>

        <div className="table-container">
          <h3>Últimos Pedidos (Vindos do WhatsApp)</h3>
          <table className="orders-table">
            <thead>
              <tr>
                <th>Comanda</th>
                <th>Cliente / Telefone</th>
                <th>Itens do Pedido</th>
                <th>Total</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ fontWeight: 600 }}>#0492</td>
                <td>João (11) 99999-9999</td>
                <td>2x X-Bacon, 1x Coca-Cola</td>
                <td style={{ color: 'var(--primary)', fontWeight: 600 }}>R$ 81,00</td>
                <td><span className="status-badge status-preparing">Na Cozinha</span></td>
              </tr>
              <tr>
                <td style={{ fontWeight: 600 }}>#0491</td>
                <td>Maria (11) 98888-8888</td>
                <td>1x X-Salada Artesanal</td>
                <td style={{ color: 'var(--primary)', fontWeight: 600 }}>R$ 25,00</td>
                <td><span className="status-badge status-delivery">Saiu p/ Entrega</span></td>
              </tr>
              <tr>
                <td style={{ fontWeight: 600 }}>#0490</td>
                <td>Carlos (11) 97777-7777</td>
                <td>Combo Família Burger</td>
                <td style={{ color: 'var(--primary)', fontWeight: 600 }}>R$ 120,00</td>
                <td><span className="status-badge status-done">Entregue</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </main>
    </div>
  )
}

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  if (isLoggedIn) {
    return <Dashboard />;
  }

  return (
    <div className="login-layout">
      {/* Left Column - Form */}
      <div className="login-form-container">
        <div className="login-form-wrapper">
          
          <div className="brand-logo">
            <svg style={{ width: '32px', height: '32px', color: 'var(--primary)' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
              <circle cx="12" cy="9" r="2"/>
            </svg>
            FastFood AI
          </div>

          <h1 className="login-title">Acesse o seu balcão</h1>
          <p className="login-subtitle">Gerencie o cardápio, motoboys e pedidos da sua lanchonete.</p>

          <form onSubmit={(e) => { e.preventDefault(); setIsLoggedIn(true); }}>
            <div className="form-group">
              <label className="form-label" htmlFor="email">E-mail corporativo</label>
              <input 
                type="email" 
                id="email" 
                className="form-input" 
                placeholder="voce@sualoja.com" 
                required 
              />
            </div>

            <div className="form-group">
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <label className="form-label" htmlFor="password">Senha</label>
              </div>
              <input 
                type="password" 
                id="password" 
                className="form-input" 
                placeholder="••••••••" 
                required 
              />
              <div className="forgot-password">
                <a href="#">Esqueceu a senha?</a>
              </div>
            </div>

            <button type="submit" className="btn-submit">
              Entrar na plataforma
            </button>
          </form>

          <div className="divider">ou continue com</div>

          <button className="btn-social" onClick={() => setIsLoggedIn(true)}>
            <svg viewBox="0 0 24 24">
              <path fill="#ffffff" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#ffffff" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#ffffff" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#ffffff" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Entrar com Google
          </button>

          <div className="signup-prompt">
            Não possui uma loja ainda? 
            <a href="#">Cadastre-se</a>
          </div>

        </div>
      </div>

      {/* Right Column - Showcase */}
      <div className="login-showcase">
        <div className="showcase-gradient"></div>
        
        <div className="showcase-content">
          <div className="showcase-badge">Sistema para Lanchonetes</div>
          <h2 className="showcase-title">A Inteligência Artificial anotando seus pedidos.</h2>
          <p className="showcase-description">
            Automatize o atendimento. O cliente pede pelo WhatsApp e o pedido cai direto na sua cozinha, já com o valor calculado e a taxa de entrega.
          </p>

          <div style={{
            marginTop: '3rem',
            background: 'rgba(255,255,255,0.02)',
            border: '1px solid rgba(255,255,255,0.05)',
            borderRadius: '16px',
            padding: '1.5rem',
            boxShadow: '0 20px 40px -10px rgba(0,0,0,0.5)',
            backdropFilter: 'blur(12px)',
            maxWidth: '400px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '1rem' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#22c55e', boxShadow: '0 0 10px #22c55e' }}></div>
              <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Demonstração do Atendimento</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ alignSelf: 'flex-end', background: '#27272a', padding: '0.875rem 1rem', borderRadius: '12px 12px 2px 12px', fontSize: '0.875rem', maxWidth: '85%' }}>
                Olá! Quero pedir um X-Bacon Artesanal.
              </div>
              <div style={{ alignSelf: 'flex-start', background: 'rgba(62, 207, 142, 0.1)', color: 'var(--primary)', border: '1px solid rgba(62, 207, 142, 0.2)', padding: '0.875rem 1rem', borderRadius: '12px 12px 12px 2px', fontSize: '0.875rem', maxWidth: '85%', lineHeight: '1.5' }}>
                🍔 Adicionado! Total: R$ 32,00.<br/>Deseja alguma bebida?
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}

export default App
