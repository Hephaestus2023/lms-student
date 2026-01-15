/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: 'https://hephaestus-tech.org', // Thay thế bằng URL của bạn
  generateRobotsTxt: true, // Tạo file robots.txt
  sitemapSize: 7000, // Kích thước tối đa của file sitemap, mặc định là 5000
  changefreq: 'weekly', // Tần suất thay đổi trang web
  priority: 0.8, // Độ ưu tiên của các URL
  exclude: ['/404', '/500', '/api/*'],
  robotsTxtOptions: {
    policies: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/*', '/admin/*'],
      },
    ],
    additionalSitemaps: ['https://hephaestus-tech.org/sitemap.xml'],
  },
  // Add custom transform for better SEO
  transform: async (config, path) => {
    // Custom priority based on path
    let priority = config.priority;
    if (path === '/') {
      priority = 1.0;
    } else if (path.startsWith('/services/')) {
      priority = 0.9;
    } else if (path.startsWith('/ai-')) {
      priority = 0.9;
    } else if (path === '/about-us') {
      priority = 0.7;
    } else if (path === '/case-study') {
      priority = 0.8;
    }

    // Custom changefreq based on content type
    let changefreq = config.changefreq;
    if (path === '/') {
      changefreq = 'daily';
    } else if (path.startsWith('/services/')) {
      changefreq = 'weekly';
    } else if (path.startsWith('/case-study/')) {
      changefreq = 'monthly';
    }

    return {
      loc: path,
      changefreq,
      priority,
      lastmod: new Date().toISOString(),
    };
  },
};
