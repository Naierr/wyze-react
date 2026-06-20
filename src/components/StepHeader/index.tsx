import './styles.scss';
import type { IconType } from 'react-icons';
import { LuVideo, LuShieldCheck, LuRadar, LuShieldPlus } from 'react-icons/lu';
import { CaretIcon } from '@/components/icons';
import type { StepIcon } from '@/types/bundle';
import type { IStepHeaderProps } from './types';

const STEP_ICONS: Record<StepIcon, IconType> = {
  camera: LuVideo,
  plan: LuShieldCheck,
  sensors: LuRadar,
  protection: LuShieldPlus,
};

/**
 * The clickable step row: icon + title on the left, state indicator on the right.
 * Open ⇒ "N selected" with an up-caret; collapsed ⇒ a down-caret (per the brief).
 */
const StepHeader: React.FC<IStepHeaderProps> = ({ step, isOpen, selectedCount, onToggle }) => {
  const Icon = STEP_ICONS[step.icon];

  return (
    <button
      type="button"
      className="step-header"
      onClick={onToggle}
      aria-expanded={isOpen}
      aria-controls={`step-panel-${step.id}`}
    >
      <span className="step-header-lead">
        <Icon className="step-header-icon" aria-hidden="true" />
        <span className="step-header-title">{step.title}</span>
      </span>

      <span className="step-header-indicator">
        {isOpen && (
          <span className="step-header-count">
            {selectedCount} selected
          </span>
        )}
        <CaretIcon direction={isOpen ? 'up' : 'down'} className="step-header-caret" />
      </span>
    </button>
  );
};

export default StepHeader;
