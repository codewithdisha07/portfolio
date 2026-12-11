/**
 * Triggers direct download of the static PDF resume placed in /public.
 */
export function downloadPortfolioResume() {
  const link = document.createElement('a');
  link.href = '/Disha_Chalwadi_Resume.pdf';
  link.download = 'Disha_Chalwadi_Resume.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
