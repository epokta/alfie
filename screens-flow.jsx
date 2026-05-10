// Screens 1, 2, 5, 6, 7, 8, 9, 10 — the live conversational bubbles inside Loop chat.

function ChatBody({ children, dark = false, scrollFromBottom = true }) {
  return (
    <div style={{
      flex: 1, overflow: 'hidden',
      display: 'flex', flexDirection: 'column',
      gap: 4, padding: '8px 0 12px',
      background: dark ? LOOP.bgDark : LOOP.bg,
      justifyContent: scrollFromBottom ? 'flex-end' : 'flex-start',
    }}>{children}</div>
  );
}

function ChatLayout({ children, dark = false, drawer = true, compose = true, mention = null, focused = false, value = '', highlight = null, planChip = null }) {
  return (
    <PhoneScreen dark={dark}>
      <div style={{ height: 'calc(100% - 54px - 34px)', display: 'flex', flexDirection: 'column' }}>
        <ChatHeader dark={dark} />
        {planChip}
        {children}
        {compose && <ComposeField dark={dark} mention={mention} focused={focused} value={value} />}
      </div>
    </PhoneScreen>
  );
}

// ─── Screen 1 — dormant chat (Wed afternoon, no Alfie) ───────────────────
function Screen1Dormant() {
  return (
    <ChatLayout>
      <ChatBody>
        <DateChip>Wednesday · 2:48 PM</DateChip>
        <RecvBubble sender="Maya" showSender showAvatar>anyone free friday?</RecvBubble>
        <RecvBubble sender="Jay" showSender showAvatar>i'm down, what's the move</RecvBubble>
        <RecvBubble sender="Maya" showAvatar={false}>maybe early dinner somewhere?</RecvBubble>
        <RecvBubble sender="Sam" showSender showAvatar>yes please. early, i have stuff after</RecvBubble>
        <RecvBubble sender="Jay" showSender showAvatar>thai? burmese?</RecvBubble>
        <RecvBubble sender="Riya" showSender showAvatar>down for either</RecvBubble>
      </ChatBody>
    </ChatLayout>
  );
}

// ─── Screen 2 — the summon moment ────────────────────────────────────────
function Screen2Summon() {
  return (
    <ChatLayout
      mention="@Alfie"
      value=" help us figure this out"
      focused
      highlight="alfie"
    >
      <ChatBody>
        <RecvBubble sender="Jay" showAvatar>thai? burmese?</RecvBubble>
        <RecvBubble sender="Riya" showSender showAvatar>down for either</RecvBubble>
        <AlfieBubble subtle="just now">
          <div style={{ padding: '0 14px 12px' }}>
            <p style={{
              fontFamily: SF, fontSize: 15, color: LOOP.textPri, lineHeight: 1.4,
              margin: '0 0 10px',
            }}>
              First time I've been called in here. I help groups go from "let's do something" to a booked plan, by asking small specific questions.
            </p>
            <button style={{
              all: 'unset', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              padding: '10px 12px', borderRadius: 10,
              background: LOOP.alfie, color: '#fff',
              fontFamily: SF, fontSize: 14, fontWeight: 600, width: '100%',
              boxSizing: 'border-box',
            }}>
              Set how Alfie works in this chat
              <span style={{ fontSize: 16 }}>→</span>
            </button>
            <div style={{ fontFamily: SF, fontSize: 11, color: LOOP.textSec, marginTop: 8, lineHeight: 1.35 }}>
              Anyone in the group can change settings later. Defaults: only speaks when called, can read the last few hours.
            </div>
          </div>
        </AlfieBubble>
      </ChatBody>
    </ChatLayout>
  );
}

