import Link from "next/link";
import { notFound } from "next/navigation";
import ImageGallery from "@/components/ImageGallery";
import ProductImage from "@/components/ProductImage";
import ProductEnquiryForm from "@/components/ProductEnquiryForm";
import { Icons } from "@/components/Icons";
import { getProductData } from "@/lib/getProductData";
import { supabase } from "@/lib/supabase";
import { whatsappNumber, safeWebUrl } from "@/lib/siteSettings.mjs";
import { getSiteSettings } from "@/lib/getSiteSettings";
import { jsonForHtml } from "@/lib/sanitizeBlogHtml.mjs";

export const revalidate = 60; // ISR: cache page, refresh data every 60s in background

async function findProduct(categorySlug, slug) {
  const [{ data: category, error }, products] = await Promise.all([
    supabase.from('categories').select('name').eq('slug', categorySlug).maybeSingle(),
    getProductData(),
  ]);
  if (error) throw new Error("Categories are temporarily unavailable.");
  if (!category?.name) return { product: null, category: null, products };
  const product = products.find((p) => p.slug?.toLowerCase() === slug.toLowerCase() && p.category?.toLowerCase() === category.name.toLowerCase());
  return { product, category, products };
}

/* Four numbers a buyer scans first, lifted out of the spec table. */
function pickKeyStats(specs = []) {
  const rules = [
    { re: /wattage|system watt|^power|watts/i, label: "System wattage" },
    { re: /lumen|efficacy|\blm\b/i, label: "Lumen output" },
    { re: /ingress|\bip\b|dust|protection rating/i, label: "Ingress protection" },
    { re: /warranty/i, label: "Warranty" },
    { re: /surge/i, label: "Surge protection" },
    { re: /life|l70|hours|hrs/i, label: "Rated life" },
    { re: /voltage|input range/i, label: "Input voltage" },
    { re: /thd|power factor|\bpf\b/i, label: "Power quality" },
    { re: /cct|colour temp|color temp/i, label: "CCT" },
  ];
  const out = [];
  for (const rule of rules) {
    const match = specs.find((s) => rule.re.test(s.label || "") && !out.some((o) => o.value === s.value));
    if (match) out.push({ label: rule.label, value: match.value });
    if (out.length === 4) break;
  }
  return out;
}

/* BIS licence PDFs that cover each product family (see /certifications). */
function bisLicenceFor(categoryName = "") {
  const n = categoryName.toLowerCase();
  if (/street/.test(n) && !/solar/.test(n)) return { no: "R-71015989", file: "BIS CERTIFICATE SUDEEP STREET LIGHT.pdf" };
  if (/flood/.test(n)) return { no: "R-71029483", file: "BIS CERTIFICATE SUDEEP Flood Light.pdf" };
  if (/high\s*bay|highbay/.test(n)) return { no: "R-71028037", file: "BIS CERTIFICATE SUDEEP HIBAY LIGHTS.pdf" };
  if (/tube|driver|controlgear/.test(n)) return { no: "R-71029130", file: "BIS CERTIFICATE SUDEEP LED DRIVER .pdf" };
  return null;
}

export async function generateMetadata({ params }) {
  const { category: categorySlug, slug } = await params;
  const { product } = await findProduct(categorySlug, slug);

  if (!product) return {};

  const title = product.metaTitle || `${product.name} — ${product.category} | Sudeep Engineers`;
  const description = product.metaDescription || `${product.description} Manufactured by Sudeep Engineers, Aurangabad. ISO 9001:2015 certified, BIS approved. Request OEM pricing.`;

  return {
    title,
    description,
    alternates: {
      canonical: `https://sudeepengineers.com/product/${categorySlug}/${product.slug}`,
    },
    openGraph: {
      title: product.name,
      description,
      url: `https://sudeepengineers.com/product/${categorySlug}/${product.slug}`,
      type: "website",
      images: product.images?.length > 0 ? product.images.map(img => ({ url: img, alt: product.name })) : [],
    },
    twitter: {
      card: "summary_large_image",
      title: `${product.name} | Sudeep Engineers`,
      description,
      images: product.images?.length > 0 ? [product.images[0]] : [],
    },
  };
}

