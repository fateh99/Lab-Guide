import { Instrument } from '../types/models';

export const GENERIC_DENSITY_REFRACTOMETER_DATA: Instrument = {
  id: 'generic_density_refractometer',
  nameEn: 'Digital Density Meter & Refractometer',
  nameAr: 'مقياس الكثافة الرقمي ومؤشر الانكسار (Density & Refractometer)',
  techniqueEn: 'Oscillating U-Tube Density & Critical Angle Optical Refractometry',
  techniqueAr: 'اهتزاز الأنبوب التذبذبي على شكل U والانكسار البصري بالزاوية الحرجة',
  taglineEn: 'Simultaneous True Density (0.00001 g/cm³) & Refractive Index (nD 0.00001 / °Brix) with Dual Peltier Control',
  taglineAr: 'قياس متزامن للكثافة الحقيقية ومعامل الانكسار والبريكس بدقة 5 خانات عشرية وتثبيت حراري ببيلتيير',
  descriptionEn:
    'The Combined Digital Density Meter and Refractometer measures true liquid density and optical refractive index in a single micro-sample injection. Operating according to USP <841>, USP <831>, and ASTM D4052, it features an oscillating borosilicate U-tube with video bubble detection and a sapphire critical-angle refractometer.',
  descriptionAr:
    'يجمع الجهاز المدمج بين قياس الكثافة الحقيقية للسوائل وقرينة الانكسار الضوئي (nD) ونسبة السكر (Brix) من حقنة واحدة للعينات دون أي هدر. يعتمد الجهاز على أنبوب زجاجي تذبذبي بحرف U وفق دستور الأدوية USP <841> ومنشور الياقوت الأزرق وفق USP <831> و ASTM D4052 لمختبرات الأدوية والأغذية والبتروكيماويات والعطور.',
  workflowStepsEn: [
    'Sample loading via integrated peristaltic pump, syringe, or automated autosampler carousel',
    'Real-time CMOS camera inspects U-tube to ensure 100% absence of microscopic air bubbles',
    'Solid-state Peltier elements equilibrate sample to exact measurement temperature (e.g. 20.000 °C)',
    'Piezoelectric crystal excites U-tube oscillation; optical sensors record resonant frequency (f)',
    'Simultaneously, 589.3 nm LED shines on sapphire prism, measuring critical angle on linear CCD array',
    'Software displays corrected true density (g/cm³), specific gravity, refractive index (nD), and Brix',
  ],
  workflowStepsAr: [
    'حقن العينة عبر المضخة التمعجية أو المحقنة المعيارية أو الحاقن الآلي المرفق',
    'فحص الأنبوب بكاميرا CMOS رقمية عالية الدقة للتأكد التام من خلو العينة من أي فقاعات هوائية مجهرية',
    'موازنة حرارة السائل بالكامل بواسطة شرائح بيلتيير بدقة متناهية (مثلاً 20.000 ± 0.005 مئوية)',
    'إثارة الأنبوب الزجاجي كهروبيزياً وقياس تردد الاهتزاز الرنيني (f) عبر كواشف بصرية سريعة',
    'تسليط حزمة ضوئية 589.3 نانومتر على منشور الياقوت لقياس الزاوية الحرجة بمصفوفة CCD الخطية',
    'عرض النتائج الفورية: الكثافة الحقيقية (غ/سم³)، الوزن النوعي، معامل الانكسار nD، ونسبة البريكس °Brix',
  ],
  components: [
    {
      id: 'dens_u_tube',
      nameEn: 'Borosilicate Oscillating U-Tube Cell & Optical Frequency Sensor',
      nameAr: 'خلية الأنبوب التذبذبي الزجاجي وحساسات التردد الرنيني',
      subtitleEn: 'U-shaped hollow glass resonator measuring mass-induced frequency shifts',
      subtitleAr: 'مرنان زجاجي مجوف على شكل U يقيس الكثافة عبر تباطؤ تردد الرنين',
      roleType: 'core',
      visualKey: 'flow_cell',
      descriptionEn:
        'The frequency of the oscillating tube is directly proportional to the total mass of the tube and the liquid inside: Density = A * (Period²) - B, yielding 0.00001 g/cm³ accuracy.',
      descriptionAr:
        'يتناسب مربع زمن دورة اهتزاز الأنبوب طردياً مع كتلة السائل المحتوى داخله: الكثافة = A * (T²) - B، حيث يتم تحديد الكثافة بدقة 5 خانات عشرية دون أي تأثر باللزوجة بفضل تصحيح التخميد.',
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Harmonic Oscillation Density Law',
          titleAr: 'قانون التذبذب التوافقي وقياس الكثافة',
          contentEn:
            'The oscillating U-tube principle, pioneered by Kratky, correlates natural resonance frequency with sample mass. Viscosity-induced damping is digitally compensated using dual harmonic excitation.',
          contentAr:
            'يربط مبدأ الأنبوب التذبذبي التردد الطبيعي بكتلة العينة وفق معادلات كراتكي. يتم تعويض لزوجة العينة تلقائياً بالتحليل التوافقي لضمان قراءة صحيحة لكافة الزيوت والمحاليل.',
        },
      ],
    },
    {
      id: 'dens_refract_prism',
      nameEn: 'Synthetic Sapphire Prism & 589.3 nm Optical Engine',
      nameAr: 'منشور الياقوت الأزرق ومصدر الصوديوم D (589.3 nm)',
      subtitleEn: 'Ultra-hard scratch-resistant prism for critical angle refraction',
      subtitleAr: 'منشور صلب فائق النقاوة يقيس زاوية الانعكاس الكلي الحرج بدقة nD',
      roleType: 'core',
      visualKey: 'detector',
      descriptionEn:
        'A temperature-controlled artificial sapphire optical window illuminated by a 589.3 nm LED. A linear CCD array detects the shadow boundary angle to determine Refractive Index (nD).',
      descriptionAr:
        'نافذة بصرية من الياقوت الاصطناعي شديد الصلابة ومقاوم للخدش والأحماض، يسلط عليها ضوء ليد معادل لخط الصوديوم 589.3 نانومتر، لتقيس مصفوفة CCD زاوية الظل الحرجة لمعامل الانكسار.',
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Snell’s Law & Critical Angle Measurement',
          titleAr: 'قانون سنيل والانعكاس الكلي الداخلي',
          contentEn:
            'According to Snell’s Law: n1 * sin(θ1) = n2 * sin(θ2). When θ2 = 90°, the critical angle directly yields the refractive index: n_sample = n_prism * sin(θ_critical).',
          contentAr:
            'وفق قانون سنيل للانكسار: n1 * sin(θ1) = n2 * sin(θ2). عند زاوية الانكسار 90 درجة، تعطي الزاوية الحرجة معامل انكسار السائل مباشرة بدقة متناهية.',
        },
      ],
    },
    {
      id: 'dens_bubble_cam',
      nameEn: 'Integrated Live Video BubbleCheck Camera',
      nameAr: 'كاميرا المراقبة الرقمية لكشف الفقاعات الهوائية',
      subtitleEn: 'High-magnification CMOS camera inspecting full U-tube volume',
      subtitleAr: 'كاميرا مجهرية ترصد أي فقاعة هوائية دقيقة قد تخل بدقة الكثافة',
      roleType: 'core',
      visualKey: 'autosampler',
      descriptionEn:
        'Microscopic air bubbles cause devastating false low-density readings. The digital image processing engine automatically flags any trapped bubble down to 2 µm.',
      descriptionAr:
        'تسبب أصغر فقاعة هوائية مجهرية انخفاضاً حاداً وزائفاً في قراءة الكثافة. تقوم الكاميرا الرقمية المدمجة بمسح مجرى الأنبوب آلياً وتنبيه المشغل في حال وجود أي فقاعة.',
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Bubble Detection & Data Integrity',
          titleAr: 'كشف الفقاعات وضمان جودة الفحص',
          contentEn:
            'USP <841> highlights bubble entrapment as the primary source of operational error. Live camera verification logs visual proof in the electronic batch record.',
          contentAr:
            'يصنف دستور الأدوية فقاعات الهواء على أنها المصدر الأول لأخطاء قياس الكثافة. توفر الكاميرا توثيقاً رقمياً مصوراً لخلو العينة يرفق مع سجل التشغيلة الإلكتروني.',
        },
      ],
    },
  ],
  structuralHotspots: [
    { id: 'hs_u_tube', x: 0.35, y: 0.45, componentId: 'dens_u_tube', labelEn: 'Oscillating U-Tube', labelAr: 'الأنبوب التذبذبي', roleType: 'core' },
    { id: 'hs_prism', x: 0.65, y: 0.45, componentId: 'dens_refract_prism', labelEn: 'Sapphire Prism', labelAr: 'منشور الياقوت', roleType: 'core' },
    { id: 'hs_cam', x: 0.35, y: 0.70, componentId: 'dens_bubble_cam', labelEn: 'Bubble Camera', labelAr: 'كاميرا كشف الفقاعات', roleType: 'core' },
  ],
};
