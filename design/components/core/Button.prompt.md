Primary/secondary/subtle button used for all calls to action. Use `primary` (green fill) at most once per view; a second action should be `secondary` or `subtle`.

```jsx
<Button variant="primary" size="md" onClick={() => {}}>Apply now</Button>
<Button variant="secondary">Learn more</Button>
```

Variants: `primary` (green fill, white text, the one CTA per view), `secondary` (outline, ink text), `subtle` (tint fill, green/gold text, quiet inline actions). Sizes: `sm`, `md`, `lg`. Never use gold as a button fill.
