// Alfie's bubbles — original visual language. Sage left edge, no purple, no sparkles.

function AlfieBubbleShell({ children, dark = false, soft = false, accent = LOOP.alfie, padded = true }) {
  const bg = soft
    ? (dark ? LOOP.alfieSoftDk : LOOP.alfieSoft)
    : (dark ? LOOP.surfaceDk : LOOP.surface);
  return (
    <div style={{
      background: bg,
      borderRadius: 18,
      borderLeft: `2.5px solid ${accent}`,
      boxShadow: dark
        ? '0 0 0 0.5px rgba(255,255,255,0.05)'
        : '0 0 0 0.5px rgba(0,0,0,0.05), 0 1px 2px rgba(0,0,0,0.03)',
      overflow: 'hidden',
      maxWidth: '88%',
    }}>{children}</div>
  );
}

function AlfieHeader({ dark = false, label = 'Alfie', subtle }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 7,
      padding: '10px 14px 4px',
    }}>
      <AlfieGlyph size={16} />
      <span style={{ fontFamily: SF, fontSize: 12, fontWeight: 600, color: LOOP.alfie, letterSpacing: 0.1 }}>{label}</span>
      {subtle && (
        <span style={{ fontFamily: SF, fontSize: 11, color: dark ? LOOP.textSecDk : LOOP.textSec, marginLeft: 'auto' }}>{subtle}</span>
      )}
    </div>
  );
}

function AlfieBubble({ children, dark = false, soft = false, header = true, subtle, accent }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'flex-start', padding: '4px 14px 4px 30px' }}>
      <AlfieBubbleShell dark={dark} soft={soft} accent={accent}>
        {header && <AlfieHeader dark={dark} subtle={subtle} />}
        {children}
      </AlfieBubbleShell>
    </div>
  );
}

// Tappable option chip used inside Alfie question bubbles
function ChoiceChip({ label, sub, voters = [], selected = false, dark = false, full = true }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '10px 12px',
      border: `1px solid ${selected ? LOOP.alfie : (dark ? LOOP.dividerDk : LOOP.divider)}`,
      background: selected
        ? (dark ? LOOP.alfieSoftDk : LOOP.alfieSoft)
        : (dark ? LOOP.surfaceDk : '#fff'),
      borderRadius: 12,
      width: full ? '100%' : 'auto',
    }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
        <span style={{ fontFamily: SF, fontSize: 15, fontWeight: 500, color: dark ? LOOP.textPriDk : LOOP.textPri }}>{label}</span>
        {sub && <span style={{ fontFamily: SF, fontSize: 12, color: dark ? LOOP.textSecDk : LOOP.textSec }}>{sub}</span>}
      </div>
      {voters.length > 0 && <StackedAvatars names={voters} size={20} dark={dark} />}
    </div>
  );
}

// Plan summary chip — small pill that lives at top of chat scroll
function PlanChip({ dark = false, label = 'Friday dinner · 4 of you', state = 'Drafting' }) {
  return (
    <div style={{
      display: 'flex', justifyContent: 'center', padding: '8px 14px 2px',
    }}>
      <div style={{
        display: 'inline-flex', alignItems: 'center', gap: 8,
        padding: '6px 12px 6px 8px', borderRadius: 999,
        background: dark ? LOOP.surfaceDk : '#fff',
        border: `0.5px solid ${dark ? LOOP.dividerDk : LOOP.divider}`,
        boxShadow: dark ? 'none' : '0 1px 2px rgba(0,0,0,0.04)',
      }}>
        <AlfieGlyph size={18}/>
        <span style={{ fontFamily: SF, fontSize: 13, fontWeight: 500, color: dark ? LOOP.textPriDk : LOOP.textPri }}>{label}</span>
        <span style={{
          fontFamily: SF, fontSize: 11, fontWeight: 500, color: LOOP.alfie,
          background: dark ? LOOP.alfieSoftDk : LOOP.alfieSoft, padding: '2px 7px', borderRadius: 999,
        }}>{state}</span>
      </div>
    </div>
  );
}

Object.assign(window, { AlfieBubbleShell, AlfieHeader, AlfieBubble, ChoiceChip, PlanChip });
