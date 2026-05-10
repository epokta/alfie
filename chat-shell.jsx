// Loop — an ORIGINAL messenger surface (not iMessage). Used as host for Alfie.
// Bubbles are symmetric-rounded (no tails), sent color is dusk teal, app drawer is a row of small chips.

const LOOP = {
  bg:        '#F2F1EE',     // warm canvas
  bgDark:    '#0F1112',
  surface:   '#FFFFFF',
  surfaceDk: '#1A1D1F',
  divider:   'rgba(0,0,0,0.06)',
  dividerDk: 'rgba(255,255,255,0.08)',
  textPri:   '#0E1012',
  textPriDk: '#F2F2F0',
  textSec:   '#6B6F73',
  textSecDk: '#9BA0A6',
  sent:      '#2A4D5E',     // dusk teal — sent bubble bg
  sentText:  '#F4F7F8',
  recv:      '#ECEAE5',     // warm gray — received bubble bg
  recvDk:    '#26292B',
  alfie:     '#6E8B6E',     // sage accent — Alfie's edge / primary action
  alfieSoft: '#EDF1EA',     // sage tint — soft container for Alfie content (light)
  alfieSoftDk:'#1B221C',
  alfieEdge: '#86A085',
  warn:      '#B5733A',     // muted amber — used sparingly (e.g. low-confidence chip)
};

const SF = '-apple-system, "SF Pro Text", "SF Pro", system-ui, sans-serif';
const SFMONO = '"SF Mono", ui-monospace, Menlo, monospace';

// ─── Generic atoms ──────────────────────────────────────────────────────

function Avatar({ name, size = 28, bg, dark = false }) {
  const initials = name.split(' ').map(w => w[0]).join('').slice(0,2).toUpperCase();
  // assign deterministic warm tones by name
  const palette = ['#C77D5A','#5A7BA8','#8B6FA0','#5C8C6C','#B49150','#8E5760','#6E7892'];
  const color = bg || palette[name.charCodeAt(0) % palette.length];
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%', flex: '0 0 auto',
      background: color, color: '#fff',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontFamily: SF, fontSize: size * 0.4, fontWeight: 600, letterSpacing: -0.2,
      boxShadow: dark ? 'inset 0 0 0 0.5px rgba(255,255,255,0.06)' : 'inset 0 0 0 0.5px rgba(0,0,0,0.04)',
    }}>{initials}</div>
  );
}

function StackedAvatars({ names, size = 22, dark = false }) {
  return (
    <div style={{ display: 'flex' }}>
      {names.map((n, i) => (
        <div key={i} style={{ marginLeft: i ? -8 : 0, border: `1.5px solid ${dark ? LOOP.surfaceDk : '#fff'}`, borderRadius: '50%' }}>
          <Avatar name={n} size={size} dark={dark} />
        </div>
      ))}
    </div>
  );
}

// ─── Chat shell ─────────────────────────────────────────────────────────

function ChatHeader({ dark = false, members = ['Maya','Jay','Sam','Riya'], title = 'Friday plans' }) {
  const c = dark ? LOOP : LOOP;
  return (
    <div style={{
      padding: '6px 16px 12px', display: 'flex', flexDirection: 'column',
      alignItems: 'center', gap: 6,
      borderBottom: `0.5px solid ${dark ? LOOP.dividerDk : LOOP.divider}`,
      background: dark ? LOOP.bgDark : LOOP.bg,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: dark ? LOOP.textPriDk : LOOP.textPri }}>
          <svg width="11" height="18" viewBox="0 0 11 18"><path d="M9.5 1L1.5 9l8 8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
          <span style={{ fontFamily: SF, fontSize: 17, color: dark ? LOOP.textSecDk : LOOP.textSec }}>Inbox</span>
        </div>
        <div style={{ display: 'flex', gap: 16, color: dark ? LOOP.textPriDk : LOOP.textPri }}>
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="11" cy="11" r="8.5"/><path d="M7.5 11h7M11 7.5v7" strokeLinecap="round"/></svg>
        </div>
      </div>
      <StackedAvatars names={members} size={30} dark={dark} />
      <div style={{ fontFamily: SF, fontSize: 15, fontWeight: 590, color: dark ? LOOP.textPriDk : LOOP.textPri, marginTop: 2 }}>{title}</div>
      <div style={{ fontFamily: SF, fontSize: 11, color: dark ? LOOP.textSecDk : LOOP.textSec, letterSpacing: 0.2 }}>{members.length} members</div>
    </div>
  );
}

