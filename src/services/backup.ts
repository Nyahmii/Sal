import { Capacitor } from '@capacitor/core';
import { LOCK_KEY, LOCK_TRIES_KEY } from './appLock';
import { BACKUP_INFO_KEY } from './backupReminder';
import { decryptText, encryptText } from './crypto';
import type { EncryptedText } from './crypto';
import { APP_VERSION } from './updater';
import { saveTextFile } from './nativeFileSaver';

export const BACKUP_SCHEMA_VERSION = 1;
const ENCRYPTED_SCHEMA_VERSION = 2;
export const SAL_STORAGE_PREFIX = 'sal-';

// Sal grew out of ROMO, so ROMO backups can be restored here too.
const ROMO_STORAGE_PREFIX = 'romo-';

// ROMO's themes do not exist in Sal, so that one setting is left behind.
const ROMO_KEYS_TO_SKIP = new Set(['romo-theme']);

function toSalKey(key: string): string | null {
  if (key.startsWith(SAL_STORAGE_PREFIX)) return key;
  if (key.startsWith(ROMO_STORAGE_PREFIX) && !ROMO_KEYS_TO_SKIP.has(key)) {
    return SAL_STORAGE_PREFIX + key.slice(ROMO_STORAGE_PREFIX.length);
  }
  return null;
}

interface SalBackup {
  salBackup: true;
  schemaVersion: number;
  appVersion: string;
  createdAt: string;
  storage: Record<string, string>;
}

interface LegacyBackup {
  profile?: unknown;
  checkIns?: unknown[];
  sleepLogs?: unknown[];
  goals?: unknown[];
  hobbies?: unknown[];
  movements?: unknown[];
  exportedAt?: string;
}

const LEGACY_KEY_MAP: Record<keyof Omit<LegacyBackup, 'exportedAt'>, string> = {
  profile: 'sal-profile',
  checkIns: 'sal-checkins',
  sleepLogs: 'sal-sleep',
  goals: 'sal-goals',
  hobbies: 'sal-hobbies',
  movements: 'sal-movements',
};

// These belong to this phone, so they never go into a backup and a restore leaves them alone.
const UNDO_KEY = 'sal-undo';
const LOCAL_ONLY = new Set([LOCK_KEY, LOCK_TRIES_KEY, BACKUP_INFO_KEY, UNDO_KEY]);
const PROFILE_KEY = 'sal-profile';

/** Older versions saved the PIN inside the profile. Never let it travel. */
function withoutPin(key: string, value: string): string {
  if (key !== PROFILE_KEY) return value;
  try {
    const profile = JSON.parse(value);
    if (isRecord(profile)) delete profile.pin;
    return JSON.stringify(profile);
  } catch {
    return value;
  }
}

function appKeys(): string[] {
  return Object.keys(localStorage).filter((key) => key.startsWith(SAL_STORAGE_PREFIX) && !LOCAL_ONLY.has(key));
}

function snapshot(): Record<string, string> {
  return Object.fromEntries(appKeys().map((key) => [key, withoutPin(key, localStorage.getItem(key) ?? '')]));
}

export function createBackup(): SalBackup {
  return {
    salBackup: true,
    schemaVersion: BACKUP_SCHEMA_VERSION,
    appVersion: APP_VERSION,
    createdAt: new Date().toISOString(),
    storage: snapshot(),
  };
}

export interface EncryptedBackup extends EncryptedText {
  schemaVersion: typeof ENCRYPTED_SCHEMA_VERSION;
}

export interface BackupFile {
  name: string;
  content: string;
}

export async function backupFile(password?: string): Promise<BackupFile> {
  const backup = createBackup();
  const name = `sal-backup-${backup.createdAt.slice(0, 10)}.txt`;
  if (!password) return { name, content: JSON.stringify(backup, null, 2) };
  const box = await encryptText(JSON.stringify(backup), password);
  return {
    name: name.replace('.txt', '-encrypted.txt'),
    content: JSON.stringify({ salBackup: true, schemaVersion: ENCRYPTED_SCHEMA_VERSION, ...box }, null, 2),
  };
}

