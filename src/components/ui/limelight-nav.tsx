import React, { useState, useRef, useLayoutEffect, useEffect, cloneElement } from 'react';
import { cn } from '@/lib/utils';

// --- Internal Types and Defaults ---

const DefaultHomeIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    {...props}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
  </svg>
);

const DefaultCompassIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    {...props}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="10" />
    <path d="m16.24 7.76-2.12 6.36-6.36 2.12 2.12-6.36 6.36-2.12z" />
  </svg>
);

const DefaultBellIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    {...props}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
    <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
  </svg>
);

export type NavItem = {
  id: string | number;
  icon: React.ReactElement<{ className?: string }>;
  label?: string;
  onClick?: () => void;
};

const defaultNavItems: NavItem[] = [
  { id: 'default-home', icon: <DefaultHomeIcon />, label: 'Home' },
  { id: 'default-explore', icon: <DefaultCompassIcon />, label: 'Explore' },
  { id: 'default-notifications', icon: <DefaultBellIcon />, label: 'Notifications' },
];

export type LimelightNavProps = {
  items?: NavItem[];
  defaultActiveIndex?: number;
  activeIndex?: number;
  onTabChange?: (index: number) => void;
  showLabels?: boolean;
  className?: string;
  limelightClassName?: string;
  beamClassName?: string;
  iconContainerClassName?: string;
  iconClassName?: string;
  labelClassName?: string;
  'aria-label'?: string;
};

/**
 * An adaptive-width navigation bar with a "limelight" effect that highlights the active item.
 */
export const LimelightNav = ({
  items = defaultNavItems,
  defaultActiveIndex = 0,
  activeIndex: controlledActiveIndex,
  onTabChange,
  showLabels = false,
  className,
  limelightClassName,
  beamClassName,
  iconContainerClassName,
  iconClassName,
  labelClassName,
  'aria-label': ariaLabel = 'Main Navigation',
}: LimelightNavProps) => {
  const [internalActiveIndex, setInternalActiveIndex] = useState(defaultActiveIndex);
  const [isReady, setIsReady] = useState(false);
  const navRef = useRef<HTMLElement | null>(null);
  const navItemRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const limelightRef = useRef<HTMLDivElement | null>(null);

  const activeIndex = controlledActiveIndex ?? internalActiveIndex;

  const updateLimelightPosition = () => {
    const limelight = limelightRef.current;
    if (!limelight) return;

    if (items.length === 0 || activeIndex < 0 || activeIndex >= items.length) {
      limelight.style.left = '-999px';
      return;
    }

    const activeItem = navItemRefs.current[activeIndex];

    if (activeItem) {
      const newLeft =
        activeItem.offsetLeft + activeItem.offsetWidth / 2 - limelight.offsetWidth / 2;
      limelight.style.left = `${newLeft}px`;
    } else {
      limelight.style.left = '-999px';
    }
  };

  useLayoutEffect(() => {
    updateLimelightPosition();

    if (!isReady && items.length > 0) {
      const timer = setTimeout(() => setIsReady(true), 50);
      return () => clearTimeout(timer);
    }
  }, [activeIndex, isReady, items, showLabels]);

  useEffect(() => {
    const navEl = navRef.current;
    if (!navEl || typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', updateLimelightPosition);
      return () => window.removeEventListener('resize', updateLimelightPosition);
    }

    const observer = new ResizeObserver(() => {
      updateLimelightPosition();
    });
    observer.observe(navEl);

    return () => observer.disconnect();
  }, [activeIndex, items, showLabels]);

  if (items.length === 0) {
    return null;
  }

  const handleItemClick = (index: number, itemOnClick?: () => void) => {
    if (controlledActiveIndex === undefined) {
      setInternalActiveIndex(index);
    }
    onTabChange?.(index);
    itemOnClick?.();
  };

  return (
    <nav
      ref={navRef}
      aria-label={ariaLabel}
      className={cn(
        'relative inline-flex items-center h-16 rounded-lg bg-card text-foreground border px-2 overflow-hidden',
        className
      )}
    >
      {items.map(({ id, icon, label, onClick }, index) => {
        const isActive = activeIndex === index;
        return (
          <a
            key={id}
            ref={(el) => {
              navItemRefs.current[index] = el;
            }}
            role="button"
            tabIndex={0}
            className={cn(
              'relative z-20 flex h-full cursor-pointer items-center justify-center gap-2 p-5 select-none',
              iconContainerClassName
            )}
            onClick={() => handleItemClick(index, onClick)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleItemClick(index, onClick);
              }
            }}
            aria-label={label}
            title={label}
            aria-current={isActive ? 'page' : undefined}
          >
            {cloneElement(icon, {
              className: cn(
                'w-6 h-6 transition-opacity duration-100 ease-in-out shrink-0',
                isActive ? 'opacity-100' : 'opacity-40',
                icon.props.className,
                iconClassName
              ),
            })}
            {showLabels && label && (
              <span
                className={cn(
                  'text-sm font-semibold whitespace-nowrap transition-opacity duration-150 ease-in-out',
                  isActive ? 'opacity-100' : 'opacity-65 hover:opacity-90',
                  labelClassName
                )}
              >
                {label}
              </span>
            )}
          </a>
        );
      })}

      <div
        ref={limelightRef}
        className={cn(
          'absolute top-0 z-10 w-11 h-[5px] rounded-full bg-primary shadow-[0_50px_15px_hsl(var(--primary))] pointer-events-none',
          isReady && 'transition-[left] duration-[400ms] ease-in-out',
          limelightClassName
        )}
        style={{ left: '-999px' }}
      >
        <div
          className={cn(
            'absolute left-[-30%] top-[5px] w-[160%] h-14 [clip-path:polygon(5%_100%,25%_0,75%_0,95%_100%)] bg-gradient-to-b from-primary/30 to-transparent pointer-events-none',
            beamClassName
          )}
        />
      </div>
    </nav>
  );
};