// ─── Screen 5 — inference card, high confidence ─────────────────────────
function Screen5Inference() {
  const [dragX, setDragX] = React.useState(0);
  const [saved, setSaved] = React.useState(false);
  const startX = React.useRef(null);
  const THRESHOLD = 96;

  const onDown = (e) => {
    if (saved) return;
    startX.current = (e.touches ? e.touches[0].clientX : e.clientX);
  };
  const onMove = (e) => {
    if (startX.current == null) return;
    const x = (e.touches ? e.touches[0].clientX : e.clientX);
    const dx = Math.min(0, x - startX.current); // only allow left drag
    setDragX(Math.max(dx, -140));
  };
  const onUp = () => {
    if (startX.current == null) return;
    if (dragX <= -THRESHOLD) { setSaved(true); setDragX(-140); }
    else { setDragX(0); }
    startX.current = null;
  };
  const reset = () => { setSaved(false); setDragX(0); };

  return (
    <ChatLayout planChip={<PlanChip label="Friday dinner · 4 of you" state="Drafting" />}>
      <ChatBody>
        <RecvBubble sender="Maya" showSender showAvatar>@Alfie help us figure this out</RecvBubble>

        {/* Swipe wrapper — reveals "Save for later" behind the bubble on left-drag */}
        <div style={{ position: 'relative' }}>
          {/* reveal layer */}
          <div style={{
            position: 'absolute', inset: '4px 14px 4px 30px',
            display: 'flex', alignItems: 'center', justifyContent: 'flex-end',
            paddingRight: 18, pointerEvents: saved ? 'auto' : 'none',
          }}>
            <div style={{
              display: 'flex', alignItems: 'center', gap: 8,
              fontFamily: SF, fontSize: 12, fontWeight: 600,
              color: LOOP.alfie,
              background: LOOP.alfieSoft,
              padding: '8px 12px', borderRadius: 999,
              opacity: Math.min(1, Math.abs(dragX) / THRESHOLD),
            }}>
              <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                <path d="M3 2.5h7v9l-3.5-2.4L3 11.5z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"/>
              </svg>
              {saved ? 'Saved for later' : 'Save for later'}
            </div>
          </div>

          {/* draggable bubble */}
          <div
            onMouseDown={onDown} onMouseMove={onMove} onMouseUp={onUp} onMouseLeave={onUp}
            onTouchStart={onDown} onTouchMove={onMove} onTouchEnd={onUp}
            style={{
              transform: `translateX(${dragX}px)`,
              transition: startX.current == null ? 'transform 240ms cubic-bezier(.2,.8,.2,1)' : 'none',
              cursor: saved ? 'pointer' : 'grab',
              userSelect: 'none',
              opacity: saved ? 0.55 : 1,
            }}
            onClick={saved ? reset : undefined}
          >
            <AlfieBubble subtle={saved ? 'saved · tap to restore' : 'reading the last hour'}>
              <div style={{ padding: '8px 16px 16px', display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div style={{ fontFamily: SF, fontSize: 11, color: LOOP.textSec, letterSpacing: 0.2, textTransform: 'uppercase', fontWeight: 500 }}>
                  Looks like
                </div>
                <div style={{
                  display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '8px 16px',
                  padding: 16, background: LOOP.alfieSoft, borderRadius: 12,
                  fontFamily: SF, fontSize: 14, color: LOOP.textPri,
                }}>
                  <span style={{ color: LOOP.textSec }}>What</span><span style={{ fontWeight: 500 }}>Early dinner</span>
                  <span style={{ color: LOOP.textSec }}>When</span><span style={{ fontWeight: 500, fontFamily: SFMONO }}>Fri · before 7pm</span>
                  <span style={{ color: LOOP.textSec }}>Who</span><span style={{ fontWeight: 500 }}>The four of you</span>
                  <span style={{ color: LOOP.textSec }}>Cuisine</span><span style={{ fontWeight: 500 }}>Thai or Burmese</span>
                </div>
                <div style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16,
                }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    <div style={{ fontFamily: SF, fontSize: 14, color: LOOP.textPri }}>
                      Want me to nail down the rest?
                    </div>
                    <div style={{
                      fontFamily: SF, fontSize: 11, color: LOOP.textSec,
                      display: 'inline-flex', alignItems: 'center', gap: 8,
                    }}>
                      <svg width="11" height="11" viewBox="0 0 11 11" fill="none" style={{ flexShrink: 0 }}>
                        <path d="M7.5 2.5l-3 3 3 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      or swipe left to save for later
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
                    <IconAction kind="cross" label="That's not it"/>
                    <IconAction kind="check" label="Yes, narrow it down"/>
                  </div>
                </div>
              </div>
            </AlfieBubble>
          </div>
        </div>
      </ChatBody>
    </ChatLayout>
  );
}

function IconAction({ kind, label }) {
  const isCheck = kind === 'check';
  return (
    <button title={label} aria-label={label} style={{
      all: 'unset', boxSizing: 'border-box',
      width: 32, height: 32, borderRadius: 999,
      display: 'grid', placeItems: 'center',
      background: isCheck ? LOOP.alfie : '#fff',
      color: isCheck ? '#fff' : LOOP.textSec,
      border: isCheck ? 'none' : `1px solid ${LOOP.divider}`,
      cursor: 'pointer',
    }}>
      {isCheck ? (
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M3 7.5l2.8 2.8L11 4.8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ) : (
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
          <path d="M2.5 2.5l7 7M9.5 2.5l-7 7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
        </svg>
      )}
    </button>
  );
}

function ChipButton({ children, primary = false, flex = false, dark = false }) {
  return (
    <button style={{
      all: 'unset', boxSizing: 'border-box',
      padding: '9px 12px', borderRadius: 10,
      background: primary ? LOOP.alfie : (dark ? LOOP.surfaceDk : '#fff'),
      color: primary ? '#fff' : (dark ? LOOP.textPriDk : LOOP.textPri),
      border: primary ? 'none' : `1px solid ${dark ? LOOP.dividerDk : LOOP.divider}`,
      fontFamily: SF, fontSize: 14, fontWeight: 500, textAlign: 'center',
      flex: flex ? 1 : undefined,
    }}>{children}</button>
  );
}

// ─── Screen 6 — low-confidence / fallback inference ─────────────────────
function Screen6Fallback() {
  return (
    <ChatLayout planChip={<PlanChip label="No plan yet" state="Listening" />}>
      <ChatBody>
        <RecvBubble sender="Sam" showSender showAvatar>oh @Alfie any thoughts</RecvBubble>
        <AlfieBubble subtle="low confidence">
          <div style={{ padding: '0 14px 12px' }}>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 6,
              fontFamily: SF, fontSize: 11, color: LOOP.warn, fontWeight: 500,
              background: '#FBF1E5', padding: '3px 8px', borderRadius: 999, marginBottom: 8,
            }}>
              <svg width="10" height="10" viewBox="0 0 10 10"><circle cx="5" cy="5" r="4" fill="none" stroke={LOOP.warn} strokeWidth="1.4"/><circle cx="5" cy="5" r="1" fill={LOOP.warn}/></svg>
              Not sure what you're planning
            </div>
            <p style={{ fontFamily: SF, fontSize: 15, color: LOOP.textPri, margin: '0 0 12px', lineHeight: 1.4 }}>
              I can only see messages from the moment I was called in. Want to give me a quick brief?
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <ChipButton primary>Tell me what you're planning</ChipButton>
              <ChipButton>Let me read recent messages</ChipButton>
              <ChipButton>Never mind</ChipButton>
            </div>
          </div>
        </AlfieBubble>
      </ChatBody>
    </ChatLayout>
  );
}

