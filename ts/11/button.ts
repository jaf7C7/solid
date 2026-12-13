import type { AppContext } from './context.ts';

export interface ButtonProps extends AppContext {
  label: string;
  variant?: 'primary' | 'secondary';
}

const escape = (s: string): string =>
  s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

// renderButton returns the HTML for a themed, translated button.
export function renderButton(props: ButtonProps): string {
  const variant = props.variant ?? 'primary';
  const colour = variant === 'primary' ? props.theme.primary : 'transparent';
  return (
    `<button class="btn btn-${variant}" ` +
    `style="background:${colour};border-radius:${props.theme.radiusPx}px">` +
    `${escape(props.i18n.t(props.label))}</button>`
  );
}
