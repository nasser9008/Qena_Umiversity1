'use strict';

// eslint-disable-next-line no-unused-vars
const config = {
  style: 'mapbox://styles/nassershawkey/cmb87ey3p00rf01qx3mlt9h7h',
  accessToken:
    'pk.eyJ1IjoibmFzc2Vyc2hhd2tleSIsImEiOiJjbWF5N2k1aTYwNXp2MmlzYnY3am12Y3B6In0.J8DLE_5MdTLXRYbsO2c1yg',
  CSV: './points.csv',
  center: [32.751882, 26.193791],
  zoom: 13.59,
  title: '️️خريطة حرم جامعة قنا التفاعلية', 
  description:
    '️تصفح قاعدة البيانات  من خلال استخدم خيار (أداة التصفية) أدناه وفقاً للموضوعات المفهرسة وبمجرد تحديد اختيارك من نافذة التصفية اخرج لعرض الخريطة **قد يستغرق بضع ثوان️ى**',
  sideBarInfo: ['name', 'wheelchair', 'website','cuisine','atm'],
  popupInfo: ['name'],
  popupInfo2: ['website'],
  popupInfo3: ['opening_hours'],
  popupInfo4: ['What'],

  filters: [
    {
      type: 'dropdown',
      title: ':اختر القسم',
      columnHeader: 'amenity', // Case sensitive - must match spreadsheet entry
      listItems: ['البنية التحتية والمرافق','ساحات وميادين ومساحات مفتوحة','مباني ومنشآت أكاديمية وخدمية','البوابات'], // Case sensitive - must match spreadsheet entry; This will take up to six inputs but is best used with a maximum of three;
    },

    {
      type: 'checkbox',
      title: ':البوابات',
      columnHeader: 'wheelchair:description',
      listItems: [
        'مكتمل',
        'قيد الإنشاء',
        'مخطط له',
        'قيد التطوير',
      ],
    },

    {
      type: 'checkbox',
      title: ':مباني ومنشآت أكاديمية وخدمية   ',
      columnHeader: 'tourism',
      listItems: [
        'مكتمل',
        'قيد الإنشاء',
        'مخطط له',
        'قيد التطوير',
      ],
    },
      
    
    {
      type: 'checkbox',
      title: ':ساحات وميادين ومساحات مفتوحة',
      columnHeader: 'toilets:wheelchair',
      listItems: [
        'مكتمل',
        'قيد الإنشاء',
        'مخطط له',
        'قيد التطوير',
      ],
    },
    

    {
      type: 'checkbox',
      title: ':البنية التحتية والمرافق',
      columnHeader: 'toilets:wheelchair0',
      listItems: [
        'مكتمل',
        'قيد الإنشاء',
        'مخطط له',
        'قيد التطوير',
      ],
    },
  ],
};

