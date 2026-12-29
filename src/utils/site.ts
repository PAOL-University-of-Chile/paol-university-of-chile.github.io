export const site = {
  name: 'Predictive Analytics and Optimization Lab',
  shortName: 'PAOL',
  institution: 'Universidad de Chile',
  description: 'Predictive Analytics and Optimization Lab at Universidad de Chile.',
  language: 'en',
};
export const navigation = [
  ['Home', '/'], ['People', '/people/'], ['Research', '/research/'],
  ['Publications', '/publications/'], ['News', '/news/'], ['Contact', '/contact/'],
] as const;
export const roles = ['Principal Investigator', 'Researchers', 'PhD Students', 'MSc Students', 'BSc Members', 'Undergraduate Students', 'Alumni'] as const;
export const researchLines = [
  { title: 'Condition monitoring', text: 'Develop predictive models to extract actionable insights from complex industrial data, with a particular focus on condition monitoring (fault diagnosis and failure prognostics).' },
  { title: 'Forecasting and optimization', text: 'Integrate forecasting and optimization for robust, data-driven decision making concerning maintenance, spare parts provisioning, and operation of industrial systems.' },
  { title: 'Industrial applications', text: 'Apply methods in manufacturing, mining, logistics, and renewable power systems.' },
];
