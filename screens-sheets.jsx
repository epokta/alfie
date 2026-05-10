// Screens 3, 11, 12 — expanded sheets (settings, comparison, plan object).
// Sheet sits on the lower 70-85% of the screen with the chat dimmed above.

function SheetFrame({ children, dark = false, scrim = true, behind = null, height = '74%' }) {
  // Renders a phone with `behind` content visible at the top, then a sheet covering `height` from bottom.
  return (
    <PhoneScreen dark={dark}>
      {/* faux chat behind */}
      <div style={{
        position: 'absolute', top: 54, left: 0, right: 0, bottom: 0,
        opacity: 0.55, filter: 'blur(0.5px)',
      }}>
        {behind}
      </div>
      {scrim && <div style={{ position: 'absolute', inset: 0, background: dark ? 'rgba(0,0,0,0.5)' : 'rgba(20,22,24,0.35)' }}/>}
      {/* sheet */}
      <div style={{
        position: 'absolute', left: 0, right: 0, bottom: 0,
        height: height,
        background: dark ? '#1A1D1F' : '#F7F5F1',
        borderTopLeftRadius: 20, borderTopRightRadius: 20,
        boxShadow: '0 -10px 30px rgba(0,0,0,0.18)',
        overflow: 'hidden', display: 'flex', flexDirection: 'column',
      }}>
        <div style={{ display: 'flex', justifyContent: 'center', padding: '8px 0 6px' }}>
          <div style={{ width: 36, height: 5, borderRadius: 100, background: dark ? 'rgba(255,255,255,0.25)' : 'rgba(0,0,0,0.18)' }}/>
        </div>
        {children}
      </div>
    </PhoneScreen>
  );
}

// faux chat backdrop reused for sheet screens
function FauxChatBehind({ dark = false }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: dark ? LOOP.bgDark : LOOP.bg }}>
      <ChatHeader dark={dark}/>
      <div style={{ flex: 1, padding: '8px 0', display: 'flex', flexDirection: 'column', gap: 4 }}>
        <RecvBubble sender="Jay" showSender showAvatar dark={dark}>thai? burmese?</RecvBubble>
        <RecvBubble sender="Riya" showSender showAvatar dark={dark}>down for either</RecvBubble>
      </div>
    </div>
  );
}

// ─── Screen 3 — settings sheet (light + dark) ───────────────────────────

// Inline-editable "ad-lib" sentence: cadence + speed-up fold into one line
// of plain English. Each hyperlink opens a short popover. Replaces the old
// segmented control + secondary toggle — fewer clicks, faster overview.
function AdLibLink({ children, active = false, dark = false }) {
  return (
    <span style={{
      fontFamily: SF, fontWeight: 600,
      color: LOOP.alfie,
      borderBottom: `1.5px dotted ${LOOP.alfie}80`,
      paddingBottom: 1,
      cursor: 'pointer',
      background: active ? (dark ? 'rgba(110,139,110,0.18)' : 'rgba(110,139,110,0.12)') : 'transparent',
      borderRadius: active ? 4 : 0,
      padding: active ? '1px 4px' : '0',
      margin: active ? '0 -4px' : '0',
    }}>
      {children}
      <span style={{ fontSize: 9, marginLeft: 3, opacity: 0.7 }}>▾</span>
    </span>
  );
}

