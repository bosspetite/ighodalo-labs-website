Toggle switch for on/off settings (e.g. "notify me by email").

```jsx
<Switch label="Email me updates" checked={notify} onChange={(e)=>setNotify(e.target.checked)} />
```

The radius-full pill shape here is a UI-control convention (toggles), not a brand button shape, buttons/inputs stay small-radius per the brand rules.
