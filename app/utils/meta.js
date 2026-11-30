import config from '~/config.json';

export function baseMeta({ title, description, prefix = config.name, ogImage }) {
  const titleText = [prefix, title].filter(Boolean).join(' | ');

  return [
    { title: titleText },
    { name: 'description', content: description },
    { name: 'author', content: config.name },
    { property: 'og:title', content: titleText },
    { property: 'og:site_name', content: config.name },
    { property: 'og:type', content: 'website' },
    { property: 'og:description', content: description },
    ...(ogImage ? [{ property: 'og:image', content: ogImage }] : []),
  ];
}
