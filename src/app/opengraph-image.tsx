import { ImageResponse } from 'next/og';
import { site } from '@/lib/site';

export const alt = `${site.name}, ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
    return new ImageResponse(
        (
            <div
                style={{
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    padding: '72px',
                    background: 'linear-gradient(135deg, #0a0b10 0%, #141833 60%, #1d1640 100%)',
                    color: '#eef0f8',
                    fontFamily: 'sans-serif',
                }}
            >
                <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <div
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            width: '64px',
                            height: '64px',
                            borderRadius: '16px',
                            background: '#7b8cf7',
                            color: '#0a0b10',
                            fontSize: '28px',
                            fontWeight: 700,
                        }}
                    >
                        IH
                    </div>
                    <div style={{ fontSize: '30px', color: '#a9aec4' }}>idokohubert.com</div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <div style={{ fontSize: '84px', fontWeight: 700, letterSpacing: '-2px', lineHeight: 1 }}>{site.name}</div>
                    <div style={{ fontSize: '38px', color: '#c3c8dc' }}>{site.role}</div>
                    <div style={{ fontSize: '28px', color: '#8f95ad' }}>
                        {`Founder, ${site.company.shortName} · ${site.yearsExperienceShort} years building production software`}
                    </div>
                </div>
            </div>
        ),
        size
    );
}
