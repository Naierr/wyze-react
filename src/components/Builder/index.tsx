import './styles.scss';
import BuilderStep from '@/components/BuilderStep';
import ProductCard from '@/components/ProductCard';
import { CATALOG } from '@/data/catalog';
import { useBundle } from '@/contexts/BundleContext';
import { getStepSelectedCount } from '@/utils/selection';

/**
 * The left column: the 4-step accordion. Pure orchestration — it slices the catalog
 * by step and wires each `BuilderStep` to the bundle context (open state, counts,
 * advance). All product markup lives in `ProductCard`.
 */
const Builder: React.FC = () => {
  const { selections, openStepId, openStep } = useBundle();
  const { steps, products } = CATALOG;

  return (
    <div className="builder">
      <h1 className="builder-heading">Let&rsquo;s get started!</h1>

      <div className="builder-steps">
        {steps.map((step, index) => {
          const stepProducts = products.filter((product) => product.stepId === step.id);
          const nextStep = steps[index + 1];

          return (
            <BuilderStep
              key={step.id}
              step={step}
              index={index}
              total={steps.length}
              isOpen={openStepId === step.id}
              selectedCount={getStepSelectedCount(selections, products, step.id)}
              onToggle={() => openStep(step.id)}
              onNext={() => nextStep && openStep(nextStep.id)}
            >
              <div className="builder-products">
                {stepProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </BuilderStep>
          );
        })}
      </div>
    </div>
  );
};

export default Builder;
