'use client';

import { useState } from 'react';

const checklistItems = [
  'Google Drive klasörü aç',
  '3 Google Form oluştur',
  'Her forma bir anı, fotoğraf ve soru ekle',
  'Doğru cevap sonrası sonraki yerin ipucunu yaz',
  'QR kodları üret ve sırayla isimlendir',
  'Başka telefondan tüm QR’ları test et',
];

export default function SetupChecklist() {
  const [completedItems, setCompletedItems] = useState([]);

  const toggleItem = (item) => {
    setCompletedItems((currentItems) =>
      currentItems.includes(item)
        ? currentItems.filter((currentItem) => currentItem !== item)
        : [...currentItems, item],
    );
  };

  return (
    <div className="checklist" aria-label="Kurulum kontrol listesi">
      {checklistItems.map((item) => {
        const isCompleted = completedItems.includes(item);

        return (
          <label className={isCompleted ? 'done' : undefined} key={item}>
            <input type="checkbox" checked={isCompleted} onChange={() => toggleItem(item)} />
            {item}
          </label>
        );
      })}
    </div>
  );
}
