import CustomSolutionsPage from '../../../components/pages/CustomSolutionsPage';
import { regionalAlternates } from '../../../lib/seoAlternates';

export const metadata = {
  title: "Custom Solutions - LexVuIP | Tailored Legal Support",
  description: "Bespoke legal staffing, workflow automation, and LegalOps consulting for law firms nationwide, from our Redmond, WA office.",
  alternates: regionalAlternates('/service/customsolutions', { india: false }),
};

export default function CustomSolutions() {
  return <CustomSolutionsPage />;
}
