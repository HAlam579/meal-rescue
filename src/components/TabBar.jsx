import { useNavigate, useLocation } from 'react-router-dom';

export default function TabBar() {
  const navigate = useNavigate();
  const location = useLocation();

  const tabs = [
    { name: 'Home', path: '/', icon: '🏠' },
    { name: 'Recipes', path: '/recipes', icon: '🍳' },
    { name: 'Fridge', path: '/fridge', icon: '🥦' },
    { name: 'Saved', path: '/saved', icon: '❤️' },
    { name: 'Profile', path: '/profile', icon: '👤' },
  ];

  return (
    <div style={{
      position: 'fixed',
      bottom: '20px',
      left: '50%',
      transform: 'translateX(-50%)',
      backgroundColor: 'var(--oat-50)',
      display: 'flex',
      justifyContent: 'space-around',
      padding: '10px',
      borderRadius: '30px',
      boxShadow: '0 8px 24px rgba(58, 29, 74, 0.15)',
      width: '90%',
      maxWidth: '400px',
      zIndex: 1000
    }}>
      {tabs.map(tab => {
        const isActive = location.pathname === tab.path;
        return (
          <button
            key={tab.name}
            onClick={() => navigate(tab.path)}
            style={{
              background: isActive ? 'var(--terracotta-100)' : 'transparent',
              border: 'none',
              padding: '8px 12px',
              borderRadius: '20px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '4px',
              color: isActive ? 'var(--terracotta-700)' : 'var(--aubergine-700)',
              fontWeight: isActive ? 'bold' : 'normal',
              cursor: 'pointer',
              fontSize: '10px',
              fontFamily: 'var(--font-body)'
            }}
          >
            <span style={{ fontSize: '20px' }}>{tab.icon}</span>
            {tab.name}
          </button>
        );
      })}
    </div>
  );
}