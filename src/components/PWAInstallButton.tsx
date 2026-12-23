import { useState } from 'react';
import { Check, Download, Share } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { UIStrings } from '../i18n/translations';

interface PWAInstallButtonProps {
  strings: UIStrings;
  variant?: 'primary' | 'outline';
  showFallbackWhenUnavailable?: boolean;
}

export function PWAInstallButton({
  strings,
  variant = 'primary',
  showFallbackWhenUnavailable = false,
}: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) {
    return (
      <span className="inline-flex items-center gap-2 text-sm font-medium text-[#0F766E] whitespace-nowrap shrink-0">
        <Check className="h-4 w-4" aria-hidden="true" />
        {strings.installedLabel}
      </span>
    );
  }

  const buttonClasses =
    variant === 'primary'
      ? 'inline-flex items-center justify-center gap-2 rounded-lg bg-[#0F766E] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0D5E58] active:scale-[0.99] whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer'
      : 'inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 transition hover:bg-slate-50 active:scale-[0.99] whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer';

  if (isInstallable) {
    return (
      <button type="button" onClick={install} className={buttonClasses}>
        <Download className="h-4 w-4" aria-hidden="true" />
        {strings.installButton}
      </button>
    );
  }

  if (isIOS || showFallbackWhenUnavailable) {
    return (
      <>
        <button type="button" onClick={() => setShowGuide(true)} className={buttonClasses}>
          {isIOS ? <Share className="h-4 w-4" aria-hidden="true" /> : <Download className="h-4 w-4" aria-hidden="true" />}
          {strings.installButton}
        </button>

        {showGuide && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="pwa-guide-title"
          >
            <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-white p-6">
              <h3 id="pwa-guide-title" className="text-lg font-semibold text-slate-900">
                {strings.iosInstallTitle}
              </h3>
              <ol className="mt-3 space-y-2 text-sm leading-relaxed text-slate-600 list-decimal list-inside">
                <li>{strings.iosInstallStep1}</li>
                <li>{strings.iosInstallStep2}</li>
              </ol>
              {!isIOS && (
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  On Chrome or Edge for Android/Desktop, open the browser menu and select <strong>Install app</strong> or <strong>Add to Home screen</strong>.
                </p>
              )}
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                className="mt-5 w-full rounded-lg bg-[#0F766E] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0D5E58] min-h-[44px] cursor-pointer"
              >
                {strings.closeLesson}
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
}
