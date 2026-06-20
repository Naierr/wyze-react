/**
 * Small inline SVGs we want pixel control over (the filled accordion caret and the
 * stepper glyphs). They paint with `currentColor`, so callers set the colour in
 * SCSS. Step-header icons come from `react-icons` instead — see StepHeader.
 */

interface IIconProps {
  className?: string;
}

export const CaretIcon: React.FC<IIconProps & { direction?: 'up' | 'down' }> = ({
  className,
  direction = 'down',
}) => (
  <svg
    className={className}
    width="12"
    height="12"
    viewBox="0 0 12 12"
    fill="none"
    aria-hidden="true"
  >
    <path
      d={direction === 'up' ? 'M6 3.5 L10.5 9 L1.5 9 Z' : 'M6 8.5 L1.5 3 L10.5 3 Z'}
      fill="currentColor"
    />
  </svg>
);

export const MinusIcon: React.FC<IIconProps> = ({ className }) => (
  <svg className={className} width="8" height="8" viewBox="0 0 8 8" fill="none" aria-hidden="true">
    <rect y="3" width="8" height="2" rx="1" fill="currentColor" />
  </svg>
);

export const PlusIcon: React.FC<IIconProps> = ({ className }) => (
  <svg className={className} width="8" height="8" viewBox="0 0 8 8" fill="none" aria-hidden="true">
    <path
      d="M4.75 0H3.25V3.25H0V4.75H3.25V8H4.75V4.75H8V3.25H4.75V0Z"
      fill="currentColor"
    />
  </svg>
);
