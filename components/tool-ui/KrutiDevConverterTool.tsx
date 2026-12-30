'use client';

import React, { useMemo, useState } from 'react';
import { ArrowLeftRight, Copy, Check, Trash2, Info } from 'lucide-react';
import { WhatsAppShareButton } from '@/components/WhatsAppShareButton';

// Standard Kruti Dev 010 <-> Mangal Unicode Devanagari mapping tables
const KD_TO_UNI_PAIRS: Array<[string, string]> = [
  ['‘', '"'], ['’', '"'], ['“', "'"], ['”', "'"],
  ['¼', '('], ['½', ')'], ['¾', '='], ['+', '़'],
  ['ñ', '॰'], ['Q+Z', 'QZ+'], ['sas', 'sa'], ['aa', 'a'],
  [')Z', 'र्द्ध'], ['ZZ', 'Z'], ['‘', '"'], ['’', '"'],
  ['{k', 'क्ष'], ['{', 'क्ष्'], ['=', 'त्र'], ['«', 'त्र्'],
  ['Nî', 'छ्य'], ['Vî', 'ट्य'], ['Bî', 'ठ्य'], ['Mî', 'ड्य'], ['<î', 'ढ्य'],
  ['|', 'द्य'], ['K', 'ज्ञ'], ['}', 'द्व'],
  ['J', 'श्र'], ['Vª', 'ट्र'], ['Mª', 'ड्र'], ['<ªª', 'ढ्र'], ['Nª', 'छ्र'],
  ['Ø', 'क्र'], ['Ý', 'फ्र'], ['nzZ', 'र्द्र'], ['æ', 'द्र'], ['ç', 'प्र'], ['Á', 'प्र'],
  ['xz', 'ग्र'], ['#', 'रु'], [':', 'रू'],
  ['v‚', 'ऑ'], ['vks', 'ओ'], ['vkS', 'औ'], ['vk', 'आ'], ['v', 'अ'],
  ['b±', 'ईं'], ['Ã', 'ई'], ['bZ', 'ई'], ['b', 'इ'],
  ['m', 'उ'], ['Å', 'ऊ'], [',s', 'ऐ'], [',', 'ए'], ['_', 'ऋ'],
  ['ô', 'क्क'], ['d', 'क'], ['Dk', 'क'], ['D', 'क्'], ['£', 'र्f'],
  ['[k', 'ख'], ['[', 'ख्'], ['x', 'ग'], ['Xk', 'ग'], ['X', 'ग्'], ['Ä', 'घ'], ['?k', 'घ'], ['?', 'घ्'], ['³', 'ङ'],
  ['p', 'च'], ['Pk', 'च'], ['P', 'च्'], ['N', 'छ'],
  ['t', 'ज'], ['Tk', 'ज'], ['T', 'ज्'], ['>', 'झ'], ['÷', 'झ्'], ['¥', 'ञ'],
  ['ê', 'ट्ट'], ['ë', 'ट्ठ'], ['V', 'ट'], ['B', 'ठ'], ['ì', 'ड्ड'], ['ï', 'ड्ढ'],
  ['M+', 'ड़'], ['<+', 'ढ़'], ['M', 'ड'], ['<', 'ढ'], ['.k', 'ण'], ['.', 'ण्'],
  ['r', 'त'], ['Rk', 'त'], ['R', 'त्'], ['Fk', 'थ'], ['F', 'थ्'], ['n', 'द'], ['/', 'ध'], ['/k', 'ध'], ['èk', 'ध'], ['è', 'ध्'], ['u', 'न'], ['Uk', 'न'], ['U', 'न्'],
  ['i', 'प'], ['Ik', 'प'], ['I', 'प्'], ['Q', 'फ'], ['¶', 'फ्'],
  ['c', 'ब'], ['Ck', 'ब'], ['C', 'ब्'], ['Hk', 'भ'], ['H', 'भ्'], ['e', 'म'], ['Ek', 'म'], ['E', 'म्'],
  [';', 'य'], ['¸', 'य्'], ['j', 'र'], ['y', 'ल'], ['Yk', 'ल'], ['Y', 'ल्'], ['G', 'ळ'], ['o', 'व'], ['Ok', 'व'], ['O', 'व्'],
  ["'k", 'श'], ["'", 'श्'], ['"k', 'ष'], ['"', 'ष्'], ['l', 'स'], ['Lk', 'स'], ['L', 'स्'], ['g', 'ह'],
  ['È', 'ीं'], ['z', '्र'], ['Ì', 'द्द'], ['Í', 'ट्ट'], ['Î', 'ट्ठ'], ['Ï', 'ड्ड'], ['Ñ', 'कृ'], ['Ò', 'भ'], ['Ó', '्य'], ['Ô', 'ड्ढ'], ['Ö', 'झ्'], ['Ø', 'क्र'], ['Ù', 'त्त्'], ['Ük', 'श्व'], ['Ü', 'श्व्'],
  ['‚', 'ॉ'], ['¨', 'ो'], ['ks', 'ो'], ['©', 'ौ'], ['kS', 'ौ'], ['k', 'ा'], ['h', 'ी'], ['q', 'ु'], ['w', 'ू'], ['`', 'ृ'], ['s', 'े'], ['S', 'ै'],
  ['a', 'ं'], ['¡', 'ँ'], ['%', 'ः'], ['W', 'ॅ'], ['•', '·'], ['·', '∙'], ['∙', '·'], ['~j', '्र'], ['~', '्'], ['\\', '?'], ['+', '़'], ['^', '‘'], ['*', '’'], ['Þ', '“'], ['ß', '”'], ['(', ';'], ['¼', '('], ['½', ')'], ['¿', '{'], ['À', '}'], ['¾', '='], ['A', '।'], ['-', '.'], ['&', '-'], ['Œ', 'œ'], ['æ', 'द्र'],
];

