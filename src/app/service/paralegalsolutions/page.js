import ParalegalSolutionsPage from '../../../components/pages/ParalegalSolutionsPage';
import { regionalAlternates } from '../../../lib/seoAlternates';

export const metadata = {
  title: "Paralegal Solutions - LexVuIP | Document Management & Trial Prep",
  description: "Document management, deposition coordination, and trial preparation support for law firms and IP attorneys nationwide, from our Redmond, WA office.",
  alternates: regionalAlternates('/service/paralegalsolutions', { india: false }),
};

export default function ParalegalSolutions() {
  return <ParalegalSolutionsPage />;
}
