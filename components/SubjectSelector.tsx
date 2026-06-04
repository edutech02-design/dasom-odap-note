'use client';

import { Subject } from '@/types';

interface Props {
  selected: Subject | null;
  onSelect: (subject: Subject) => void;
}

function IconKorean({ active }: { active: boolean }) {
  return (
    <svg width="28" height="28" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="6" y="8" width="36" height="32" rx="8" fill={active ? 'rgba(255,255,255,0.3)' : 'rgba(255,107,138,0.12)'} stroke={active ? 'white' : '#ff6b8a'} strokeWidth="2.5"/>
      <text x="24" y="31" textAnchor="middle" fontSize="20" fontWeight="bold" fill={active ? 'white' : '#ff6b8a'} fontFamily="serif">가</text>
    </svg>
  );
}

function IconEnglish({ active }: { active: boolean }) {
  return (
    <svg width="28" height="28" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="6" y="8" width="36" height="32" rx="8" fill={active ? 'rgba(255,255,255,0.3)' : 'rgba(180,120,255,0.12)'} stroke={active ? 'white' : '#b478ff'} strokeWidth="2.5"/>
      <text x="24" y="31" textAnchor="middle" fontSize="20" fontWeight="bold" fill={active ? 'white' : '#b478ff'} fontFamily="serif">A</text>
    </svg>
  );
}

function IconMath({ active }: { active: boolean }) {
  return (
    <svg width="28" height="28" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="6" y="8" width="36" height="32" rx="8" fill={active ? 'rgba(255,255,255,0.3)' : 'rgba(255,160,80,0.12)'} stroke={active ? 'white' : '#ffa050'} strokeWidth="2.5"/>
      <line x1="15" y1="24" x2="33" y2="24" stroke={active ? 'white' : '#ffa050'} strokeWidth="3" strokeLinecap="round"/>
      <line x1="24" y1="15" x2="24" y2="33" stroke={active ? 'white' : '#ffa050'} strokeWidth="3" strokeLinecap="round"/>
    </svg>
  );
}

function IconScience({ active }: { active: boolean }) {
  return (
    <svg width="28" height="28" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M18 8 L18 22 L10 38 Q9 40 11 40 L37 40 Q39 40 38 38 L30 22 L30 8 Z" fill={active ? 'rgba(255,255,255,0.3)' : 'rgba(80,190,200,0.12)'} stroke={active ? 'white' : '#50bec8'} strokeWidth="2.5" strokeLinejoin="round"/>
      <line x1="15" y1="14" x2="33" y2="14" stroke={active ? 'white' : '#50bec8'} strokeWidth="2" strokeLinecap="round"/>
      <circle cx="20" cy="32" r="2.5" fill={active ? 'white' : '#50bec8'}/>
      <circle cx="29" cy="28" r="2" fill={active ? 'white' : '#50bec8'} opacity="0.7"/>
    </svg>
  );
}

function IconHistory({ active }: { active: boolean }) {
  return (
    <svg width="28" height="28" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="8" y="36" width="32" height="4" rx="2" fill={active ? 'rgba(255,255,255,0.3)' : 'rgba(255,190,100,0.12)'} stroke={active ? 'white' : '#ffbe64'} strokeWidth="2"/>
      <rect x="12" y="10" width="4" height="26" rx="2" fill={active ? 'rgba(255,255,255,0.3)' : 'rgba(255,190,100,0.12)'} stroke={active ? 'white' : '#ffbe64'} strokeWidth="2"/>
      <rect x="32" y="10" width="4" height="26" rx="2" fill={active ? 'rgba(255,255,255,0.3)' : 'rgba(255,190,100,0.12)'} stroke={active ? 'white' : '#ffbe64'} strokeWidth="2"/>
      <rect x="10" y="8" width="28" height="5" rx="2" fill={active ? 'white' : '#ffbe64'} opacity={active ? '0.4' : '0.9'}/>
    </svg>
  );
}

const SUBJECTS: {
  name: Subject;
  activeBg: string;
  inactiveBorder: string;
  Icon: React.ComponentType<{ active: boolean }>;
}[] = [
  { name: '국어', activeBg: '#ff6b8a', inactiveBorder: '#ff6b8a', Icon: IconKorean },
  { name: '영어', activeBg: '#b478ff', inactiveBorder: '#b478ff', Icon: IconEnglish },
  { name: '수학', activeBg: '#ffa050', inactiveBorder: '#ffa050', Icon: IconMath },
  { name: '과학', activeBg: '#50bec8', inactiveBorder: '#50bec8', Icon: IconScience },
  { name: '역사', activeBg: '#ffbe64', inactiveBorder: '#ffbe64', Icon: IconHistory },
];

export default function SubjectSelector({ selected, onSelect }: Props) {
  return (
    <div>
      <h2 className="text-sm font-black mb-3" style={{ color: '#c41e5c' }}>🍓 과목 선택</h2>
      <div className="flex flex-wrap gap-3 justify-center">
        {SUBJECTS.map((s) => {
          const isActive = selected === s.name;
          return (
            <button
              key={s.name}
              onClick={() => onSelect(s.name)}
              className="subject-btn flex flex-col items-center gap-1 px-4 py-2"
              style={isActive
                ? { background: s.activeBg, color: 'white', borderColor: s.activeBg, boxShadow: `0 4px 14px ${s.activeBg}55` }
                : { background: 'rgba(255,240,245,0.9)', color: '#7a3055', borderColor: s.inactiveBorder }
              }
            >
              <s.Icon active={isActive} />
              <span className="text-xs font-black">{s.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
