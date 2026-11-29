import { FC, useMemo } from "react";

import styled from "@emotion/styled";
import { motion, Variants } from "framer-motion";

import {
  Activity,
  ArrowRight,
  HandHeart,
  MapPin,
  Star,
  Wind,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

import { ThemeType } from "../../theme/theme";

import bg from "../../images/10.jpg";

import { useBooking } from "../../context/BookingContext";
import { useReviews } from "../../hooks/useReviews";
import { pluralForm, toLocale } from "../../utils/plural";

import { HERO_CTA_ID } from "../MobileBookingBar";

import { HeroPropsType } from "./types";

/* Three short outcomes, each with its own icon, in one row */
const BENEFITS = [
  { key: "hero_benefit_stress", icon: Wind },
  { key: "hero_benefit_pain", icon: HandHeart },
  { key: "hero_benefit_mobility", icon: Activity },
];

// Soft, unhurried reveal: gentle ease-in-out and a longer duration.
const SOFT_EASE = [0.4, 0, 0.2, 1] as const;

const container: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.18, delayChildren: 0.25 },
  },
};

const item: Variants = {
  hidden: { y: 24, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 1.2, ease: SOFT_EASE },
  },
};

export const Hero: FC<HeroPropsType> = () => {
  const [t, i18n] = useTranslation();
  const { startBooking } = useBooking();
  const { data: reviews = [] } = useReviews();

  /* "★ 5,0 · 42 відгуки": shown once there are reviews to back it */
  const rating = useMemo(() => {
    if (reviews.length === 0) return null;
    const average =
      reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length;
    const language = i18n.language;
    return {
      average: new Intl.NumberFormat(toLocale(language), {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1,
      }).format(average),
      count: t(`reviews_count_${pluralForm(reviews.length, language)}`, {
        n: reviews.length,
      }),
    };
  }, [reviews, i18n.language, t]);

  return (
    <>
      <PageContainer>
        <Background
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 2.4, ease: SOFT_EASE }}
        />
        <Gradient />
        <Content variants={container} initial="hidden" animate="visible">
          <Title variants={item}>
            {t("welcome_lead")} <Accent>{t("welcome_accent")}</Accent>
          </Title>
          <Lead variants={item}>{t("hereYouCan")}</Lead>

          <BenefitList>
            {BENEFITS.map(({ key, icon: Icon }) => (
              <Benefit key={key} variants={item}>
                <Icon size={20} aria-hidden />
                {t(key)}
              </Benefit>
            ))}
          </BenefitList>

          <Actions variants={item}>
            <PrimaryButton
              id={HERO_CTA_ID}
              type="button"
              onClick={() => startBooking()}
            >
              {t("cta_button")}
              <ArrowRight size={20} aria-hidden />
            </PrimaryButton>
            <SecondaryLink to="/price">{t("price_button")}</SecondaryLink>
          </Actions>

          <Trust variants={item}>
            {rating && (
              <>
                <TrustLink to="/reviews">
                  <Star size={16} aria-hidden />
                  <strong>{rating.average}</strong>
                  <span>· {rating.count}</span>
                </TrustLink>
                <Dot aria-hidden>·</Dot>
              </>
            )}
            <TrustItem>
              <MapPin size={16} aria-hidden />
              {t("hero_location")}
            </TrustItem>
          </Trust>
        </Content>
      </PageContainer>
    </>
  );
};

const PageContainer = styled.section`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  min-height: 85dvh;
  background-color: #1f1b18;
  overflow: hidden;
  /* Rounded bottom edge: a narrower ellipse gives a deeper curve, a shorter
     one lifts its lowest point in the middle */
  clip-path: ellipse(110% 95% at 50% 0%);

  @media screen and (min-width: 768px) {
    min-height: calc(100dvh - var(--header-height));
    clip-path: ellipse(85% 93% at 50% 0%);
  }
`;

const Background = styled(motion.div)`
  position: absolute;
  inset: 0;
  background-image: url(${bg});
  background-size: cover;
  background-position: center;
  will-change: transform, opacity;
`;

const Gradient = styled.div`
  position: absolute;
  inset: 0;
  z-index: 1;
  /* Light veil, so the photo (the oil drop, the hands) shows through;
     the text keeps its contrast with soft shadows under the letters */
  background: linear-gradient(
    180deg,
    rgba(20, 16, 13, 0.6) 0%,
    rgba(20, 16, 13, 0.3) 50%,
    rgba(20, 16, 13, 0.4) 100%
  );
`;

const Content = styled(motion.div)`
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  max-width: 900px;
  margin: 0 auto;
  /* extra bottom room for the part the curved edge cuts off */
  padding: var(--space-7) 20px calc(var(--space-7) + 5dvh);

  @media screen and (min-width: 768px) {
    padding: var(--space-8) 20px calc(var(--space-9) + 7dvh);
  }
  text-align: center;
  color: #fff;
`;

