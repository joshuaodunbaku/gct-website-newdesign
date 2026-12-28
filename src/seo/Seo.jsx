import { Helmet } from "react-helmet-async";

const SITE_NAME = "GCTechies";
const DEFAULT_OG_IMAGE = "/favicon.png";

export default function Seo({ title, description, path = "/" }) {
  const url = `https://gctechies.com${path}`;

  return (
    <Helmet>
      <title>{`${title} | ${SITE_NAME}`}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:type" content="website" />
      <meta property="og:title" content={`${title} | ${SITE_NAME}`} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={DEFAULT_OG_IMAGE} />
      <meta name="twitter:card" content="summary" />
    </Helmet>
  );
}