const UNI_TO_KD_PAIRS: Array<[string, string]> = [
  ['‘', '^'], ['’', '*'], ['“', 'Þ'], ['”', 'ß'], ['(', '¼'], [')', '½'], ['{', '¿'], ['}', 'À'], ['=', '¾'], ['।', 'A'], ['?', '\\'], ['-', '&'], ['.', '-'],
  ['क्ष', '{k'], ['क्ष्', '{'], ['त्र', '='], ['त्र्', '«'], ['ज्ञ', 'K'], ['श्र', 'J'], ['द्य', '|'], ['द्व', '}'], ['प्र', 'ç'], ['क्र', 'Ø'], ['द्र', 'æ'], ['ग्र', 'xz'], ['ट्र', 'Vª'], ['ड्र', 'Mª'], ['कृ', 'Ñ'],
  ['ऑ', 'v‚'], ['ओ', 'vks'], ['औ', 'vkS'], ['आ', 'vk'], ['अ', 'v'], ['ई', 'bZ'], ['इ', 'b'], ['ऊ', 'Å'], ['उ', 'm'], ['ऐ', ',s'], ['ए', ','], ['ऋ', '_'],
  ['क़', 'd+'], ['ख़', '[k+'], ['ग़', 'x+'], ['ज़', 't+'], ['ड़', 'M+'], ['ढ़', '<+'], ['फ़', 'Q+'],
  ['क्', 'D'], ['क', 'd'], ['ख्', '['], ['ख', '[k'], ['ग्', 'X'], ['ग', 'x'], ['घ्', '?'], ['घ', '?k'], ['ङ', '³'],
  ['च्', 'P'], ['च', 'p'], ['छ', 'N'], ['ज्', 'T'], ['ज', 't'], ['झ्', '÷'], ['झ', '>'], ['ञ', '¥'],
  ['ट', 'V'], ['ठ', 'B'], ['ड', 'M'], ['ढ', '<'], ['ण्', '.'], ['ण', '.k'],
  ['त्', 'R'], ['त', 'r'], ['थ्', 'F'], ['थ', 'Fk'], ['द', 'n'], ['ध्', 'è'], ['ध', 'èk'], ['न्', 'U'], ['न', 'u'],
  ['प्', 'I'], ['प', 'i'], ['फ्', '¶'], ['फ', 'Q'], ['ब्', 'C'], ['ब', 'c'], ['भ्', 'H'], ['भ', 'Hk'], ['म्', 'E'], ['म', 'e'],
  ['य्', '¸'], ['य', ';'], ['र', 'j'], ['ल्', 'Y'], ['ल', 'y'], ['व्', 'O'], ['व', 'o'],
  ['श्', "'"], ['श', "'k"], ['ष्', '"'], ['ष', '"k'], ['स्', 'L'], ['स', 'l'], ['ह', 'g'],
  ['ॉ', '‚'], ['ो', 'ks'], ['ौ', 'kS'], ['ा', 'k'], ['ी', 'h'], ['ु', 'q'], ['ू', 'w'], ['ृ', '`'], ['े', 's'], ['ै', 'S'], ['ं', 'a'], ['ँ', '¡'], ['ः', '%'], ['ॅ', 'W'], ['्', '~'],
];