// ─── Screen 7 — cuisine narrowing (partial responses 2/4) ───────────────
function Screen7Cuisine() {
  return (
    <ChatLayout planChip={<PlanChip label="Friday dinner · narrowing" state="2 of 4" />}>
      <ChatBody>
        <AlfieBubble subtle="now">
          <div style={{ padding: '0 14px 12px' }}>
            <div style={{ fontFamily: SF, fontSize: 15, color: LOOP.textPri, fontWeight: 500, marginBottom: 10 }}>
              Quick one — Thai or Burmese?
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <ChoiceChip label="Thai" sub="2 places open Fri at 6" voters={['Maya','Jay']} selected />
              <ChoiceChip label="Burmese" sub="1 place, 6:30 reservation" voters={[]} />
              <ChoiceChip label="Something else" sub="" voters={[]} />
            </div>
            <div style={{
              fontFamily: SF, fontSize: 11, color: LOOP.textSec, marginTop: 10,
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            }}>
              <span><span style={{ fontFamily: SFMONO, fontWeight: 600, color: LOOP.textPri }}>2 of 4</span> responded</span>
              <span>Sam, Riya · pending</span>
            </div>
          </div>
        </AlfieBubble>
      </ChatBody>
    </ChatLayout>
  );
}

// ─── Screen 8 — location aggregation (4/4) ──────────────────────────────
function Screen8Location() {
  return (
    <ChatLayout planChip={<PlanChip label="Friday dinner · narrowing" state="4 of 4" />}>
      <ChatBody>
        <AlfieBubble subtle="2 min ago">
          <div style={{ padding: '0 14px 12px' }}>
            <div style={{ fontFamily: SF, fontSize: 15, color: LOOP.textPri, fontWeight: 500, marginBottom: 4 }}>
              Where's everyone coming from on Friday?
            </div>
            <div style={{ fontFamily: SF, fontSize: 12, color: LOOP.textSec, marginBottom: 10 }}>
              I'll find a spot in the middle.
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {[
                {n:'Mission', who:['Maya','Riya']},
                {n:'SoMa', who:['Jay']},
                {n:'Hayes Valley', who:['Sam']},
                {n:'Castro', who:[]},
                {n:'Marina', who:[]},
                {n:'Inner Sunset', who:[]},
              ].map(c => (
                <NeighChip key={c.n} label={c.n} voters={c.who} selected={c.who.length>0}/>
              ))}
              <NeighChip label="+ Other" voters={[]} muted/>
            </div>
            <div style={{ fontFamily: SF, fontSize: 11, color: LOOP.textSec, marginTop: 10 }}>
              <span style={{ fontFamily: SFMONO, fontWeight: 600, color: LOOP.textPri }}>4 of 4</span> responded · computing midpoint…
            </div>
          </div>
        </AlfieBubble>
      </ChatBody>
    </ChatLayout>
  );
}

