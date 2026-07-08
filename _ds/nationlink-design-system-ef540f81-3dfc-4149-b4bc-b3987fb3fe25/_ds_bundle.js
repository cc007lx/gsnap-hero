/* @ds-bundle: {"format":3,"namespace":"NationlinkDesignSystem_ef540f","components":[{"name":"Badge","sourcePath":"components/Badge/Badge.jsx"},{"name":"Button","sourcePath":"components/Button/Button.jsx"},{"name":"Eyebrow","sourcePath":"components/Eyebrow/Eyebrow.jsx"},{"name":"StatCard","sourcePath":"components/StatCard/StatCard.jsx"}],"sourceHashes":{"components/Badge/Badge.jsx":"78acf0e65715","components/Button/Button.jsx":"fa56aa7d1b9e","components/Eyebrow/Eyebrow.jsx":"a813e2518251","components/StatCard/StatCard.jsx":"5f1d2147726f","ui_kits/console/Components.jsx":"3d4ebfcc2940","ui_kits/console/Screens.jsx":"297fffdde833","ui_kits/console/Shell.jsx":"b95b350f6afd","ui_kits/marketing/Header.jsx":"f76666dec90c","ui_kits/marketing/Sections.jsx":"41dae3918e7b"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.NationlinkDesignSystem_ef540f = window.NationlinkDesignSystem_ef540f || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/Badge/Badge.jsx
try { (() => {
/* @jsx React.createElement */

/**
 * Status badge. Settled/pending/failed/review map to the brand's semantic
 * colours. Amber (pending) never appears as a standalone accent elsewhere â€”
 * here it is licensed as a status only.
 */
function Badge({
  kind = 'review',
  children
}) {
  const styles = {
    settled: {
      bg: 'rgba(31,138,91,0.12)',
      fg: '#1F8A5B',
      dot: '#1F8A5B',
      label: 'Settled'
    },
    pending: {
      bg: 'rgba(245,166,35,0.16)',
      fg: '#8A5A00',
      dot: '#F5A623',
      label: 'Pending'
    },
    failed: {
      bg: 'rgba(240,62,27,0.10)',
      fg: '#F03E1B',
      dot: '#F03E1B',
      label: 'Failed'
    },
    review: {
      bg: 'rgba(46,72,123,0.10)',
      fg: '#2E487B',
      dot: '#2E487B',
      label: 'In review'
    },
    info: {
      bg: 'rgba(46,72,123,0.10)',
      fg: '#2E487B',
      dot: null,
      label: 'Info'
    }
  };
  const s = styles[kind] || styles.review;
  const children_ = [];
  if (s.dot) children_.push(React.createElement('span', {
    key: 'dot',
    style: {
      width: 6,
      height: 6,
      borderRadius: '50%',
      background: s.dot
    }
  }));
  children_.push(children || s.label);
  return React.createElement('span', {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      padding: '4px 9px',
      borderRadius: 4,
      background: s.bg,
      color: s.fg,
      fontFamily: "'Nunito', sans-serif",
      fontWeight: 800,
      fontSize: 10,
      letterSpacing: '1.2px',
      textTransform: 'uppercase'
    }
  }, children_);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/Badge/Badge.jsx", error: String((e && e.message) || e) }); }