function krutiDevToUnicode(input: string): string {
  if (!input) return '';
  let text = input;

  // Replace standard pairs
  for (const [kd, uni] of KD_TO_UNI_PAIRS) {
    if (kd && text.includes(kd)) {
      text = text.split(kd).join(uni);
    }
  }

  // Reorder short 'i' matra (f -> ि) which appears BEFORE consonant in Kruti Dev
  text = text.replace(/f([क-हक़-य़क्षत्रज्ञ](?:्[क-हक़-य़])*)/g, '$1ि');
  text = text.replace(/f/g, 'ि');

  // Reorder Reph (Z -> र्) which appears AFTER consonant+matra in Kruti Dev
  text = text.replace(/([क-हक़-य़](?:्[क-हक़-य़])*[ािीुूृेैोौंँः]*)Z/g, 'र्$1');
  text = text.replace(/Z/g, 'र्');

  // Cleanup double halants or matra anomalies
  text = text.replace(/्ा/g, '');
  text = text.replace(/अा/g, 'आ');
  text = text.replace(/आे/g, 'ओ');
  text = text.replace(/आै/g, 'औ');
  text = text.replace(/एे/g, 'ऐ');

  return text;
}

function unicodeToKrutiDev(input: string): string {
  if (!input) return '';
  let text = input;

  // Move short 'ि' matra before consonant cluster -> 'f'
  text = text.replace(/([क-हक़-य़](?:्[क-हक़-य़])*)ि/g, 'f$1');

  // Move Reph 'र्' after consonant+matra -> 'Z'
  text = text.replace(/र्([क-हक़-य़](?:्[क-हक़-य़])*[ाीुूृेैोौंँः]*)/g, '$1Z');

  for (const [uni, kd] of UNI_TO_KD_PAIRS) {
    if (uni && text.includes(uni)) {
      text = text.split(uni).join(kd);
    }
  }

  return text;
}