export async function saveBackupFile({ name, content }: BackupFile): Promise<void> {
  // iPhone: hand the file to the share sheet, where "Save to Files" lives.
  if (/iPhone|iPod/.test(navigator.userAgent)) {
    const file = new File([content], name, { type: 'text/plain' });
    if (navigator.canShare?.({ files: [file] })) {
      await navigator.share({ files: [file] });
      return;
    }
  }

  if (Capacitor.getPlatform() === 'android') {
    await saveTextFile(name, content);
    return;
  }

  const url = URL.createObjectURL(new Blob([content], { type: 'text/plain;charset=utf-8' }));
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = name;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/** The encrypted parts if this is a password-protected backup, otherwise null. */
export function isEncrypted(text: string): EncryptedBackup | null {
  try {
    const parsed = JSON.parse(text);
    const box = isRecord(parsed) && (parsed.salBackup === true || parsed.romoBackup === true) && parsed.schemaVersion === ENCRYPTED_SCHEMA_VERSION;
    return box ? (parsed as unknown as EncryptedBackup) : null;
  } catch {
    return null;
  }
}

export const openEncrypted = (backup: EncryptedBackup, password: string) => decryptText(backup, password);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function parseFullBackup(parsed: Record<string, unknown>): SalBackup | null {
  if (parsed.salBackup !== true && parsed.romoBackup !== true) return null;
  if (parsed.schemaVersion !== BACKUP_SCHEMA_VERSION) {
    throw new Error(
      `Unsupported Sal backup schema: ${String(parsed.schemaVersion)}`,
    );
  }

  if (!isRecord(parsed.storage)) {
    throw new Error('The Sal backup storage section is missing.');
  }

  const storage: Record<string, string> = {};

  for (const [key, value] of Object.entries(parsed.storage)) {
    const salKey = toSalKey(key);
    if (!salKey) continue;

    if (typeof value !== 'string') {
      throw new Error(`The stored value for ${key} is invalid.`);
    }

    storage[salKey] = value;
  }

  return {
    salBackup: true,
    schemaVersion: BACKUP_SCHEMA_VERSION,
    appVersion:
      typeof parsed.appVersion === 'string' ? parsed.appVersion : 'unknown',
    createdAt:
      typeof parsed.createdAt === 'string'
        ? parsed.createdAt
        : new Date().toISOString(),
    storage,
  };
}

function parseLegacyBackup(parsed: Record<string, unknown>): SalBackup {
  const storage: Record<string, string> = {};
  let foundLegacyData = false;

  for (const [legacyName, storageKey] of Object.entries(LEGACY_KEY_MAP)) {
    const value = parsed[legacyName];

    if (value !== undefined) {
      storage[storageKey] = JSON.stringify(value);
      foundLegacyData = true;
    }
  }

  if (!foundLegacyData) {
    throw new Error('This is not a recognized Sal or ROMO backup.');
  }

  return {
    salBackup: true,
    schemaVersion: BACKUP_SCHEMA_VERSION,
    appVersion: 'legacy',
    createdAt:
      typeof parsed.exportedAt === 'string'
        ? parsed.exportedAt
        : new Date().toISOString(),
    storage,
  };
}

export function parseBackup(text: string): SalBackup {
  let parsed: unknown;

  try {
    parsed = JSON.parse(text);
  } catch {
    throw new Error('The selected file is not valid JSON text.');
  }

  if (!isRecord(parsed)) {
    throw new Error('The selected file is not a Sal or ROMO backup.');
  }

  return parseFullBackup(parsed) ?? parseLegacyBackup(parsed);
}

function replaceAll(storage: Record<string, string>, clearFirst: boolean): void {
  if (clearFirst) appKeys().forEach((key) => localStorage.removeItem(key));
  for (const [key, value] of Object.entries(storage)) {
    if (!LOCAL_ONLY.has(key)) localStorage.setItem(key, withoutPin(key, value));
  }
}

export function restoreBackup(backup: SalBackup): void {
  const before = snapshot();
  localStorage.removeItem(UNDO_KEY);
  try {
    localStorage.setItem(UNDO_KEY, JSON.stringify({ at: Date.now(), storage: before }));
  } catch {
    throw new Error("There isn't enough room to keep a copy of your current data, so nothing was changed.");
  }
  try {
    replaceAll(backup.storage, backup.appVersion !== 'legacy');
  } catch {
    localStorage.removeItem(UNDO_KEY);
    replaceAll(before, true);
    throw new Error('This backup is too big for this device. Your data was left as it was.');
  }
}

const UNDO_DAYS = 7;

function undoCopy(): { at: number; storage: Record<string, string> } | null {
  try { return JSON.parse(localStorage.getItem(UNDO_KEY) ?? 'null'); } catch { return null; }
}

/** Also clears the copy once it is a week old, so old data doesn't linger. */
export function canUndoRestore(): boolean {
  const copy = undoCopy();
  if (copy && Date.now() - copy.at < UNDO_DAYS * 86_400_000) return true;
  if (copy) localStorage.removeItem(UNDO_KEY);
  return false;
}

export function undoRestore(): void {
  const copy = undoCopy();
  if (!copy) return;
  localStorage.removeItem(UNDO_KEY);
  replaceAll(copy.storage, true);
}
