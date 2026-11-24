import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../supabaseClient';

export default function ProfileButton({ showLabel = true }) {
  const navigate = useNavigate();
  const [avatarEmoji, setAvatarEmoji] = useState('🍳');

  useEffect(() => {
    async function fetchAvatar() {
      try {
        const { data: { user }, error: userError } = await supabase.auth.getUser();

        if (userError) throw userError;
        if (!user) return;

        const { data, error } = await supabase
          .from('profiles')
          .select('avatar_emoji')
          .eq('id', user.id)
          .maybeSingle();

        if (error) throw error;

        if (data?.avatar_emoji) {
          setAvatarEmoji(data.avatar_emoji);
        }
      } catch (error) {
        console.error('Error fetching profile avatar:', error);
      }
    }

    fetchAvatar();
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
      <button
        type="button"
        onClick={() => navigate('/profile')}
        aria-label="Go to your profile"
        style={{
          width: '45px',
          height: '45px',
          borderRadius: '50%',
          backgroundColor: 'var(--aubergine-100)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          fontSize: '24px',
          border: '2px solid var(--aubergine-900)',
          cursor: 'pointer',
          padding: 0,
          flexShrink: 0
        }}
      >
        {avatarEmoji}
      </button>

      {showLabel && (
        <span style={{
          fontSize: '12px',
          fontWeight: 'bold',
          color: 'var(--aubergine-900)'
        }}>
          Profile
        </span>
      )}
    </div>
  );
}
