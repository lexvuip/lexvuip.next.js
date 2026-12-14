export default function robots() {
  const region = process.env.NEXT_PUBLIC_REGION || 'GLOBAL';
  const baseUrl = region === 'IN' ? 'https://www.lexvuip.in' : 'https://www.lexvuip.com';

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  }
}
