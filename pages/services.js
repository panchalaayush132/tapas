import { useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Check, Code, ShoppingBag, MonitorPlay } from '@phosphor-icons/react'

import Header from '../components/Header'
import Footer from '../components/Footer'
import PageHero from '../components/PageHero'
import SectionHeader from '../components/SectionHeader'
import SpotlightCard from '../components/SpotlightCard'
import SEO from '../components/SEO'
import { useEditorialMotion } from '../components/MotionPrimitives'
import { SITE_URL, breadcrumbSchema, organizationSchema } from '../lib/seo'

const services = [
    {
        num: '01',
        id: 'web-apps',
        title: 'Custom Web Applications & Portals',
        tagline: 'Structured software, B2B catalogs, and fast corporate platforms.',
        full: 'We design and engineer single-page and multi-page Next.js web platforms from scratch — emphasizing clean information hierarchy, dependable performance, and straightforward maintainability.',
        Icon: Code,
        image: '/images/studio-workspace.jpg',
        imageAlt: 'Minimalist studio desk with aluminum laptop, mechanical keyboard, and linen notebook',
        stack: ['Next.js', 'React', 'Node.js & Express', 'Prisma ORM', 'PostgreSQL', 'Tailwind CSS'],
        deliverables: [
            'Semantic HTML & technical SEO foundation',
            'Static generation or edge-cached SSR',
            'Database schema & typed API routes',
            'Admin console with role-based access when needed',
            'Tested across mobile and desktop viewports',
        ],
        duration: '2–5 weeks',
        startingPrice: 'From ₹7,999',
    },
    {
        num: '02',
        id: 'ecommerce',
        title: 'E-commerce Storefronts',
        tagline: 'Fast product browsing and friction-free checkout.',
        full: 'Custom storefronts built to load quickly on mobile networks, handle catalog filtering cleanly, and integrate smoothly with Razorpay, Stripe, or headless commerce backends.',
        Icon: ShoppingBag,
        image: '/images/service-commerce.jpg',
        imageAlt: 'Minimalist ceramic vessels and brushed anodized aluminum sample blocks on limestone',
        stack: ['Next.js Commerce', 'Headless Shopify', 'Razorpay & Stripe', 'PostgreSQL', 'Vercel'],
        deliverables: [
            'Fast, filterable product catalog',
            'Slide-over cart drawer & single-page checkout',
            'Transactional order & dispatch notifications',
            'Inventory & pricing management workflow',
            'Discount rules & tax/shipping calculation',
        ],
        duration: '5–8 weeks',
        startingPrice: 'From ₹47,999',
    },
    {
        num: '03',
        id: 'ott',
        title: 'OTT & Streaming Media',
        tagline: 'Reliable video delivery with gated subscriptions.',
        full: 'Subscription video platforms built around adaptive HLS/DASH playback, token-gated media URLs, user watchlists, and automated cloud transcoding pipelines.',
        Icon: MonitorPlay,
        image: '/images/service-media.jpg',
        imageAlt: 'Matte black studio display monitor on a dark architectural slate console',
        stack: ['Mux / Cloudflare Stream', 'AWS MediaConvert', 'Signed JWT Playback', 'Stripe Billing', 'Redis & S3'],
        deliverables: [
            'Adaptive bitrate player (HLS / DASH)',
            'User profiles & watchlist persistence',
            'Token-signed media access control',
            'Automated upload-to-transcode pipeline',
            'Global CDN distribution',
        ],
        duration: '8–12 weeks',
        startingPrice: 'From ₹1,45,999',
    },
]

const process = [
    {
        step: '01',
        title: 'Architecture & Scope',
        desc: 'Requirement mapping, sitemap, database schema, and a clear milestone plan.',
    },
    {
        step: '02',
        title: 'Interface Engineering',
        desc: 'Responsive component systems, typography hierarchy, and restrained motion.',
    },
    {
        step: '03',
        title: 'Backend & Integrations',
        desc: 'API routes, CMS wiring, payment gateways, and inquiry/email delivery.',
    },
    {
        step: '04',
        title: 'QA & Production Launch',
        desc: 'Cross-device testing, metadata verification, and production deployment.',
    },
]

