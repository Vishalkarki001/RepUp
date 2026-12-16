/**
 * Start-up wait: an empty screen in the app's own background colour, with a
 * small spinner that fades in only if the wait runs long (`delay` ms). Opening
 * from the home-screen icon, the phone's own splash (the round RepUp icon) is
 * the start-up screen; this keeps a short wait after it looking like nothing,
 * not like a second splash. Inline styles on purpose: it must look right even
 * before the stylesheet has loaded.
 */
export function Loader({ label = 'Loading', text, delay = 600 }: { label?: string; text?: string; delay?: number }) {
  return (
    <div
      role="status"
      aria-label={label}
      style={{
        minHeight: '100dvh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 14,
        fontFamily: 'var(--font-sans), system-ui, sans-serif',
        animation: `repup-in .25s ease-out ${delay}ms both`,
      }}
    >
      <style>{'@keyframes repup-spin{to{transform:rotate(360deg)}}@keyframes repup-in{from{opacity:0}}'}</style>
      <span
        style={{
          width: 24,
          height: 24,
          borderRadius: '50%',
          border: '2.5px solid rgba(0, 200, 83, 0.25)',
          borderTopColor: '#00c853',
          animation: 'repup-spin 0.75s linear infinite',
        }}
      />
      {text && <span style={{ fontSize: 13, opacity: 0.6 }}>{text}</span>}
    </div>
  );
}
