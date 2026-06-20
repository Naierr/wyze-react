import './styles.scss';
import classNames from 'classnames';
import type { IBadgeProps } from './types';

/** The purple discount lozenge, e.g. "Save 22%". */
const Badge: React.FC<IBadgeProps> = ({ children, className }) => (
  <span className={classNames('badge', className)}>{children}</span>
);

export default Badge;