function NeighChip({ label, voters, selected, muted }) {
  return (
    <div style={{
      display: 'inline-flex', alignItems: 'center', gap: 6,
      padding: '6px 10px', borderRadius: 999,
      background: selected ? LOOP.alfieSoft : '#fff',
      border: `1px solid ${selected ? LOOP.alfie : (muted ? 'transparent' : LOOP.divider)}`,
      fontFamily: SF, fontSize: 13, color: muted ? LOOP.textSec : LOOP.textPri, fontWeight: 500,
    }}>
      {label}
      {voters.length > 0 && <StackedAvatars names={voters} size={16}/>}
    </div>
  );
}

// ─── Screen 9 — midpoint computation ────────────────────────────────────
function Screen9Midpoint() {
  return (
    <ChatLayout planChip={<PlanChip label="Friday dinner · midpoint" state="Working" />}>
      <ChatBody>
        <AlfieBubble subtle="just now">
          <div style={{ padding: '0 14px 14px' }}>
            <div style={{ fontFamily: SF, fontSize: 11, color: LOOP.textSec, marginBottom: 6, letterSpacing: 0.2, textTransform: 'uppercase', fontWeight: 500 }}>
              Showing my work
            </div>

            {/* Inputs */}
            <div style={{
              display: 'grid', gridTemplateColumns: '20px 1fr auto', gap: '6px 10px', alignItems: 'center',
              fontFamily: SF, fontSize: 13, marginBottom: 12,
            }}>
              {[
                {who:'Maya', from:'Mission', mins:'12 min'},
                {who:'Jay', from:'SoMa', mins:'8 min'},
                {who:'Sam', from:'Hayes Valley', mins:'6 min'},
                {who:'Riya', from:'Mission', mins:'12 min'},
              ].map(r => (
                <React.Fragment key={r.who}>
                  <Avatar name={r.who} size={20}/>
                  <span><span style={{ color: LOOP.textPri, fontWeight: 500 }}>{r.who}</span> <span style={{ color: LOOP.textSec }}>· {r.from}</span></span>
                  <span style={{ fontFamily: SFMONO, fontSize: 12, color: LOOP.textSec }}>{r.mins}</span>
                </React.Fragment>
              ))}
            </div>

            {/* tiny abstract map */}
            <MidpointMap/>

            <div style={{
              marginTop: 12, padding: '10px 12px',
              background: LOOP.alfieSoft, borderRadius: 10,
            }}>
              <div style={{ fontFamily: SF, fontSize: 11, color: LOOP.alfie, fontWeight: 600, letterSpacing: 0.4, textTransform: 'uppercase', marginBottom: 2 }}>
                Midpoint
              </div>
              <div style={{ fontFamily: SF, fontSize: 16, fontWeight: 600, color: LOOP.textPri }}>
                Civic Center / lower Hayes
              </div>
              <div style={{ fontFamily: SF, fontSize: 12, color: LOOP.textSec, marginTop: 2 }}>
                Avg <span style={{ fontFamily: SFMONO, color: LOOP.textPri }}>9 min</span> · within 1.4 mi for everyone
              </div>
            </div>

            <div style={{ display: 'flex', gap: 6, marginTop: 10 }}>
              <ChipButton flex primary>Use this</ChipButton>
              <ChipButton flex>Try a different area</ChipButton>
            </div>
          </div>
        </AlfieBubble>
      </ChatBody>
    </ChatLayout>
  );
}

