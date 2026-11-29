import styled from "@emotion/styled";
import { FC, KeyboardEvent, useEffect, useId, useRef } from "react";
import { createPortal } from "react-dom";
import { AlertTriangle, Trash2 } from "lucide-react";
import { useTranslation } from "react-i18next";

import { cardSurface } from "../../theme/surfaces";
import { ThemeType } from "../../theme/theme";

export interface ConfirmOptions {
  message: string;
  /** text of the confirm button, e.g. "Видалити" */
  confirmLabel: string;
  /** "delete" shows a bin, "warning" a triangle; both use the red button */
  tone?: "delete" | "warning";
}

type ConfirmDialogProps = ConfirmOptions & {
  onConfirm: () => void;
  onCancel: () => void;
};

/**
 * Yes/no question before a destructive action. A dialog on wide screens, a
 * bottom sheet on phones, like the sign-in modal. Focus starts on "Keep", so
 * Enter never deletes by accident.
 */
export const ConfirmDialog: FC<ConfirmDialogProps> = ({
  message,
  confirmLabel,
  tone = "delete",
  onConfirm,
  onCancel,
}) => {
  const [t] = useTranslation();
  const messageId = useId();
  const cancelRef = useRef<HTMLButtonElement>(null);
  const confirmRef = useRef<HTMLButtonElement>(null);

  // Focus "Keep" on open; give focus back to what opened the dialog
  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    cancelRef.current?.focus();
    return () => opener?.focus?.();
  }, []);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      onCancel();
      return;
    }
    // keep Tab between the two buttons
    if (event.key === "Tab") {
      event.preventDefault();
      const next =
        document.activeElement === cancelRef.current ? confirmRef : cancelRef;
      next.current?.focus();
    }
  };

  const modalRoot = document.querySelector("#modal");
  if (!modalRoot) return null;

  const Icon = tone === "delete" ? Trash2 : AlertTriangle;

  return createPortal(
    <Backdrop
      onClick={(event) => event.target === event.currentTarget && onCancel()}
    >
      <Dialog
        role="alertdialog"
        aria-modal="true"
        aria-labelledby={messageId}
        onKeyDown={handleKeyDown}
      >
        <IconBadge aria-hidden>
          <Icon size={24} />
        </IconBadge>
        <Message id={messageId}>{message}</Message>
        <Actions>
          <CancelButton ref={cancelRef} type="button" onClick={onCancel}>
            {t("confirm_keep")}
          </CancelButton>
          <DangerButton ref={confirmRef} type="button" onClick={onConfirm}>
            {confirmLabel}
          </DangerButton>
        </Actions>
      </Dialog>
    </Backdrop>,
    modalRoot,
  );
};

const DANGER = "#d64545";

const Backdrop = styled.div`
  position: fixed;
  inset: 0;
  z-index: 10000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  background: rgba(0, 0, 0, 0.55);
  animation: confirmBackdropIn 0.2s ease-out;

  @keyframes confirmBackdropIn {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }

  /* phones: a sheet sliding up from the bottom edge */
  @media screen and (max-width: 599px) {
    align-items: flex-end;
    padding: 0;
  }
`;

const Dialog = styled.div<{ theme?: ThemeType }>`
  ${(props) => cardSurface(props.theme as ThemeType)}
  /* solid, so the page behind never shows through the text */
  background: ${(props) => props.theme.colors.headerBg};
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  max-width: 400px;
  padding: var(--space-6) var(--space-5) var(--space-5);
  text-align: center;
  color: ${(props) => props.theme.colors.text};
  animation: confirmDialogIn 0.25s var(--ease-out, ease-out);

  @keyframes confirmDialogIn {
    from {
      opacity: 0;
      transform: translateY(12px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @media screen and (max-width: 599px) {
    max-width: none;
    border-radius: var(--radius-xl) var(--radius-xl) 0 0;
    border-bottom: none;
    padding-bottom: calc(var(--space-5) + env(safe-area-inset-bottom));
    animation-name: confirmSheetIn;

    @keyframes confirmSheetIn {
      from {
        transform: translateY(100%);
      }
      to {
        transform: translateY(0);
      }
    }
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const IconBadge = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 52px;
  height: 52px;
  margin-bottom: var(--space-4);
  border-radius: var(--radius-full);
  color: ${DANGER};
  background: color-mix(in srgb, ${DANGER} 14%, transparent);
`;

const Message = styled.p`
  max-width: 320px;
  margin-bottom: var(--space-5);
  font-size: var(--text-base);
  font-weight: 600;
  line-height: 1.5;
  overflow-wrap: anywhere;
`;

const Actions = styled.div`
  display: flex;
  gap: var(--space-2);
  width: 100%;

  & > * {
    flex: 1;
  }
`;

const buttonBase = `
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 13px 20px;
  border-radius: var(--radius-full);
  font-size: var(--text-base);
  font-weight: 700;
  transition:
    background-color 0.2s ease,
    border-color 0.2s ease;
`;

const CancelButton = styled.button<{ theme?: ThemeType }>`
  ${buttonBase}
  border: 1.5px solid ${(props) => props.theme.colors.border};
  color: ${(props) => props.theme.colors.text};

  @media (hover: hover) {
    &:hover {
      border-color: var(--color-primary);
      background-color: color-mix(
        in srgb,
        var(--color-primary) 8%,
        transparent
      );
    }
  }

  &:focus-visible {
    outline: 2px solid var(--color-primary);
    outline-offset: 2px;
  }
`;

const DangerButton = styled.button`
  ${buttonBase}
  background-color: ${DANGER};
  color: #fff;

  @media (hover: hover) {
    &:hover {
      background-color: #bf3434;
    }
  }

  &:focus-visible {
    outline: 2px solid ${DANGER};
    outline-offset: 2px;
  }
`;
