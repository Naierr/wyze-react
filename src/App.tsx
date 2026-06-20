import { BundleProvider } from '@/contexts/BundleContext';
import BundleBuilder from '@/components/BundleBuilder';

/** App root: the bundle state provider wraps the whole two-column experience so the
 *  builder and the review panel read and write the same selection. */
const App: React.FC = () => (
  <BundleProvider>
    <BundleBuilder />
  </BundleProvider>
);

export default App;
