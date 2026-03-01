
import React from 'react';
import { Beaker, Heart, Brain, Utensils, Baby, ShieldCheck } from 'lucide-react';
import { Category } from './types';

export const CATEGORIES: Category[] = [
  {
    id: 'embryology',
    title: 'علم الأجنة',
    icon: 'Baby',
    description: 'مراحل خلق الإنسان وتطور الجنين في الرحم كما وردت في الآيات.'
  },
  {
    id: 'heart-circulatory',
    title: 'القلب والأوعية',
    icon: 'Heart',
    description: 'الإشارات المتعلقة بالقلب، الصدر، والدورة الدموية.'
  },
  {
    id: 'neurology-psychology',
    title: 'الجهاز العصبي والنفس',
    icon: 'Brain',
    description: 'الناصية، النوم، والسكينة النفسية والشفاء الروحي.'
  },
  {
    id: 'nutrition',
    title: 'التغذية والشفاء',
    icon: 'Utensils',
    description: 'فوائد العسل، التمر، زيت الزيتون، والمنهج النبوي في الغذاء.'
  },
  {
    id: 'preventative-medicine',
    title: 'الطب الوقائي',
    icon: 'ShieldCheck',
    description: 'الطهارة، الحجر الصحي، والوقاية من الأمراض المعدية.'
  },
  {
    id: 'general-healing',
    title: 'الاستشفاء العام',
    icon: 'Beaker',
    description: 'مفهوم الشفاء في القرآن ومصادر العلاج الطبيعية.'
  }
];

export const getIcon = (name: string) => {
  switch (name) {
    case 'Baby': return <Baby className="w-6 h-6 text-emerald-600" />;
    case 'Heart': return <Heart className="w-6 h-6 text-red-600" />;
    case 'Brain': return <Brain className="w-6 h-6 text-purple-600" />;
    case 'Utensils': return <Utensils className="w-6 h-6 text-amber-600" />;
    case 'ShieldCheck': return <ShieldCheck className="w-6 h-6 text-blue-600" />;
    case 'Beaker': return <Beaker className="w-6 h-6 text-teal-600" />;
    default: return <Beaker className="w-6 h-6" />;
  }
};