export default async function ProductPage({ params }) {
  const { category: categorySlug, slug } = await params;

  const { product, category, products: productsArray } = await findProduct(categorySlug, slug);
  if (!product) notFound();
  const categoryName = category.name;
  const models = Array.isArray(product.models) ? product.models.filter((model) => safeWebUrl(model?.tds)) : [];
  const catalogs = Array.isArray(product.catalogs) ? product.catalogs.filter((url) => safeWebUrl(url)) : [];
  const specs = Array.isArray(product.specs) ? product.specs.filter(Boolean) : [];
  const applications = Array.isArray(product.applications) ? product.applications.filter(Boolean) : [];
  const keyStats = pickKeyStats(specs);
  const bisLicence = bisLicenceFor(categoryName);
  const site = await getSiteSettings();

  // Related products in same category — compact cards only
  const relatedProducts = productsArray
    .filter(p => p.category?.toLowerCase() === product.category?.toLowerCase() && p.slug !== product.slug)
    .slice(0, 4);

  const waText = encodeURIComponent(`Hello, I need a quotation for ${product.name}.`);

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Breadcrumb Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonForHtml({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://sudeepengineers.com" },
              { "@type": "ListItem", position: 2, name: "Products", item: "https://sudeepengineers.com/product" },
              { "@type": "ListItem", position: 3, name: categoryName, item: `https://sudeepengineers.com/product/${categorySlug}` },
              { "@type": "ListItem", position: 4, name: product.name, item: `https://sudeepengineers.com/product/${categorySlug}/${product.slug}` },
            ],
          }),
        }}
      />

      {/* Product Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonForHtml({
            "@context": "https://schema.org",
            "@type": "Product",
            name: product.name,
            description: product.description,
            image: product.images || [],
            brand: { "@type": "Brand", name: "SUDEEP" },
            manufacturer: { "@type": "Organization", name: "Sudeep Engineers", address: "Waluj MIDC, Aurangabad, Maharashtra 431136, India" },
            category: categoryName,
            url: `https://sudeepengineers.com/product/${categorySlug}/${product.slug}`,
          }),
        }}
      />

      {/* Corporate Breadcrumbs Header */}
      <section className="bg-slate-900 border-b-4 border-green-600 pt-28 pb-8 px-6">
        <div className="max-w-[1400px] mx-auto">
          <nav className="text-xs font-bold text-slate-400 flex flex-wrap gap-2 tracking-widest uppercase items-center" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <Link href="/product" className="hover:text-white transition-colors">Products</Link>
            <span>/</span>
            <Link href={`/product/${categorySlug}`} className="hover:text-white transition-colors">
              {categoryName}
            </Link>
            <span>/</span>
            <span className="text-white">{product.name}</span>
          </nav>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">

            {/* Left Col: Imagery */}
            <div className="lg:col-span-4 w-full order-1">
              <div className="bg-white border border-slate-200 p-2 shadow-sm lg:sticky lg:top-28 rounded-lg">
                <ImageGallery images={product.images || []} productName={product.name} />
              </div>
            </div>

            {/* Middle Col: Specifications */}
            <div className="lg:col-span-5 flex flex-col order-3 lg:order-2">
              <div className="mb-8 border-b-2 border-slate-200 pb-6">
                <div className="inline-block bg-green-50 text-green-700 text-[0.65rem] font-bold px-3 py-1 mb-4 uppercase tracking-widest rounded-full border border-green-200">
                  {product.category}
                </div>
                <h1 className="text-3xl lg:text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">
                  {product.name}
                </h1>
                <p className="text-slate-600 text-base lg:text-lg leading-relaxed font-medium">
                  {product.description}
                </p>
              </div>

              {/* Key stats strip */}
              {keyStats.length > 0 && (
                <div className="grid grid-cols-2 gap-3 mb-10">
                  {keyStats.map((stat, i) => (
                    <div key={i} className="bg-white border border-slate-200 rounded-lg px-4 py-3">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">{stat.label}</div>
                      <div className="font-mono text-sm font-bold text-slate-900 leading-snug">{stat.value}</div>
                    </div>
                  ))}
                </div>
              )}

              {/* Technical Specifications Datasheet */}
              <div className="mb-12">
                <h2 className="text-xl font-extrabold text-slate-900 mb-6 uppercase tracking-tight flex items-center gap-3">
                  <span className="w-8 h-8 bg-green-100 flex items-center justify-center rounded text-green-700">
                    <Icons.Specs className="w-4 h-4" />
                  </span>
                  Technical Specifications
                </h2>

                {specs.length === 0 && (
                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-5 mb-4">
                    <p className="text-sm text-amber-900 font-semibold mb-1">Specification sheet for this model is being published.</p>
                    <p className="text-sm text-amber-800 leading-relaxed">
                      The engineering data sheet, photometric file and compliance documents for this model are
                      shared directly with enquiries. Send the model code and quantity and we will return the
                      full specification with your proposal within 48 hours.
                    </p>
                  </div>
                )}
                <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
                  <div className="grid grid-cols-1 divide-y divide-slate-200">
                    {specs.map((spec, idx) => (
                      <div key={idx} className={`grid grid-cols-3 ${idx % 2 === 0 ? 'bg-white' : 'bg-slate-50'}`}>
                        <div className="col-span-1 border-r border-slate-200 p-4 font-bold text-slate-700 uppercase tracking-wide text-xs flex items-center">
                          {spec.label}
                        </div>
                        <div className="col-span-2 p-4 text-slate-800 font-medium font-mono text-sm">
                          {spec.value}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Applications */}
              {applications.length > 0 && (
                <div className="mb-12">
                  <h2 className="text-xl font-extrabold text-slate-900 mb-6 uppercase tracking-tight flex items-center gap-3">
                    <span className="w-8 h-8 bg-green-100 flex items-center justify-center rounded text-green-700">
                      <Icons.Factory className="w-4 h-4" />
                    </span>
                    Ideal Applications
                  </h2>
                  <div className="flex flex-wrap gap-3">
                    {applications.map((app, idx) => (
                      <span
                        key={idx}
                        className="bg-white border border-slate-200 text-slate-700 text-sm font-bold uppercase tracking-wider px-4 py-2 rounded-lg"
                      >
                        {app}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Documentation Downloads */}
              <div className="mb-4 flex flex-col gap-4">
                <h2 className="text-xl font-extrabold text-slate-900 mb-2 uppercase tracking-tight flex items-center gap-3">
                  <span className="w-8 h-8 bg-rose-100 flex items-center justify-center rounded text-rose-700">
                    <Icons.Doc className="w-4 h-4" />
                  </span>
                  Datasheets &amp; Compliance
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {models.map((model, idx) => (
                    <a
                      key={idx}
                      href={model.tds}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-4 bg-white border border-slate-200 rounded-lg hover:border-green-400 transition-colors group no-underline"
                    >
                      <div className="flex items-center gap-4">
                        <span className="w-12 h-12 bg-slate-100 flex items-center justify-center border border-slate-200 font-mono font-bold text-slate-800 text-sm rounded">
                          {model.wattage}
                        </span>
                        <div className="flex flex-col">
                          <span className="text-sm font-bold text-slate-900 uppercase">TDS Sheet</span>
                          <span className="text-[0.65rem] text-slate-500 uppercase tracking-widest font-bold">PDF Format</span>
                        </div>
                      </div>
                      <span className="text-xs font-bold text-green-700 uppercase tracking-widest group-hover:translate-x-1 transition-transform">
                        Download →
                      </span>
                    </a>
                  ))}
                  {catalogs.map((catalog, idx) => (
                    <a
                      key={idx}
                      href={catalog}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-4 bg-white border border-slate-200 rounded-lg hover:border-green-400 transition-colors group col-span-1 sm:col-span-2 no-underline"
                    >
                      <div className="flex items-center gap-4">
                        <span className="w-10 h-10 bg-rose-50 flex items-center justify-center border border-rose-100 text-rose-600 rounded">
                          <Icons.Doc className="w-4 h-4" />
                        </span>
                        <span className="text-sm font-bold text-slate-700 uppercase truncate">
                          Download Complete Technical Brochure
                        </span>
                      </div>
                      <span className="text-xs font-bold text-green-700 uppercase tracking-widest group-hover:translate-x-1 transition-transform">
                        Download →
                      </span>
                    </a>
                  ))}
                  {bisLicence && (
                    <a
                      href={`/certifications/${bisLicence.file}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-4 bg-white border border-slate-200 rounded-lg hover:border-green-400 transition-colors group col-span-1 sm:col-span-2 no-underline"
                    >
                      <div className="flex items-center gap-4">
                        <span className="w-10 h-10 bg-green-50 flex items-center justify-center border border-green-100 text-green-700 rounded">
                          <Icons.Doc className="w-4 h-4" />
                        </span>
                        <div className="flex flex-col">
                          <span className="text-sm font-bold text-slate-700 uppercase">BIS Licence {bisLicence.no}</span>
                          <span className="text-[0.65rem] text-slate-500 uppercase tracking-widest font-bold">Licence document PDF</span>
                        </div>
                      </div>
                      <span className="text-xs font-bold text-green-700 uppercase tracking-widest group-hover:translate-x-1 transition-transform">
                        Download →
                      </span>
                    </a>
                  )}
                </div>
                {models.length === 0 && catalogs.length === 0 && !bisLicence && (
                  <p className="text-sm text-slate-500">
                    Datasheet for this model is shared with every proposal —{" "}
                    <Link href="/contact" className="text-green-700 font-semibold hover:underline">request it with your quote</Link>.
                  </p>
                )}
              </div>
            </div>

            {/* Right Col: Sticky enquiry panel */}
            <div className="lg:col-span-3 order-2 lg:order-3">
              <div className="lg:sticky lg:top-28">
                <ProductEnquiryForm productName={product.name} categoryName={categoryName} />
                <p className="mt-4 text-[11px] leading-relaxed text-slate-500">
                  Prefer to talk it through? Call{" "}
                  <a href="tel:+919922996236" className="font-bold text-green-700 hover:underline">+91 99229 96236</a>{" "}
                  or WhatsApp the same number — Mon to Sat, 9:30 am to 7:00 pm IST.
                </p>
              </div>
            </div>
          </div>

          {/* Action ribbon */}
          <div className="mt-16 bg-slate-900 p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 border-l-4 border-green-500 rounded-lg">
            <div className="text-center sm:text-left">
              <h2 className="text-white font-extrabold uppercase tracking-tight mb-2">Need this model at your wattage?</h2>
              <p className="text-slate-400 text-xs font-bold tracking-widest uppercase">OEM builds against your specification · MOQ applies</p>
            </div>
            <div className="flex gap-4 w-full sm:w-auto">
              <a
                href={`https://wa.me/${whatsappNumber(site.whatsapp)}?text=${waText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-[#25D366] text-white font-bold text-sm uppercase tracking-wider hover:bg-[#20BE5A] transition-colors rounded-lg no-underline"
              >
                <Icons.WhatsApp className="w-4 h-4" /> Call / WhatsApp
              </a>
              <Link
                href="/contact"
                className="flex-1 sm:flex-none text-center px-6 py-3 bg-green-600 text-white font-bold text-sm uppercase tracking-wider hover:bg-green-700 transition-colors rounded-lg no-underline"
              >
                Request a Quote
              </Link>
            </div>
          </div>

          {/* Related Products — compact */}
          {relatedProducts.length > 0 && (
            <div className="mt-20 border-t border-slate-200 pt-16">
              <h2 className="text-2xl font-bold text-slate-900 mb-8">
                More {categoryName}
              </h2>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                {relatedProducts.map((rp, i) => {
                  const rpStats = pickKeyStats(Array.isArray(rp.specs) ? rp.specs.filter(Boolean) : []).slice(0, 2);
                  return (
                    <Link
                      key={i}
                      href={`/product/${categorySlug}/${rp.slug}`}
                      className="group block bg-white border border-slate-200 rounded-xl overflow-hidden hover:shadow-lg hover:border-green-200 transition-all hover:-translate-y-1 no-underline"
                    >
                      <div className="relative aspect-square bg-slate-50 p-4 flex items-center justify-center overflow-hidden">
                        <ProductImage src={rp.images?.[0] || "/placeholder-image.svg"} fallbackSrc="/placeholder-image.svg" alt={rp.name} unoptimized sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw" className="object-contain p-4 group-hover:scale-105 transition-transform" />
                      </div>
                      <div className="p-4">
                        <h3 className="font-semibold text-sm text-slate-900 group-hover:text-green-700 transition-colors line-clamp-2">{rp.name}</h3>
                        {rpStats.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 mt-2">
                            {rpStats.map((st, j) => (
                              <span key={j} className="bg-slate-100 border border-slate-200 rounded px-1.5 py-0.5 text-[10px] font-mono font-semibold text-slate-600">
                                {st.value}
                              </span>
                            ))}
                          </div>
                        )}
                        <span className="inline-block mt-3 text-xs font-bold text-green-700 uppercase tracking-wider">View model →</span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
