import { ImageResponse } from 'next/og'

export const config = {
    runtime: 'edge',
}

export default function handler(req) {
    try {
        const { searchParams } = new URL(req.url)
        const rawTitle = searchParams.get('title')?.trim() || 'Quietly engineered websites built for real businesses.'
        const rawEyebrow = searchParams.get('eyebrow')?.trim() || 'Tapas Devlabs · Web Engineering Studio'

        const title = rawTitle.slice(0, 110)
        const eyebrow = rawEyebrow.slice(0, 60)

        return new ImageResponse(
            (
                <div
                    style={{
                        width: '100%',
                        height: '100%',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        backgroundColor: '#f8f8f6',
                        color: '#111113',
                        padding: '64px 72px',
                        fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
                        border: '1px solid #e3e3dd',
                    }}
                >
                    <div
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            borderBottom: '1px solid #e3e3dd',
                            paddingBottom: '24px',
                        }}
                    >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                            <div
                                style={{
                                    width: '12px',
                                    height: '12px',
                                    borderRadius: '999px',
                                    backgroundColor: '#0d5bd9',
                                }}
                            />
                            <span
                                style={{
                                    fontSize: '20px',
                                    fontWeight: 600,
                                    letterSpacing: '-0.02em',
                                }}
                            >
                                Tapas Devlabs
                            </span>
                        </div>
                        <span
                            style={{
                                fontSize: '15px',
                                letterSpacing: '0.14em',
                                textTransform: 'uppercase',
                                color: '#5c5c66',
                            }}
                        >
                            {eyebrow}
                        </span>
                    </div>

                    <div
                        style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '20px',
                            maxWidth: '960px',
                        }}
                    >
                        <div
                            style={{
                                fontSize: title.length > 64 ? '48px' : '58px',
                                fontWeight: 600,
                                lineHeight: 1.08,
                                letterSpacing: '-0.035em',
                                color: '#111113',
                            }}
                        >
                            {title}
                        </div>
                    </div>

                    <div
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            borderTop: '1px solid #e3e3dd',
                            paddingTop: '24px',
                            fontSize: '18px',
                            color: '#5c5c66',
                        }}
                    >
                        <span>Himatnagar, Gujarat · India</span>
                        <span>tapasdevlabs.com</span>
                    </div>
                </div>
            ),
            {
                width: 1200,
                height: 630,
            }
        )
    } catch (err) {
        console.error('OG generation error:', err)
        return new Response('Failed to generate OG image', { status: 500 })
    }
}
