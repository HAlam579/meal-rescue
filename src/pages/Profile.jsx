import { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';
import TabBar from '../components/TabBar';
import AccessibilityModal from '../components/AccessibilityModal';

const EMOJIS = ['🍳', '🥗', '🍝', '🍱', '🥑', '🍎', '🍕', '🥘', '🧑‍🍳', '👩‍🍳'];

const DIETARY_TAGS = ['halal', 'vegetarian', 'vegan', 'gluten-free', 'high-protein'];

export default function Profile() {
  const [user, setUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  const [displayName, setDisplayName] = useState('');
  const [avatarEmoji, setAvatarEmoji] = useState('🍳');
  const [dietaryPreferences, setDietaryPreferences] = useState([]);

  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [showAccessibility, setShowAccessibility] = useState(false);

  useEffect(() => {
    async function loadProfile() {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);

      if (!user) return;

      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .maybeSingle();

      if (error) {
        console.error('Error loading profile:', error);
        return;
      }

      if (data) {
        setDisplayName(data.display_name || '');
        setAvatarEmoji(data.avatar_emoji || '🍳');
        setDietaryPreferences(data.dietary_preferences || []);
      } else {
        const { error: insertError } = await supabase
          .from('profiles')
          .insert({ id: user.id });

        if (insertError) {
          console.error('Error creating profile:', insertError);
        }
      }
    }

    loadProfile();
  }, []);

  const toggleDiet = (tag) => {
    setDietaryPreferences(prev =>
      prev.includes(tag)
        ? prev.filter(t => t !== tag)
        : [...prev, tag]
    );
  };

  const handleCancel = async () => {
    setMessage('');

    try {
      const { data: { user } } = await supabase.auth.getUser();

      if (!user) return;

      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .maybeSingle();

      if (error) throw error;


      setDisplayName(data?.display_name || '');
      setAvatarEmoji(data?.avatar_emoji || '🍳');
      setDietaryPreferences(data?.dietary_preferences || []);


      setIsEditing(false);
    } catch (err) {
      console.error('Error resetting profile:', err);
      setMessage('Unable to discard changes. Please try again.');
    }
  };

  const handleSave = async () => {
    setSaving(true);
    setMessage('');

    const { error } = await supabase
      .from('profiles')
      .upsert({
        id: user.id,
        display_name: displayName,
        avatar_emoji: avatarEmoji,
        dietary_preferences: dietaryPreferences,
        updated_at: new Date().toISOString()
      });

    if (error) {
      setMessage('Error saving: ' + error.message);
    } else {
      setMessage('Profile saved successfully!');
      setIsEditing(false);
      setTimeout(() => setMessage(''), 3000);
    }
    setSaving(false);
  };

  if (!user) return <p>Loading...</p>;

  return (
    <div style={{ padding: '20px', paddingBottom: '100px', maxWidth: '800px', margin: '0 auto', width: '100%' }}>

      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '32px' }}>Your Profile</h1>
        {!isEditing && (
          <button
            onClick={() => setIsEditing(true)}
            style={{ background: 'none', border: 'none', fontSize: '20px', cursor: 'pointer' }}
          >
            ✏️
          </button>
        )}
      </div>

      {message && <p style={{ color: 'var(--olive-600)', fontWeight: 'bold', marginBottom: '10px' }}>{message}</p>}

      {/* Read-only View */}
      {!isEditing ? (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
          <div style={{
            width: '100px', height: '100px', borderRadius: '50%',
            backgroundColor: 'var(--aubergine-100)', display: 'flex',
            justifyContent: 'center', alignItems: 'center', fontSize: '50px',
            border: '3px solid var(--aubergine-900)'
          }}>
            {avatarEmoji}
          </div>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '28px', margin: 0 }}>
            {displayName || 'Set your name'}
          </h2>
          <p style={{ color: 'var(--aubergine-700)' }}>{user.email}</p>

          <div className="card" style={{ width: '100%', marginTop: '20px' }}>
            <p style={{ fontWeight: 'bold', marginBottom: '10px' }}>Food Preferences</p>
            {dietaryPreferences.length > 0 ? (
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {dietaryPreferences.map(tag => (
                  <span key={tag} className="tag-fresh" style={{ textTransform: 'capitalize' }}>{tag}</span>
                ))}
              </div>
            ) : (

              <p style={{ fontSize: '14px', color: 'var(--aubergine-700)' }}>No preferences set. Click the pencil to add some!</p>
            )}
          </div>

          <button
            type="button"
            className="btn-secondary"
            onClick={() => setShowAccessibility(true)}
            style={{ width: '100%', marginTop: '20px' }}
          >
            ⚙️ Accessibility & Reading Preferences
          </button>
        </div>
      ) : (

        /* Edit Mode */
        <div>
          <div className="card" style={{ marginBottom: '20px' }}>
            <p style={{ fontWeight: 'bold', marginBottom: '10px' }}>Display Name</p>
            <input
              type="text"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder="e.g. Sarah"
              style={{
                width: '100%', padding: '15px', borderRadius: '15px',
                border: '1px solid var(--oat-300)', backgroundColor: 'var(--oat-50)',
                fontSize: '16px', outline: 'none'
              }}
            />
          </div>

          <div className="card" style={{ marginBottom: '20px' }}>
            <p style={{ fontWeight: 'bold', marginBottom: '10px' }}>Avatar</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              {EMOJIS.map(emoji => (
                <button
                  key={emoji}
                  type='button'
                  onClick={() => setAvatarEmoji(emoji)}
                  aria-pressed={avatarEmoji === emoji}
                  style={{
                    fontSize: '28px',
                    padding: '10px',
                    borderRadius: '15px',
                    backgroundColor: avatarEmoji === emoji ? 'var(--aubergine-100)' : 'var(--oat-50)',
                    border: avatarEmoji === emoji ? '2px solid var(--aubergine-900)' : '2px solid transparent',
                    cursor: 'pointer'
                  }}
                >
                  {emoji}
                </button>
              ))}
            </div>
          </div>

          {/* Dietary Preferences */}
          <div className="card" style={{ marginBottom: '20px' }}>
            <p style={{ fontWeight: 'bold', marginBottom: '10px' }}>Dietary Preferences</p>
            <p style={{ fontSize: '12px', color: 'var(--aubergine-700)', marginBottom: '10px' }}>
              We'll filter the recipes you see to match these.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {DIETARY_TAGS.map(tag => (
                <button
                  key={tag}
                  type='button'
                  onClick={() => toggleDiet(tag)}
                  style={{
                    padding: '8px 16px', borderRadius: '20px', fontSize: '13px', cursor: 'pointer',
                    border: '1px solid var(--aubergine-900)',
                    backgroundColor: dietaryPreferences.includes(tag) ? 'var(--aubergine-900)' : 'transparent',
                    color: dietaryPreferences.includes(tag) ? 'white' : 'var(--aubergine-900)',
                    textTransform: 'capitalize', fontWeight: 'bold'
                  }}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          <button onClick={handleSave} className="btn-primary" disabled={saving}
            style={{ width: '100%', marginBottom: '10px' }}>
            {saving ? 'Saving...' : 'Save Profile'}
          </button>

          <button onClick={handleCancel} className="btn-secondary"
            style={{ width: '100%', marginBottom: '20px' }}>
            Cancel
          </button>
        </div>
      )}

      <div style={{ marginTop: 'auto', paddingTop: '40px' }}>
        <button onClick={() => supabase.auth.signOut()} className="btn-secondary"
          style={{ width: '100%' }}>
          Sign Out
        </button>
      </div>

      <AccessibilityModal
        isOpen={showAccessibility}
        onClose={() => setShowAccessibility(false)}
      />

      <TabBar />
    </div>
  );
}