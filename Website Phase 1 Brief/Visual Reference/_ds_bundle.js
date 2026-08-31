/* @ds-bundle: {"format":4,"namespace":"IghodaloLabsDesignSystem_a48a5d","components":[{"name":"Badge","sourcePath":"components/content/Badge.jsx"},{"name":"Card","sourcePath":"components/content/Card.jsx"},{"name":"Tag","sourcePath":"components/content/Tag.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"IconButton","sourcePath":"components/core/IconButton.jsx"},{"name":"Dialog","sourcePath":"components/feedback/Dialog.jsx"},{"name":"Toast","sourcePath":"components/feedback/Toast.jsx"},{"name":"Tooltip","sourcePath":"components/feedback/Tooltip.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Radio","sourcePath":"components/forms/Radio.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"Switch","sourcePath":"components/forms/Switch.jsx"},{"name":"Tabs","sourcePath":"components/navigation/Tabs.jsx"}],"sourceHashes":{"components/content/Badge.jsx":"28fa8a789fb2","components/content/Card.jsx":"b1609e1126bb","components/content/Tag.jsx":"ca08e31e1c42","components/core/Button.jsx":"479b8dcdcc29","components/core/IconButton.jsx":"7e9ab427e972","components/feedback/Dialog.jsx":"1d4647d419c7","components/feedback/Toast.jsx":"102c02d9b8e9","components/feedback/Tooltip.jsx":"dcd209fa9d23","components/forms/Checkbox.jsx":"5fcf3d22467a","components/forms/Input.jsx":"ffebefb4c8cc","components/forms/Radio.jsx":"2754d04641e5","components/forms/Select.jsx":"b192add62299","components/forms/Switch.jsx":"f7bcd482dae3","components/navigation/Tabs.jsx":"1509630fadb7","ui_kits/marketing-site/ApplicationForm.jsx":"682f9183c278","ui_kits/marketing-site/Apply.jsx":"0296717046cd","ui_kits/marketing-site/Footer.jsx":"67262aa5b2fc","ui_kits/marketing-site/Header.jsx":"f44a5e90c83b","ui_kits/marketing-site/Home.jsx":"516f76a8da87","ui_kits/marketing-site/HowItWorks.jsx":"09de52b15579"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.IghodaloLabsDesignSystem_a48a5d = window.IghodaloLabsDesignSystem_a48a5d || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/content/Badge.jsx
try { (() => {
const tones = {
  primary: {
    bg: 'var(--color-primary)',
    fg: '#fff'
  },
  accent: {
    bg: 'var(--color-accent)',
    fg: '#1C1C1C'
  },
  neutral: {
    bg: 'var(--surface-sunken)',
    fg: 'var(--color-ink)'
  }
};
function Badge({
  tone = 'primary',
  children
}) {
  const t = tones[tone] || tones.primary;
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      background: t.bg,
      color: t.fg,
      fontFamily: 'var(--font-body)',
      fontSize: 11,
      fontWeight: 700,
      letterSpacing: '0.06em',
      textTransform: 'uppercase',
      padding: '4px 9px',
      borderRadius: 'var(--radius-sm)'
    }
  }, children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/Badge.jsx", error: String((e && e.message) || e) }); }

// components/content/Card.jsx
try { (() => {
function Card({
  title,
  children,
  dark = false
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: dark ? 'var(--surface-dark)' : 'var(--surface-card)',
      color: dark ? '#fff' : 'var(--color-ink)',
      borderTop: '3px solid var(--border-accent)',
      borderRadius: 'var(--radius-lg)',
      boxShadow: 'var(--shadow-card)',
      padding: 'var(--space-5)',
      fontFamily: 'var(--font-body)',
      maxWidth: 340
    }
  }, title && /*#__PURE__*/React.createElement("h4", {
    style: {
      margin: '0 0 var(--space-2)',
      fontFamily: 'var(--font-display)',
      fontSize: 18,
      fontWeight: 700
    }
  }, title), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      lineHeight: 1.55,
      color: dark ? 'rgba(255,255,255,.8)' : 'var(--text-muted)'
    }
  }, children));
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/Card.jsx", error: String((e && e.message) || e) }); }

