const NS_FORM = 'IghodaloLabsDesignSystem_a48a5d';
function ApplicationForm({ onNav }) {
  const { Input, Select, Checkbox, Radio, Button, Dialog } = window[NS_FORM];
  const [path, setPath] = React.useState('founder');
  const [agreed, setAgreed] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  const submit = (e) => { e.preventDefault(); setOpen(true); };

  return (
    <div style={{ fontFamily: 'var(--font-body)', background: 'var(--surface-page)', padding: '64px 20px 96px', display: 'flex', justifyContent: 'center' }}>
      <form onSubmit={submit} style={{ background: 'var(--surface-card)', borderTop: '3px solid var(--border-accent)', boxShadow: 'var(--shadow-card)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-7)', maxWidth: 520, width: '100%', display: 'flex', flexDirection: 'column', gap: 20 }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 26, fontWeight: 700 }}>Apply to Ighodalo Labs</div>
        <div style={{ fontSize: 14, color: 'var(--text-muted)', marginTop: -12 }}>Open for applications. We review on a rolling basis.</div>

        <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
          <Radio name="path" label="Founder" checked={path === 'founder'} onChange={() => setPath('founder')} />
          <Radio name="path" label="Builder" checked={path === 'builder'} onChange={() => setPath('builder')} />
          <Radio name="path" label="Investor" checked={path === 'investor'} onChange={() => setPath('investor')} />
        </div>

        <Input label="Full name" placeholder="Ada Lovelace" required />
        <Input label="Email" type="email" placeholder="ada@example.com" required />
        <Select label="Stage" options={[{ label: 'Just an idea', value: 'idea' }, { label: 'Early prototype', value: 'prototype' }, { label: 'Already building', value: 'building' }]} />
        <Checkbox label="I agree to the terms" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} />
        <Button variant="primary" size="lg" disabled={!agreed}>Submit application</Button>
      </form>

      <Dialog open={open} title="Application received" onClose={() => { setOpen(false); onNav('home'); }}>
        Thanks for reaching out. We will review your application and be in touch within two weeks.
      </Dialog>
    </div>
  );
}
window.ApplicationForm = ApplicationForm;