function CadencePopover({ options, value, dark = false }) {
  return (
    <div style={{
      position: 'absolute', top: 'calc(100% + 8px)', left: -8,
      minWidth: 200, padding: 4, borderRadius: 12,
      background: dark ? '#2A2E32' : '#fff',
      border: `0.5px solid ${dark ? LOOP.dividerDk : LOOP.divider}`,
      boxShadow: dark
        ? '0 10px 24px rgba(0,0,0,0.5), 0 2px 6px rgba(0,0,0,0.3)'
        : '0 10px 24px rgba(0,0,0,0.12), 0 2px 6px rgba(0,0,0,0.06)',
      zIndex: 5,
    }}>
      {options.map(([label, sub]) => {
        const selected = label === value;
        return (
          <div key={label} style={{
            display: 'flex', alignItems: 'flex-start', gap: 10,
            padding: '8px 10px', borderRadius: 8,
            background: selected ? (dark ? 'rgba(110,139,110,0.18)' : LOOP.alfieSoft) : 'transparent',
          }}>
            <div style={{
              width: 14, height: 14, marginTop: 2, flex: '0 0 auto',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              {selected && (
                <svg width="13" height="13" viewBox="0 0 13 13" fill="none" stroke={LOOP.alfie} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2.5 6.8l2.8 2.8L10.8 4"/>
                </svg>
              )}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              <span style={{
                fontFamily: SF, fontSize: 13.5, fontWeight: selected ? 600 : 500,
                color: dark ? LOOP.textPriDk : LOOP.textPri,
              }}>{label}</span>
              {sub && (
                <span style={{
                  fontFamily: SF, fontSize: 11.5, lineHeight: 1.3,
                  color: dark ? LOOP.textSecDk : LOOP.textSec,
                }}>{sub}</span>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function RadioRow({ label, sub, selected, dark = false }) {
  return (
    <div style={{
      display: 'flex', gap: 12, padding: '14px 16px',
      borderTop: `0.5px solid ${dark ? LOOP.dividerDk : LOOP.divider}`,
    }}>
      <div style={{
        width: 22, height: 22, borderRadius: '50%',
        border: `1.5px solid ${selected ? LOOP.alfie : (dark ? '#5C6166' : '#B8BBBF')}`,
        background: selected ? LOOP.alfie : 'transparent',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flex: '0 0 auto', marginTop: 1,
      }}>
        {selected && <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#fff' }}/>}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
        <span style={{
          fontFamily: SF, fontSize: 15, fontWeight: 600,
          color: dark ? LOOP.textPriDk : LOOP.textPri,
        }}>{label}</span>
        <span style={{
          fontFamily: SF, fontSize: 13, lineHeight: 1.35,
          color: dark ? LOOP.textSecDk : LOOP.textSec,
        }}>{sub}</span>
      </div>
    </div>
  );
}

function ToggleRow({ label, on = false, dark = false }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '14px 16px',
      background: dark ? '#22262A' : '#fff',
      borderRadius: 12,
    }}>
      <span style={{
        fontFamily: SF, fontSize: 15,
        color: dark ? LOOP.textPriDk : LOOP.textPri,
      }}>{label}</span>
      <div style={{
        width: 44, height: 26, borderRadius: 100, padding: 2,
        background: on ? LOOP.alfie : (dark ? '#3A3F43' : '#D9D8D2'),
        display: 'flex', alignItems: 'center',
        justifyContent: on ? 'flex-end' : 'flex-start',
      }}>
        <div style={{
          width: 22, height: 22, borderRadius: '50%', background: '#fff',
          boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
        }}/>
      </div>
    </div>
  );
}

function Screen3Settings({ dark = false, expanded = false }) {
  const cadence = 'only when called';
  const speedup = "doesn't speed up";
  return (
    <SheetFrame dark={dark} behind={<FauxChatBehind dark={dark}/>} height="86%">
      <div style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        {/* sheet header */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '4px 18px 14px',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <AlfieGlyph size={22}/>
            <span style={{ fontFamily: SF, fontSize: 17, fontWeight: 700, color: dark ? LOOP.textPriDk : LOOP.textPri }}>Alfie in Friday plans</span>
          </div>
          <span style={{ fontFamily: SF, fontSize: 15, color: LOOP.alfie, fontWeight: 600 }}>Done</span>
        </div>

        {/* CONTROL A — cadence (ad-lib / inline-editable sentence) */}
        <SectionLabel dark={dark}>Nudge cadence</SectionLabel>
        <div style={{ padding: '0 18px', position: 'relative' }}>
          <div style={{
            padding: '16px 16px 18px',
            borderRadius: 12,
            background: dark ? '#22262A' : '#fff',
            border: `0.5px solid ${dark ? LOOP.dividerDk : LOOP.divider}`,
            fontFamily: SF, fontSize: 16, lineHeight: 1.7,
            color: dark ? LOOP.textPriDk : LOOP.textPri,
            position: 'relative',
          }}>
            Alfie checks in{' '}
            <span style={{ position: 'relative', display: 'inline-block' }}>
              <AdLibLink dark={dark} active>{cadence}</AdLibLink>
              <CadencePopover
                dark={dark}
                value={cadence}
                options={[
                  ['off',              'Alfie never posts on his own.'],
                  ['only when called', 'Waits for @Alfie. No reminders.'],
                  ['weekly',           'One status check each week.'],
                  ['every few days',   'A check every 2–3 days.'],
                  ['daily',            'A short status check once a day.'],
                ]}
              />
            </span>
            {' '}and{' '}
            <AdLibLink dark={dark}>{speedup}</AdLibLink>
            {' '}as deadlines approach.
          </div>

          <div style={{
            marginTop: 10, fontFamily: SF, fontSize: 13, lineHeight: 1.4,
            color: dark ? LOOP.textSecDk : LOOP.textSec,
          }}>
            Alfie waits for <span style={{ fontFamily: SFMONO, color: dark ? LOOP.textPriDk : LOOP.textPri, fontWeight: 600 }}>@Alfie</span>. No reminders.
          </div>
        </div>

        {/* CONTROL B — chat history access */}
        <SectionLabel dark={dark} style={{ marginTop: 24 }}>Chat history access</SectionLabel>
        <div style={{
          margin: '0 18px', borderRadius: 12, overflow: 'hidden',
          background: dark ? '#22262A' : '#fff',
          border: `0.5px solid ${dark ? LOOP.dividerDk : LOOP.divider}`,
        }}>
          <RadioRow
            dark={dark}
            label="Don't read past messages"
            sub="Alfie only sees messages from the moment he's summoned forward."
            selected={false}
          />
          <RadioRow
            dark={dark}
            label="Read recent context"
            sub="Alfie can read the last few hours of conversation when summoned. Default."
            selected={true}
          />
          <RadioRow
            dark={dark}
            label="Read full chat history"
            sub="Alfie can look back across the entire chat."
            selected={false}
          />
        </div>

        {/* Why this matters */}
        <div style={{
          margin: '14px 18px 0', padding: '12px 14px', borderRadius: 12,
          background: dark ? 'rgba(110,139,110,0.08)' : LOOP.alfieSoft,
          border: `0.5px solid ${LOOP.alfieEdge}40`,
        }}>
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            fontFamily: SF, fontSize: 13, fontWeight: 600,
            color: dark ? LOOP.textPriDk : LOOP.textPri,
          }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <svg width="13" height="13" viewBox="0 0 13 13" fill="none" stroke={LOOP.alfie} strokeWidth="1.6"><circle cx="6.5" cy="6.5" r="5.5"/><path d="M6.5 4v3M6.5 9v.01" strokeLinecap="round"/></svg>
              Why this matters
            </span>
            <span style={{ fontSize: 16, color: dark ? LOOP.textSecDk : LOOP.textSec }}>{expanded ? '▾' : '▸'}</span>
          </div>
          {expanded && (
            <p style={{
              margin: '8px 0 0', fontFamily: SF, fontSize: 13, lineHeight: 1.45,
              color: dark ? LOOP.textSecDk : LOOP.textSec,
            }}>
              Alfie reads only what you allow, only when summoned. Whatever level you pick is shared by the whole group — anyone can change it, and a system note will appear in the chat when it changes.
            </p>
          )}
        </div>

        <div style={{ flex: 1 }}/>
        <div style={{
          fontFamily: SF, fontSize: 11, color: dark ? LOOP.textSecDk : LOOP.textSec,
          textAlign: 'center', padding: '10px 24px 18px', lineHeight: 1.4,
        }}>
          Settings are shared by everyone in this chat.<br/>
          Maya updated them last · 2:14 PM
        </div>
      </div>
    </SheetFrame>
  );
}

function SectionLabel({ children, dark = false, style = {} }) {
  return (
    <div style={{
      padding: '8px 18px 8px',
      fontFamily: SF, fontSize: 11, fontWeight: 600,
      color: dark ? LOOP.textSecDk : LOOP.textSec,
      letterSpacing: 0.6, textTransform: 'uppercase',
      ...style,
    }}>{children}</div>
  );
}

function Screen3SettingsExpanded({ dark = false }) {
  return <Screen3Settings dark={dark} expanded={true}/>;
}

// ─── Screen 11A — comparison COMPACT bubble ─────────────────────────────

function Screen11Compact() {
  return (
    <ChatLayout planChip={<PlanChip label="Friday · 6:15 · Civic Center" state="3 options" />}>
      <ChatBody>
        <AlfieBubble subtle="just now">
          <div style={{ padding: '0 14px 14px' }}>
            <div style={{ fontFamily: SF, fontSize: 15, color: LOOP.textPri, fontWeight: 500, marginBottom: 4 }}>
              3 spots that fit
            </div>
            <div style={{ fontFamily: SF, fontSize: 12, color: LOOP.textSec, marginBottom: 10 }}>
              Thai · within 10 min for everyone · open at 6:15
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <RestaurantCard
                rank="1"
                name="Lers Ros Hayes"
                meta="Thai · 0.3 mi from midpoint"
                price="$$"
                rating="4.6"
                avail="6:15 · 4 seats"
                pinned
              />
              <RestaurantCard
                rank="2"
                name="Kin Khao"
                meta="Thai · 0.6 mi"
                price="$$$"
                rating="4.5"
                avail="6:30 · 4 seats"
              />
              <RestaurantCard
                rank="3"
                name="Larb Prig"
                meta="Thai · 0.8 mi"
                price="$$"
                rating="4.4"
                avail="6:00 · 4 seats"
              />
            </div>
            <div style={{
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              marginTop: 12, fontFamily: SF, fontSize: 13, fontWeight: 500, color: LOOP.alfie,
            }}>
              <span>Tap to compare</span>
              <span>Open all →</span>
            </div>
          </div>
        </AlfieBubble>
      </ChatBody>
    </ChatLayout>
  );
}

function RestaurantCard({ rank, name, meta, price, rating, avail, pinned, dark = false }) {
  return (
    <div style={{
      display: 'flex', gap: 10, padding: '10px 12px',
      borderRadius: 12,
      background: dark ? '#22262A' : '#fff',
      border: pinned
        ? `1px solid ${LOOP.alfie}`
        : `0.5px solid ${dark ? LOOP.dividerDk : LOOP.divider}`,
      position: 'relative',
    }}>
      {/* rank */}
      <div style={{
        width: 24, height: 24, borderRadius: 6,
        background: pinned ? LOOP.alfie : (dark ? '#2E3236' : LOOP.alfieSoft),
        color: pinned ? '#fff' : LOOP.alfie,
        fontFamily: SFMONO, fontSize: 12, fontWeight: 700,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flex: '0 0 auto',
      }}>{rank}</div>

      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 8 }}>
          <span style={{
            fontFamily: SF, fontSize: 15, fontWeight: 600,
            color: dark ? LOOP.textPriDk : LOOP.textPri,
            overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
          }}>{name}</span>
          <span style={{
            fontFamily: SFMONO, fontSize: 12, color: dark ? LOOP.textSecDk : LOOP.textSec, flex: '0 0 auto',
          }}>{price}</span>
        </div>
        <div style={{
          display: 'flex', gap: 10, marginTop: 4,
          fontFamily: SF, fontSize: 12,
          color: dark ? LOOP.textSecDk : LOOP.textSec,
        }}>
          <span>{meta}</span>
        </div>
        <div style={{
          display: 'flex', gap: 10, marginTop: 6, alignItems: 'center',
          fontFamily: SFMONO, fontSize: 11, color: dark ? LOOP.textSecDk : LOOP.textSec,
        }}>
          <span style={{ display: 'inline-flex', gap: 3, alignItems: 'center' }}>
            <svg width="10" height="10" viewBox="0 0 10 10"><polygon points="5,1 6.2,3.8 9.2,4.1 7,6.2 7.6,9 5,7.6 2.4,9 3,6.2 0.8,4.1 3.8,3.8" fill={LOOP.alfie}/></svg>
            {rating}
          </span>
          <span>·</span>
          <span style={{ color: dark ? LOOP.textPriDk : LOOP.textPri, fontWeight: 600 }}>{avail}</span>
        </div>
      </div>
    </div>
  );
}

// ─── Screen 11B — comparison EXPANDED (dark) ────────────────────────────

function Screen11Expanded() {
  const dark = true;
  return (
    <SheetFrame dark={dark} behind={<FauxChatBehind dark={dark}/>} height="88%">
      <div style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '4px 18px 14px',
        }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <AlfieGlyph size={20}/>
              <span style={{ fontFamily: SF, fontSize: 17, fontWeight: 700, color: LOOP.textPriDk }}>Compare 3 spots</span>
            </div>
            <div style={{ fontFamily: SF, fontSize: 12, color: LOOP.textSecDk, marginTop: 2 }}>Friday · 6:15 · Civic Center</div>
          </div>
          <span style={{ fontFamily: SF, fontSize: 15, color: LOOP.alfieEdge, fontWeight: 600 }}>Done</span>
        </div>

        {/* Refine bar */}
        <div style={{
          margin: '0 18px 12px', padding: 4, borderRadius: 10,
          background: 'rgba(255,255,255,0.05)',
          display: 'flex', gap: 4, fontFamily: SF, fontSize: 12,
        }}>
          {[
            ['Cuisine', 'Thai'],
            ['Price', '$ – $$$'],
            ['Open', '6:15'],
            ['Within', '10 min'],
          ].map(([k,v]) => (
            <div key={k} style={{
              flex: 1, padding: '6px 6px', borderRadius: 7, textAlign: 'center',
              background: 'rgba(255,255,255,0.04)',
            }}>
              <div style={{ color: LOOP.textSecDk, fontSize: 10, letterSpacing: 0.4, textTransform: 'uppercase', fontWeight: 500 }}>{k}</div>
              <div style={{ color: LOOP.textPriDk, fontWeight: 600, marginTop: 2 }}>{v}</div>
            </div>
          ))}
        </div>

        <div style={{ flex: 1, overflow: 'hidden', padding: '0 18px' }}>
          <ExpandedRestoCard
            name="Lers Ros Hayes"
            meta="Thai · Hayes Valley"
            price="$$"
            rating="4.6"
            ratingCount="2,847"
            avail="6:15 · 4 seats"
            pinned
            distances={[
              ['Maya', 'Mission', '13 min'],
              ['Jay', 'SoMa', '7 min'],
              ['Sam', 'Hayes Valley', '4 min'],
              ['Riya', 'Mission', '13 min'],
            ]}
          />
          <div style={{ height: 10 }}/>
          <CollapsedRestoCard name="Kin Khao" meta="Thai · 0.6 mi · $$$ · ★ 4.5" avail="6:30 · 4 seats"/>
          <div style={{ height: 10 }}/>
          <CollapsedRestoCard name="Larb Prig" meta="Thai · 0.8 mi · $$ · ★ 4.4" avail="6:00 · 4 seats"/>
        </div>

        <div style={{ padding: '12px 18px 22px', display: 'flex', gap: 8 }}>
          <button style={{
            all: 'unset', flex: 1, textAlign: 'center', padding: '13px',
            borderRadius: 12, background: 'rgba(255,255,255,0.08)',
            color: LOOP.textPriDk, fontFamily: SF, fontSize: 15, fontWeight: 600,
          }}>Refine</button>
          <button style={{
            all: 'unset', flex: 2, textAlign: 'center', padding: '13px',
            borderRadius: 12, background: LOOP.alfie,
            color: '#fff', fontFamily: SF, fontSize: 15, fontWeight: 600,
          }}>Pick Lers Ros Hayes</button>
        </div>
      </div>
    </SheetFrame>
  );
}

function ExpandedRestoCard({ name, meta, price, rating, ratingCount, avail, distances, pinned }) {
  const dark = true;
  return (
    <div style={{
      borderRadius: 14, padding: '12px 14px',
      background: '#22262A',
      border: pinned ? `1px solid ${LOOP.alfieEdge}` : `0.5px solid ${LOOP.dividerDk}`,
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <div style={{ fontFamily: SF, fontSize: 17, fontWeight: 700, color: LOOP.textPriDk }}>{name}</div>
          <div style={{ fontFamily: SF, fontSize: 13, color: LOOP.textSecDk, marginTop: 2 }}>{meta}</div>
        </div>
        {pinned && (
          <div style={{
            fontFamily: SF, fontSize: 10, fontWeight: 700, letterSpacing: 0.6,
            textTransform: 'uppercase', color: LOOP.alfie,
            padding: '4px 8px', borderRadius: 999,
            background: 'rgba(110,139,110,0.15)',
          }}>Top match</div>
        )}
      </div>

      <div style={{
        display: 'flex', gap: 16, marginTop: 10,
        fontFamily: SFMONO, fontSize: 12, color: LOOP.textPriDk,
      }}>
        <span><span style={{ color: LOOP.textSecDk }}>$ </span>{price}</span>
        <span><span style={{ color: LOOP.textSecDk }}>★ </span>{rating} <span style={{ color: LOOP.textSecDk, fontSize: 11 }}>({ratingCount})</span></span>
        <span style={{ color: LOOP.alfieEdge, fontWeight: 700 }}>{avail}</span>
      </div>

      {/* per-member distance */}
      <div style={{
        marginTop: 12, padding: '10px 12px',
        background: 'rgba(255,255,255,0.04)', borderRadius: 10,
      }}>
        <div style={{
          fontFamily: SF, fontSize: 10, fontWeight: 600, letterSpacing: 0.5,
          textTransform: 'uppercase', color: LOOP.textSecDk, marginBottom: 8,
        }}>Travel time</div>
        <div style={{
          display: 'grid', gridTemplateColumns: 'auto 1fr auto', gap: '6px 10px',
          alignItems: 'center', fontFamily: SF, fontSize: 13,
        }}>
          {distances.map(([who, from, mins]) => (
            <React.Fragment key={who}>
              <Avatar name={who} size={20} dark={dark}/>
              <span style={{ color: LOOP.textPriDk }}><span style={{ fontWeight: 500 }}>{who}</span> <span style={{ color: LOOP.textSecDk }}>· {from}</span></span>
              <span style={{ fontFamily: SFMONO, fontSize: 12, color: LOOP.textSecDk }}>{mins}</span>
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}

function CollapsedRestoCard({ name, meta, avail }) {
  return (
    <div style={{
      borderRadius: 12, padding: '10px 14px',
      background: '#22262A',
      border: `0.5px solid ${LOOP.dividerDk}`,
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    }}>
      <div>
        <div style={{ fontFamily: SF, fontSize: 15, fontWeight: 600, color: LOOP.textPriDk }}>{name}</div>
        <div style={{ fontFamily: SF, fontSize: 12, color: LOOP.textSecDk, marginTop: 2 }}>{meta}</div>
      </div>
      <div style={{ fontFamily: SFMONO, fontSize: 11, color: LOOP.textPriDk, fontWeight: 600 }}>{avail}</div>
    </div>
  );
}

// ─── Screen 12 — plan object (dark) ─────────────────────────────────────

function Screen12Plan() {
  const dark = true;
  return (
    <SheetFrame dark={dark} behind={<FauxChatBehind dark={dark}/>} height="88%">
      <div style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '4px 18px 14px',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <AlfieGlyph size={22}/>
            <div>
              <div style={{ fontFamily: SF, fontSize: 17, fontWeight: 700, color: LOOP.textPriDk }}>Friday dinner</div>
              <div style={{ fontFamily: SF, fontSize: 12, color: LOOP.textSecDk, marginTop: 1 }}>Plan · everyone can edit</div>
            </div>
          </div>
          <span style={{ fontFamily: SF, fontSize: 15, color: LOOP.alfieEdge, fontWeight: 600 }}>Done</span>
        </div>

        {/* Status pill */}
        <div style={{ padding: '0 18px 14px' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            padding: '5px 10px', borderRadius: 999,
            background: 'rgba(110,139,110,0.18)',
            fontFamily: SF, fontSize: 11, fontWeight: 600, color: LOOP.alfieEdge,
            letterSpacing: 0.4, textTransform: 'uppercase',
          }}>
            <div style={{ width: 6, height: 6, borderRadius: 3, background: LOOP.alfieEdge }}/>
            Ready to confirm · 3 of 4 in
          </div>
        </div>

        {/* Plan fields */}
        <div style={{ padding: '0 18px', display: 'flex', flexDirection: 'column', gap: 1 }}>
          <PlanField label="Type" value="Dinner" dark/>
          <PlanField label="Date" value="Fri, May 15" dark mono/>
          <PlanField label="Time" value="6:15 PM" dark mono editable/>
          <PlanField label="Area" value="Civic Center / lower Hayes" dark editable/>
          <PlanField label="Cuisine" value="Thai" dark editable/>
        </div>

        <SectionLabel dark style={{ marginTop: 14 }}>Shortlist</SectionLabel>
        <div style={{ padding: '0 18px', display: 'flex', flexDirection: 'column', gap: 8 }}>
          <RestaurantCard rank="1" name="Lers Ros Hayes" meta="Thai · 0.3 mi" price="$$" rating="4.6" avail="6:15 · 4 seats" pinned dark/>
          <RestaurantCard rank="2" name="Kin Khao" meta="Thai · 0.6 mi" price="$$$" rating="4.5" avail="6:30" dark/>
          <RestaurantCard rank="3" name="Larb Prig" meta="Thai · 0.8 mi" price="$$" rating="4.4" avail="6:00" dark/>
        </div>

        <SectionLabel dark style={{ marginTop: 14 }}>Who's in</SectionLabel>
        <div style={{ padding: '0 18px', display: 'flex', flexDirection: 'column', gap: 8 }}>
          {[
            ['Maya', 'in', '6:15 works'],
            ['Jay', 'in', 'said 6:30, ok with 6:15'],
            ['Sam', 'in', 'wants early'],
            ['Riya', 'pending', '—'],
          ].map(([who, status, note]) => (
            <div key={who} style={{
              display: 'flex', alignItems: 'center', gap: 10, padding: '8px 12px',
              borderRadius: 10, background: '#22262A',
              border: `0.5px solid ${LOOP.dividerDk}`,
            }}>
              <Avatar name={who} size={26} dark/>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontFamily: SF, fontSize: 14, fontWeight: 500, color: LOOP.textPriDk }}>{who}</div>
                <div style={{ fontFamily: SF, fontSize: 12, color: LOOP.textSecDk }}>{note}</div>
              </div>
              <span style={{
                fontFamily: SF, fontSize: 11, fontWeight: 700, letterSpacing: 0.5, textTransform: 'uppercase',
                color: status === 'in' ? LOOP.alfieEdge : LOOP.warn,
              }}>{status}</span>
            </div>
          ))}
        </div>

        <div style={{ flex: 1 }}/>
        <div style={{ padding: '12px 18px 22px' }}>
          <button style={{
            all: 'unset', display: 'block', textAlign: 'center', width: '100%',
            padding: '14px', borderRadius: 12, boxSizing: 'border-box',
            background: LOOP.alfie, color: '#fff',
            fontFamily: SF, fontSize: 15, fontWeight: 700,
          }}>Lock plan & post to chat</button>
        </div>
      </div>
    </SheetFrame>
  );
}

function PlanField({ label, value, dark = false, mono, editable }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '12px 14px',
      background: dark ? '#22262A' : '#fff',
      borderBottom: `0.5px solid ${dark ? LOOP.dividerDk : LOOP.divider}`,
    }}>
      <span style={{ fontFamily: SF, fontSize: 13, color: dark ? LOOP.textSecDk : LOOP.textSec, fontWeight: 500 }}>{label}</span>
      <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{
          fontFamily: mono ? SFMONO : SF, fontSize: 14, fontWeight: 600,
          color: dark ? LOOP.textPriDk : LOOP.textPri,
        }}>{value}</span>
        {editable && (
          <svg width="13" height="13" viewBox="0 0 13 13" fill="none" stroke={dark ? LOOP.textSecDk : LOOP.textSec} strokeWidth="1.4">
            <path d="M2 11l1-3 6-6 2 2-6 6-3 1z" strokeLinejoin="round"/>
          </svg>
        )}
      </span>
    </div>
  );
}

Object.assign(window, {
  SheetFrame, FauxChatBehind,
  Screen3Settings, Screen3SettingsExpanded,
  Screen11Compact, Screen11Expanded,
  Screen12Plan,
});