function DateChip({ children, dark = false }) {
  return (
    <div style={{ textAlign: 'center', margin: '14px 0 6px' }}>
      <span style={{
        fontFamily: SF, fontSize: 11, color: dark ? LOOP.textSecDk : LOOP.textSec,
        letterSpacing: 0.4, textTransform: 'uppercase', fontWeight: 500,
      }}>{children}</span>
    </div>
  );
}

function SystemNote({ children, dark = false, onTap }) {
  return (
    <div style={{ textAlign: 'center', margin: '12px 24px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
      <span style={{
        fontFamily: SF, fontSize: 12, color: dark ? LOOP.textSecDk : LOOP.textSec,
        letterSpacing: 0.05, lineHeight: 1.35, textWrap: 'balance',
      }}>{children}</span>
      {onTap && <span style={{ fontFamily: SF, fontSize: 12, color: LOOP.alfie, fontWeight: 500 }}>{onTap}</span>}
    </div>
  );
}

// Sent (current-user) bubble
function SentBubble({ children, time, tail = true }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'flex-end', padding: '1px 14px' }}>
      <div style={{
        background: LOOP.sent, color: LOOP.sentText,
        padding: '8px 13px 9px', borderRadius: 20,
        borderBottomRightRadius: tail ? 6 : 20,
        maxWidth: '74%', fontFamily: SF, fontSize: 16, lineHeight: 1.3,
        letterSpacing: -0.2,
      }}>{children}</div>
    </div>
  );
}

// Received (other person) bubble
function RecvBubble({ children, sender, time, showSender = false, showAvatar = true, dark = false, tail = true }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'flex-start', padding: '1px 14px', gap: 6, alignItems: 'flex-end' }}>
      <div style={{ width: 24, flex: '0 0 auto' }}>
        {showAvatar && <Avatar name={sender} size={24} dark={dark} />}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', maxWidth: '74%' }}>
        {showSender && (
          <div style={{
            fontFamily: SF, fontSize: 11, color: dark ? LOOP.textSecDk : LOOP.textSec,
            marginLeft: 12, marginBottom: 2, fontWeight: 500,
          }}>{sender}</div>
        )}
        <div style={{
          background: dark ? LOOP.recvDk : LOOP.recv,
          color: dark ? LOOP.textPriDk : LOOP.textPri,
          padding: '8px 13px 9px', borderRadius: 20,
          borderBottomLeftRadius: tail ? 6 : 20,
          fontFamily: SF, fontSize: 16, lineHeight: 1.3, letterSpacing: -0.2,
        }}>{children}</div>
      </div>
    </div>
  );
}

// ─── App drawer (Loop has small app chips below the message field) ─────

