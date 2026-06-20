import './styles.scss';
import classNames from 'classnames';
import StepHeader from '@/components/StepHeader';
import type { IBuilderStepProps } from './types';

/**
 * One accordion step: eyebrow + header always shown; body (the product grid passed
 * as children, plus the "Next" button) revealed when open. The open step gets the
 * blue panel treatment from the design; collapsed steps are plain divided rows.
 */
const BuilderStep: React.FC<IBuilderStepProps> = ({
  step,
  index,
  total,
  isOpen,
  selectedCount,
  onToggle,
  onNext,
  children,
}) => (
  <section className={classNames('builder-step', { 'builder-step-open': isOpen })}>
    <p className="builder-step-eyebrow">
      Step {index + 1} of {total}
    </p>

    <div className="builder-step-main">
      <StepHeader
        step={step}
        isOpen={isOpen}
        selectedCount={selectedCount}
        onToggle={onToggle}
      />

      {isOpen && (
        <div className="builder-step-body" id={`step-panel-${step.id}`}>
          {children}
          {step.nextLabel && (
            <button type="button" className="builder-step-next" onClick={onNext}>
              {step.nextLabel}
            </button>
          )}
        </div>
      )}
    </div>
  </section>
);

export default BuilderStep;
