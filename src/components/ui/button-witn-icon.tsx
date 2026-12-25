import * as React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

/**
 * Original shadcn-style sliding icon button component (preserved export).
 */
const ButtonWithIconDemo = () => {
  return (
    <Button className="relative text-sm font-medium rounded-full h-12 p-1 ps-6 pe-14 group transition-all duration-500 hover:ps-14 hover:pe-6 w-fit overflow-hidden cursor-pointer">
      <span className="relative z-10 transition-all duration-500">
        Let&apos;s Collaborate
      </span>
      <div className="absolute right-1 w-10 h-10 bg-heritage-ivory text-heritage-green-dark rounded-full flex items-center justify-center transition-all duration-500 group-hover:right-[calc(100%-44px)] group-hover:rotate-45">
        <ArrowUpRight size={16} />
      </div>
    </Button>
  );
};

export default ButtonWithIconDemo;

export type WhatsAppButtonVariant =
  | 'green'
  | 'gold'
  | 'whatsapp'
  | 'heroLight'
  | 'outlineGold';

export type WhatsAppButtonSize = 'sm' | 'md';

interface SharedWhatsAppButtonProps {
  children: React.ReactNode;
  variant?: WhatsAppButtonVariant;
  size?: WhatsAppButtonSize;
  fullWidth?: boolean;
  className?: string;
  icon?: React.ReactNode;
  /** Optional click handler or ARIA label */
  ariaLabel?: string;
  /** Render the WhatsApp icon label as text-only hidden on mobile (e.g., floating button) */
  compactOnMobile?: boolean;
}

type WhatsAppLinkProps = SharedWhatsAppButtonProps & {
  href: string;
  type?: never;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
  external?: boolean;
};

type WhatsAppActionProps = SharedWhatsAppButtonProps & {
  href?: never;
  type?: 'button' | 'submit' | 'reset';
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  external?: never;
};

export type WhatsAppIconButtonProps = WhatsAppLinkProps | WhatsAppActionProps;

const VARIANT_STYLES: Record<
  WhatsAppButtonVariant,
  { shell: string; badge: string }
> = {
  green: {
    shell:
      'bg-heritage-green text-heritage-ivory border border-heritage-green hover:bg-heritage-green-light shadow-green-glow',
    badge: 'bg-white',
  },
  gold: {
    shell:
      'bg-gold-gradient text-heritage-green-dark border border-heritage-gold/60 shadow-gold hover:brightness-105',
    badge: 'bg-white',
  },
  whatsapp: {
    shell:
      'bg-[#1C8E4B] text-white border border-heritage-gold/65 shadow-[0_14px_35px_-8px_rgba(6,75,36,0.65)] hover:bg-[#16743D]',
    badge: 'bg-white',
  },
  heroLight: {
    shell:
      'border border-heritage-ivory/55 bg-white/10 backdrop-blur-sm text-heritage-ivory hover:bg-heritage-ivory hover:text-heritage-green-dark hover:border-heritage-ivory',
    badge: 'bg-white',
  },
  outlineGold: {
    shell:
      'border border-heritage-gold-light bg-transparent text-heritage-gold-pale hover:bg-heritage-gold hover:text-heritage-green-dark',
    badge: 'bg-white',
  },
};

const SIZE_STYLES: Record<
  WhatsAppButtonSize,
  {
    shell: string;
    badge: string;
    iconSize: number;
  }
> = {
  sm: {
    shell:
      'h-10 p-1 ps-4 pe-11 hover:ps-11 hover:pe-4 text-[11px] font-semibold uppercase tracking-[0.12em]',
    badge:
      'w-8 h-8 right-1 group-hover:right-[calc(100%-36px)]',
    iconSize: 15,
  },
  md: {
    shell:
      'h-12 p-1 ps-5 pe-12 sm:ps-6 sm:pe-14 hover:ps-12 hover:pe-5 sm:hover:ps-14 sm:hover:pe-6 text-[11px] sm:text-[13px] font-semibold uppercase tracking-[0.11em] sm:tracking-[0.14em]',
    badge:
      'w-10 h-10 right-1 group-hover:right-[calc(100%-44px)]',
    iconSize: 17,
  },
};

/**
 * Reusable Kalamkaari WhatsApp button with the signature sliding & rotating
 * circular icon transition. Works as either an external WhatsApp `<a>` link
 * or a native `<button>` (e.g. form submit).
 */
export function WhatsAppIconButton(props: WhatsAppIconButtonProps) {
  const {
    children,
    variant = 'green',
    size = 'md',
    fullWidth = false,
    className = '',
    icon,
    ariaLabel,
  } = props;

  const vStyle = VARIANT_STYLES[variant];
  const sStyle = SIZE_STYLES[size];

  const shellClassName = `relative inline-flex max-w-full items-center justify-center rounded-full group transition-all duration-500 motion-reduce:transition-none overflow-hidden cursor-pointer whitespace-nowrap select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-heritage-gold focus-visible:ring-offset-2 ${
    fullWidth ? 'w-full' : 'w-fit'
  } ${sStyle.shell} ${vStyle.shell} ${className}`;

  const innerContent = (
    <>
      <span className="relative z-10 transition-all duration-500 motion-reduce:transition-none">
        {children}
      </span>
      <span
        aria-hidden="true"
        className={`absolute rounded-full flex items-center justify-center transition-all duration-500 motion-reduce:transition-none group-hover:rotate-45 shadow-sm ${sStyle.badge} ${vStyle.badge}`}
      >
        {icon ?? (
          <img
            src="/whatsapp-logo.png"
            alt=""
            className="w-[64%] h-[64%] object-contain block"
            draggable={false}
          />
        )}
      </span>
    </>
  );

  if (typeof props.href === 'string') {
    const external = props.external ?? true;
    return (
      <a
        href={props.href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        aria-label={ariaLabel}
        onClick={props.onClick}
        className={shellClassName}
      >
        {innerContent}
      </a>
    );
  }

  return (
    <button
      type={props.type ?? 'button'}
      aria-label={ariaLabel}
      onClick={props.onClick}
      className={shellClassName}
    >
      {innerContent}
    </button>
  );
}