export default function Services() {
    const pageRef = useRef(null)
    useEditorialMotion(pageRef)

    return (
        <div ref={pageRef} className="bg-[var(--bg)] text-[var(--text)] min-h-screen">
            <SEO
                title="Website Development Services in Gujarat"
                ogEyebrow="Capabilities · Next.js & Product Engineering"
                description="Website development services in Gujarat: custom web apps from ₹7,999, B2B portals, headless e-commerce from ₹47,999 and OTT platforms from ₹1,45,999 — built in Himatnagar for Ahmedabad, Surat, Vadodara, Rajkot and all Gujarat."
                keywords={[
                    'website development services Gujarat',
                    'custom web application development',
                    'headless e-commerce development India',
                    'OTT streaming platform engineering',
                    'Next.js agency Gujarat',
                    'web developer Ahmedabad Surat Vadodara',
                ]}
                jsonLd={[
                    organizationSchema(),
                    breadcrumbSchema([
                        { name: 'Home', path: '/' },
                        { name: 'Services', path: '/services' },
                    ]),
                    {
                        '@type': 'ItemList',
                        name: 'Tapas Devlabs Engineering Services',
                        itemListElement: [
                            {
                                '@type': 'ListItem',
                                position: 1,
                                item: {
                                    '@type': 'Service',
                                    name: 'Custom Web Applications & Portals',
                                    serviceType: 'Web Application Development',
                                    url: `${SITE_URL}/services#web-apps`,
                                    provider: { '@id': `${SITE_URL}/#organization` },
                                    offers: {
                                        '@type': 'Offer',
                                        priceCurrency: 'INR',
                                        price: '7999',
                                    },
                                },
                            },
                            {
                                '@type': 'ListItem',
                                position: 2,
                                item: {
                                    '@type': 'Service',
                                    name: 'E-commerce Storefronts',
                                    serviceType: 'E-commerce Development',
                                    url: `${SITE_URL}/services#ecommerce`,
                                    provider: { '@id': `${SITE_URL}/#organization` },
                                    offers: {
                                        '@type': 'Offer',
                                        priceCurrency: 'INR',
                                        price: '47999',
                                    },
                                },
                            },
                            {
                                '@type': 'ListItem',
                                position: 3,
                                item: {
                                    '@type': 'Service',
                                    name: 'OTT & Streaming Media',
                                    serviceType: 'OTT Platform Development',
                                    url: `${SITE_URL}/services#ott`,
                                    provider: { '@id': `${SITE_URL}/#organization` },
                                    offers: {
                                        '@type': 'Offer',
                                        priceCurrency: 'INR',
                                        price: '145999',
                                    },
                                },
                            },
                        ],
                    },
                ]}
            />
            <Header />

            <main>
                <PageHero
                    eyebrow="Capabilities"
                    title="Three disciplines, built properly"
                    description="Every build includes clean architecture, responsive engineering, and production deployment as standard."
                >
                    <Link href="/contact" className="btn-primary px-5 py-2.5 rounded-md text-sm">
                        <span>Start a project</span>
                        <ArrowRight size={15} weight="regular" aria-hidden="true" />
                    </Link>
                    <Link href="/pricing" className="btn-secondary px-5 py-2.5 rounded-md text-sm">
                        <span>See pricing</span>
                    </Link>
                </PageHero>

                <section className="pb-20">
                    <div className="max-w-6xl mx-auto px-5 sm:px-6 divide-y divide-[var(--border)]">
                        {services.map(
                            ({
                                num,
                                id,
                                title,
                                tagline,
                                full,
                                Icon,
                                image,
                                imageAlt,
                                stack,
                                deliverables,
                                duration,
                                startingPrice,
                            }) => (
                                <div
                                    key={id}
                                    id={id}
                                    data-reveal
                                    className="py-14 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start scroll-mt-24"
                                >
                                    <div className="lg:col-span-5">
                                        <div className="flex items-center gap-3 mb-5">
                                            <span className="eyebrow">{num}</span>
                                            <span className="h-px w-6 bg-[var(--border-strong)]" />
                                            <Icon
                                                size={18}
                                                weight="regular"
                                                aria-hidden="true"
                                                className="text-[var(--text)]"
                                            />
                                        </div>

                                        <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--text)] mb-3">
                                            {title}
                                        </h2>
                                        <p className="text-sm font-medium text-[var(--text)] mb-4">
                                            {tagline}
                                        </p>
                                        <p className="text-sm sm:text-base text-muted leading-relaxed mb-6">
                                            {full}
                                        </p>
                                        <div className="flex flex-wrap items-center gap-3 eyebrow mb-6">
                                            <span>{startingPrice}</span>
                                            <span>·</span>
                                            <span>Timeline {duration}</span>
                                        </div>
                                        {image && (
                                            <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden border border-[var(--border)] bg-[var(--surface)]">
                                                <Image
                                                    src={image}
                                                    alt={imageAlt || title}
                                                    fill
                                                    sizes="(max-width: 1024px) 100vw, 40vw"
                                                    className="object-cover"
                                                />
                                            </div>
                                        )}
                                    </div>

                                    <div className="lg:col-span-7">
                                        <SpotlightCard className="rounded-xl p-6 sm:p-8">
                                            <div className="space-y-7">
                                                <div>
                                                    <h3 className="eyebrow mb-3">Engineering Stack</h3>
                                                    <div className="flex flex-wrap gap-2">
                                                        {stack.map((tech) => (
                                                            <span key={tech} className="tag-pill">
                                                                {tech}
                                                            </span>
                                                        ))}
                                                    </div>
                                                </div>

                                                <div className="hairline" />

                                                <div>
                                                    <h3 className="eyebrow mb-4">Included Deliverables</h3>
                                                    <ul className="space-y-2.5">
                                                        {deliverables.map((d) => (
                                                            <li
                                                                key={d}
                                                                className="flex items-start gap-2.5 text-sm text-[var(--text-soft)]"
                                                            >
                                                                <Check
                                                                    size={16}
                                                                    weight="regular"
                                                                    aria-hidden="true"
                                                                    className="text-[var(--text)] mt-0.5 shrink-0"
                                                                />
                                                                <span>{d}</span>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            </div>
                                        </SpotlightCard>
                                    </div>
                                </div>
                            )
                        )}
                    </div>
                </section>

                <section className="section-pad bg-[var(--bg-2)] border-y border-[var(--border)]">
                    <div className="max-w-6xl mx-auto px-5 sm:px-6">
                        <SectionHeader
                            eyebrow="Process"
                            title="Four phases from kickoff to launch"
                        />
                        <div
                            data-stagger-group
                            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
                        >
                            {process.map((p) => (
                                <div key={p.step} data-stagger-item>
                                    <SpotlightCard className="rounded-xl p-6 h-full">
                                        <div className="eyebrow mb-3">{p.step}</div>
                                        <h4 className="font-display text-base font-semibold text-[var(--text)] mb-2">
                                            {p.title}
                                        </h4>
                                        <p className="text-sm text-muted leading-relaxed">{p.desc}</p>
                                    </SpotlightCard>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="section-pad">
                    <div className="max-w-6xl mx-auto px-5 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                        <div>
                            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--text)]">
                                Have a project in mind?
                            </h2>
                            <p className="text-sm text-muted mt-2 max-w-lg">
                                Tell us what you are building and we will reply within one business day.
                            </p>
                        </div>
                        <div className="flex flex-wrap gap-3">
                            <Link href="/contact" className="btn-primary px-6 py-3 rounded-md text-sm">
                                <span>Start a project</span>
                                <ArrowRight size={15} weight="regular" aria-hidden="true" />
                            </Link>
                            <Link href="/pricing" className="btn-secondary px-6 py-3 rounded-md text-sm">
                                <span>See pricing</span>
                            </Link>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    )
}