function AppDrawer({ dark = false, highlight = null }) {
  const apps = [
    { id: 'photos',   icon: <DrawerIcon kind="photos" /> },
    { id: 'alfie',    icon: <DrawerIcon kind="alfie" />, label: 'Alfie' },
    { id: 'cash',     icon: <DrawerIcon kind="cash" /> },
    { id: 'sticker',  icon: <DrawerIcon kind="sticker" /> },
    { id: 'poll',     icon: <DrawerIcon kind="poll" /> },
    { id: 'calendar', icon: <DrawerIcon kind="cal" /> },
    { id: 'music',    icon: <DrawerIcon kind="music" /> },
  ];
  return (
    <div style={{
      display: 'flex', gap: 10, padding: '10px 14px 8px',
      borderTop: `0.5px solid ${dark ? LOOP.dividerDk : LOOP.divider}`,
      background: dark ? LOOP.bgDark : LOOP.bg,
      overflow: 'hidden',
    }}>
      {apps.map(a => (
        <div key={a.id} style={{
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3,
          flex: '0 0 auto',
        }}>
          <div style={{
            width: 44, height: 44, borderRadius: 11,
            background: a.id === highlight ? LOOP.alfieSoft : (dark ? LOOP.surfaceDk : '#fff'),
            border: a.id === highlight ? `1px solid ${LOOP.alfie}` : `0.5px solid ${dark ? LOOP.dividerDk : LOOP.divider}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>{a.icon}</div>
          {a.label && (
            <div style={{ fontFamily: SF, fontSize: 10, color: dark ? LOOP.textSecDk : LOOP.textSec, fontWeight: 500 }}>{a.label}</div>
          )}
        </div>
      ))}
    </div>
  );
}

function DrawerIcon({ kind }) {
  const s = 22;
  if (kind === 'alfie') return <AlfieGlyph size={26} />;
  if (kind === 'photos') return <svg width={s} height={s} viewBox="0 0 22 22" fill="none" stroke="#5A7BA8" strokeWidth="1.6"><rect x="2.5" y="3.5" width="17" height="13" rx="2"/><circle cx="7.5" cy="8.5" r="1.5" fill="#5A7BA8"/><path d="M3 15l5-5 4 4 3-3 4 4"/></svg>;
  if (kind === 'cash')   return <svg width={s} height={s} viewBox="0 0 22 22" fill="none" stroke="#5C8C6C" strokeWidth="1.6"><rect x="2.5" y="5" width="17" height="12" rx="2"/><circle cx="11" cy="11" r="3"/></svg>;
  if (kind === 'sticker')return <svg width={s} height={s} viewBox="0 0 22 22" fill="none" stroke="#B49150" strokeWidth="1.6"><circle cx="11" cy="11" r="8.5"/><circle cx="8" cy="9" r="0.8" fill="#B49150"/><circle cx="14" cy="9" r="0.8" fill="#B49150"/><path d="M7.5 13c1 1.5 2.2 2 3.5 2s2.5-.5 3.5-2"/></svg>;
  if (kind === 'poll')   return <svg width={s} height={s} viewBox="0 0 22 22" fill="none" stroke="#8B6FA0" strokeWidth="1.6"><path d="M5 16V9M11 16V5M17 16v-4" strokeLinecap="round"/></svg>;
  if (kind === 'cal')    return <svg width={s} height={s} viewBox="0 0 22 22" fill="none" stroke="#C77D5A" strokeWidth="1.6"><rect x="3" y="4.5" width="16" height="14" rx="2"/><path d="M3 9h16M7 3v3M15 3v3"/></svg>;
  if (kind === 'music')  return <svg width={s} height={s} viewBox="0 0 22 22" fill="none" stroke="#6B6F73" strokeWidth="1.6"><circle cx="7" cy="16" r="2"/><path d="M9 16V5l9-2v11"/><circle cx="16" cy="14" r="2"/></svg>;
  return null;
}

function AlfieGlyph({ size = 22, color = LOOP.alfie }) {
  // an original mark — a small leaf-knot, suggesting "agent / facilitator"
  return (
    <svg width={size} height={size} viewBox="0 0 26 26" fill="none">
      <rect x="1" y="1" width="24" height="24" rx="7" fill={color}/>
      <path d="M8 16c0-4 2-7 5-7s5 3 5 7" stroke="#fff" strokeWidth="1.7" strokeLinecap="round"/>
      <circle cx="10" cy="11" r="1.2" fill="#fff"/>
      <circle cx="16" cy="11" r="1.2" fill="#fff"/>
      <path d="M11.5 18h3" stroke="#fff" strokeWidth="1.7" strokeLinecap="round"/>
    </svg>
  );
}

// ─── Compose / message field ───────────────────────────────────────────

function ComposeField({ value = '', placeholder = 'Message', dark = false, focused = false, mention = null }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'flex-end', gap: 8, padding: '6px 12px 10px',
      background: dark ? LOOP.bgDark : LOOP.bg,
    }}>
      <div style={{
        width: 32, height: 32, borderRadius: '50%',
        border: `1px solid ${dark ? LOOP.dividerDk : LOOP.divider}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: dark ? LOOP.textSecDk : LOOP.textSec,
      }}>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M8 3v10M3 8h10" strokeLinecap="round"/></svg>
      </div>
      <div style={{
        flex: 1, minHeight: 32, borderRadius: 18,
        background: dark ? LOOP.surfaceDk : LOOP.surface,
        border: `0.5px solid ${dark ? LOOP.dividerDk : LOOP.divider}`,
        padding: '6px 12px', display: 'flex', alignItems: 'center',
        fontFamily: SF, fontSize: 16, letterSpacing: -0.2,
        color: dark ? LOOP.textPriDk : LOOP.textPri,
      }}>
        {mention && (
          <span style={{
            background: LOOP.alfieSoft, color: LOOP.alfie, fontWeight: 600,
            padding: '1px 6px', borderRadius: 6, marginRight: 4,
          }}>{mention}</span>
        )}
        {value || (
          <span style={{ color: dark ? LOOP.textSecDk : LOOP.textSec }}>{placeholder}</span>
        )}
        {focused && <span style={{
          display: 'inline-block', width: 1.5, height: 18, background: LOOP.alfie, marginLeft: 1,
          animation: 'caret 1s steps(2) infinite',
        }}/>}
      </div>
      <div style={{
        width: 32, height: 32, borderRadius: '50%',
        background: value || mention ? LOOP.sent : (dark ? LOOP.surfaceDk : LOOP.surface),
        border: `0.5px solid ${dark ? LOOP.dividerDk : LOOP.divider}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: value || mention ? '#fff' : (dark ? LOOP.textSecDk : LOOP.textSec),
      }}>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2"><path d="M8 13V3m0 0L4 7m4-4l4 4" strokeLinecap="round" strokeLinejoin="round"/></svg>
      </div>
    </div>
  );
}

// ─── Phone wrapper for design canvas (no IOSDevice — just a clean rounded screen) ──
// We use a simplified phone screen frame so each artboard reads cleanly in the canvas.

function PhoneScreen({ children, dark = false, w = 390, h = 844 }) {
  return (
    <div style={{
      width: w, height: h, borderRadius: 44, overflow: 'hidden',
      background: dark ? LOOP.bgDark : LOOP.bg,
      position: 'relative', boxShadow: dark
        ? '0 1px 0 rgba(255,255,255,0.04) inset, 0 30px 60px -20px rgba(0,0,0,0.5)'
        : '0 1px 0 rgba(255,255,255,1) inset, 0 30px 60px -20px rgba(0,0,0,0.18)',
      border: `1px solid ${dark ? '#000' : 'rgba(0,0,0,0.08)'}`,
      fontFamily: SF, color: dark ? LOOP.textPriDk : LOOP.textPri,
    }}>
      {/* status bar */}
      <div style={{
        height: 54, padding: '18px 28px 0', display: 'flex',
        justifyContent: 'space-between', alignItems: 'flex-end',
        position: 'relative', zIndex: 5,
      }}>
        <span style={{ fontSize: 16, fontWeight: 600, color: dark ? LOOP.textPriDk : LOOP.textPri }}>9:41</span>
        <span style={{ fontSize: 14, color: dark ? LOOP.textPriDk : LOOP.textPri, opacity: 0.85, fontVariantNumeric: 'tabular-nums' }}>● ● ● ▸</span>
      </div>
      {/* notch */}
      <div style={{
        position: 'absolute', top: 11, left: '50%', transform: 'translateX(-50%)',
        width: 110, height: 32, borderRadius: 20, background: '#000', zIndex: 6,
      }}/>
      {children}
      {/* home indicator */}
      <div style={{
        position: 'absolute', bottom: 8, left: 0, right: 0,
        display: 'flex', justifyContent: 'center',
      }}>
        <div style={{ width: 132, height: 5, borderRadius: 100, background: dark ? 'rgba(255,255,255,0.6)' : 'rgba(0,0,0,0.3)' }}/>
      </div>
    </div>
  );
}

Object.assign(window, {
  LOOP, SF, SFMONO,
  Avatar, StackedAvatars,
  ChatHeader, DateChip, SystemNote, SentBubble, RecvBubble,
  AppDrawer, AlfieGlyph, ComposeField, PhoneScreen,
});