const Title = styled(motion.h1)<{ theme?: ThemeType }>`
  font-family: var(--font-heading);
  font-weight: 300;
  /* Sized so the longest fixed line ("Ласкаво прошу у світ,") fits a 360px phone */
  font-size: clamp(2rem, 1.2rem + 3.4vw, 3.6rem);
  line-height: 1.15;
  letter-spacing: -0.02em;
  color: ${(props) => props.theme.colors.heroText};
  /* Line breaks come from the translation, so the composition is the same at every width */
  white-space: pre-line;
  text-shadow:
    0 2px 24px rgba(0, 0, 0, 0.5),
    0 1px 3px rgba(0, 0, 0, 0.35);
`;

/* The key words in a hand-written script, on their own line, in the brand's light teal */
const Accent = styled.span`
  display: block;
  /* the top padding keeps tall swashes (the "в") inside the gradient;
     the negative margin cancels it so the line spacing stays the same */
  margin-top: -0.2em;
  font-family: var(--font-accent);
  font-weight: 400;
  font-size: 1.55em;
  line-height: 1.05;
  letter-spacing: 0;
  color: var(--color-primary-light);
  background: var(--gradient-accent-light);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  /* Room for the script's swashes so the gradient never clips them */
  padding: 0.25em 0.15em 0.1em;
  /* The title's text-shadow would show through the see-through letters and
     muddy the gradient; a drop-shadow sits outside the coloured strokes */
  text-shadow: none;
  filter: drop-shadow(0 2px 6px rgba(0, 0, 0, 0.55))
    drop-shadow(0 0 1px rgba(0, 0, 0, 0.4));
`;

const Lead = styled(motion.p)`
  margin-top: var(--space-6);
  font-size: var(--text-xl);
  font-weight: 600;
  text-shadow:
    0 1px 12px rgba(0, 0, 0, 0.55),
    0 1px 3px rgba(0, 0, 0, 0.4);
`;

const BenefitList = styled.ul`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--space-2) var(--space-3);
  margin-top: var(--space-4);

  /* phones: one under another, left-aligned so the icons line up */
  @media screen and (max-width: 599px) {
    flex-direction: column;
    align-items: flex-start;
  }
`;

/* Glassy pill: icon + short outcome */
const Benefit = styled(motion.li)`
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  padding: 10px 18px;
  border-radius: var(--radius-full);
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.18);
  backdrop-filter: blur(6px);
  font-size: clamp(1rem, 0.95rem + 0.3vw, 1.15rem);
  font-weight: 500;
  line-height: 1.3;
  text-shadow:
    0 1px 8px rgba(0, 0, 0, 0.55),
    0 1px 2px rgba(0, 0, 0, 0.5);

  svg {
    flex-shrink: 0;
    color: var(--color-primary-light);
  }

  /* phones: no pill, but a soft dark glow behind the words so they stay
     readable over the bright bottle and the drop */
  @media screen and (max-width: 599px) {
    padding: 2px 10px 2px 0;
    background: radial-gradient(
      closest-side,
      rgba(20, 16, 13, 0.45),
      rgba(20, 16, 13, 0)
    );
    border: none;
    backdrop-filter: none;
  }
`;

const Actions = styled(motion.div)`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--space-3);
  margin-top: var(--space-6);

  /* phones: two buttons of equal width side by side */
  @media screen and (max-width: 599px) {
    flex-wrap: nowrap;
    width: 100%;
    max-width: 380px;

    & > * {
      flex: 1 1 0;
      padding-inline: 16px;
    }
  }
`;

const buttonBase = `
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  padding: 18px 40px;
  border-radius: var(--radius-full);
  font-size: var(--text-lg);
  font-weight: 700;
  line-height: 1;
  text-decoration: none;
  transition:
    background-color 0.2s ease,
    border-color 0.2s ease,
    box-shadow 0.2s ease;
`;

const PrimaryButton = styled.button`
  ${buttonBase}
  background-color: var(--color-primary);
  color: #fff;
  box-shadow: 0 12px 28px -8px var(--color-primary-shadow);

  @media (hover: hover) {
    &:hover {
      background-color: var(--color-primary-hover);
      box-shadow: 0 16px 32px -8px var(--color-primary-shadow);
    }
  }
`;

const SecondaryLink = styled(Link)`
  ${buttonBase}
  color: #fff;
  border: 1.5px solid rgba(255, 255, 255, 0.55);
  background: rgba(255, 255, 255, 0.06);

  @media (hover: hover) {
    &:hover {
      border-color: #fff;
      background: rgba(255, 255, 255, 0.14);
    }
  }
`;

/* Small facts under the buttons: rating from the reviews and the location */
const Trust = styled(motion.div)`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  margin-top: var(--space-5);
  font-size: var(--text-sm);
  color: rgba(255, 255, 255, 0.85);
  text-shadow: 0 1px 8px rgba(0, 0, 0, 0.4);

  svg {
    flex-shrink: 0;
  }
`;

const TrustItem = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
`;

const TrustLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: inherit;
  text-decoration: none;

  svg {
    color: #f2c14e;
    fill: #f2c14e;
  }

  strong {
    font-weight: 700;
    color: #fff;
  }

  @media (hover: hover) {
    &:hover span {
      text-decoration: underline;
      text-underline-offset: 3px;
    }
  }
`;

const Dot = styled.span`
  opacity: 0.6;
`;