function MidpointMap() {
  // a quietly-rendered abstract map. No SVG illustration of streets — just a softly tinted
  // square with stroked grid + four labelled origin dots converging on a midpoint marker.
  return (
    <div style={{
      position: 'relative', height: 130, borderRadius: 10, overflow: 'hidden',
      background: '#F0EDE6',
      border: `0.5px solid ${LOOP.divider}`,
    }}>
      <svg width="100%" height="100%" viewBox="0 0 280 130" preserveAspectRatio="none">
        {/* grid */}
        {[...Array(7)].map((_,i)=><line key={'v'+i} x1={i*40} y1={0} x2={i*40} y2={130} stroke="#E2DDD2" strokeWidth="0.5"/>)}
        {[...Array(5)].map((_,i)=><line key={'h'+i} x1={0} y1={i*32} x2={280} y2={i*32} stroke="#E2DDD2" strokeWidth="0.5"/>)}
        {/* lines from origins to midpoint */}
        {[[40,30],[230,40],[60,100],[210,95]].map(([x,y],i)=>(
          <line key={i} x1={x} y1={y} x2={140} y2={65} stroke={LOOP.alfie} strokeWidth="1" strokeDasharray="2 3" opacity="0.6"/>
        ))}
        {/* origins */}
        {[
          [40,30,'Maya'],[230,40,'Jay'],[60,100,'Sam'],[210,95,'Riya'],
        ].map(([x,y,name],i)=>(
          <g key={name}>
            <circle cx={x} cy={y} r="4" fill="#fff" stroke="#9aa1a8" strokeWidth="1"/>
            <text x={x+7} y={y+3} fontSize="9" fill="#6B6F73" fontFamily="-apple-system">{name}</text>
          </g>
        ))}
        {/* midpoint */}
        <g>
          <circle cx="140" cy="65" r="11" fill={LOOP.alfie} opacity="0.18"/>
          <circle cx="140" cy="65" r="6" fill={LOOP.alfie}/>
          <circle cx="140" cy="65" r="2.5" fill="#fff"/>
        </g>
      </svg>
    </div>
  );
}

// ─── Screen 10 — time narrowing with 2/2 split, then Alfie's resolution ─
function Screen10Time() {
  return (
    <ChatLayout planChip={<PlanChip label="Friday dinner · time" state="Resolving" />}>
      <ChatBody>
        <AlfieBubble subtle="3 min ago">
          <div style={{ padding: '0 14px 12px' }}>
            <div style={{ fontFamily: SF, fontSize: 15, color: LOOP.textPri, fontWeight: 500, marginBottom: 10 }}>
              How early?
            </div>
            <div style={{ display: 'flex', gap: 6 }}>
              <TimeChip label="5:30" voters={[]}/>
              <TimeChip label="6:00" voters={['Maya','Sam']} selected/>
              <TimeChip label="6:30" voters={['Jay','Riya']} selected/>
            </div>
          </div>
        </AlfieBubble>

        <AlfieBubble subtle="just now">
          <div style={{ padding: '0 14px 14px' }}>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 6,
              fontFamily: SF, fontSize: 11, color: LOOP.alfie, fontWeight: 600,
              background: LOOP.alfieSoft, padding: '3px 8px', borderRadius: 999, marginBottom: 8,
              letterSpacing: 0.3, textTransform: 'uppercase',
            }}>Split · 2–2</div>
            <p style={{ fontFamily: SF, fontSize: 15, color: LOOP.textPri, margin: '0 0 10px', lineHeight: 1.4 }}>
              Two for <strong>6</strong>, two for <strong>6:30</strong>. Go with <strong>6:15</strong>?
            </p>
            <div style={{ display: 'flex', gap: 6 }}>
              <ChipButton primary flex>Lock 6:15</ChipButton>
              <ChipButton flex>Vote again</ChipButton>
            </div>
            <div style={{ fontFamily: SF, fontSize: 11, color: LOOP.textSec, marginTop: 10 }}>
              Tap to decide. Anyone can change it.
            </div>
          </div>
        </AlfieBubble>
      </ChatBody>
    </ChatLayout>
  );
}

function TimeChip({ label, voters, selected }) {
  return (
    <div style={{
      flex: 1, padding: '10px 8px', borderRadius: 12, textAlign: 'center',
      background: selected ? LOOP.alfieSoft : '#fff',
      border: `1px solid ${selected ? LOOP.alfie : LOOP.divider}`,
      display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
    }}>
      <span style={{ fontFamily: SFMONO, fontSize: 16, fontWeight: 600, color: LOOP.textPri }}>{label}</span>
      <div style={{ minHeight: 18 }}>
        {voters.length > 0
          ? <StackedAvatars names={voters} size={18}/>
          : <span style={{ fontFamily: SF, fontSize: 11, color: LOOP.textSec }}>—</span>}
      </div>
    </div>
  );
}

Object.assign(window, {
  Screen1Dormant, Screen2Summon,
  Screen5Inference, Screen6Fallback,
  Screen7Cuisine, Screen8Location, Screen9Midpoint, Screen10Time,
});
