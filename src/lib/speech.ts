import { AssignedFamily, Language } from '@/types';

export function speakVoiceOver(text: string, lang: 'ta-IN' | 'en-IN' = 'ta-IN'): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return false;
  }
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    utterance.rate = 0.92;

    const voices = window.speechSynthesis.getVoices();
    const match =
      voices.find((v) => v.lang.toLowerCase() === lang.toLowerCase()) ||
      voices.find((v) => v.lang.toLowerCase().startsWith(lang.slice(0, 2).toLowerCase()));
    if (match) utterance.voice = match;

    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    return false;
  }
}

export function stopVoiceOver(): void {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

/**
 * Builds a ready-to-forward WhatsApp/SMS message for Anganwadi/ASHA workers
 * to reach women who do not know how to access the web app.
 */
export function buildAnganwadiForwardMessage(
  family: AssignedFamily,
  panchayatName: string,
  lang: Language
): string {
  const missing = family.eligibleSchemes.filter((s) => s.status === 'missing_crack');
  const schemesToHighlight = missing.length > 0 ? missing : family.eligibleSchemes;

  if (lang === 'ta') {
    const schemeLines = schemesToHighlight
      .map((s) => `• ${s.nameTa} (தேவை: ${s.docsTa})`)
      .join('\n');
    return (
      `வணக்கம் ${family.personNameTa} (${panchayatName}, ${family.ward}).\n` +
      `உங்கள் அங்கன்வாடி / ASHA பணியாளர் (${family.workerName}) அனுப்பும் தகவல்:\n` +
      `உங்களுக்கு தகுதியான திட்டங்கள்:\n${schemeLines}\n` +
      `அடுத்த படி: ${family.nextHelpTa}`
    );
  }

  const schemeLines = schemesToHighlight
    .map((s) => `• ${s.nameEn} (Docs: ${s.docsEn})`)
    .join('\n');
  return (
    `Hello ${family.personNameEn} (${panchayatName}, ${family.ward}).\n` +
    `Message forwarded by ${family.workerName}:\n` +
    `Eligible schemes to avoid falling through the cracks:\n${schemeLines}\n` +
    `Next step: ${family.nextHelpEn}`
  );
}

export function buildWhatsAppLink(text: string): string {
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}