export function KrutiDevConverterTool() {
  const [direction, setDirection] = useState<'kd2uni' | 'uni2kd'>('kd2uni');
  const [sourceText, setSourceText] = useState('Hkkjr ,d egku ns\'k gSA lHkh ljdkjh ijh{kkvksa dh rS;kjh ;gk¡ djsaA');
  const [copied, setCopied] = useState(false);

  const outputText = useMemo(() => {
    return direction === 'kd2uni'
      ? krutiDevToUnicode(sourceText)
      : unicodeToKrutiDev(sourceText);
  }, [direction, sourceText]);

  const handleSwap = () => {
    const nextDir = direction === 'kd2uni' ? 'uni2kd' : 'kd2uni';
    setDirection(nextDir);
    setSourceText(outputText);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(outputText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      try {
        const ta = document.createElement('textarea');
        ta.value = outputText;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch {
        // Clipboard unavailable
      }
    }
  };

  return (
    <div className="bg-white rounded-[6px] border border-gray-200 shadow-xs p-5 sm:p-6 space-y-5">
      {/* Mode Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-gray-100">
        <div className="inline-flex rounded-[4px] border border-gray-200 bg-gray-50 p-1">
          <button
            type="button"
            onClick={() => {
              setDirection('kd2uni');
              setSourceText('Hkkjr ,d egku ns\'k gSA lHkh ljdkjh ijh{kkvksa dh rS;kjh ;gk¡ djsaA');
            }}
            className={`px-3 py-1.5 text-xs font-bold rounded-[3px] cursor-pointer ${
              direction === 'kd2uni' ? 'bg-[#414FA8] text-white' : 'text-gray-600'
            }`}
          >
            Kruti Dev 010 → Unicode (Mangal)
          </button>
          <button
            type="button"
            onClick={() => {
              setDirection('uni2kd');
              setSourceText('भारत एक महान देश है। सभी सरकारी परीक्षाओं की तैयारी यहाँ करें।');
            }}
            className={`px-3 py-1.5 text-xs font-bold rounded-[3px] cursor-pointer ${
              direction === 'uni2kd' ? 'bg-[#414FA8] text-white' : 'text-gray-600'
            }`}
          >
            Unicode (Mangal) → Kruti Dev 010
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleSwap}
            className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-bold rounded border border-gray-200 bg-gray-50 hover:bg-[#EEF1FB] text-[#414FA8] cursor-pointer"
          >
            <ArrowLeftRight className="h-3.5 w-3.5" />
            Swap
          </button>
          <button
            type="button"
            onClick={() => setSourceText('')}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-gray-500 hover:text-rose-600 cursor-pointer"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Clear
          </button>
        </div>
      </div>

      {/* Dual Textareas */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs font-bold text-gray-800">
            <span>{direction === 'kd2uni' ? 'Kruti Dev 010 Input (Legacy)' : 'Unicode Mangal Input (Hindi)'}</span>
            <span className="text-[11px] font-medium text-gray-400">{sourceText.length} chars</span>
          </div>
          <textarea
            rows={7}
            value={sourceText}
            onChange={(e) => setSourceText(e.target.value)}
            placeholder={
              direction === 'kd2uni'
                ? 'Paste Kruti Dev 010 text here (e.g. Hkkjr ,d egku ns\'k gSA)...'
                : 'यहाँ हिंदी यूनिकोड (मंगल) टेक्स्ट पेस्ट करें...'
            }
            className="w-full border border-gray-300 focus:border-[#414FA8] rounded-[6px] p-3 text-sm focus:outline-none"
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs font-bold text-[#414FA8]">
            <span>{direction === 'kd2uni' ? 'Converted Unicode (Mangal) Output' : 'Converted Kruti Dev 010 Output'}</span>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#EEF1FB] text-[#414FA8] hover:bg-[#414FA8] hover:text-white transition-colors text-[11px] font-bold cursor-pointer"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? 'Copied!' : 'Copy Output'}
            </button>
          </div>
          <textarea
            rows={7}
            readOnly
            value={outputText}
            className="w-full border border-gray-200 bg-[#F8FAFC] rounded-[6px] p-3 text-sm text-gray-900 focus:outline-none"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-gray-100">
        <WhatsAppShareButton
          title="Kruti Dev 010 to Mangal Unicode Converter - SizeSnap"
          message="Convert Kruti Dev 010 to Mangal Unicode Hindi (and reverse) instantly online free:"
          showCopyLink
        />
        <span className="text-[11px] text-gray-500 flex items-center gap-1">
          <Info className="h-3.5 w-3.5 text-gray-400" />
          Works offline in browser—ideal for UP/Bihar/MP/Rajasthan Govt forms, Court &amp; CPCT work.
        </span>
      </div>
    </div>
  );
}
