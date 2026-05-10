// Screens 4, 13, 14, 15 — system message, booking summary, nudge, dismissal.

// ─── Screen 4 — settings-change system message ──────────────────────────
function Screen4SystemMsg() {
  return (
    <ChatLayout planChip={<PlanChip label="Friday plans · setup" state="Idle" />}>
      <ChatBody>
        <RecvBubble sender="Jay" showSender showAvatar>thai? burmese?</RecvBubble>
        <RecvBubble sender="Riya" showSender showAvatar>down for either</RecvBubble>
        <SystemNote
          onTap="See what changed"
        >
          Maya changed Alfie's settings · 2:14 PM
        </SystemNote>
        <SentBubble>actually let me set him up first</SentBubble>
      </ChatBody>
    </ChatLayout>
  );
}

// ─── Screen 13 — booking summary bubble ─────────────────────────────────
function Screen13Booking() {
  return (
    <ChatLayout planChip={<PlanChip label="Friday · 6:15 · Lers Ros" state="Confirming" />}>
      <ChatBody>
        <SentBubble>looks good let's go with that</SentBubble>
        <RecvBubble sender="Jay" showSender showAvatar>perfect</RecvBubble>
        <AlfieBubble subtle="ready">
          <div style={{ padding: '0 14px 14px' }}>
            <div style={{
              fontFamily: SF, fontSize: 11, color: LOOP.alfie, fontWeight: 700,
              letterSpacing: 0.5, textTransform: 'uppercase', marginBottom: 8,
            }}>The plan</div>
            <div style={{ fontFamily: SF, fontSize: 22, fontWeight: 700, color: LOOP.textPri, letterSpacing: -0.5, lineHeight: 1.15 }}>
              Lers Ros Hayes
            </div>
            <div style={{ fontFamily: SF, fontSize: 13, color: LOOP.textSec, marginTop: 3 }}>
              307 Hayes St · Hayes Valley
            </div>
            <div style={{
              display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8,
              marginTop: 14,
            }}>
              <DataCell label="Date" value="Fri, May 15"/>
              <DataCell label="Time" value="6:15 PM"/>
              <DataCell label="Cuisine" value="Thai"/>
              <DataCell label="Party" value="4"/>
            </div>

            <div style={{
              display: 'flex', alignItems: 'center', gap: 8,
              padding: '10px 12px', borderRadius: 10,
              background: LOOP.alfieSoft, marginTop: 14,
            }}>
              <StackedAvatars names={['Maya','Jay','Sam','Riya']} size={22}/>
              <span style={{ fontFamily: SF, fontSize: 13, color: LOOP.textPri, fontWeight: 500 }}>
                All 4 confirmed
              </span>
            </div>

            <button style={{
              all: 'unset', boxSizing: 'border-box', width: '100%',
              marginTop: 12, padding: '12px', borderRadius: 12,
              background: LOOP.alfie, color: '#fff',
              fontFamily: SF, fontSize: 15, fontWeight: 700, textAlign: 'center',
            }}>
              Ready to confirm →
            </button>
            <div style={{
              fontFamily: SF, fontSize: 11, color: LOOP.textSec,
              textAlign: 'center', marginTop: 8, lineHeight: 1.4,
            }}>
              Prototype only — no booking will be made.
            </div>
          </div>
        </AlfieBubble>
      </ChatBody>
    </ChatLayout>
  );
}

function DataCell({ label, value }) {
  return (
    <div style={{
      padding: '10px 12px', borderRadius: 10,
      background: '#fff', border: `0.5px solid ${LOOP.divider}`,
    }}>
      <div style={{
        fontFamily: SF, fontSize: 10, fontWeight: 600,
        color: LOOP.textSec, letterSpacing: 0.5, textTransform: 'uppercase',
      }}>{label}</div>
      <div style={{
        fontFamily: SFMONO, fontSize: 14, fontWeight: 600, color: LOOP.textPri,
        marginTop: 3, letterSpacing: -0.2,
      }}>{value}</div>
    </div>
  );
}

