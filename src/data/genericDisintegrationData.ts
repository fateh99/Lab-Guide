import { Instrument } from '../types/models';

export const GENERIC_DISINTEGRATION_DATA: Instrument = {
  id: 'generic_disintegration',
  nameEn: 'Pharmaceutical Disintegration Tester',
  nameAr: 'جهاز فحص التفكك الدوائي للأقراص والكبسولات (Disintegration Tester)',
  techniqueEn: 'Reciprocating Basket Mechanical Disintegration Testing',
  techniqueAr: 'فحص التفكك الحركي بالسلال الترددية في الوسط المائي',
  taglineEn: '1-to-3 Basket Automated Reciprocating System (29-32 cpm) with Precision 37 °C Water Bath',
  taglineAr: 'نظام سلال ترددية آلي 1 إلى 3 سلال (29-32 ضربة/دقيقة) مع حمام مائي 37 مئوية',
  descriptionEn:
    'The Pharmaceutical Disintegration Tester determines whether tablets or capsules disintegrate within a prescribed time limit when placed in a liquid medium under mechanical agitation. Compliant with USP <701> and EP 2.9.1, it utilizes automated magnetic or optical endpoint detection to record exact disintegration times without operator bias.',
  descriptionAr:
    'يحدد جهاز التفكك الدوائي الزمن اللازم لتفتت الأقراص والكبسولات وتحولها إلى كتلة رخوة خالية من النواة الصلبة تحت تأثير الحركة الميكانيكية داخل وسط مائي عند 37 مئوية. يلتزم الجهاز بدساتير الأدوية USP <701> و EP 2.9.1 مع إمكانية التحسس الكهرومغناطيسي أو البصري الآلي لنهاية التفكك.',
  workflowStepsEn: [
    'Filling 1000 mL immersion beakers with purified water, 0.1N HCl, or simulated gastric/intestinal fluid',
    'Pre-heating water bath until media in all beakers equilibrates to 37.0 ± 2.0 °C',
    'Placing 6 tablets/capsules individually into the 6 cylindrical glass tubes of the basket rack',
    'Inserting fluted cylindrical transparent plastic disks on top of each tablet (if prescribed)',
    'Initiating reciprocating drive stroke: 29 to 32 cycles/min with precise 53 to 57 mm stroke height',
    'Automated optical/contact monitoring records time when all particles pass through the 10-mesh bottom screen',
  ],
  workflowStepsAr: [
    'ملء كؤوس الغمر سعة 1000 مل بالماء المقطر أو سائل المعدة/الأمعاء الاصطناعي',
    'تسخين الحمام المائي حتى ثبات حرارة السائل في جميع الكؤوس عند 37.0 ± 2.0 مئوية',
    'وضع 6 أقراص أو كبسولات داخل الأنابيب الزجاجية الستة في هيكل السلة المعيارية',
    'إدخال الأقراص البلاستيكية الشفافة المثلمة (Disks) فوق العينات لمنع طفو الكبسولات إن نص الدستور',
    'بدء الحركة الترددية الصاعدة والهابطة بسرعة 29 إلى 32 دورة/دقيقة ومسافة شوط 55 ± 2 مم',
    'تسجيل زمن التفكك الدستوري التام عند مرور كامل محتويات القرص عبر شبكة الفولاذ المقاوم للصدأ (10-mesh)',
  ],
  components: [
    {
      id: 'disint_basket_rack',
      nameEn: '6-Tube Basket-Rack Assembly & 10-Mesh Screen',
      nameAr: 'هيكل السلة المعياري بستة أنابيب زجاجية وشبكة 10 مش',
      subtitleEn: 'USP <701> certified rigid basket with stainless steel bottom sieve',
      subtitleAr: 'سلة قياسية مطابقة لدستور الأدوية بشبكة سفلية من الفولاذ المقاوم للصدأ',
      roleType: 'core',
      visualKey: 'flow_cell',
      descriptionEn:
        'Holds 6 precision borosilicate glass tubes (77.5 mm height) over a calibrated woven stainless steel wire mesh with 1.8 to 2.2 mm apertures (10-mesh screen).',
      descriptionAr:
        'يحمل 6 أنابيب زجاجية متوازية فوق شبكة سلكية من الفولاذ المقاوم للصدأ بفتحات قياسية (1.8 إلى 2.2 مم)، حيث يعتبر القرص متفككاً عند مروره بالكامل من خلالها.',
      informationSections: [
        {
          id: 'definition',
          titleEn: 'USP <701> Dimensional Tolerances',
          titleAr: 'المعايير الهندسية الدستورية للسلة',
          contentEn:
            'Glass tubes must measure 77.5 ± 2.5 mm length and 21.5 ± 0.5 mm inside diameter. The wire cloth is 10-mesh with 0.57 to 0.66 mm wire diameter, ensuring global reproducibility.',
          contentAr:
            'تشترط دساتير الأدوية أبعاداً دقيقة للأنابيب الزجاجية وسلك الشبكة لضمان تطابق نتائج الفحص وتكراريتها بين مختبرات العالم كافة.',
        },
      ],
    },
    {
      id: 'disint_reciprocating_motor',
      nameEn: 'Motorized Reciprocating Arm & Eccentric Cam',
      nameAr: 'ذراع الحركة الترددية والمحرك اللامركزي',
      subtitleEn: 'Precise 29 to 32 strokes/min at 55 ± 2 mm vertical displacement',
      subtitleAr: 'محرك يولد حركة ترددية رأسية ثابتة بسرعة 29-32 ضربة/دقيقة ومسافة 55 مم',
      roleType: 'core',
      visualKey: 'pump_module',
      descriptionEn:
        'Smooth mechanical drive providing harmonic up-and-down oscillation, bringing the basket mesh within 25 mm of the beaker bottom at low stroke and 15 mm below liquid surface at top stroke.',
      descriptionAr:
        'محرك حركي ناعم يرفع ويخفض السلة بتوافق منتظم، بحيث تبعد الشبكة 25 مم عن قاع الكأس في أدنى نقطة وتبقى مغمورة بعمق 15 مم في أعلى نقطة.',
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Fluid Agitation Hydrodynamics',
          titleAr: 'ديناميكا حركة السائل داخل الأنابيب',
          contentEn:
            'The vertical stroke forces dissolution liquid through the bottom mesh, creating hydrodynamic pressure and friction simulating stomach peristalsis to wash away softened excipients.',
          contentAr:
            'تدفع الحركة الرأسية سائل التفكك عبر المسام السفلية بقوة صاعدة وهابطة تحاكي تقلصات المعدة وتزيل السواغات المتفككة عن سطح الحبة الدوائية.',
        },
      ],
    },
    {
      id: 'disint_fluted_disks',
      nameEn: 'Fluted Cylindrical Plastic Guide Disks',
      nameAr: 'الأقراص البلاستيكية المثلمة الموجهة (Disks)',
      subtitleEn: 'Certified cylindrical disks with 4 grooved guide notches',
      subtitleAr: 'أقراص بلاستيكية دقيقة بثقوب وتجاويف جانبية لمنع طفو الكبسولات',
      roleType: 'core',
      visualKey: 'detector',
      descriptionEn:
        'Transparent disks with specific density (1.18 to 1.20 g/cm³) resting on floating tablets to maintain gentle contact with the mesh without crushing.',
      descriptionAr:
        'أقراص شفافة بكثافة نوعية محددة (1.18 إلى 1.20 غ/سم³) توضع فوق العينات لمنع طفوها بفعل فقاعات الهواء، وضمان بقائها في منطقة الاحتكاك الهيدروديناميكي.',
      informationSections: [
        {
          id: 'definition',
          titleEn: 'When to Use Disks',
          titleAr: 'متى تُستخدم الأقراص المثلمة دستورياً',
          contentEn:
            'Disks are mandatory for capsules and floating tablets unless strictly stated otherwise in the individual monograph. They must move freely inside the glass tubes without sticking.',
          contentAr:
            'يعد استخدام الأقراص إلزامياً للكبسولات والأقراص التي تطفو ما لم ينص دستور الأدوية على خلاف ذلك صراحة.',
        },
      ],
    },
  ],
  structuralHotspots: [
    { id: 'hs_basket', x: 0.50, y: 0.60, componentId: 'disint_basket_rack', labelEn: 'Basket Rack', labelAr: 'سلة التفكك', roleType: 'core' },
    { id: 'hs_motor', x: 0.50, y: 0.25, componentId: 'disint_reciprocating_motor', labelEn: 'Reciprocating Motor', labelAr: 'محرك الحركة الترددية', roleType: 'core' },
    { id: 'hs_disks', x: 0.50, y: 0.75, componentId: 'disint_fluted_disks', labelEn: 'Fluted Disks', labelAr: 'الأقراص المثلمة', roleType: 'core' },
  ],
};
