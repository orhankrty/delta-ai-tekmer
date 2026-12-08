import React from 'react';
import { CampusPhotoMontage } from './Scene06CampusExterior';

export const Scene07CampusInterior: React.FC = () => (
  <CampusPhotoMontage
    badge="BALLICA KAMPÜSÜ · ÇALIŞMA & ÜRETİM ALANLARI"
    slides={[
      {
        file: 'tekmer-interior-corridor.jpg',
        step: '04 / 06',
        title: 'İç Giriş ve Yönlendirme Aksı',
        subtitle: 'Fotoselli cam giriş, ferah koridor bağlantısı ve hissedilebilir zemin yönlendirme altyapısı.',
        panDir: -1
      },
      {
        file: 'tekmer-coworking.jpg',
        step: '05 / 06',
        title: 'Ortak Çalışma Alanı',
        subtitle: 'Ön kuluçka ve kuluçka ekipleri için esnek masa düzeni, akustik bölmeler ve aydınlık üretim ortamı.',
        panDir: 1
      },
      {
        file: 'tekmer-team-office.jpg',
        step: '06 / 06',
        title: 'Ekip & Girişimci Çalışma Odası',
        subtitle: 'Yapay zekâ, büyük veri ve yazılım projelerinin odaklanarak geliştirildiği yalın çalışma alanı.',
        panDir: -1
      }
    ]}
  />
);
