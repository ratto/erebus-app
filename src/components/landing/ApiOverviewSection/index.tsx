import { useTranslation } from 'react-i18next'
import styled from 'styled-components'
import { PLANNED_ROUTES } from '../../../domain/content/plannedRoutes.ts'
import { leadText, sectionPadding } from '../../../theme/layout.ts'
import { colorProperty, type ColorToken } from '../../../theme/tokens.ts'
import { SectionHeading } from '../../general/SectionHeading/index.tsx'

// The band is dark in both themes: inside it, the theme colors take the band values.
const BAND_COLORS: readonly (readonly [ColorToken, ColorToken])[] = [
  ['bg', 'bandBg'],
  ['surface', 'bandSurface'],
  ['rule', 'bandRule'],
  ['ink', 'bandInk'],
  ['inkSecondary', 'bandInkSecondary'],
  ['inkMuted', 'bandInkSecondary'],
  ['accentText', 'bandAccentText'],
  ['accent2', 'bandAccent2'],
]

const bandOverrides = BAND_COLORS.map(
  ([token, band]) => `${colorProperty(token)}: var(${colorProperty(band)});`,
).join('\n')

const Section = styled.section`
  ${bandOverrides}
  ${sectionPadding}
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 340px), 1fr));
  gap: clamp(28px, 4vw, 64px);
  align-items: start;
  background: ${({ theme }) => theme.colors.bg};
  color: ${({ theme }) => theme.colors.ink};
`

const Column = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-width: 0;
`

const Intro = styled.p`
  ${leadText}
`

const Routes = styled.div`
  min-width: 0;
  overflow-x: auto;
  padding: 22px;
  border: 1px solid ${({ theme }) => theme.colors.rule};
  background: ${({ theme }) => theme.colors.surface};
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 14px;
  line-height: 2.1;

  ul {
    list-style: none;
    margin: 0;
    padding: 0;
  }

  span {
    color: ${({ theme }) => theme.colors.accent2};
  }

  p {
    line-height: 1.8;
    color: ${({ theme }) => theme.colors.inkMuted};
  }
`

/** Overview of the planned API, with illustrative routes. */
export function ApiOverviewSection() {
  const { t } = useTranslation()

  return (
    <Section id="api">
      <Column>
        <SectionHeading eyebrow={t('api.eyebrow')} title={t('api.title')} status="planned" accent />
        <Intro>{t('api.intro')}</Intro>
      </Column>
      <Routes>
        <ul>
          {PLANNED_ROUTES.map((route) => (
            <li key={route}>
              <span>GET</span> {route}
            </li>
          ))}
        </ul>
        <p>{t('api.detailNote')}</p>
        <p>{t('api.note')}</p>
      </Routes>
    </Section>
  )
}