// ─── Screen 14 — weekly nudge in a fall-trip chat ───────────────────────
function Screen14Nudge() {
  // Quiet chat with Alfie's status check
  return (
    <PhoneScreen>
      <div style={{ height: 'calc(100% - 54px - 34px)', display: 'flex', flexDirection: 'column' }}>
        <ChatHeader members={['Maya','Jay','Sam','Riya']} title="Fall trip ?"/>
        <PlanChip label="Fall trip · 4 of you" state="Open · weekly" />

        <ChatBody>
          <DateChip>Last Wednesday</DateChip>
          <RecvBubble sender="Sam" showSender showAvatar>ok i'll check airbnbs this week</RecvBubble>
          <RecvBubble sender="Maya" showSender showAvatar>cool ty</RecvBubble>

          <DateChip>Today · 10:02 AM</DateChip>
          <AlfieBubble subtle="weekly check-in">
            <div style={{ padding: '0 14px 14px' }}>
              <div style={{ fontFamily: SF, fontSize: 15, color: LOOP.textPri, fontWeight: 500, marginBottom: 10 }}>
                Where the fall trip stands
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <StatusRow status="done" label="Dates" detail="Oct 17–20"/>
                <StatusRow status="done" label="Going" detail="4 of 4"/>
                <StatusRow status="open" label="Lodging" detail="Sam said he'd check Airbnbs"/>
                <StatusRow status="open" label="Flights" detail="Maya hasn't booked yet"/>
              </div>
              <div style={{
                marginTop: 12, padding: '10px 12px', borderRadius: 10,
                background: LOOP.alfieSoft,
              }}>
                <div style={{
                  fontFamily: SF, fontSize: 11, fontWeight: 700, letterSpacing: 0.4,
                  textTransform: 'uppercase', color: LOOP.alfie, marginBottom: 3,
                }}>Most useful next</div>
                <div style={{ fontFamily: SF, fontSize: 14, color: LOOP.textPri, fontWeight: 500 }}>
                  Pick a neighborhood so Sam can shortlist Airbnbs.
                </div>
              </div>
              <div style={{ display: 'flex', gap: 6, marginTop: 10 }}>
                <ChipButton flex primary>Open plan</ChipButton>
                <ChipButton flex>Skip this week</ChipButton>
              </div>
              <div style={{
                fontFamily: SF, fontSize: 11, color: LOOP.textSec,
                marginTop: 10, textAlign: 'center',
              }}>
                Weekly cadence · change anytime in settings
              </div>
            </div>
          </AlfieBubble>
        </ChatBody>
        <ComposeField/>
      </div>
    </PhoneScreen>
  );
}

function StatusRow({ status, label, detail }) {
  const done = status === 'done';
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 10,
      padding: '8px 10px', borderRadius: 10,
      background: done ? '#fff' : '#fff',
      border: `0.5px solid ${LOOP.divider}`,
    }}>
      <div style={{
        width: 18, height: 18, borderRadius: '50%',
        border: done ? `none` : `1.5px dashed ${LOOP.warn}`,
        background: done ? LOOP.alfie : 'transparent',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flex: '0 0 auto',
      }}>
        {done && (
          <svg width="9" height="9" viewBox="0 0 9 9" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M2 4.8l1.7 1.7L7.2 3"/>
          </svg>
        )}
      </div>
      <div style={{ flex: 1 }}>
        <span style={{
          fontFamily: SF, fontSize: 13, fontWeight: 600, color: LOOP.textPri,
        }}>{label}</span>
        <span style={{
          fontFamily: SF, fontSize: 13, color: LOOP.textSec, marginLeft: 8,
        }}>{detail}</span>
      </div>
    </div>
  );
}

// ─── Screen 15 — dismissal ──────────────────────────────────────────────
function Screen15Dismissal() {
  return (
    <ChatLayout planChip={<PlanChip label="Friday · 6:15 · Lers Ros" state="Set" />}>
      <ChatBody>
        <RecvBubble sender="Maya" showSender showAvatar>nice work</RecvBubble>
        <SentBubble>thanks @Alfie, we'll take it from here</SentBubble>
        <AlfieBubble subtle="going quiet">
          <div style={{ padding: '0 14px 12px' }}>
            <p style={{ fontFamily: SF, fontSize: 15, color: LOOP.textPri, margin: 0, lineHeight: 1.4 }}>
              Got it. The plan stays at the top — tap the chip if anything shifts.
            </p>
          </div>
        </AlfieBubble>
        <RecvBubble sender="Jay" showSender showAvatar>see y'all friday 🙌</RecvBubble>
        <RecvBubble sender="Sam" showSender showAvatar>👍</RecvBubble>
      </ChatBody>
    </ChatLayout>
  );
}

Object.assign(window, {
  Screen4SystemMsg, Screen13Booking, Screen14Nudge, Screen15Dismissal,
});
