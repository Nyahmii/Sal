import { isInstalled, isIPhone, isNative } from '../utils/platform';

/** Shown in iPhone browsers only, because the Home Screen app keeps its own separate data. */
export default function InstallHint() {
  if (!isIPhone() || isNative() || isInstalled() || window.top !== window.self) return null;
  return (
    <div className="max-w-4xl mx-auto px-4 pt-4">
      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 text-amber-900">
        <p className="font-semibold text-sm">Put Sal on your Home Screen first</p>
        <p className="text-sm mt-1">
          In Safari, tap <b>•••</b>, then <b>Share</b>, then <b>Add to Home Screen</b>. Leave <b>Open as Web App</b> on.
          Log things in that app, because what you enter in this tab won't carry over.
        </p>
      </div>
    </div>
  );
}