// components/Button/Button.jsx
try { (() => {
/* @jsx React.createElement */

/**
 * Nationlink primary action button.
 * Nunito ExtraBold, 4px radius, ease-out 150ms. Flame is reserved for the
 * single primary action per view; use navy/ghost for secondary actions.
 */
function Button({
  variant = 'primary',
  children,
  onClick,
  type = 'button'
}) {
  const base = {
    fontFamily: "'Nunito', sans-serif",
    fontWeight: 800,
    fontSize: 13,
    letterSpacing: '0.5px',
    textTransform: 'uppercase',
    padding: '12px 22px',
    borderRadius: 4,
    border: 'none',
    cursor: 'pointer',
    lineHeight: 1,
    transition: 'background 150ms ease-out, box-shadow 150ms ease-out'
  };
  const variants = {
    primary: {
      background: '#F03E1B',
      color: '#fff'
    },
    navy: {
      background: '#2E487B',
      color: '#fff'
    },
    ghost: {
      background: 'transparent',
      color: '#2E487B',
      border: '1.5px solid #2E487B',
      padding: '10.5px 20.5px'
    },
    gradient: {
      background: 'linear-gradient(90deg,#F5A623,#F26B3A,#F03E1B)',
      color: '#fff'
    }
  };
  const style = Object.assign({}, base, variants[variant] || variants.primary);
  return React.createElement('button', {
    type,
    onClick,
    style
  }, children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/Button/Button.jsx", error: String((e && e.message) || e) }); }

// components/Eyebrow/Eyebrow.jsx
try { (() => {
/* @jsx React.createElement */

/**
 * Eyebrow / section label. Nunito ExtraBold, 10px, 3px tracking, ALL CAPS.
 * The recurring section-marker used across marketing and console surfaces,
 * e.g. "PRODUCT OVERVIEW Â· STAGE 2".
 */
function Eyebrow({
  children,
  onDark = false
}) {
  return React.createElement('div', {
    style: {
      fontFamily: "'Nunito', sans-serif",
      fontWeight: 800,
      fontSize: 10,
      letterSpacing: '3px',
      textTransform: 'uppercase',
      color: onDark ? '#F5A623' : '#8A96B4'
    }
  }, children);
}
Object.assign(__ds_scope, { Eyebrow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/Eyebrow/Eyebrow.jsx", error: String((e && e.message) || e) }); }

// components/StatCard/StatCard.jsx
try { (() => {
/* @jsx React.createElement */

/**
 * KPI stat card. White surface, navy-tinted shadow, Nunito Black value.
 * Delta shows green â†‘ for positive, Flame â†“ for negative â€” Amber is not used
 * here so the â†‘ growth signal stays unambiguous.
 */
function StatCard({
  label,
  value,
  delta,
  deltaPositive = true
}) {
  const children = [React.createElement('div', {
    key: 'l',
    style: {
      fontFamily: "'Nunito', sans-serif",
      fontWeight: 800,
      fontSize: 9.5,
      letterSpacing: '2px',
      textTransform: 'uppercase',
      color: '#8A96B4'
    }
  }, label), React.createElement('div', {
    key: 'v',
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 10
    }
  }, React.createElement('div', {
    style: {
      fontFamily: "'Nunito', sans-serif",
      fontWeight: 900,
      fontSize: 26,
      color: '#202C4B',
      letterSpacing: '-0.6px',
      lineHeight: 1
    }
  }, value), delta ? React.createElement('span', {
    style: {
      fontFamily: "'Nunito', sans-serif",
      fontWeight: 800,
      fontSize: 11,
      color: deltaPositive ? '#1F8A5B' : '#F03E1B'
    }
  }, (deltaPositive ? 'â†‘ ' : 'â†“ ') + delta) : null)];
  return React.createElement('div', {
    style: {
      background: '#fff',
      borderRadius: 8,
      padding: '18px 20px',
      border: '1px solid rgba(46,72,123,0.10)',
      boxShadow: '0 1px 4px rgba(46,72,123,0.06)',
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }
  }, children);
}
Object.assign(__ds_scope, { StatCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/StatCard/StatCard.jsx", error: String((e && e.message) || e) }); }

// ui_kits/console/Components.jsx
try { (() => {
/* @jsx React.createElement */

function StatCard({
  label,
  value,
  delta,
  deltaPositive = true
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#fff',
      borderRadius: 8,
      padding: '18px 20px',
      border: '1px solid rgba(43,75,142,0.10)',
      boxShadow: '0 1px 4px rgba(43,75,142,0.06)',
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'Nunito',
      fontWeight: 800,
      fontSize: 9.5,
      letterSpacing: '2px',
      textTransform: 'uppercase',
      color: '#8A96B4'
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'Nunito',
      fontWeight: 900,
      fontSize: 26,
      color: '#202C4B',
      letterSpacing: '-0.6px',
      lineHeight: 1
    }
  }, value), delta && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'Nunito',
      fontWeight: 800,
      fontSize: 11,
      color: deltaPositive ? '#1F8A5B' : '#F03E1B'
    }
  }, deltaPositive ? 'â†‘' : 'â†“', " ", delta)));
}
function StatusBadge({
  kind
}) {
  const styles = {
    settled: {
      bg: 'rgba(31,138,91,0.12)',
      fg: '#1F8A5B',
      dot: '#1F8A5B',
      label: 'Settled'
    },
    pending: {
      bg: 'rgba(245,166,35,0.16)',
      fg: '#8A5A00',
      dot: '#F5A623',
      label: 'Pending'
    },
    failed: {
      bg: 'rgba(240,62,27,0.10)',
      fg: '#F03E1B',
      dot: '#F03E1B',
      label: 'Failed'
    },
    review: {
      bg: 'rgba(43,75,142,0.10)',
      fg: '#2B4B8E',
      dot: '#2B4B8E',
      label: 'In review'
    }
  };
  const s = styles[kind] || styles.review;
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      padding: '4px 9px',
      borderRadius: 4,
      background: s.bg,
      color: s.fg,
      fontFamily: 'Nunito',
      fontWeight: 800,
      fontSize: 10,
      letterSpacing: '1.2px',
      textTransform: 'uppercase'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 6,
      height: 6,
      borderRadius: '50%',
      background: s.dot
    }
  }), s.label);
}
function BatchTable({
  rows,
  onSelect
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#fff',
      borderRadius: 8,
      border: '1px solid rgba(43,75,142,0.10)',
      boxShadow: '0 1px 4px rgba(43,75,142,0.06)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1.4fr 1.1fr 1fr 1.2fr 1fr 0.8fr',
      padding: '12px 20px',
      gap: 14,
      background: '#F5F6FA',
      borderBottom: '1px solid rgba(43,75,142,0.08)',
      fontFamily: 'Nunito',
      fontWeight: 800,
      fontSize: 9.5,
      letterSpacing: '2px',
      textTransform: 'uppercase',
      color: '#8A96B4'
    }
  }, /*#__PURE__*/React.createElement("div", null, "Batch ref"), /*#__PURE__*/React.createElement("div", null, "Type"), /*#__PURE__*/React.createElement("div", null, "Recipients"), /*#__PURE__*/React.createElement("div", null, "Amount"), /*#__PURE__*/React.createElement("div", null, "Status"), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'right'
    }
  })), rows.map((r, idx) => /*#__PURE__*/React.createElement("div", {
    key: r.ref,
    style: {
      display: 'grid',
      gridTemplateColumns: '1.4fr 1.1fr 1fr 1.2fr 1fr 0.8fr',
      padding: '14px 20px',
      gap: 14,
      alignItems: 'center',
      borderBottom: idx === rows.length - 1 ? 'none' : '1px solid rgba(43,75,142,0.06)',
      fontFamily: 'Poppins',
      fontSize: 13,
      color: '#202C4B'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'ui-monospace, Menlo, monospace',
      fontSize: 12,
      fontWeight: 600,
      color: '#2B4B8E'
    }
  }, r.ref), /*#__PURE__*/React.createElement("div", null, r.type), /*#__PURE__*/React.createElement("div", null, r.recipients.toLocaleString('en-PH')), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'Nunito',
      fontWeight: 800,
      fontSize: 13,
      color: '#202C4B'
    }
  }, "\u20B1", r.amount.toLocaleString('en-PH', {
    minimumFractionDigits: 2
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(StatusBadge, {
    kind: r.status
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'right'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => onSelect && onSelect(r),
    style: {
      background: 'transparent',
      border: 'none',
      cursor: 'pointer',
      fontFamily: 'Nunito',
      fontWeight: 800,
      fontSize: 10.5,
      letterSpacing: '1.5px',
      textTransform: 'uppercase',
      color: '#2B4B8E'
    }
  }, "View \u2192")))));
}
function PrimaryButton({
  children,
  onClick,
  icon
}) {
  return /*#__PURE__*/React.createElement("button", {
    onClick: onClick,
    style: {
      background: '#F03E1B',
      color: '#fff',
      fontFamily: 'Nunito',
      fontWeight: 800,
      fontSize: 12,
      letterSpacing: '0.5px',
      textTransform: 'uppercase',
      padding: '11px 18px',
      borderRadius: 4,
      border: 'none',
      cursor: 'pointer',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      transition: 'background 150ms ease-out'
    }
  }, icon && /*#__PURE__*/React.createElement(ConsoleIcon, {
    name: icon,
    stroke: "#fff",
    size: 16
  }), children);
}
function GhostButton({
  children,
  onClick,
  icon
}) {
  return /*#__PURE__*/React.createElement("button", {
    onClick: onClick,
    style: {
      background: '#fff',
      color: '#2B4B8E',
      fontFamily: 'Nunito',
      fontWeight: 800,
      fontSize: 12,
      letterSpacing: '0.5px',
      textTransform: 'uppercase',
      padding: '10px 16px',
      borderRadius: 4,
      border: '1.5px solid rgba(43,75,142,0.25)',
      cursor: 'pointer',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8
    }
  }, icon && /*#__PURE__*/React.createElement(ConsoleIcon, {
    name: icon,
    stroke: "#2B4B8E",
    size: 16
  }), children);
}
function VolumeChart() {
  // Decorative: SVG bar chart, navy fills, amber for current
  const data = [42, 38, 51, 47, 62, 58, 71, 68, 79, 84, 92, 88];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const max = Math.max(...data);
  const w = 560,
    h = 180,
    pad = 28;
  const bw = (w - pad * 2) / data.length - 8;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#fff',
      borderRadius: 8,
      padding: '20px 24px',
      border: '1px solid rgba(43,75,142,0.10)',
      boxShadow: '0 1px 4px rgba(43,75,142,0.06)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'Nunito',
      fontWeight: 800,
      fontSize: 9.5,
      letterSpacing: '2px',
      textTransform: 'uppercase',
      color: '#8A96B4'
    }
  }, "Disbursement volume"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'Nunito',
      fontWeight: 700,
      fontSize: 16,
      color: '#202C4B',
      marginTop: 2
    }
  }, "Last 12 months \xB7 \u20B1 Millions")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8
    }
  }, ['12M', '6M', '30D'].map((p, i) => /*#__PURE__*/React.createElement("button", {
    key: p,
    style: {
      padding: '5px 12px',
      borderRadius: 4,
      border: '1px solid rgba(43,75,142,0.18)',
      background: i === 0 ? '#2B4B8E' : '#fff',
      color: i === 0 ? '#fff' : '#2B4B8E',
      fontFamily: 'Nunito',
      fontWeight: 800,
      fontSize: 10,
      letterSpacing: '1.5px',
      cursor: 'pointer'
    }
  }, p)))), /*#__PURE__*/React.createElement("svg", {
    viewBox: `0 0 ${w} ${h}`,
    width: "100%",
    height: h
  }, data.map((v, i) => {
    const bh = v / max * (h - pad * 2);
    const x = pad + i * ((w - pad * 2) / data.length);
    const y = h - pad - bh;
    const isLast = i === data.length - 1;
    return /*#__PURE__*/React.createElement("g", {
      key: i
    }, /*#__PURE__*/React.createElement("rect", {
      x: x,
      y: y,
      width: bw,
      height: bh,
      rx: 2,
      fill: isLast ? 'url(#warmbar)' : '#2B4B8E',
      opacity: isLast ? 1 : 0.55 + i / data.length * 0.4
    }), /*#__PURE__*/React.createElement("text", {
      x: x + bw / 2,
      y: h - pad + 14,
      fontFamily: "Poppins",
      fontSize: "9",
      fill: "#8A96B4",
      textAnchor: "middle"
    }, months[i]));
  }), /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("linearGradient", {
    id: "warmbar",
    x1: "0",
    x2: "0",
    y1: "1",
    y2: "0"
  }, /*#__PURE__*/React.createElement("stop", {
    offset: "0%",
    stopColor: "#F5A623"
  }), /*#__PURE__*/React.createElement("stop", {
    offset: "50%",
    stopColor: "#F26B3A"
  }), /*#__PURE__*/React.createElement("stop", {
    offset: "100%",
    stopColor: "#F03E1B"
  })))));
}
Object.assign(window, {
  StatCard,
  StatusBadge,
  BatchTable,
  PrimaryButton,
  GhostButton,
  VolumeChart
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/console/Components.jsx", error: String((e && e.message) || e) }); }

// ui_kits/console/Screens.jsx
try { (() => {
/* @jsx React.createElement */

const SAMPLE_BATCHES = [{
  ref: 'NL-DSB-2026-0414-A1',
  type: 'Salary payroll',
  recipients: 312,
  amount: 1842500.00,
  status: 'settled'
}, {
  ref: 'NL-DSB-2026-0414-B2',
  type: 'Loan disbursal',
  recipients: 84,
  amount: 624000.00,
  status: 'pending'
}, {
  ref: 'NL-DSB-2026-0413-C7',
  type: 'Member benefits',
  recipients: 1208,
  amount: 362400.00,
  status: 'review'
}, {
  ref: 'NL-DSB-2026-0413-A4',
  type: 'Salary payroll',
  recipients: 246,
  amount: 1452800.00,
  status: 'settled'
}, {
  ref: 'NL-DSB-2026-0412-D1',
  type: 'Loan disbursal',
  recipients: 52,
  amount: 410000.00,
  status: 'failed'
}];
function OverviewScreen({
  onCreateBatch
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 32,
      display: 'flex',
      flexDirection: 'column',
      gap: 24
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'Poppins',
      fontSize: 13.5,
      color: '#202C4B',
      margin: '2px 0 0',
      maxWidth: 540,
      lineHeight: 1.6
    }
  }, "Welcome back, Jose. ", /*#__PURE__*/React.createElement("b", null, "3 batches"), " require your approval before the 4 PM cut-off.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(GhostButton, {
    icon: "download"
  }, "Export CSV"), /*#__PURE__*/React.createElement(PrimaryButton, {
    icon: "plus",
    onClick: onCreateBatch
  }, "New disbursement"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr 1fr 1fr',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(StatCard, {
    label: "Routed this month",
    value: "\u20B14.69M",
    delta: "12.4%"
  }), /*#__PURE__*/React.createElement(StatCard, {
    label: "Active members",
    value: "38,402",
    delta: "2.1%"
  }), /*#__PURE__*/React.createElement(StatCard, {
    label: "Pending approvals",
    value: "3",
    delta: ""
  }), /*#__PURE__*/React.createElement(StatCard, {
    label: "Failed (24h)",
    value: "1",
    delta: "0.4%",
    deltaPositive: false
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1.6fr 1fr',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(VolumeChart, null), /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#2B4B8E',
      color: '#fff',
      borderRadius: 8,
      padding: '24px',
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'Nunito',
      fontWeight: 800,
      fontSize: 9.5,
      letterSpacing: '2.5px',
      textTransform: 'uppercase',
      color: '#F5A623'
    }
  }, "BancNet Switch"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'Nunito',
      fontWeight: 700,
      fontSize: 18
    }
  }, "Settlement window"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'Nunito',
      fontWeight: 900,
      fontSize: 36,
      letterSpacing: '-0.8px',
      color: '#F5A623'
    }
  }, "4:00 PM"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'Poppins',
      fontSize: 12,
      lineHeight: 1.6,
      color: 'rgba(255,255,255,0.78)'
    }
  }, "Next cut-off in ", /*#__PURE__*/React.createElement("b", {
    style: {
      color: '#fff'
    }
  }, "2h 14m"), ". Batches submitted after will route on the next business-day window."), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'auto',
      paddingTop: 16,
      borderTop: '1px solid rgba(255,255,255,0.12)',
      display: 'flex',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'Poppins',
      fontSize: 11,
      color: 'rgba(255,255,255,0.6)'
    }
  }, "Network status"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'Nunito',
      fontWeight: 800,
      fontSize: 11,
      color: '#7DD8A8',
      display: 'flex',
      alignItems: 'center',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 8,
      height: 8,
      borderRadius: '50%',
      background: '#7DD8A8'
    }
  }), "OPERATIONAL")))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'Nunito',
      fontWeight: 700,
      fontSize: 18,
      color: '#202C4B',
      margin: 0
    }
  }, "Recent batches"), /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      fontFamily: 'Nunito',
      fontWeight: 800,
      fontSize: 11,
      letterSpacing: '1.5px',
      textTransform: 'uppercase',
      color: '#2B4B8E',
      textDecoration: 'none'
    }
  }, "View all \u2192")), /*#__PURE__*/React.createElement(BatchTable, {
    rows: SAMPLE_BATCHES,
    onSelect: () => {}
  })));
}
function NewBatchModal({
  open,
  onClose,
  onSubmit
}) {
  if (!open) return null;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'fixed',
      inset: 0,
      background: 'rgba(20,26,41,0.5)',
      display: 'grid',
      placeItems: 'center',
      zIndex: 50
    },
    onClick: onClose
  }, /*#__PURE__*/React.createElement("div", {
    onClick: e => e.stopPropagation(),
    style: {
      width: 520,
      background: '#fff',
      borderRadius: 12,
      boxShadow: '0 8px 32px rgba(43,75,142,0.16)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: 4,
      background: 'linear-gradient(90deg,#F5A623,#F26B3A,#F03E1B)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '24px 28px 20px',
      borderBottom: '1px solid rgba(43,75,142,0.08)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'Nunito',
      fontWeight: 800,
      fontSize: 9.5,
      letterSpacing: '2.5px',
      textTransform: 'uppercase',
      color: '#8A96B4'
    }
  }, "New disbursement"), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: 'Nunito',
      fontWeight: 800,
      fontSize: 22,
      color: '#202C4B',
      margin: '4px 0 0'
    }
  }, "Create a batch")), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '24px 28px',
      display: 'flex',
      flexDirection: 'column',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(Field, {
    label: "Disbursement type"
  }, /*#__PURE__*/React.createElement("select", {
    style: selStyle
  }, /*#__PURE__*/React.createElement("option", null, "Salary payroll"), /*#__PURE__*/React.createElement("option", null, "Loan disbursement"), /*#__PURE__*/React.createElement("option", null, "Member benefits"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement(Field, {
    label: "Schedule"
  }, /*#__PURE__*/React.createElement("input", {
    type: "date",
    defaultValue: "2026-05-08",
    style: selStyle
  })), /*#__PURE__*/React.createElement(Field, {
    label: "Source account"
  }, /*#__PURE__*/React.createElement("select", {
    style: selStyle
  }, /*#__PURE__*/React.createElement("option", null, "Operating \xB7 ****4218"), /*#__PURE__*/React.createElement("option", null, "Trust \xB7 ****0091")))), /*#__PURE__*/React.createElement(Field, {
    label: "Recipient list"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '18px',
      borderRadius: 6,
      border: '1.5px dashed rgba(43,75,142,0.24)',
      background: '#F5F6FA',
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(ConsoleIcon, {
    name: "download",
    stroke: "#2B4B8E",
    size: 20
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'Poppins',
      fontSize: 13,
      fontWeight: 600,
      color: '#202C4B'
    }
  }, "Drop CSV here"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'Poppins',
      fontSize: 11,
      color: '#8A96B4'
    }
  }, "BSP-template format \xB7 max 10,000 rows"))))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '18px 28px',
      borderTop: '1px solid rgba(43,75,142,0.08)',
      display: 'flex',
      justifyContent: 'flex-end',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(GhostButton, {
    onClick: onClose
  }, "Cancel"), /*#__PURE__*/React.createElement(PrimaryButton, {
    onClick: onSubmit,
    icon: "check"
  }, "Submit for approval"))));
}
const selStyle = {
  width: '100%',
  padding: '10px 12px',
  borderRadius: 4,
  border: '1.5px solid rgba(43,75,142,0.18)',
  fontFamily: 'Poppins',
  fontSize: 13,
  color: '#202C4B',
  background: '#fff',
  outline: 'none'
};
function Field({
  label,
  children
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("label", {
    style: {
      fontFamily: 'Nunito',
      fontWeight: 800,
      fontSize: 9.5,
      letterSpacing: '2px',
      textTransform: 'uppercase',
      color: '#202C4B'
    }
  }, label), children);
}
Object.assign(window, {
  OverviewScreen,
  NewBatchModal,
  SAMPLE_BATCHES
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/console/Screens.jsx", error: String((e && e.message) || e) }); }

// ui_kits/console/Shell.jsx
try { (() => {
/* @jsx React.createElement */
const {
  useState
} = React;
function ConsoleIcon({
  name,
  stroke = '#2B4B8E',
  size = 20
}) {
  const c = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke,
    strokeWidth: 1.75,
    strokeLinecap: 'round',
    strokeLinejoin: 'round'
  };
  const paths = {
    home: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M3 12 12 3l9 9"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M5 10v10h14V10"
    })),
    send: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M22 2 11 13"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M22 2 15 22l-4-9-9-4 20-7Z"
    })),
    card: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("rect", {
      x: "2",
      y: "6",
      width: "20",
      height: "12",
      rx: "2"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M2 10h20"
    })),
    users: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "9",
      cy: "7",
      r: "4"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M22 21v-2a4 4 0 0 0-3-3.87"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M16 3.13a4 4 0 0 1 0 7.75"
    })),
    chart: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M3 3v18h18"
    }), /*#__PURE__*/React.createElement("path", {
      d: "m7 14 4-4 4 4 5-5"
    })),
    cog: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("circle", {
      cx: "12",
      cy: "12",
      r: "3"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"
    })),
    bell: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M10.3 21a1.94 1.94 0 0 0 3.4 0"
    })),
    search: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("circle", {
      cx: "11",
      cy: "11",
      r: "8"
    }), /*#__PURE__*/React.createElement("path", {
      d: "m21 21-4.3-4.3"
    })),
    bolt: /*#__PURE__*/React.createElement("path", {
      d: "M13 2 4 14h7l-1 8 9-12h-7l1-8z"
    }),
    plus: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M12 5v14"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M5 12h14"
    })),
    download: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"
    }), /*#__PURE__*/React.createElement("path", {
      d: "m7 10 5 5 5-5"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M12 15V3"
    })),
    check: /*#__PURE__*/React.createElement("path", {
      d: "M20 6 9 17l-5-5"
    }),
    arrow: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M5 12h14"
    }), /*#__PURE__*/React.createElement("path", {
      d: "m12 5 7 7-7 7"
    })),
    file: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
      d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M14 2v6h6"
    }))
  };
  return /*#__PURE__*/React.createElement("svg", c, paths[name] || paths.home);
}
function Sidebar({
  active,
  onNav
}) {
  const items = [{
    k: 'home',
    label: 'Overview'
  }, {
    k: 'send',
    label: 'Disbursements'
  }, {
    k: 'card',
    label: 'Cards'
  }, {
    k: 'users',
    label: 'Members'
  }, {
    k: 'chart',
    label: 'Reports'
  }, {
    k: 'file',
    label: 'Compliance'
  }, {
    k: 'cog',
    label: 'Settings'
  }];
  return /*#__PURE__*/React.createElement("aside", {
    style: {
      width: 240,
      background: '#141a29',
      color: '#fff',
      padding: '20px 0',
      display: 'flex',
      flexDirection: 'column',
      gap: 4,
      borderRight: '1px solid rgba(255,255,255,0.05)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '4px 22px 22px'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo/nationlink-logo-white.png",
    alt: "nationlink",
    style: {
      height: 28,
      width: 'auto',
      display: 'block'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 14px 6px',
      fontFamily: 'Nunito',
      fontWeight: 800,
      fontSize: 9,
      letterSpacing: '2.5px',
      textTransform: 'uppercase',
      color: 'rgba(255,255,255,0.4)'
    }
  }, "Operator Console"), items.map(i => {
    const on = active === i.k;
    return /*#__PURE__*/React.createElement("button", {
      key: i.k,
      onClick: () => onNav(i.k),
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        padding: '10px 22px',
        margin: '0 8px',
        background: on ? 'rgba(245,166,35,0.08)' : 'transparent',
        border: 'none',
        borderLeft: on ? '3px solid #F5A623' : '3px solid transparent',
        color: on ? '#fff' : 'rgba(255,255,255,0.7)',
        fontFamily: 'Poppins',
        fontSize: 13,
        fontWeight: on ? 600 : 400,
        cursor: 'pointer',
        textAlign: 'left',
        borderRadius: '0 4px 4px 0',
        transition: 'background 150ms ease-out, color 150ms ease-out'
      }
    }, /*#__PURE__*/React.createElement(ConsoleIcon, {
      name: i.k,
      stroke: on ? '#F5A623' : 'rgba(255,255,255,0.7)',
      size: 18
    }), i.label);
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'auto',
      padding: '20px 22px',
      borderTop: '1px solid rgba(255,255,255,0.06)',
      display: 'flex',
      alignItems: 'center',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 32,
      height: 32,
      borderRadius: 4,
      background: '#2B4B8E',
      display: 'grid',
      placeItems: 'center',
      fontFamily: 'Nunito',
      fontWeight: 800,
      fontSize: 12,
      color: '#fff'
    }
  }, "JR"), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'Poppins',
      fontSize: 12,
      fontWeight: 600,
      color: '#fff'
    }
  }, "Jose Reyes"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'Poppins',
      fontSize: 10.5,
      color: 'rgba(255,255,255,0.5)',
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, "Coop Bank of Bohol"))));
}
function TopBar({
  title,
  eyebrow
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '18px 32px',
      background: '#fff',
      borderBottom: '1px solid rgba(43,75,142,0.10)'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'Nunito',
      fontWeight: 800,
      fontSize: 9.5,
      letterSpacing: '2.5px',
      textTransform: 'uppercase',
      color: '#8A96B4'
    }
  }, eyebrow), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: 'Nunito',
      fontWeight: 800,
      fontSize: 22,
      color: '#202C4B',
      margin: '2px 0 0',
      letterSpacing: '-0.3px'
    }
  }, title)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      padding: '8px 12px',
      borderRadius: 4,
      background: '#F5F6FA',
      border: '1px solid rgba(43,75,142,0.10)',
      width: 280
    }
  }, /*#__PURE__*/React.createElement(ConsoleIcon, {
    name: "search",
    stroke: "#8A96B4",
    size: 16
  }), /*#__PURE__*/React.createElement("input", {
    placeholder: "Search members, batches, references\u2026",
    style: {
      flex: 1,
      border: 'none',
      background: 'transparent',
      outline: 'none',
      fontFamily: 'Poppins',
      fontSize: 12.5,
      color: '#202C4B'
    }
  })), /*#__PURE__*/React.createElement("button", {
    style: {
      width: 36,
      height: 36,
      borderRadius: 4,
      background: '#fff',
      border: '1px solid rgba(43,75,142,0.18)',
      display: 'grid',
      placeItems: 'center',
      cursor: 'pointer',
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement(ConsoleIcon, {
    name: "bell",
    stroke: "#2B4B8E",
    size: 18
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: 7,
      right: 7,
      width: 7,
      height: 7,
      borderRadius: '50%',
      background: '#F03E1B'
    }
  }))));
}
Object.assign(window, {
  Sidebar,
  TopBar,
  ConsoleIcon
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/console/Shell.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing/Header.jsx
try { (() => {
/* @jsx React.createElement */
const {
  useState
} = React;
function Logo({
  white = false
}) {
  const R = typeof window !== 'undefined' && window.__resources || {};
  const src = white ? R.logoWhite || '../../assets/logo/nationlink-logo-white.png' : R.logoColor || '../../assets/logo/nationlink-logo.png';
  return /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      display: 'flex',
      alignItems: 'center',
      textDecoration: 'none'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: "nationlink",
    style: {
      height: 38,
      width: 'auto',
      display: 'block'
    }
  }));
}
function Header({
  active,
  onNav
}) {
  const items = ['Products', 'Stages', 'Compliance', 'About', 'Contact'];
  return /*#__PURE__*/React.createElement("header", null, /*#__PURE__*/React.createElement("div", {
    style: {
      height: 5,
      background: 'linear-gradient(90deg,#F5A623,#F26B3A,#F03E1B)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#2B4B8E',
      padding: '18px 64px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(Logo, {
    white: true
  }), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      gap: 32
    }
  }, items.map(i => /*#__PURE__*/React.createElement("a", {
    key: i,
    href: "#",
    onClick: e => {
      e.preventDefault();
      onNav && onNav(i);
    },
    style: {
      fontFamily: 'Poppins, sans-serif',
      fontSize: 13.5,
      color: active === i ? '#F5A623' : 'rgba(255,255,255,0.85)',
      textDecoration: 'none',
      fontWeight: 500,
      borderBottom: active === i ? '2px solid #F5A623' : '2px solid transparent',
      paddingBottom: 4,
      transition: 'color 150ms ease-out'
    }
  }, i))), /*#__PURE__*/React.createElement("button", {
    style: {
      background: '#F03E1B',
      color: '#fff',
      fontFamily: 'Nunito, sans-serif',
      fontWeight: 800,
      fontSize: 12,
      letterSpacing: '0.5px',
      textTransform: 'uppercase',
      padding: '11px 20px',
      borderRadius: 4,
      border: 'none',
      cursor: 'pointer'
    }
  }, "Open an Account")));
}
function Hero() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: '#2B4B8E',
      color: '#fff',
      padding: '72px 64px 96px',
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 720
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'Nunito, sans-serif',
      fontWeight: 800,
      fontSize: 10,
      letterSpacing: '3px',
      textTransform: 'uppercase',
      color: '#F5A623',
      marginBottom: 18
    }
  }, "BSP-Licensed EMI \xB7 Operator of Payment System"), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: 'Nunito, sans-serif',
      fontWeight: 900,
      fontSize: 56,
      letterSpacing: '-1.5px',
      textTransform: 'uppercase',
      lineHeight: 1.05,
      margin: '0 0 24px'
    }
  }, "Linking the nation,", /*#__PURE__*/React.createElement("br", null), "transforming lives"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'Poppins, sans-serif',
      fontSize: 16,
      lineHeight: 1.7,
      color: 'rgba(255,255,255,0.85)',
      maxWidth: 560,
      margin: '0 0 32px'
    }
  }, "Nationlink gives rural banks, cooperatives and microfinance NGOs the same payment rails as big banks \u2014 without the overhead or licensing burden."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("button", {
    style: {
      background: '#F03E1B',
      color: '#fff',
      fontFamily: 'Nunito, sans-serif',
      fontWeight: 800,
      fontSize: 13,
      letterSpacing: '0.5px',
      textTransform: 'uppercase',
      padding: '14px 26px',
      borderRadius: 4,
      border: 'none',
      cursor: 'pointer'
    }
  }, "Become a Partner"), /*#__PURE__*/React.createElement("button", {
    style: {
      background: 'transparent',
      color: '#fff',
      fontFamily: 'Nunito, sans-serif',
      fontWeight: 800,
      fontSize: 13,
      letterSpacing: '0.5px',
      textTransform: 'uppercase',
      padding: '14px 26px',
      borderRadius: 4,
      border: '1.5px solid rgba(255,255,255,0.5)',
      cursor: 'pointer'
    }
  }, "See How It Works"))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      right: 64,
      bottom: 96,
      display: 'flex',
      gap: 28,
      fontFamily: 'Poppins, sans-serif',
      fontSize: 11,
      color: 'rgba(255,255,255,0.7)'
    }
  }, /*#__PURE__*/React.createElement(Stat, {
    n: "84",
    label: "Partner Institutions"
  }), /*#__PURE__*/React.createElement(Stat, {
    n: "\u20B11.2B",
    label: "Routed Monthly"
  }), /*#__PURE__*/React.createElement(Stat, {
    n: "2.3M",
    label: "Member Accounts"
  })));
}
function Stat({
  n,
  label
}) {
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'Nunito, sans-serif',
      fontWeight: 900,
      fontSize: 26,
      color: '#F5A623',
      letterSpacing: '-0.5px',
      lineHeight: 1
    }
  }, n), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 6,
      textTransform: 'uppercase',
      letterSpacing: '1.5px',
      fontSize: 9,
      fontWeight: 700
    }
  }, label));
}
Object.assign(window, {
  Logo,
  Header,
  Hero
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing/Header.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing/Sections.jsx
try { (() => {
/* @jsx React.createElement */

function StagesSection() {
  const stages = [{
    n: 1,
    title: 'The Cashless Core',
    body: 'ATM card issuance, switch routing, balance inquiry, basic transfer.',
    icon: 'card'
  }, {
    n: 2,
    title: 'Modern Disbursement',
    body: 'Salary, loan, and benefit distribution direct to member accounts.',
    icon: 'send'
  }, {
    n: 3,
    title: 'Member Endpoints',
    body: 'In-app wallet, bills payment, and remittance for end users.',
    icon: 'wallet'
  }];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '96px 64px',
      background: '#fff'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      marginBottom: 56
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'Nunito',
      fontWeight: 800,
      fontSize: 10,
      letterSpacing: '3px',
      textTransform: 'uppercase',
      color: '#8A96B4',
      marginBottom: 14
    }
  }, "Adoption Path"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'Nunito',
      fontWeight: 800,
      fontSize: 34,
      color: '#202C4B',
      margin: 0,
      letterSpacing: '-0.5px'
    }
  }, "Three stages, one rail")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr 1fr',
      gap: 24,
      maxWidth: 1200,
      margin: '0 auto'
    }
  }, stages.map(s => /*#__PURE__*/React.createElement("article", {
    key: s.n,
    style: {
      background: '#fff',
      borderRadius: 8,
      padding: 28,
      border: '1px solid rgba(43,75,142,0.10)',
      boxShadow: '0 1px 4px rgba(43,75,142,0.08)',
      display: 'flex',
      flexDirection: 'column',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'Nunito',
      fontWeight: 800,
      fontSize: 10,
      letterSpacing: '2.5px',
      textTransform: 'uppercase',
      color: '#F03E1B'
    }
  }, "Stage ", s.n), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 44,
      height: 44,
      borderRadius: 4,
      background: '#2B4B8E',
      display: 'grid',
      placeItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: s.icon,
    stroke: "#fff",
    size: 24
  })), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: 'Nunito',
      fontWeight: 700,
      fontSize: 20,
      color: '#202C4B',
      margin: 0
    }
  }, s.title), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'Poppins',
      fontSize: 13,
      lineHeight: 1.7,
      color: '#202C4B',
      margin: 0
    }
  }, s.body), /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      fontFamily: 'Nunito',
      fontWeight: 800,
      fontSize: 11,
      letterSpacing: '2px',
      textTransform: 'uppercase',
      color: '#2B4B8E',
      textDecoration: 'none',
      marginTop: 'auto',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6
    }
  }, "Learn more ", /*#__PURE__*/React.createElement("span", {
    "aria-hidden": true
  }, "\u2192"))))));
}
function Icon({
  name,
  stroke = '#2B4B8E',
  size = 24
}) {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke,
    strokeWidth: 1.75,
    strokeLinecap: 'round',
    strokeLinejoin: 'round'
  };
  switch (name) {
    case 'card':
      return /*#__PURE__*/React.createElement("svg", common, /*#__PURE__*/React.createElement("rect", {
        x: "2",
        y: "6",
        width: "20",
        height: "12",
        rx: "2"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M2 10h20"
      }));
    case 'send':
      return /*#__PURE__*/React.createElement("svg", common, /*#__PURE__*/React.createElement("path", {
        d: "M22 2 11 13"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M22 2 15 22l-4-9-9-4 20-7Z"
      }));
    case 'wallet':
      return /*#__PURE__*/React.createElement("svg", common, /*#__PURE__*/React.createElement("path", {
        d: "M3 7h18l-2 12H5z"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M8 7V5a4 4 0 0 1 8 0v2"
      }), /*#__PURE__*/React.createElement("circle", {
        cx: "17",
        cy: "13",
        r: "1.5"
      }));
    case 'shield':
      return /*#__PURE__*/React.createElement("svg", common, /*#__PURE__*/React.createElement("path", {
        d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.5 3.8 17 5 19 5a1 1 0 0 1 1 1Z"
      }), /*#__PURE__*/React.createElement("path", {
        d: "m9 12 2 2 4-4"
      }));
    case 'bolt':
      return /*#__PURE__*/React.createElement("svg", common, /*#__PURE__*/React.createElement("path", {
        d: "M13 2 4 14h7l-1 8 9-12h-7l1-8z"
      }));
    case 'users':
      return /*#__PURE__*/React.createElement("svg", common, /*#__PURE__*/React.createElement("path", {
        d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"
      }), /*#__PURE__*/React.createElement("circle", {
        cx: "9",
        cy: "7",
        r: "4"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M22 21v-2a4 4 0 0 0-3-3.87"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M16 3.13a4 4 0 0 1 0 7.75"
      }));
    default:
      return /*#__PURE__*/React.createElement("svg", common, /*#__PURE__*/React.createElement("circle", {
        cx: "12",
        cy: "12",
        r: "10"
      }));
  }
}
function ProofSection() {
  const items = [{
    icon: 'shield',
    title: 'BSP-licensed EMI',
    body: 'Operating under Electronic Money Issuer licence. Transparent, supervised, audited.'
  }, {
    icon: 'bolt',
    title: 'BancNet switch',
    body: 'Affiliate switch network. Real-time settlement across the National Retail Payment System.'
  }, {
    icon: 'users',
    title: '84 partner institutions',
    body: 'Rural banks, cooperatives, MFIs and LGUs across all 17 regions.'
  }];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '80px 64px',
      background: '#F5F6FA'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr 1fr',
      gap: 32,
      maxWidth: 1200,
      margin: '0 auto'
    }
  }, items.map(i => /*#__PURE__*/React.createElement("div", {
    key: i.title,
    style: {
      display: 'flex',
      gap: 18,
      alignItems: 'flex-start'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 44,
      height: 44,
      borderRadius: 4,
      background: '#fff',
      border: '1.5px solid rgba(43,75,142,0.18)',
      display: 'grid',
      placeItems: 'center',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: i.icon
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h4", {
    style: {
      fontFamily: 'Nunito',
      fontWeight: 700,
      fontSize: 16,
      color: '#202C4B',
      margin: '2px 0 6px'
    }
  }, i.title), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'Poppins',
      fontSize: 12.5,
      lineHeight: 1.6,
      color: '#202C4B',
      margin: 0
    }
  }, i.body))))));
}
function CTASection() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '80px 64px',
      background: '#1A3166',
      color: '#fff',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'Nunito',
      fontWeight: 800,
      fontSize: 10,
      letterSpacing: '3px',
      textTransform: 'uppercase',
      color: '#F5A623',
      marginBottom: 14
    }
  }, "Stage 1 onboarding \xB7 6\u20138 weeks"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'Nunito',
      fontWeight: 900,
      fontSize: 42,
      letterSpacing: '-1px',
      textTransform: 'uppercase',
      margin: '0 0 18px',
      lineHeight: 1.05
    }
  }, "Bring your members", /*#__PURE__*/React.createElement("br", null), "onto the rail"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'Poppins',
      fontSize: 14,
      lineHeight: 1.7,
      color: 'rgba(255,255,255,0.78)',
      maxWidth: 540,
      margin: '0 auto 28px'
    }
  }, "Schedule a 30-minute conversation with our partnerships team. We'll walk through compliance, integration, and the Stage-1 checklist for your institution."), /*#__PURE__*/React.createElement("button", {
    style: {
      background: '#F03E1B',
      color: '#fff',
      fontFamily: 'Nunito',
      fontWeight: 800,
      fontSize: 13,
      letterSpacing: '0.5px',
      textTransform: 'uppercase',
      padding: '15px 32px',
      borderRadius: 4,
      border: 'none',
      cursor: 'pointer'
    }
  }, "Schedule a Call"));
}
function Footer() {
  const cols = [{
    h: 'Product',
    items: ['Stage 1 â€” Cashless Core', 'Stage 2 â€” Disbursement', 'Stage 3 â€” Member Endpoints', 'Pricing', 'Compliance']
  }, {
    h: 'Company',
    items: ['About Infoserve', 'Newsroom', 'Careers', 'Contact', 'Partner Login']
  }, {
    h: 'Resources',
    items: ['BSP Reports', 'BancNet Network', 'Integration Docs', 'API Status', 'Security']
  }];
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      background: '#141a29',
      color: '#fff',
      padding: '56px 64px 32px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1.4fr 1fr 1fr 1fr',
      gap: 48,
      marginBottom: 48
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Logo, {
    white: true
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'Poppins',
      fontSize: 12,
      lineHeight: 1.7,
      color: 'rgba(255,255,255,0.6)',
      marginTop: 18,
      maxWidth: 280
    }
  }, "Nationlink is operated by Infoserve Incorporated, a BSP-supervised non-bank financial institution.")), cols.map(c => /*#__PURE__*/React.createElement("div", {
    key: c.h
  }, /*#__PURE__*/React.createElement("h5", {
    style: {
      fontFamily: 'Nunito',
      fontWeight: 800,
      fontSize: 10,
      letterSpacing: '2.5px',
      textTransform: 'uppercase',
      color: '#F5A623',
      margin: '0 0 18px'
    }
  }, c.h), /*#__PURE__*/React.createElement("ul", {
    style: {
      listStyle: 'none',
      padding: 0,
      margin: 0,
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, c.items.map(i => /*#__PURE__*/React.createElement("li", {
    key: i
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      fontFamily: 'Poppins',
      fontSize: 12,
      color: 'rgba(255,255,255,0.78)',
      textDecoration: 'none'
    }
  }, i))))))), /*#__PURE__*/React.createElement("div", {
    style: {
      paddingTop: 24,
      borderTop: '1px solid rgba(255,255,255,0.10)',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'Nunito',
      fontWeight: 700,
      fontSize: 11,
      letterSpacing: '2.5px',
      textTransform: 'uppercase',
      color: '#F5A623'
    }
  }, "Linking the nation, transforming lives"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'Poppins',
      fontSize: 11,
      color: 'rgba(255,255,255,0.5)'
    }
  }, "\xA9 2026 Infoserve Incorporated \xB7 BSP Reg. No. 2018-184")));
}
Object.assign(window, {
  StagesSection,
  ProofSection,
  CTASection,
  Footer,
  Icon
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing/Sections.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Eyebrow = __ds_scope.Eyebrow;

__ds_ns.StatCard = __ds_scope.StatCard;

})();
