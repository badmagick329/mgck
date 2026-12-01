'use client';

import { ReactNode } from 'react';
import { desktopAppUrl } from '@/lib/consts/discordgifs';
import { usePhoneMemory } from '@/hooks/discordgifs/usePhoneMemory';

/**
 * Pointers to the Windows desktop app. They appear only where the browser
 * version has just hit a limit the app doesn't have, plus one quiet line in
 * Advanced mode, so the suggestion reads as help rather than a pitch. All of
 * them stay hidden on touch devices, where a Windows app is no use.
 */
export function DesktopAppLink({ children }: { children: ReactNode }) {
  return (
    <a
      href={desktopAppUrl}
      target='_blank'
      rel='noopener noreferrer'
      className='underline underline-offset-2 hover:text-foreground-dg'
    >
      {children}
    </a>
  );
}

/** Whether to offer the desktop app: false on phones and before mount. */
export function useOffersDesktopApp(): boolean {
  return !usePhoneMemory();
}

/**
 * A failed conversion's reason. Every reason FFmpeg's log yields today is a
 * codec this core can't decode, which a normal FFmpeg build reads, so each
 * one ends with the desktop app as the other way out.
 */
export function FailureReason({ reason }: { reason: string }) {
  const offer = useOffersDesktopApp();
  return (
    <p className='text-xs text-foreground-dg/80'>
      {reason}
      {offer && (
        <>
          {' '}
          Or convert it in the{' '}
          <DesktopAppLink>Windows desktop app</DesktopAppLink>, which uses
          your own FFmpeg.
        </>
      )}
    </p>
  );
}

/** The one standing mention, under Advanced mode's results. */
export function DesktopAppNote() {
  if (!useOffersDesktopApp()) return null;
  return (
    <p className='text-xs text-foreground-dg/50'>
      Prefer a desktop app? This editor is also a free, open-source{' '}
      <DesktopAppLink>Windows app</DesktopAppLink> that runs FFmpeg on your
      machine, so it converts much faster.
    </p>
  );
}
