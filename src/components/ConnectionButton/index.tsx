import { FC, SVGProps } from "react";

import styled from "@emotion/styled";

import { useTranslation } from "react-i18next";

import { ReactComponent as Instagram } from "../../icons/instagram.svg";
import { ReactComponent as Location } from "../../icons/location.svg";
import { ReactComponent as Phone } from "../../icons/phone.svg";
import { ReactComponent as Telegram } from "../../icons/telegram.svg";
import { ReactComponent as Viber } from "../../icons/viber.svg";
import { ReactComponent as Whatsapp } from "../../icons/whatsapp.svg";

import { ConnectionButtonContainer } from "../Menu";

import {
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  MAPS_URL,
  PHONE_DISPLAY,
  PHONE_HREF,
  TELEGRAM_HANDLE,
  TELEGRAM_URL,
  VIBER_URL,
  WHATSAPP_URL,
} from "../../config/contacts";

import { iconTile } from "../../theme/surfaces";
import { ThemeType } from "../../theme/theme";

import { ConnectionButtonsPropsType } from "./types";

export const ConnectionButtons: FC<ConnectionButtonsPropsType> = ({
  background,
  color,
  menu,
}) => {
  const [t] = useTranslation();

  const contacts: ContactItem[] = [
    {
      label: "Location",
      href: MAPS_URL,
      external: true,
      icon: Location,
      title: t("address_title"),
      value: t("address"),
    },
    {
      label: "Phone number",
      href: PHONE_HREF,
      icon: Phone,
      title: t("phone_title"),
      value: PHONE_DISPLAY,
    },
  ];

  const messengers: ContactItem[] = [
    {
      label: "Open instagram",
      href: INSTAGRAM_URL,
      external: true,
      icon: Instagram,
      title: t("instagram_title"),
      value: `@${INSTAGRAM_HANDLE}`,
    },
    {
      label: "Open telegram",
      href: TELEGRAM_URL,
      external: true,
      icon: Telegram,
      title: t("telegram_title"),
      value: `@${TELEGRAM_HANDLE}`,
    },
    {
      label: "Open viber",
      href: VIBER_URL,
      icon: Viber,
      title: t("viber_title"),
      value: PHONE_DISPLAY,
    },
    {
      label: "Open whatsapp",
      href: WHATSAPP_URL,
      external: true,
      icon: Whatsapp,
      title: t("whatsapp_title"),
      value: PHONE_DISPLAY,
    },
  ];

  const renderItem = (item: ContactItem) => (
    <InfoItem key={item.label} menu={menu}>
      <InfoLink
        aria-label={item.label}
        href={item.href}
        {...(item.external && {
          target: "_blank",
          rel: "noopener noreferrer",
        })}
      >
        <ButtonsItem iconColor={background} color={color}>
          <IconStyled as={item.icon} color={color} />
        </ButtonsItem>
        {!menu && (
          <InfoText>
            <InfoTitle>{item.title}</InfoTitle>
            <InfoDescription>{item.value}</InfoDescription>
          </InfoText>
        )}
      </InfoLink>
    </InfoItem>
  );

  return (
    <ConnectionButtonContainer>
      <InfoList menu={menu}>
        {[...contacts, ...messengers].map(renderItem)}
      </InfoList>
    </ConnectionButtonContainer>
  );
};

interface ContactItem {
  label: string;
  href: string;
  external?: boolean;
  icon: FC<SVGProps<SVGSVGElement>>;
  title: string;
  value: string;
}

const ButtonsItem = styled.div<{
  iconColor: string;
  color: string;
  theme?: ThemeType;
}>`
  ${iconTile(52)}

  /* Same rounded-square tile as the feature cards; the icon follows the tile colour */
  svg {
    width: 26px;
    height: 26px;
    fill: currentColor;
  }
`;

const InfoList = styled.ul<{ menu?: boolean; theme?: ThemeType }>`
  display: ${(props) => (props.menu ? "grid" : "flex")};

  ${(props) =>
    props.menu
      ? `
    grid-template-columns: repeat(3, 1fr);
    gap: 16px;
    justify-items: center;
  `
      : `
    flex-direction: column;
    gap: var(--space-4);

    /* Mobile: a 3-column grid of tiles with a short caption, no values */
    @media (max-width: 1023px) {
      display: grid;
      grid-template-columns: repeat(3, 88px);
      justify-content: center;
      gap: var(--space-5) var(--space-3);

      a {
        flex-direction: column;
        gap: var(--space-2);
        justify-content: flex-start;
        text-align: center;
      }

      a p {
        display: none;
      }
    }
  `}

  list-style: none;
  padding: 0;
  margin: 0;
`;

const InfoItem = styled.li<{ menu?: boolean }>`
  ${(props) =>
    props.menu &&
    `
      width: calc(50% - 0.5rem);
      display: flex;
      justify-content: center;
    `}
`;

const InfoLink = styled.a<{ menu?: boolean }>`
  display: flex;
  align-items: center;
  gap: var(--space-4);
  justify-content: ${(props) => (props.menu ? "center" : "flex-start")};
  text-decoration: none;
  cursor: pointer;

  /* Fill the tile and turn the icon white; set both explicitly so no
     inherited fill or gradient can leave a dark icon on the teal tile.
     Desktop only: no hover effect on mobile widths */
  @media (hover: hover) and (min-width: 1024px) {
    &:hover > div:first-of-type {
      background: var(--color-primary);
      color: #fff;
    }

    &:hover > div:first-of-type svg,
    &:hover > div:first-of-type svg * {
      fill: #fff;
    }
  }
`;

const InfoText = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
`;

const InfoTitle = styled.h3<{ theme?: ThemeType }>`
  font-family: var(--font-body);
  font-size: var(--text-sm);
  font-weight: 600;
  color: ${(props) => props.theme.colors.text};
  opacity: 0.65;
`;

const InfoDescription = styled.p<{ theme?: ThemeType }>`
  font-size: var(--text-base);
  font-weight: 600;
  color: ${(props) => props.theme.colors.text};
  overflow-wrap: anywhere;
`;

export const IconStyled = styled.svg<{ theme?: ThemeType; color?: string }>`
  width: 35px;
  height: 35px;
  transition: fill 0.3s ease-in-out;
  fill: ${(props) =>
    props.color ? props.color : props.theme.colors.iconColor};
  @media (hover: hover) and (min-width: 1024px) {
    &:hover & {
      fill: ${(props) => props.theme.colors.text};
    }
  }
`;

export const IconLocation = styled(IconStyled)`
  width: 20px;
  height: 20px;
`;
