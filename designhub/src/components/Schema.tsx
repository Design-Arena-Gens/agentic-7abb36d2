export function OrganizationSchema() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'DesignHub Studio',
    url: 'https://agentic-7abb36d2.vercel.app',
    logo: 'https://agentic-7abb36d2.vercel.app/icon.png',
    sameAs: [
      'https://www.linkedin.com',
      'https://www.instagram.com'
    ],
  };
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
  );
}

export function LocalBusinessSchema() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'DesignHub Studio',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Warangal',
      addressRegion: 'Telangana',
      addressCountry: 'IN',
    },
    url: 'https://agentic-7abb36d2.vercel.app',
    email: 'hello@designhubstudio.in',
  };
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
  );
}
