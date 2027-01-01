import styled from 'styled-components'
import { monoLabel } from '../../../theme/layout.ts'
import { StatusTag, type Status } from '../StatusTag/index.tsx'

const Heading = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-width: 0;
`

const Eyebrow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
`

const Label = styled.span<{ $accent: boolean }>`
  ${monoLabel}
  letter-spacing: 0.18em;
  color: ${({ $accent, theme }) => ($accent ? theme.colors.accentText : theme.colors.inkMuted)};
`

const Title = styled.h2`
  font-family: ${({ theme }) => theme.fonts.display};
  font-weight: 500;
  font-size: clamp(30px, 3.4vw, 46px);
  line-height: 1.05;
`

/** Heading of a page section: eyebrow label, title and an optional status tag. */
export function SectionHeading({
  eyebrow,
  title,
  status,
  accent = false,
}: Readonly<{ eyebrow: string; title: string; status?: Status; accent?: boolean }>) {
  return (
    <Heading>
      <Eyebrow>
        <Label $accent={accent}>{eyebrow}</Label>
        {status && <StatusTag status={status} />}
      </Eyebrow>
      <Title>{title}</Title>
    </Heading>
  )
}