// components/content/Tag.jsx
try { (() => {
function Tag({
  children,
  selected = false,
  onClick
}) {
  return /*#__PURE__*/React.createElement("button", {
    onClick: onClick,
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 13,
      fontWeight: 600,
      padding: '6px 12px',
      borderRadius: 'var(--radius-sm)',
      border: `1px solid ${selected ? 'var(--color-primary)' : 'var(--border-default)'}`,
      background: selected ? 'var(--color-primary)' : 'var(--surface-card)',
      color: selected ? '#fff' : 'var(--color-ink)',
      cursor: onClick ? 'pointer' : 'default',
      transition: 'background-color 150ms ease-out, border-color 150ms ease-out'
    }
  }, children);
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/Tag.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
const sizeStyles = {
  sm: {
    padding: '7px 14px',
    fontSize: 13
  },
  md: {
    padding: '10px 20px',
    fontSize: 15
  },
  lg: {
    padding: '13px 26px',
    fontSize: 16
  }
};
const base = {
  fontFamily: 'var(--font-body)',
  fontWeight: 600,
  borderRadius: 'var(--radius-md)',
  border: '1px solid transparent',
  cursor: 'pointer',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 8,
  transition: 'background-color 150ms ease-out, border-color 150ms ease-out, color 150ms ease-out'
};
const variants = {
  primary: {
    background: 'var(--action-primary-bg)',
    color: 'var(--action-primary-text)',
    borderColor: 'var(--action-primary-bg)'
  },
  secondary: {
    background: 'transparent',
    color: 'var(--action-secondary-text)',
    borderColor: 'var(--action-secondary-border)'
  },
  subtle: {
    background: 'var(--action-subtle-bg)',
    color: 'var(--action-subtle-text)',
    borderColor: 'transparent'
  }
};
const hoverBg = {
  primary: 'var(--action-primary-bg-hover)',
  secondary: 'var(--surface-sunken)',
  subtle: 'var(--color-tint)'
};
function Button({
  variant = 'primary',
  size = 'md',
  disabled = false,
  children,
  onClick,
  style
}) {
  const [hover, setHover] = React.useState(false);
  const v = variants[variant] || variants.primary;
  const s = sizeStyles[size] || sizeStyles.md;
  const computed = {
    ...base,
    ...s,
    ...v,
    opacity: disabled ? 0.45 : 1,
    cursor: disabled ? 'not-allowed' : 'pointer',
    background: hover && !disabled && variant === 'primary' ? hoverBg.primary : v.background,
    ...style
  };
  if (hover && !disabled && variant === 'secondary') computed.background = hoverBg.secondary;
  if (hover && !disabled && variant === 'subtle') computed.background = hoverBg.subtle;
  return /*#__PURE__*/React.createElement("button", {
    style: computed,
    disabled: disabled,
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false)
  }, children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/IconButton.jsx
try { (() => {
const sizePx = {
  sm: 32,
  md: 40,
  lg: 48
};
function IconButton({
  icon,
  label,
  variant = 'secondary',
  size = 'md',
  onClick,
  disabled = false
}) {
  const [hover, setHover] = React.useState(false);
  const dim = sizePx[size] || sizePx.md;
  const isPrimary = variant === 'primary';
  const style = {
    width: dim,
    height: dim,
    borderRadius: 'var(--radius-md)',
    border: isPrimary ? 'none' : '1px solid var(--border-default)',
    background: isPrimary ? hover ? 'var(--action-primary-bg-hover)' : 'var(--action-primary-bg)' : hover ? 'var(--surface-sunken)' : 'var(--surface-card)',
    color: isPrimary ? '#fff' : 'var(--color-ink)',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.45 : 1,
    transition: 'background-color 150ms ease-out'
  };
  return /*#__PURE__*/React.createElement("button", {
    style: style,
    "aria-label": label,
    title: label,
    disabled: disabled,
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false)
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": icon,
    style: {
      width: dim * 0.45,
      height: dim * 0.45
    }
  }));
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Dialog.jsx
try { (() => {
function Dialog({
  open,
  title,
  children,
  onClose
}) {
  if (!open) return null;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'fixed',
      inset: 0,
      background: 'rgba(28,28,28,0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      fontFamily: 'var(--font-body)'
    },
    onClick: onClose
  }, /*#__PURE__*/React.createElement("div", {
    onClick: e => e.stopPropagation(),
    style: {
      background: 'var(--surface-card)',
      borderRadius: 'var(--radius-lg)',
      boxShadow: 'var(--shadow-raised)',
      borderTop: '3px solid var(--border-accent)',
      padding: 'var(--space-6)',
      maxWidth: 420,
      width: '90%'
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: '0 0 var(--space-3)',
      fontFamily: 'var(--font-display)',
      fontSize: 22
    }
  }, title), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      color: 'var(--text-muted)',
      lineHeight: 1.55,
      marginBottom: 'var(--space-5)'
    }
  }, children), /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    style: {
      background: 'var(--action-primary-bg)',
      color: '#fff',
      border: 'none',
      borderRadius: 'var(--radius-md)',
      padding: '9px 18px',
      fontWeight: 600,
      cursor: 'pointer'
    }
  }, "Close")));
}
Object.assign(__ds_scope, { Dialog });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Dialog.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Toast.jsx
try { (() => {
const tones = {
  success: 'var(--color-success)',
  info: 'var(--color-primary)',
  error: 'var(--color-danger)'
};
function Toast({
  tone = 'info',
  children,
  onDismiss
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      background: 'var(--color-surface-dark)',
      color: '#fff',
      borderLeft: `3px solid ${tones[tone] || tones.info}`,
      borderRadius: 'var(--radius-md)',
      boxShadow: 'var(--shadow-raised)',
      padding: '12px 16px',
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      maxWidth: 360
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }, children), onDismiss && /*#__PURE__*/React.createElement("button", {
    onClick: onDismiss,
    style: {
      background: 'none',
      border: 'none',
      color: 'rgba(255,255,255,.6)',
      cursor: 'pointer',
      fontSize: 16,
      lineHeight: 1
    }
  }, "\xD7"));
}
Object.assign(__ds_scope, { Toast });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Toast.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Tooltip.jsx
try { (() => {
function Tooltip({
  label,
  children
}) {
  const [show, setShow] = React.useState(false);
  return /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'relative',
      display: 'inline-block'
    },
    onMouseEnter: () => setShow(true),
    onMouseLeave: () => setShow(false)
  }, children, show && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      bottom: '125%',
      left: '50%',
      transform: 'translateX(-50%)',
      background: 'var(--color-ink)',
      color: '#fff',
      fontFamily: 'var(--font-body)',
      fontSize: 12,
      padding: '5px 9px',
      borderRadius: 'var(--radius-sm)',
      whiteSpace: 'nowrap',
      zIndex: 10
    }
  }, label));
}
Object.assign(__ds_scope, { Tooltip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Tooltip.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
function Checkbox({
  label,
  checked,
  onChange,
  disabled = false
}) {
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 10,
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      color: 'var(--color-ink)',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.5 : 1
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 18,
      height: 18,
      borderRadius: 'var(--radius-sm)',
      border: `1px solid ${checked ? 'var(--color-primary)' : 'var(--border-default)'}`,
      background: checked ? 'var(--color-primary)' : 'var(--surface-card)',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      flex: 'none',
      transition: 'background-color 150ms ease-out'
    }
  }, checked && /*#__PURE__*/React.createElement("svg", {
    width: "11",
    height: "11",
    viewBox: "0 0 16 16",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M3 8.5L6.2 12L13 4",
    stroke: "white",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }))), /*#__PURE__*/React.createElement("input", {
    type: "checkbox",
    checked: checked,
    onChange: onChange,
    disabled: disabled,
    style: {
      position: 'absolute',
      opacity: 0,
      width: 0,
      height: 0
    }
  }), label);
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function Input({
  label,
  placeholder,
  type = 'text',
  value,
  onChange,
  error,
  helpText,
  required = false
}) {
  const [focus, setFocus] = React.useState(false);
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      fontFamily: 'var(--font-body)',
      maxWidth: 360
    }
  }, label && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      fontWeight: 600,
      color: 'var(--color-ink)'
    }
  }, label, required && /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--color-accent-dark)'
    }
  }, " *")), /*#__PURE__*/React.createElement("input", {
    type: type,
    placeholder: placeholder,
    value: value,
    onChange: onChange,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 15,
      padding: '10px 12px',
      borderRadius: 'var(--radius-md)',
      border: `1px solid ${error ? 'var(--color-danger)' : focus ? 'var(--color-primary)' : 'var(--border-default)'}`,
      background: 'var(--surface-card)',
      color: 'var(--color-ink)',
      outline: 'none',
      boxShadow: focus ? 'var(--shadow-focus)' : 'none',
      transition: 'border-color 150ms ease-out, box-shadow 150ms ease-out'
    }
  }), error ? /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      color: 'var(--color-danger)'
    }
  }, error) : helpText ? /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      color: 'var(--text-muted)'
    }
  }, helpText) : null);
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Radio.jsx
try { (() => {
function Radio({
  label,
  name,
  checked,
  onChange,
  disabled = false
}) {
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 10,
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      color: 'var(--color-ink)',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.5 : 1
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 18,
      height: 18,
      borderRadius: '50%',
      border: `1px solid ${checked ? 'var(--color-primary)' : 'var(--border-default)'}`,
      background: 'var(--surface-card)',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      flex: 'none'
    }
  }, checked && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 9,
      height: 9,
      borderRadius: '50%',
      background: 'var(--color-primary)'
    }
  })), /*#__PURE__*/React.createElement("input", {
    type: "radio",
    name: name,
    checked: checked,
    onChange: onChange,
    disabled: disabled,
    style: {
      position: 'absolute',
      opacity: 0,
      width: 0,
      height: 0
    }
  }), label);
}
Object.assign(__ds_scope, { Radio });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Radio.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
function Select({
  label,
  options = [],
  value,
  onChange,
  placeholder = 'Select…'
}) {
  const [focus, setFocus] = React.useState(false);
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      fontFamily: 'var(--font-body)',
      maxWidth: 360
    }
  }, label && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      fontWeight: 600,
      color: 'var(--color-ink)'
    }
  }, label), /*#__PURE__*/React.createElement("select", {
    value: value,
    onChange: onChange,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 15,
      padding: '10px 12px',
      borderRadius: 'var(--radius-md)',
      border: `1px solid ${focus ? 'var(--color-primary)' : 'var(--border-default)'}`,
      background: 'var(--surface-card)',
      color: 'var(--color-ink)',
      outline: 'none',
      boxShadow: focus ? 'var(--shadow-focus)' : 'none'
    }
  }, /*#__PURE__*/React.createElement("option", {
    value: "",
    disabled: true,
    hidden: true
  }, placeholder), options.map(o => /*#__PURE__*/React.createElement("option", {
    key: o.value,
    value: o.value
  }, o.label))));
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/forms/Switch.jsx
try { (() => {
function Switch({
  label,
  checked,
  onChange,
  disabled = false
}) {
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 10,
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      color: 'var(--color-ink)',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.5 : 1
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 36,
      height: 20,
      borderRadius: 'var(--radius-full)',
      background: checked ? 'var(--color-primary)' : 'var(--border-default)',
      position: 'relative',
      flex: 'none',
      transition: 'background-color 150ms ease-out'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: 2,
      left: checked ? 18 : 2,
      width: 16,
      height: 16,
      borderRadius: '50%',
      background: '#fff',
      transition: 'left 150ms ease-out',
      boxShadow: '0 1px 2px rgba(0,0,0,.25)'
    }
  })), /*#__PURE__*/React.createElement("input", {
    type: "checkbox",
    checked: checked,
    onChange: onChange,
    disabled: disabled,
    style: {
      position: 'absolute',
      opacity: 0,
      width: 0,
      height: 0
    }
  }), label);
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Switch.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Tabs.jsx
try { (() => {
function Tabs({
  items = [],
  value,
  onChange
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-body)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 24,
      borderBottom: '1px solid var(--border-default)'
    }
  }, items.map(it => {
    const active = it.value === value;
    return /*#__PURE__*/React.createElement("button", {
      key: it.value,
      onClick: () => onChange && onChange(it.value),
      style: {
        background: 'none',
        border: 'none',
        cursor: 'pointer',
        padding: '10px 2px',
        fontSize: 14,
        fontWeight: 600,
        color: active ? 'var(--color-primary)' : 'var(--text-muted)',
        borderBottom: active ? '2px solid var(--color-accent)' : '2px solid transparent',
        marginBottom: -1
      }
    }, it.label);
  })));
}
Object.assign(__ds_scope, { Tabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Tabs.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing-site/ApplicationForm.jsx
try { (() => {
const NS_FORM = 'IghodaloLabsDesignSystem_a48a5d';
function ApplicationForm({
  onNav
}) {
  const {
    Input,
    Select,
    Checkbox,
    Radio,
    Button,
    Dialog
  } = window[NS_FORM];
  const [path, setPath] = React.useState('founder');
  const [agreed, setAgreed] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  const submit = e => {
    e.preventDefault();
    setOpen(true);
  };
  return React.createElement('div', {
    style: {
      fontFamily: 'var(--font-body)',
      background: 'var(--surface-page)',
      padding: '64px 48px',
      display: 'flex',
      justifyContent: 'center'
    }
  }, React.createElement('form', {
    onSubmit: submit,
    style: {
      background: 'var(--surface-card)',
      borderTop: '3px solid var(--border-accent)',
      boxShadow: 'var(--shadow-card)',
      borderRadius: 'var(--radius-lg)',
      padding: 'var(--space-7)',
      maxWidth: 480,
      width: '100%',
      display: 'flex',
      flexDirection: 'column',
      gap: 20
    }
  }, React.createElement('div', {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 26,
      fontWeight: 700
    }
  }, 'Apply to Ighodalo Labs'), React.createElement('div', {
    style: {
      fontSize: 14,
      color: 'var(--text-muted)',
      marginTop: -12
    }
  }, 'Open for applications. We review on a rolling basis.'), React.createElement('div', {
    style: {
      display: 'flex',
      gap: 24
    }
  }, React.createElement(Radio, {
    name: 'path',
    label: 'Founder',
    checked: path === 'founder',
    onChange: () => setPath('founder')
  }), React.createElement(Radio, {
    name: 'path',
    label: 'Developer',
    checked: path === 'developer',
    onChange: () => setPath('developer')
  }), React.createElement(Radio, {
    name: 'path',
    label: 'Community',
    checked: path === 'community',
    onChange: () => setPath('community')
  })), React.createElement(Input, {
    label: 'Full name',
    placeholder: 'Ada Lovelace',
    required: true
  }), React.createElement(Input, {
    label: 'Email',
    type: 'email',
    placeholder: 'ada@example.com',
    required: true
  }), React.createElement(Select, {
    label: 'Stage',
    options: [{
      label: 'Just an idea',
      value: 'idea'
    }, {
      label: 'Early prototype',
      value: 'prototype'
    }, {
      label: 'Already building',
      value: 'building'
    }]
  }), React.createElement(Checkbox, {
    label: 'I agree to the terms',
    checked: agreed,
    onChange: e => setAgreed(e.target.checked)
  }), React.createElement(Button, {
    variant: 'primary',
    size: 'lg',
    disabled: !agreed
  }, 'Submit application')), React.createElement(Dialog, {
    open: open,
    title: 'Application received',
    onClose: () => {
      setOpen(false);
      onNav('home');
    }
  }, 'We build companies, not one at a time. We will be in touch within two weeks.'));
}
window.ApplicationForm = ApplicationForm;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing-site/ApplicationForm.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing-site/Apply.jsx
try { (() => {
const NS_APPLY = 'IghodaloLabsDesignSystem_a48a5d';
function Apply({
  onNav
}) {
  const {
    Card,
    Badge,
    Button
  } = window[NS_APPLY];
  const paths = [['Founder', 'Open', 'Bring an idea and domain conviction. We match a pod and, where useful, capital.'], ['Developer', 'Rolling', 'Join a venture pod as a builder. Work across multiple ventures over time.'], ['Community', 'Open', 'Help source ideas, talent, or capital into the model without building full-time.']];
  return React.createElement('div', {
    style: {
      fontFamily: 'var(--font-body)'
    }
  }, React.createElement('section', {
    style: {
      padding: '72px 48px',
      background: 'var(--surface-page)',
      textAlign: 'center'
    }
  }, React.createElement('div', {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 38,
      fontWeight: 700,
      marginBottom: 14
    }
  }, 'Choose your path'), React.createElement('div', {
    style: {
      fontSize: 16,
      color: 'var(--text-muted)'
    }
  }, 'Applications are open. Pick the track that fits.')), React.createElement('section', {
    style: {
      padding: '48px 48px 80px',
      background: 'var(--surface-card)'
    }
  }, React.createElement('div', {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: 24,
      maxWidth: 1100,
      margin: '0 auto'
    }
  }, paths.map(([t, badge, d]) => React.createElement('div', {
    key: t,
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 14
    }
  }, React.createElement(Card, {
    title: t
  }, React.createElement(Badge, {
    tone: badge === 'Open' ? 'accent' : 'neutral'
  }, badge), React.createElement('div', {
    style: {
      marginTop: 10
    }
  }, d)), React.createElement(Button, {
    variant: 'primary',
    onClick: () => onNav('form')
  }, 'Apply as ' + t.toLowerCase()))))));
}
window.Apply = Apply;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing-site/Apply.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing-site/Footer.jsx
try { (() => {
function Footer() {
  return React.createElement('footer', {
    style: {
      background: 'var(--surface-dark)',
      color: 'rgba(255,255,255,.75)',
      padding: '40px 48px',
      fontFamily: 'var(--font-body)',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: 16
    }
  }, React.createElement('div', null, React.createElement('img', {
    src: '../../assets/logo-warmwhite-tight.png',
    alt: 'Ighodalo Labs',
    style: {
      height: 30,
      marginBottom: 8
    }
  }), React.createElement('div', {
    style: {
      fontFamily: 'var(--font-accent)',
      fontSize: 13
    }
  }, 'Build. Ship. Scale.')), React.createElement('div', {
    style: {
      fontSize: 13
    }
  }, '© 2026 Ighodalo Labs. Open for applications.'));
}
window.Footer = Footer;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing-site/Footer.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing-site/Header.jsx
try { (() => {
const NS = 'IghodaloLabsDesignSystem_a48a5d';
function Header({
  page,
  onNav
}) {
  const {
    Button
  } = window[NS];
  const link = (label, key) => React.createElement('a', {
    key,
    href: '#',
    onClick: e => {
      e.preventDefault();
      onNav(key);
    },
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 15,
      fontWeight: 600,
      color: page === key ? 'var(--color-primary)' : 'var(--color-ink)',
      textDecoration: 'none'
    }
  }, label);
  return React.createElement('header', {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '20px 48px',
      background: 'var(--surface-card)',
      borderBottom: '1px solid var(--border-default)'
    }
  }, React.createElement('img', {
    src: '../../assets/logo-forest-tight.png',
    alt: 'Ighodalo Labs',
    style: {
      height: 34,
      cursor: 'pointer'
    },
    onClick: () => onNav('home')
  }), React.createElement('nav', {
    style: {
      display: 'flex',
      gap: 32,
      alignItems: 'center'
    }
  }, link('How it works', 'how'), link('Track record', 'home'), link('Apply', 'apply'), React.createElement(Button, {
    variant: 'primary',
    size: 'sm',
    onClick: () => onNav('apply')
  }, 'Apply')));
}
window.Header = Header;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing-site/Header.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing-site/Home.jsx
try { (() => {
const NS_HOME = 'IghodaloLabsDesignSystem_a48a5d';
function Home({
  onNav
}) {
  const {
    Button,
    Card,
    Badge
  } = window[NS_HOME];
  const pillars = [['Founder', 'Brings the idea and domain conviction.'], ['Venture Pod', 'A builder team assembled to ship it.'], ['Investor', 'Provides capital at the right stage.'], ['Ighodalo Labs', 'Facilitates and governs the model.']];
  const track = [['An established marketplace business', 'Rebuilt onboarding and seller tooling for a multi-market marketplace.'], ['A fintech risk-management tool', 'Shipped a risk-scoring product for underwriting teams.'], ['A property-management platform', 'Built a leasing and maintenance platform for an external client.']];
  return React.createElement('div', {
    style: {
      fontFamily: 'var(--font-body)'
    }
  }, React.createElement('section', {
    style: {
      padding: '96px 48px',
      textAlign: 'center',
      background: 'var(--surface-page)'
    }
  }, React.createElement('div', {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 52,
      fontWeight: 700,
      color: 'var(--color-ink)',
      maxWidth: 780,
      margin: '0 auto 20px',
      lineHeight: 1.1
    }
  }, 'We build companies.'), React.createElement('div', {
    style: {
      fontSize: 19,
      color: 'var(--text-muted)',
      maxWidth: 560,
      margin: '0 auto 36px',
      lineHeight: 1.6
    }
  }, 'Ideas. Builders. Capital. Execution.'), React.createElement('div', {
    style: {
      display: 'flex',
      gap: 14,
      justifyContent: 'center'
    }
  }, React.createElement(Button, {
    variant: 'primary',
    size: 'lg',
    onClick: () => onNav('apply')
  }, 'Apply now'), React.createElement(Button, {
    variant: 'secondary',
    size: 'lg',
    onClick: () => onNav('how')
  }, 'See how it works'))), React.createElement('section', {
    style: {
      padding: '72px 48px',
      background: 'var(--surface-card)'
    }
  }, React.createElement('div', {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 28,
      fontWeight: 700,
      textAlign: 'center',
      marginBottom: 40
    }
  }, 'A startup factory, not a startup.'), React.createElement('div', {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: 20,
      maxWidth: 1100,
      margin: '0 auto'
    }
  }, pillars.map(([t, d]) => React.createElement(Card, {
    key: t,
    title: t
  }, d)))), React.createElement('section', {
    style: {
      padding: '72px 48px',
      background: 'var(--surface-page)'
    }
  }, React.createElement('div', {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 28,
      fontWeight: 700,
      textAlign: 'center',
      marginBottom: 12
    }
  }, 'Track record'), React.createElement('div', {
    style: {
      textAlign: 'center',
      color: 'var(--text-muted)',
      marginBottom: 40
    }
  }, 'Anonymized examples from work we and our partners have shipped.'), React.createElement('div', {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: 20,
      maxWidth: 1100,
      margin: '0 auto'
    }
  }, track.map(([t, d]) => React.createElement(Card, {
    key: t,
    title: t
  }, d)))), React.createElement('section', {
    style: {
      padding: '64px 48px',
      background: 'var(--surface-dark)',
      textAlign: 'center'
    }
  }, React.createElement(Badge, {
    tone: 'accent'
  }, 'Open for applications'), React.createElement('div', {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 26,
      color: '#fff',
      margin: '16px 0 24px'
    }
  }, 'Great ideas are everywhere. Execution is rare.'), React.createElement(Button, {
    variant: 'primary',
    size: 'lg',
    onClick: () => onNav('apply')
  }, 'Apply now')));
}
window.Home = Home;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing-site/Home.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing-site/HowItWorks.jsx
try { (() => {
const NS_HOW = 'IghodaloLabsDesignSystem_a48a5d';
function HowItWorks({
  onNav
}) {
  const {
    Button,
    Card
  } = window[NS_HOW];
  const steps = [['01', 'Apply', 'Founders, developers, or community members submit an application.'], ['02', 'Match', 'We pair a founder with a venture pod and, where useful, an investor.'], ['03', 'Build', 'The pod ships the first version with the founder, inside a Venture Pod cycle.'], ['04', 'Govern', 'Ighodalo Labs facilitates the model and provides governance as the company grows.']];
  return React.createElement('div', {
    style: {
      fontFamily: 'var(--font-body)'
    }
  }, React.createElement('section', {
    style: {
      padding: '80px 48px',
      background: 'var(--surface-page)',
      textAlign: 'center'
    }
  }, React.createElement('div', {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 40,
      fontWeight: 700,
      marginBottom: 16
    }
  }, 'How Venture Pods work'), React.createElement('div', {
    style: {
      fontSize: 17,
      color: 'var(--text-muted)',
      maxWidth: 620,
      margin: '0 auto'
    }
  }, 'Great ideas are everywhere. Talent is everywhere. Capital is available. Execution is rare.')), React.createElement('section', {
    style: {
      padding: '64px 48px',
      background: 'var(--surface-card)'
    }
  }, React.createElement('div', {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: 20,
      maxWidth: 1100,
      margin: '0 auto'
    }
  }, steps.map(([n, t, d]) => React.createElement('div', {
    key: n,
    style: {
      padding: 'var(--space-5)'
    }
  }, React.createElement('div', {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 32,
      color: 'var(--color-accent-dark)',
      fontWeight: 700,
      marginBottom: 8
    }
  }, n), React.createElement('div', {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 18,
      fontWeight: 700,
      marginBottom: 6
    }
  }, t), React.createElement('div', {
    style: {
      fontSize: 14,
      color: 'var(--text-muted)',
      lineHeight: 1.55
    }
  }, d))))), React.createElement('section', {
    style: {
      padding: '64px 48px',
      textAlign: 'center',
      background: 'var(--surface-page)'
    }
  }, React.createElement(Button, {
    variant: 'primary',
    size: 'lg',
    onClick: () => onNav('apply')
  }, 'Apply now')));
}
window.HowItWorks = HowItWorks;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing-site/HowItWorks.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.Dialog = __ds_scope.Dialog;

__ds_ns.Toast = __ds_scope.Toast;

__ds_ns.Tooltip = __ds_scope.Tooltip;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Radio = __ds_scope.Radio;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.Tabs = __ds_scope.Tabs;

})();
