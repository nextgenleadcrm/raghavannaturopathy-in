// The liver page keeps its own content shape (src/content/<lang>/diseases/liver.json and its CMS
// entry in public/cms/config.yml). This turns that content into the shared disease-page shape
// used by src/components/DiseasePage.astro.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function liverPage(d: any) {
  return {
    eyebrow: d.eyebrow,
    title: d.title,
    intro: d.intro,
    image: d.image,
    emergency: d.emergency,
    callout: d.medicines,
    sections: [
      {
        id: 'failure',
        heading: d.failure.heading,
        paragraphs: d.failure.paragraphs,
        figures: d.failure.figures,
      },
      {
        id: 'science',
        heading: d.science.heading,
        paragraphs: [d.science.intro],
        subsections: [
          { heading: d.science.principlesHeading, items: d.science.principles },
          { heading: d.science.howHeading, paragraphs: [d.science.how], items: d.science.items },
        ],
        figures: d.science.figures,
      },
      {
        id: 'comparison',
        heading: d.comparison.heading,
        paragraphs: [d.comparison.intro],
        table: d.comparison.table,
        tableStyle: 'live',
      },
      {
        id: 'fatty-liver',
        heading: d.fattyLiver.heading,
        paragraphs: d.fattyLiver.paragraphs,
        figures: d.fattyLiver.figures,
      },
      {
        id: 'cirrhosis',
        heading: d.cirrhosis.heading,
        paragraphs: d.cirrhosis.paragraphs,
        image: d.cirrhosis.image,
      },
      {
        id: 'hepatitis',
        heading: d.hepatitis.heading,
        paragraphs: d.hepatitis.paragraphs,
        figures: d.hepatitis.figures,
        below: [
          { heading: d.hepatitis.subheading, paragraphs: d.hepatitis.subparagraphs, figures: d.hepatitis.subFigures },
          { paragraphs: [d.hepatitis.intro], items: d.hepatitis.items },
          { paragraphs: [d.hepatitis.closing] },
        ],
      },
    ],
    consultation: d.consultation,
  };
}
