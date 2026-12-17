import { Instrument } from '../types/models';

/**
 * ============================================================================
 * 1. RESEARCH-GRADE BENCHTOP pH / mV / ORP METER (جهاز قياس الأس الهيدروجيني والجهد الكهربائي)
 * ============================================================================
 * Standard Pharmacopeial & International References:
 * - USP <791> pH
 * - Ph. Eur. 2.2.3 Potentiometric Determination of pH
 * - ISO 10523 Water Quality — Determination of pH
 * - ASTM D1293 Standard Test Methods for pH of Water
 * - DIN 19268 pH-Measurement of Aqueous Solutions
 */
export const GENERIC_PH_METER_DATA: Instrument = {
  id: 'generic_ph_meter',
  nameEn: 'Research-Grade Benchtop pH / mV / ORP Meter with Glass Electrode',
  nameAr: 'جهاز قياس الأس الهيدروجيني والجهد الكهربائي المخبري الدقيق (Research-Grade pH / mV / ORP Meter)',
  techniqueEn: 'High-Impedance Potentiometric Nernstian EMF & Temperature-Compensated pH Measurement',
  techniqueAr: 'القياس الجهدي فائق الممانعة لتفاعل غشاء الزجاج مع أيونات الهيدرونيوم وفق معادلة نيرنست',
  taglineEn: '0.001 pH Resolution • > 10¹² Ω Electrometer • Double-Junction Ag/AgCl • USP <791> / Ph. Eur. 2.2.3 Compliant',
  taglineAr: 'تفريق 0.001 pH • ممانعة > 10¹² أوم • مرجع ثنائي الوصلة Ag/AgCl • مطابق لدستور الأدوية USP <791> و EP 2.2.3',
  descriptionEn:
    'The Research-Grade Benchtop pH / mV / ORP Meter is the foundational electrochemical analyzer in pharmaceutical, chemical, food, and environmental laboratories. Operating in strict compliance with USP <791> and Ph. Eur. 2.2.3, it measures the electromotive force (EMF) developed across an ultra-thin, hydrated lithia-silicate ion-exchange glass membrane relative to a stable double-junction Ag/AgCl reference electrode. An ultra-high-impedance FET electrometer (> 10¹² Ω) prevents polarizing current draw across the high-resistance glass bulb, while an integrated Pt1000 Automatic Temperature Compensation (ATC) probe dynamically adjusts the Nernst slope (-59.16 mV/pH at 25.0 °C) and buffer pH(T) lookup tables. Equipped with GLP multi-point calibration diagnostics (tracking asymmetry offset ±15 mV and slope 95–102%) and 21 CFR Part 11 audit logging, it also measures Oxidation-Reduction Potential (ORP / Redox) using platinum ring electrodes.',
  descriptionAr:
    'يُعد جهاز قياس الأس الهيدروجيني المخبري الدقيق العمود الفقري للقياسات الكهروكيميائية في مختبرات الرقابة النوعية الدوائية والكيميائية والغذائية والبيئية وفق فصول الدساتير USP <791> و Ph. Eur. 2.2.3 و ISO 10523. يعتمد الجهاز على قياس القوة الدافعة الكهربائية (EMF) الناشئة عبر غشاء زجاجي متميّه فائق الرقة من سيليكات الليثيوم حساس لأيونات الهيدروجين (H₃O⁺) مقارنةً بقطب مرجعي مستقر ثنائي الوصلة من الفضة/كلوريد الفضة (Ag/AgCl). يتميز المقياس بمكبر إلكترومتري فائق الممانعة الداخلية (> 10¹² أوم) لمنع استنزاف جهد الغشاء الزجاجي، مع مسبار حرارة بلاتيني Pt1000 للتعويض الحراري التلقائي (ATC) الذي يصحح ميل نيرنست (-59.16 mV/pH عند 25.0 °C) وجداول المحاليل المنظمة القياسية. كما يدعم الجهاز المعايرة متعددة النقاط وفق NIST/DIN مع فحص الانحراف الصفري والميل، وقياس جهد الأكسدة والاختزال (ORP/Redox) بوحدة الميلي فولت.',
  workflowStepsEn: [
    'Electrode Hydration & Electrolyte Inspection: Verify that the glass sensing bulb has been hydrated in 3.0 M KCl or pH storage solution and confirm the KCl fill hole is open to maintain positive hydrostatic junction flow.',
    'Thermostatic Equilibration & ATC Connection: Connect the Pt1000 temperature probe alongside the BNC electrode; allow certified NIST/DIN buffers (pH 4.01, 7.00, 10.01) to equilibrate at 25.0 ± 0.5 °C.',
    'Multi-Point Buffer Calibration (USP <791> Bracketing): Calibrate sequentially in at least two (or 3–5) fresh certified buffers bracketing the sample pH, rinsing with Type I ultrapure water and gently blotting (never wiping) between solutions.',
    'Slope & Zero-Point Offset Verification: Confirm acceptable electrode diagnostics prior to testing—Asymmetry Zero Offset within ±15 mV (pH 6.75–7.25) and Nernstian Slope between 95.0% and 102.0% (-56.2 to -60.3 mV/pH at 25 °C).',
    'Sample Potentiometric Measurement: Immerse the tip and diaphragm ≥ 2 cm into a gently stirred sample (or CO2-blanketed pure water); wait for the automatic stability lock criterion (< 0.1 mV/30 s).',
    'GLP Data Archiving & Storage Conditioning: Log temperature-compensated pH, mV, calibration date, and electrode ID under 21 CFR Part 11; rinse thoroughly and cap the tip in 3.0 M KCl storage solution (never store in deionized water).',
  ],
  workflowStepsAr: [
    'فحص ترطيب القطب ومستوى المحلول المرجعي: التأكد من غمر بصلة الزجاج في محلول الحفظ (3.0 M KCl)، وفتح ثقب تعبئة المحلول المرجعي في القطب السائل لضمان تدفق أيوني إيجابي مستمر عبر الوصلة السيراميكية.',
    'التوازن الحراري وتوصيل مسبار الحرارة ATC: توصيل مسبار Pt1000 مع كابل BNC، ومجانسة حرارة محاليل المعايرة القياسية المعتمدة من NIST عند 25.0 ± 0.5 °C.',
    'المعايرة متعددة النقاط المحيطة بعينة الفحص (Bracketing per USP <791>): المعايرة بمحلولين منظمين على الأقل (أو 3–5 نقاط مثل 4.01 و 7.00 و 10.01) تحيط بقيمة pH العينة المتوقعة، مع الغسل بالماء النقي والتربيت اللطيف دون مسح البصلة الزجاجية.',
    'التحقق من الميل والانحراف الصفري للقطب: التحقق من مطابقة الأداء قبل التحليل؛ انحراف نقطة الصفر ضمن ±15 mV وميل نيرنست بين 95.0% و 102.0% (-56.2 إلى -60.3 mV/pH عند 25 °C).',
    'القياس الجهدي للعينة وانتظار الاستقرار: غمر رأس القطب والوصلة المرجعية بعمق كافٍ داخل العينة مع تحريك هادئ ومتجانس (أو عزل عن CO2 للعينات منخفضة الأيونات) والانتظار حتى تحقق ثبات الإشارة (< 0.1 mV).',
    'التوثيق الرقمي وتخزين القطب الصحيح: حفظ النتيجة مع درجة الحرارة وتاريخ المعايرة في سجل 21 CFR Part 11، ثم غسل القطب وحفظه في 3.0 M KCl (يُمنع حفظه في الماء المقطر نهائياً لمنع نضوب الغشاء).',
  ],
  components: [
    {
      id: 'ph_glass_sensing_membrane',
      nameEn: 'Hydrated Lithia-Silicate Ion-Exchange Glass Sensing Bulb',
      nameAr: 'بصلة الغشاء الزجاجي الحساس لأيونات الهيدروجين (سيليكات الليثيوم Li₂O·SiO₂)',
      subtitleEn: 'Ultra-thin ~50 nm hydrated silica gel layer generating selective Nernstian H₃O⁺ boundary potential',
      subtitleAr: 'غشاء زجاجي رقيق يشكل طبقة هلامية متميهة بسماكة 50 نانومتر لتوليد جهد نيرنست الانتقائي لـ H⁺',
      roleType: 'core',
      visualKey: 'detector',
      descriptionEn:
        'The primary proton-transducing element fused to the tip of the pH electrode. When conditioned in aqueous electrolyte, the outer ~50–100 nm of the specialty lithia-silicate glass swells into a hydrated silicic acid gel layer where lithium ions (Li⁺) reversibly exchange with hydronium ions (H₃O⁺) in the sample. The resulting phase-boundary potential follows the Nernst slope (-59.16 mV per pH unit at 25 °C) selectively across pH 0 to 14.',
      descriptionAr:
        'عنصر التحسس الأيوني الأساسي المصهور في طرف القطب. عند ترطيب هذا الزجاج الخاص في المحاليل المائية، ينتفخ السطح الخارجي بسماكة 50–100 نانومتر مكوناً طبقة هلامية متميهة تتبادل فيها أيونات الليثيوم (Li⁺) عكوسياً مع أيونات الهيدرونيوم (H₃O⁺) في العينة، مما ينشئ فرق جهد حدي يتناسب لوغاريتمياً مع الأس الهيدروجيني وفق معادلة نيرنست على كامل المجال (pH 0–14).',
      informationSections: [
        {
          id: 'how_it_works',
          titleEn: 'Phase-Boundary Gel Layer Equilibrium & Nernst Transduction',
          titleAr: 'اتزان الطبقة الهلامية وتوليد الجهد النيرنستي الانتقائي',
          contentEn:
            'Both the inner wall (exposed to fixed pH 7.00 inner buffer) and outer wall (exposed to sample) form hydrated gel interfaces. Potential E_glass = E_asym + (2.3026 RT / F) · (pH_inner - pH_sample), turning a logarithmic chemical proton activity ratio directly into a linear millivolt signal.',
          contentAr:
            'يتكون غشاء هلامي متميّه على السطح الداخلي للزجاج (الملامس لمحلول pH 7.00 ثابت) وعلى السطح الخارجي (الملامس للعينة)، وينشأ فرق الجهد وفق العلاقة E = E₀ - 0.1984·T·pH ليحوّل النشاط الأيوني اللوغاريتمي إلى إشارة فولتية خطية دقيقة.',
        },
        {
          id: 'materials',
          titleEn: 'Lithia-Barium-Lanthanum Silicate Glass (Li₂O–BaO–La₂O₃–Cs₂O–SiO₂)',
          titleAr: 'زجاج سيليكات الليثيوم المطعم باللانثانوم والسيزيوم منخفض المقاومة',
          contentEn:
            'Sensing Membrane: Proprietary Lithium-silicate formulation (replacing older sodium-glass Corning 015). Because Li⁺ has a much smaller ionic radius (0.76 Å) and higher charge density than Na⁺ (1.02 Å), Na⁺/K⁺ ions in strongly alkaline samples (pH 12–14) cannot fit into the silica lattice sites, virtually eliminating Alkaline (Sodium) Error while keeping membrane electrical impedance low (10–80 MΩ) for rapid response down to 0 °C.',
          contentAr:
            'مادة الغشاء: تركيبة خاصة من زجاج سيليكات الليثيوم المطعم بأكاسيد اللانثانوم والسيزيوم بدلاً من زجاج الصوديوم التقليدي؛ لأن نصف القطر الأيوني الصغير لليثيوم يمنع تسلل أيونات الصوديوم في الأوساط شديدة القلوية (pH 12–14) مما يلغي "الخطأ القلوي"، كما يحافظ على مقاومة كهربائية منخفضة نسبياً (10–80 ميجا أوم) تضمن استجابة خاطفة حتى في المحاليل الباردة.',
        },
      ],
      specifications: [
        { keyEn: 'pH Operating Range', keyAr: 'مجال القياس الدستوري', valueEn: 'pH 0.00 to 14.00 (Alkaline error < 0.05 pH at pH 13 Na⁺)', valueAr: 'pH 0.00 – 14.00 (خطأ صوديوم < 0.05 عند pH 13)' },
        { keyEn: 'Membrane Impedance', keyAr: 'الممانعة الكهربائية للغشاء', valueEn: '10 MΩ – 80 MΩ at 25.0 °C', valueAr: '10 إلى 80 ميجا أوم عند 25.0 °C' },
        { keyEn: 'Isopotential Point', keyAr: 'نقطة تساوي الجهد', valueEn: 'pH 7.00 (0.0 ± 15 mV nominal offset)', valueAr: 'pH 7.00 (فرق جهد صِفري اسمي 0.0 ± 15 mV)' },
        { keyEn: 'Response Time (t95)', keyAr: 'زمن الاستجابة الحراري والأيوني', valueEn: '< 5 s in aqueous buffers (pH 4 -> pH 7)', valueAr: 'أقل من 5 ثوانٍ بين محاليل البفر' },
      ],
    },
    {
      id: 'ph_double_junction_ref',
      nameEn: 'Double-Junction Ag/AgCl Reference Cell & Porous Ceramic/PTFE Diaphragm',
      nameAr: 'نصف الخلية المرجعي ثنائي الوصلة (Double-Junction Ag/AgCl) والغشاء السيراميكي المسامي',
      subtitleEn: 'Silver-ion trapped inner chamber + KCl/KNO₃ salt bridge preventing protein & sulfide clogging',
      subtitleAr: 'غرفة مرجعية داخلية معزولة بجسر ملحي يمنع ترسب كبريتيد الفضة أو انسداد المسام بالبروتينات و Tris',
      roleType: 'core',
      visualKey: 'flow_cell',
      descriptionEn:
        'Provides a rock-steady constant reference potential independent of sample chemistry. Unlike single-junction probes where Ag⁺ complexes leak directly into the test beaker, a double-junction reference encloses the Ag/AgCl cartridge inside an inner chamber saturated with AgCl/3 M KCl, surrounded by a secondary outer electrolyte jacket (typically 3 M KCl or 1 M KNO₃). A micro-porous ceramic pin, sleeve, or PTFE annular diaphragm establishes ionic continuity without contaminating the sample.',
      descriptionAr:
        'يوفر جهداً كهربائياً مرجعياً ثابتاً لا يتغير بتغير تركيب العينة لإغلاق الدائرة الكهربائية للقياس. على عكس الأقطاب أحادية الوصلة، يعزل القطب ثنائي الوصلة سلك الفضة المغلف بكلوريد الفضة داخل حجرة داخلية مفصولة عن العينة بحجرة خارجية (جسر ملحي من KCl أو KNO₃)، مما يمنع وصول أيونات الفضة للعينة وتفاعلها مع محاليل Tris المنظمة أو الكبريتيدات أو البروتينات التي تسد المسام السيراميكية الدقيقة.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Electrolytic Ag/AgCl Wire, Borosilicate 3.3 Body & ZrO₂ / PTFE Diaphragm',
          titleAr: 'سلك Ag/AgCl إلكتروليتي، جسم بوروسيليكات 3.3، وفتحة سيراميك ZrO₂ / PTFE',
          contentEn:
            'Reference Element: 99.99% Pure Silver wire anodized in HCl to form a porous AgCl skin, submerged in KCl saturated with AgCl. Body: Chemical-resistant Borosilicate 3.3 glass (or PEI/PVDF rugged industrial sleeve). Outer Diaphragm: Micro-porous Zirconia/Alumina ceramic frit (pore size 0.5–2 µm) or clog-resistant annular PTFE ring junction enabling controlled electrolyte outflow (5–15 µL/h).',
          contentAr:
            'المرجع الفلزي: سلك فضة نقي 99.99% مطلي بطبقة مسامية من كلوريد الفضة مغمور في 3.0 M KCl المشبع. الهيكل الخارجي: زجاج بوروسيليكات 3.3 خامل حرارياً وكيميائياً. الغشاء المسامي (Diaphragm): قرص سيراميك مسامي من الزركونيا/الألومينا (مسام 0.5–2 ميكرون) أو حلقة تيفلون محيطية تتيح تسرباً أيونياً دقيقاً (5–15 ميكرولتر/ساعة) دون انسداد.',
        },
      ],
      specifications: [
        { keyEn: 'Reference System', keyAr: 'نظام المرجع الكهربائي', valueEn: 'Double-Junction Ag/AgCl (3.0 M KCl bridge)', valueAr: 'Ag/AgCl ثنائي الوصلة مع جسر ملحي 3.0 M KCl' },
        { keyEn: 'Junction Type & Flow', keyAr: 'نوع الوصلة ومعدل التدفق', valueEn: 'Porous ceramic / Annular PTFE (5–15 µL/h)', valueAr: 'سيراميك مسامي / حلقة PTFE بمعدل 5–15 ميكرولتر/ساعة' },
        { keyEn: 'Tris & Sulfide Compatibility', keyAr: 'التوافق مع Tris والكبريتيدات', valueEn: 'Full compatibility (zero AgCl/Ag₂S precipitation)', valueAr: 'متوافق تماماً دون ترسب مع محاليل Tris أو البروتينات' },
        { keyEn: 'Operating Temperature', keyAr: 'المدى الحراري للتشغيل', valueEn: '0 °C to +100 °C (with solid salt-reservoir stability)', valueAr: '0 إلى 100 °C باستقرار تام للجهد المرجعي' },
      ],
    },
    {
      id: 'ph_atc_temp_probe',
      nameEn: 'Pt1000 / NTC 30 kΩ Automatic Temperature Compensation (ATC) Sensor',
      nameAr: 'مسبار تعويض درجة الحرارة التلقائي المدمج أو المنفصل (Pt1000 / NTC ATC Probe)',
      subtitleEn: 'Corrects Nernst slope (0.1984 mV/K·pH) and buffer pH(T) curves instantaneously',
      subtitleAr: 'يصحح تغير ميل معادلة نيرنست ومنحنيات البفر القياسية آلياً مع تغير حرارة المحلول',
      roleType: 'core',
      visualKey: 'column_oven',
      descriptionEn:
        'A precision resistance temperature detector (Pt1000 thin-film RTD or 30 kΩ NTC thermistor) integrated directly inside the combination pH shaft or clipped beside it. Because the Nernst factor (2.3026 RT/F) increases linearly from 54.20 mV/pH at 0 °C to 59.16 mV/pH at 25 °C and 74.04 mV/pH at 100 °C, ATC mathematically normalizes slope response and selects exact temperature-corrected calibration buffer values (e.g., borate pH 10.01 at 25 °C becomes 10.18 at 10 °C).',
      descriptionAr:
        'مقاومة بلاتينية حرارية (Pt1000) مدمجة داخل جسم القطب الثلاثي (3-in-1) أو كمسبار مستقل. بما أن معامل نيرنست (2.3026 RT/F) يتغير خطياً مع الحرارة المطلقة—من 54.20 mV/pH عند 0 °C إلى 59.16 عند 25 °C وإلى 74.04 عند 100 °C—يقوم الحساس بقياس حرارة المحلول بدقة ±0.1 °C لتصحيح ميل المنحنى وتصحيح قيم محاليل المعايرة (حيث تتغير قيمة البفر القلوي pH 10.01 بشدة مع الحرارة).',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Thin-Film Platinum Pt1000 Element & Passivated 316L / Borosilicate Sheath',
          titleAr: 'عنصر البلاتين الرقيق Pt1000 وغلاف فولاذ 316L / بوروسيليكات فائق النقل الحراري',
          contentEn:
            'RTD Element: Ceramic-substrate laser-trimmed thin-film Platinum Pt1000 (Class A, IEC 60751, α = 0.00385 Ω/Ω/°C) exhibiting high base resistance (1000 Ω at 0 °C) that minimizes lead-wire resistance errors. Protective Sheath: Thin-wall AISI 316L stainless steel or Borosilicate thermal well ensuring < 4 s t90 thermal equilibration.',
          contentAr:
            'العنصر الحراري: شريحة بلاتين Pt1000 مطبوعة على ركيزة ألومينا خزفية وفق معيار IEC 60751 Class A؛ تمتاز بمقاومة أساسية عالية (1000 أوم) تلغي خطأ مقاومة الأسلاك الطويلة. الغلاف الواقي: فولاذ 316L رقيق الجدار أو بئر زجاجي يضمن انتقالاً حرارياً فورياً في أقل من 4 ثوانٍ.',
        },
      ],
      specifications: [
        { keyEn: 'Sensor Standard', keyAr: 'نوع ومعيار الحساس', valueEn: 'Pt1000 RTD (IEC 60751 Class A) / NTC 30 kΩ', valueAr: 'مقاومة بلاتينية Pt1000 Class A أو NTC 30 kΩ' },
        { keyEn: 'Temperature Accuracy', keyAr: 'دقة القياس الحراري', valueEn: '± 0.1 °C (Display resolution 0.1 °C)', valueAr: '± 0.1 درجة مئوية (دقة عرض 0.1 °C)' },
        { keyEn: 'Compensated Range', keyAr: 'مجال التعويض التلقائي', valueEn: '-5.0 °C to +105.0 °C (Manual & Auto)', valueAr: 'من -5.0 إلى +105.0 درجة مئوية' },
        { keyEn: 'Thermal Response Time', keyAr: 'زمن الاتزان الحراري (t90)', valueEn: '< 4 seconds in stirred solution', valueAr: 'أقل من 4 ثوانٍ داخل المحلول المحرك' },
      ],
    },
    {
      id: 'ph_high_impedance_electrometer',
      nameEn: 'Ultra-High-Impedance Electrometer Circuit & Coaxial Shielded BNC Input',
      nameAr: 'دائرة الإلكترومتر فائقة الممانعة (> 10¹² أوم) وكابل المحور المعزول (BNC / S8)',
      subtitleEn: 'Driven-guard FET operational amplifier preventing membrane voltage division & 50/60 Hz hum',
      subtitleAr: 'مضخم FET بمقاومة مدخل تفوق 10¹² أوم مع درع محوري يمنع فقد الجهد وضجيج التيار المتردد',
      roleType: 'core',
      visualKey: 'electrometer_data',
      descriptionEn:
        'A glass pH membrane possesses an internal resistance between 10 MΩ and 500 MΩ (rising sharply at cold temperatures). To measure its millivolt output accurately within 0.001 pH (0.06 mV) without loading down the cell by Ohm’s Law voltage division, the meter input amplifier requires an input impedance exceeding 10¹² Ω (1 Teraohm). Coaxial low-noise cabling with PTFE dielectric and driven guard shielding blocks electrostatic stray capacitance and AC mains interference.',
      descriptionAr:
        'تمتلك بصلة الزجاج مقاومة كهربائية هائلة تتراوح بين 10 إلى 500 ميجا أوم (وتزداد أضعافاً في السوائل الباردة). ولكي لا ينقسم الجهد ويهبط بسبب مقاومة القطب وفق قانون أوم، يضم الجهاز دائرة مضخم إلكترومتر بتقنية FET ذات ممانعة دخل تفوق 10¹² أوم (1 تيرا أوم) مع تيار انحياز أقل من 100 فمتوأمبير، موصولة عبر كابل محوري بعازل PTFE ودرع واقٍ نشط يمنع التقاط ترددات شبكة الكهرباء (50/60 هرتز).',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'PTFE Dielectric Standoff Insulators & Gold-Plated BNC Contacts',
          titleAr: 'عوازل PTFE مفرغة للشحنات ونقاط تلامس BNC مطلية بالذهب',
          contentEn:
            'PCB Input Isolation: Teflon (Virgin PTFE) standoffs and air-gapped guard rings surrounding the op-amp input pin achieve surface insulation resistance > 10¹⁴ Ω even at 60% lab humidity. Coaxial Cable & Connector: Low-triboelectric-noise conductive carbon-coated PE/PTFE coaxial dielectric terminated with 24k Gold-plated brass BNC / S8 connectors eliminating contact thermocouple offset and oxide corrosion.',
          contentAr:
            'عزل المدخل: ركائز عازلة من التيفلون النقي PTFE وحلقات حراسة مفرغة حول مدخل المضخم لتحقيق عزل سطحي > 10¹⁴ أوم. نقاط التوصيل: موصلات BNC مطلية بالذهب الخالص عيار 24 لمنع الأكسدة ونشوء جهود تلامس حرارية، مع كابل محوري مغطى بطبقة كربونية تمنع ضوضاء احتكاك الكابل (Triboelectric Noise).',
        },
      ],
      specifications: [
        { keyEn: 'Input Impedance', keyAr: 'ممانعة مدخل القياس', valueEn: '> 10¹² Ω (1 Teraohm typical FET input)', valueAr: 'أكبر من 10¹² أوم (1 تيرا أوم)' },
        { keyEn: 'mV / ORP Range & Res', keyAr: 'مجال ودقة الجهد (mV / ORP)', valueEn: '± 2000.0 mV (Resolution 0.1 mV)', valueAr: '± 2000.0 ميلي فولت بدقة 0.1 mV' },
        { keyEn: 'pH Measurement Resolution', keyAr: 'دقة التفريق المعروضة', valueEn: '0.001 / 0.01 / 0.1 pH selectable', valueAr: '0.001 / 0.01 / 0.1 pH قابلة للاختيار' },
        { keyEn: 'Relative Accuracy', keyAr: 'الدقة النسبية للعرض', valueEn: '± 0.002 pH / ± 0.1 mV', valueAr: '± 0.002 وحدة pH و ± 0.1 ميلي فولت' },
      ],
    },
    {
      id: 'ph_articulated_electrode_arm',
      nameEn: 'Articulated Parallel-Action Electrode Stand & Anti-Tip Weighted Base',
      nameAr: 'الذراع المفصلي المتوازي لحمل الأقطاب والقاعدة الثقيلة المانعة للانقلاب',
      subtitleEn: 'Vertical immersion geometry holding 12 mm probes over beakers cleanly and smoothly',
      subtitleAr: 'حامل مفصلي مضبوط التوازن يضمن غمر الأقطاب عمودياً دون كسر الزجاج أثناء الانتقال بين الأكواب',
      roleType: 'core',
      visualKey: 'autosampler',
      descriptionEn:
        'A spring-counterbalanced articulated parallelogram arm mounted on a heavy anti-tip cast base beside (or integrated onto) the meter chassis. Holds up to 3 probes (pH, reference/ATC, conductivity) strictly vertical so the glass bulb never touches beaker walls or magnetic stir bars, while preserving consistent hydrostatic head depth for uniform reference diaphragm flow.',
      descriptionAr:
        'ذراع ميكانيكي مفصلي متوازي الحركة مزود بنابض اتزان، يتيح رفع وخفض الأقطاب عمودياً بسلاسة بيد واحدة فوق أكواب الفحص والمحاليل المنظمة دون ميلان. يثبت الذراع حتى 3 مسابير معاً ويمنع ارتطام البصلة الزجاجية الهشة بقضيب التحريك المغناطيسي أو جدار الدورق، مع الحفاظ على عمق غمر ثابت لضغط هيدروستاتيكي مستقر للوصلة المرجعية.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Anodized Aluminum Extrusion, POM Pivot Bushings & Chemical-Resistant ABS/PEI Clips',
          titleAr: 'ذراع ألمنيوم مؤكسد، مفاصل POM ذاتية التزييت، ومشابك ABS/PEI مقاومة للأحماض',
          contentEn:
            'Stand Arm: Anodized extruded 6061 aluminum bars resisting acid fumes. Bearings: Polyoxymethylene (POM / Delrin) friction sleeves offering silent, smooth positioning without metal galling. Sensor Head Clip: Glass-filled PBT/ABS elastomer-lined ports securely gripping 12 mm and 6 mm diameter electrodes without stressing glass shafts.',
          contentAr:
            'الذراع: مقاطع ألمنيوم 6061 مؤكسدة مقاومة لأبخرة الأحماض. المفاصل: جُلب بوليمرية من POM (Delrin) تؤمن حركة ناعمة صامتة دون تآكل. المشابك: بوليمر PBT/ABS مبطن بمطاط يثبت أقطاب 12 مم بأمان دون ضغط مفرط قد يكسر الساق الزجاجية.',
        },
      ],
      specifications: [
        { keyEn: 'Electrode Capacity', keyAr: 'سعة تثبيت الأقطاب', valueEn: '3× 12 mm Ø probes + 1× 6 mm ATC sensor slot', valueAr: '3 مسابير بقطر 12 مم + فتحة لحساس الحرارة' },
        { keyEn: 'Vertical Travel Stroke', keyAr: 'مدى الحركة الرأسية', valueEn: '40 mm to 340 mm height adjustment', valueAr: 'ضبط ارتفاع من 40 مم حتى 340 مم' },
        { keyEn: 'Pivot Architecture', keyAr: 'آلية الحركة المفصلية', valueEn: 'Vertical parallelogram linkage (0° tilt)', valueAr: 'متوازي أضلاع يحافظ على العمودية التامة (0° ميلان)' },
      ],
    },
    {
      id: 'ph_glp_calibration_terminal',
      nameEn: 'GLP Multi-Point Calibration Processor & 21 CFR Part 11 Console',
      nameAr: 'معالج المعايرة المتعددة وبروتوكول التدقيق الإلكتروني GLP / 21 CFR Part 11',
      subtitleEn: 'Automated NIST/DIN buffer recognition, slope/offset alarm locks & ISM sensor telemetry',
      subtitleAr: 'تعرّف تلقائي على البفرات القياسية وحساب الميل والإزاحة مع قفل الصلاحية وتصدير LIMS',
      roleType: 'optional_config',
      visualKey: 'workstation',
      descriptionEn:
        'The microprocessor-controlled human-machine interface that automatically recognizes standard buffer families (NIST, DIN 19266, USA Technical 4.01/7.00/10.01) based on millivolt proximity and temperature. Computes linear regression segment slopes and zero-point offset, locking out sample release when slope falls outside 95–102% or calibration expires, and exporting signed audit-trail records.',
      descriptionAr:
        'لوحة التحكم الرقمية المزودة بمعالج دقيق يتعرف تلقائياً على عائلات المحاليل المنظمة القياسية (NIST/DIN/USA) بناءً على إشارة الفولت والحرارة. تحسب الوحدة ميل كل مقطع معايرة وتفحص حالة سلامة القطب، فتطلق تنبيهاً أو توقف الاختبار إذا انخفض الميل عن 95% أو تجاوز الانحراف الصفري ±15 mV، مع حفظ السجل الرقمي الكامل.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Solvent-Proof PBT Housing & Chemically Strengthened Capacitive Glass Overlay',
          titleAr: 'هيكل PBT مقاوم للمذيبات وواجهة زجاجية مقساة قابلة للتشغيل بالقفازات',
          contentEn:
            'Chassis: Polybutylene terephthalate (PBT/PC blend) sealed to IP54 against acid/base splashes. Display Overlay: Chemically strengthened soda-aluminosilicate glass touch panel operable reliably with wet nitrile laboratory gloves.',
          contentAr:
            'الهيكل الخارجي: خليط بوليمر PBT/PC معزول وفق معيار IP54 ضد رذاذ الأحماض والقواعد. الشاشة: زجاج مقسى كيميائياً مقاوم للخدش والمذيبات يمكن تشغيله بسلاسة أثناء ارتداء القفازات المخبرية.',
        },
      ],
      specifications: [
        { keyEn: 'Calibration Points', keyAr: 'نقاط المعايرة المدعومة', valueEn: '1 to 5 points (Auto-recognition: NIST, DIN, US)', valueAr: 'من 1 إلى 5 نقاط بتعرف تلقائي (NIST / DIN / US)' },
        { keyEn: 'GLP Diagnostics', keyAr: 'مؤشرات صحة القطب', valueEn: 'Zero Offset (±15 mV), Slope (95–102%), Drift', valueAr: 'إزاحة الصفر (±15 mV)، الميل (95–102%)، الانجراف' },
        { keyEn: 'Data & Connectivity', keyAr: 'الربط وسلامة البيانات', valueEn: 'USB, Ethernet/LIMS, RS232, 21 CFR Part 11', valueAr: 'منافذ USB / Ethernet / RS232 وسجل 21 CFR Part 11' },
      ],
    },
  ],
  structuralHotspots: [
    { id: 'hs_ph_bulb', x: 0.24, y: 0.78, componentId: 'ph_glass_sensing_membrane', labelEn: 'Lithia Glass Bulb', labelAr: 'البصلة الزجاجية H⁺', roleType: 'core' },
    { id: 'hs_ph_ref', x: 0.24, y: 0.54, componentId: 'ph_double_junction_ref', labelEn: 'Double-Junction Ag/AgCl', labelAr: 'المرجع ثنائي الوصلة', roleType: 'core' },
    { id: 'hs_ph_atc', x: 0.34, y: 0.66, componentId: 'ph_atc_temp_probe', labelEn: 'Pt1000 ATC Sensor', labelAr: 'حساس الحرارة Pt1000', roleType: 'core' },
    { id: 'hs_ph_electrometer', x: 0.56, y: 0.44, componentId: 'ph_high_impedance_electrometer', labelEn: '>10¹² Ω Electrometer', labelAr: 'الإلكترومتر فائق الممانعة', roleType: 'core' },
    { id: 'hs_ph_arm', x: 0.36, y: 0.32, componentId: 'ph_articulated_electrode_arm', labelEn: 'Electrode Holder Arm', labelAr: 'ذراع حمل الأقطاب', roleType: 'core' },
    { id: 'hs_ph_console', x: 0.72, y: 0.62, componentId: 'ph_glp_calibration_terminal', labelEn: 'GLP Digital Terminal', labelAr: 'وحدة المعايرة GLP', roleType: 'optional_config' },
  ],
  troubleshootingMatrix: [
    {
      faultNameEn: 'Sluggish Response & Low Nernstian Slope (< 90% / < 53 mV/pH) After Dry Storage',
      faultNameAr: 'بطء استجابة القطب وهبوط ميل نيرنست (< 90%) بسبب جفاف البصلة الزجاجية',
      rootCauseEn: 'Electrode was stored dry or left standing in deionized/ultrapure water, dehydrating or leaching Li⁺ ions out of the 50 nm silica gel layer.',
      rootCauseAr: 'تخزين القطب جافاً أو تركه مغموراً في الماء المقطر النقي، مما جفف الطبقة الهلامية أو استنزف أيونات الليثيوم منها.',
      analyticalImpactEn: 'Calibration fails slope criterion (< 95%), readings drift continuously for minutes, and measured sample pH deviates by 0.2–0.8 units.',
      analyticalImpactAr: 'فشل المعايرة (الميل أقل من 95%) واستمرار انجراف القراءة لدقائق طويلة مع خطأ تحليلي يصل إلى 0.8 وحدة pH.',
      correctiveActionEn: 'Soak in 3.0 M KCl conditioning solution for 12–24 hours (or briefly 1 min in 0.1 M HCl followed by KCl soak) to regenerate the hydrated gel layer; never wipe dry with tissues.',
      correctiveActionAr: 'نقع القطب في محلول 3.0 M KCl لمدة 12–24 ساعة لتنشيط الطبقة الهلامية (أو معالجة سريعة في 0.1 M HCl لدقيقة ثم الغسل والحفظ في KCl)، مع عدم مسح الزجاج بالمناديل.',
    },
    {
      faultNameEn: 'Erratic Drift & Unstable Reading in Protein, Sulfide, or Tris Buffer Samples',
      faultNameAr: 'تذبذب القراءة وعدم استقرارها بسبب انسداد الوصلة السيراميكية بالبروتينات أو محاليل Tris',
      rootCauseEn: 'Ag⁺ ions from a single-junction electrolyte reacted with Tris amine or protein thiols inside the ceramic frit, forming an insoluble black AgCl/Ag₂S plug.',
      rootCauseAr: 'تفاعل أيونات الفضة المتسربة مع البروتينات أو محلول Tris داخل مسام القرص السيراميكي، مما كوّن راسباً أسود من Ag₂S/AgCl سدّ المسار الكهربائي.',
      analyticalImpactEn: 'Junction resistance spikes into megaohms, creating large variable liquid-junction potential errors (±0.5 pH) and erratic jumps.',
      analyticalImpactAr: 'ارتفاع مقاومة الوصلة المرجعية بشكل حاد وتولّد جهد وصلة سائل عشوائي يسبب أخطاء تتجاوز ±0.5 pH.',
      correctiveActionEn: 'Clean ceramic frit using pepsin/HCl (for proteins) or thiourea/HCl (for Ag₂S blackening), flush outer electrolyte, and switch to a Double-Junction or Sleeve Diaphragm electrode.',
      correctiveActionAr: 'تنظيف الوصلة السيراميكية بمحلول ببسين/HCl للبروتينات أو ثيويوريا/HCl لكبريتيد الفضة، واستخدام قطب ثنائي الوصلة (Double-Junction) مستقبلاً.',
    },
    {
      faultNameEn: 'Alkaline (Sodium) Error Causing Falsely Low pH in Strong NaOH Solutions (pH > 12)',
      faultNameAr: 'الخطأ القلوي (Alkaline Error) وظهور قراءة pH أقل من الحقيقي في المحاليل عالية الصوديوم',
      rootCauseEn: 'High concentration of Na⁺ ions (e.g., 1.0 M NaOH) competes with ultra-scarce H⁺ ions at the hydrated gel interface on standard glass formulations.',
      rootCauseAr: 'في الأوساط القلوية القوية (> pH 12) وبتركيز مرتفع لأيونات الصوديوم، تحل أيونات Na⁺ محل الهيدروجين في مسام الزجاج التقليدي وتولّد جهداً إضافياً.',
      analyticalImpactEn: 'A true pH 13.50 NaOH solution falsely reads pH 12.80, corrupting base neutralization assays and cleaning validation limits.',
      analyticalImpactAr: 'قراءة المحلول القلوي عند 12.80 بدلاً من قيمته الحقيقية 13.50 مما يفسد فحوصات التحقق من التنظيف.',
      correctiveActionEn: 'Select a specialized high-alkali Lithia-Silicate (low-Na-error) pH glass electrode rated to pH 14 and calibrate using fresh pH 12.45 Ca(OH)₂ buffer.',
      correctiveActionAr: 'استخدام قطب بتركيبة زجاج سيليكات الليثيوم المقاوم للخطأ القلوي (Low-Na-Error حتى pH 14) والمعايرة ببفر قلوي طازج عند pH 12.45.',
    },
    {
      faultNameEn: 'Atmospheric CO₂ Acidification & Instability in Low-Ionic Ultrapure Water',
      faultNameAr: 'تأرجح القراءة وانخفاض pH التدريجي عند قياس المياه النقية منخفضة التوصيل الكهربائي',
      rootCauseEn: 'Pure water lacks buffering capacity; ambient CO₂ dissolves continuously forming carbonic acid (pH drops toward 5.6), while glass junction resistance rises.',
      rootCauseAr: 'خلو الماء النقي من أيونات موصلة وأملاح منظمة، فتؤدي إذابة ثاني أكسيد الكربون الجوي فورياً إلى تحمض الماء نحو pH 5.6 مع تشوش جهد الوصلة.',
      analyticalImpactEn: 'pH drifts downward by 0.5–1.5 units within 2 minutes and exhibits severe noise from static hand movements.',
      analyticalImpactAr: 'انخفاض مستمر في قراءة pH بمقدار 0.5–1.5 وحدة خلال دقيقتين مع تأرجح شديد عند تحريك اليد قرب الكأس.',
      correctiveActionEn: 'Add 0.3 mL saturated KCl ionic strength adjuster per 100 mL sample (per USP <791> low-conductivity water procedure) or use a sealed flow cell under Argon/N₂ blanket with low-resistance sleeve junction.',
      correctiveActionAr: 'إضافة 0.3 مل من محلول KCl المشبع لكل 100 مل ماء وفق بروتوكول USP <791> للمياه النقية، أو القياس في خلية تدفق مغلقة تحت غطاء نيتروجين.',
    },
    {
      faultNameEn: 'Calibration Offset Shift (> ±30 mV) Caused by Expired Alkaline Buffer & Uncompensated Temperature',
      faultNameAr: 'انحراف نقطة الصفر (> ±30 mV) بسبب فساد بفر المعايرة القلوي (pH 10) أو خلل مسبار الحرارة',
      rootCauseEn: 'Reusing an open pH 10.01 carbonate/borate buffer bottle that absorbed CO₂ (dropping its true pH to 9.6), or ATC probe unplugged causing wrong Nernst slope.',
      rootCauseAr: 'إعادة استخدام محلول بفر pH 10.01 مفتوح امتص غاز CO₂ الجوي وتغيرت قيمته الفعلية، أو فصل حساس الحرارة Pt1000 أثناء قياس عينة دافئة أو باردة.',
      analyticalImpactEn: 'Every sample measured using the corrupted curve carries a systematic ±0.3 to ±0.6 pH bias, failing compendial specification.',
      analyticalImpactAr: 'إزاحة منهجية خاطئة لجميع نتائج العينات بمقدار ±0.3 إلى ±0.6 وحدة pH مما يؤدي لرفض تشغيلة صحيحة أو قبول تشغيلة تالفة.',
      correctiveActionEn: 'Use single-use nitrogen-flushed pH 10.01 pouches, discard open buffers after calibration, and inspect ATC Pt1000 reading against a certified NIST reference thermometer.',
      correctiveActionAr: 'استخدام ظروف معايرة أحادية الاستخدام لـ pH 10.01 وعدم إرجاع البفر للعبوة أبداً، وفحص قراءة Pt1000 بميزان حرارة مرجعي معتمد.',
    },
  ],
};

/**
 * ============================================================================
 * 2. PHARMACEUTICAL WATER CONDUCTIVITY, RESISTIVITY & TDS METER
 * ============================================================================
 * Standard Pharmacopeial & International References:
 * - USP <645> Water Conductivity (Stages 1, 2, and 3 for PW and WFI)
 * - Ph. Eur. 2.2.38 Conductivity
 * - ISO 7888 Water Quality — Determination of Electrical Conductivity
 * - ASTM D1125 Electrical Conductivity and Resistivity of Water
 */
export const GENERIC_CONDUCTIVITY_METER_DATA: Instrument = {
  id: 'generic_conductivity_meter',
  nameEn: 'Pharmaceutical Water Conductivity, Resistivity & TDS Benchtop Meter',
  nameAr: 'جهاز قياس التوصيلية الكهربائية والمقاومة النوعية والأملاح الكلية (USP <645> Conductivity & Resistivity Meter)',
  techniqueEn: 'AC Phase-Sensitive Conductometry (2-Pole Titanium Flow & 4-Pole Platinum Cell)',
  techniqueAr: 'القياس التوصيلي المتناوب الحساس للطور لتحديد نقاوة المياه الصيدلانية (USP <645>) والأملاح',
  taglineEn: '0.001 µS/cm – 1000 mS/cm • 18.2 MΩ·cm Resistivity • Integrated USP <645> Stages 1–3 • Pt1000 ±0.1 °C',
  taglineAr: 'مجال 0.001 µS/cm – 1000 mS/cm • مقاومة 18.2 MΩ·cm • بروتوكول USP <645> مدمج • دقة حرارة ±0.1 °C',
  descriptionEn:
    'A dual-technology precision conductometer engineered to cover both ultra-low pharmaceutical water purity (Purified Water, Water for Injection WFI, Type I 18.18 MΩ·cm = 0.055 µS/cm at 25 °C) and concentrated ionic solutions (buffers, brines, TDS, salinity up to 1,000 mS/cm). By applying a variable-frequency, low-voltage alternating sinusoidal signal across precision concentric Titanium/316L (2-pole, K = 0.01–0.1 cm⁻¹) or 4-pole Platinized Platinum/Graphite cells (K = 1.0 cm⁻¹) coupled to an embedded Class AA Pt1000 thermometer, it completely eliminates Faradaic polarization errors. Features native USP <645> / Ph. Eur. 2.2.38 uncompensated temperature-table pass/fail validation alongside non-linear pure-water and linear salt temperature compensation modes.',
  descriptionAr:
    'جهاز قياس توصيلية كهربائية ومقاومة نوعية عالي الدقة مصمم خصيصاً لتلبية المتطلبات الدستورية الصارمة لمياه الحقن والمياه النقية الصيدلانية (USP <645> و EP 2.2.38 حتى 0.055 µS/cm أو 18.18 MΩ·cm عند 25 °C) وصولاً إلى المحاليل الأيونية المركزة والأملاح الكلية الذائبة (TDS حتى 1000 mS/cm). يطبق الجهاز تياراً متناوباً جيبياً منخفض الفولتية ومتغير التردد تلقائياً عبر خلية ثنائية الأقطاب من التيتانيوم (ثابت خلية منخفض K = 0.01–0.1 cm⁻¹) أو خلية رباعية الأقطاب من البلاتين/الغرافيت (K = 1.0 cm⁻¹) لإلغاء أخطاء الاستقطاب والسعة المزدوجة، مع حساس حرارة Pt1000 فائق الدقة (±0.1 °C) وبروتوكول تقييم تلقائي لمراحل USP <645> الثلاث.',
  workflowStepsEn: [
    'Cell Selection & Visual Inspection: Select a sealed Titanium 2-pole flow cell (K = 0.01 or 0.1 cm⁻¹) for WFI/PW water (< 20 µS/cm), or a 4-pole Graphite/Platinum cell (K = 1.0 cm⁻¹) for buffers and higher conductivities.',
    'Cell Constant (K) Verification with NIST KCl Standard: Verify/calibrate the cell constant against traceable aqueous KCl standards (84 µS/cm, 1413 µS/cm, or 12.88 mS/cm) and perform electronic shunt-resistor validation per USP <645> (< ±2% tolerance).',
    'Temperature Compensation Mode Selection: Disable temperature compensation (Uncompensated / Raw mode) strictly for USP <645> Stage 1 WFI/PW testing; enable Pure-Water (non-linear) or Linear α (2.0%/°C) compensation for standard QC comparison.',
    'Closed-Loop Flow Flushing (Preventing CO₂ Ingress): Connect PW/WFI directly into the sealed stainless/glass flow-through chamber (or flush continuously) so ambient 420 ppm CO₂ cannot dissolve and form carbonic acid.',
    'Stage 1 Temperature-Correlated Evaluation: Record simultaneous raw conductivity (µS/cm) and exact Pt1000 temperature (°C); compare against the USP <645> Stage 1 table (e.g., ≤ 1.3 µS/cm at 25 °C).',
    'Stage 2 / Stage 3 Contingency (If Stage 1 Exceeds Limit): Equilibrate a 100 mL sample at 25.0 ± 1.0 °C with gentle agitation until CO₂ equilibrium (< 2.1 µS/cm); if failed, add saturated KCl (0.3 mL/100 mL), measure pH, and verify against Stage 3 pH-conductivity table.',
  ],
  workflowStepsAr: [
    'اختيار الخلية المناسبة لمجال القياس: استخدام خلية تيتانيوم ثنائية الأقطاب مغلقة (ثابت K = 0.01 أو 0.1 cm⁻¹) للمياه الصيدلانية النقية، أو خلية رباعية الأقطاب بلاتينية/غرافيت (K = 1.0 cm⁻¹) للمحاليل عالية الأملاح.',
    'التحقق من ثابت الخلية (K_cell) ومعايرة المقاومة المرجعية: معايرة ثابت الخلية بمحاليل KCl المرجعية (84 أو 1413 µS/cm) والتحقق الدوري من الإلكترونيات بمقاومة مرجعية بدقة ±0.1% وفق متطلب USP <645>.',
    'ضبط وضع التعويض الحراري الدستوري: إيقاف التعويض الحراري (Uncompensated Raw Mode) إلزامياً عند تنفيذ المرحلة الأولى من USP <645>؛ وتفعيل التعويض غير الخطي للماء النقي أو الخطي للأملاح في الفحوصات الاعتيادية.',
    'التمرير في خلية التدفق المغلقة لمنع امتصاص CO₂: سحب أو تمرير عينة المياه النقية داخل غرفة القياس المحكمة لمنع ذوبان ثاني أكسيد الكربون الجوي وتكوّن حمض الكربونيك الذي يرفع التوصيلية كاذباً.',
    'تقييم المرحلة الأولى (Stage 1 per USP <645>): رصد القراءة غير المعوضة ودرجة حرارة Pt1000 اللحظية ومطابقتهما بجدول الدستور (مثلاً ≤ 1.3 µS/cm عند 25 °C أو ≤ 1.1 µS/cm عند 20 °C).',
    'تطبيق المرحلتين الثانية والثالثة عند الحاجة: عند تجاوز المرحلة 1، تُثبّت حرارة 100 مل عند 25.0 °C مع تحريك حتى توازن CO₂ (الحد ≤ 2.1 µS/cm)، وإذا لزم يُضاف KCl مشبع ويُقاس pH للتحقق من جدول المرحلة 3.',
  ],
  components: [
    {
      id: 'cond_2pole_titanium_cell',
      nameEn: 'Low-Constant Concentric 2-Pole Titanium / 316L Ultrapure Water Cell (K = 0.01–0.1 cm⁻¹)',
      nameAr: 'خلية التيتانيوم ثنائية الأقطاب متحدة المركز للمياه النقية (K = 0.01 / 0.1 cm⁻¹)',
      subtitleEn: 'Non-platinized concentric cylinder electrodes maximizing geometric sensitivity in < 1.3 µS/cm WFI',
      subtitleAr: 'أسطوانتان متداخلتان من التيتانيوم غير المسوّد بالبلاتين تمنعان امتزاز الأيونات في المياه فائقة النقاوة',
      roleType: 'core',
      visualKey: 'flow_cell',
      descriptionEn:
        'A precision low-cell-constant sensor specifically engineered for Purified Water (PW), Water for Injection (WFI), and Type I ultrapure water (0.055–20 µS/cm). Concentric inner rod and outer sleeve cylinders create a large surface area separated by a tight, exact gap (K = 0.1 or 0.01 cm⁻¹), amplifying tiny ionic currents cleanly above noise floor without using porous platinum black that would trap trace salts and cause memory drift.',
      descriptionAr:
        'خلية قياس هندسية ذات ثابت خلية منخفض (K = 0.01 أو 0.1 cm⁻¹) مخصصة للمياه النقية ومياه الحقن الصيدلانية (< 20 µS/cm). تتألف من قضيب مركزي محاط بغلاف أسطواني بمسافة فجوة ضيقة ومضبوطة لرفع شدة التيار المقاس في الأوساط ضعيفة التوصيل، ومصنوعة بأسطح ملساء غير مسوّدة بالبلاتين لتجنب احتباس الأيونات وظاهرة الذاكرة.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Grade 2 Titanium / Electropolished 316L Stainless Steel & Virgin PEEK Spacers',
          titleAr: 'تيتانيوم نقي (Grade 2) / فولاذ 316L مصقول كهربائياً وحلقات عزل من PEEK البكر',
          contentEn:
            'Electrodes: ASTM Grade 2 Titanium (or electropolished AISI 316L stainless steel) forming a chemically inert, zero-leaching TiO₂/Cr₂O₃ passive layer incapable of shedding ions into 18.2 MΩ·cm water. Insulating Spacer: Pure unfilled Polyetheretherketone (PEEK) exhibiting near-zero moisture absorption (< 0.1%) and dimensional stability across sanitization hot-WFI loops up to 95 °C.',
          contentAr:
            'الأقطاب: تيتانيوم نقي من الدرجة الثانية (أو فولاذ 316L مصقول كهربائياً) يُكوّن طبقة أكسيد خامدة تمنع تحرير أي شوائب أيونية داخل ماء بدرجة نقاوة 18.2 MΩ·cm. فواصل العزل: بوليمر PEEK النقي غير ممتص للرطوبة، يحافظ على ثبات المسافة الهندسية بدقة الميكرون حتى أثناء التعقيم البخاري.',
        },
      ],
      specifications: [
        { keyEn: 'Nominal Cell Constant (K)', keyAr: 'ثابت الخلية الهندسي (K)', valueEn: 'K = 0.01 cm⁻¹ or 0.10 cm⁻¹ (±1.0% NIST)', valueAr: '0.01 cm⁻¹ أو 0.10 cm⁻¹ معاير وفق NIST' },
        { keyEn: 'Optimal Measurement Range', keyAr: 'نطاق القياس المثالي', valueEn: '0.001 µS/cm to 200 µS/cm (0.055–18.2 MΩ·cm)', valueAr: '0.001 إلى 200 µS/cm (مقاومة حتى 18.2 MΩ·cm)' },
        { keyEn: 'Surface Finish', keyAr: 'تشطيب السطح المعدني', valueEn: 'Mirror smooth Ra < 0.4 µm (Non-platinized)', valueAr: 'صقل مرآتي أملس (غير مسوّد لمنع التلوث)' },
      ],
    },
    {
      id: 'cond_4pole_graphite_cell',
      nameEn: 'Wide-Range 4-Pole Platinized Platinum / Glassy Carbon Conductivity Cell (K = 1.0 cm⁻¹)',
      nameAr: 'خلية الأقطاب الأربعة واسعة المدى من البلاتين المسوّد أو الكربون الزجاجي (K = 1.0 cm⁻¹)',
      subtitleEn: 'Current-drive outer poles decoupled from high-impedance voltage-sense inner rings',
      subtitleAr: 'فصل أقطاب حقن التيار عن أقطاب قياس الجهد يلغي أخطاء الاستقطاب ويكشف حتى 1000 mS/cm',
      roleType: 'core',
      visualKey: 'detector',
      descriptionEn:
        'A 4-electrode (4-pole) conductometric probe ideal for pharmaceutical buffers, saline parenterals, TDS, and concentrated acids/bases (10 µS/cm up to 1,000 mS/cm). Two outer excitation poles drive an alternating current through the solution while two inner potentiometric sensing rings measure the true ohmic potential drop inside the solution at near-zero current, completely canceling interfacial polarization and cable impedance errors.',
      descriptionAr:
        'مسبار توصيلية رباعي الأقطاب مخصص للمحاليل المنظمة الدوائية، المحاليل الملحية، قياس TDS، والمحاليل عالية التركيز (10 µS/cm إلى 1,000 mS/cm). يقوم القطبان الخارجيان بتمرير التيار المتناوب بينما يقيس القطبان الداخليان فرق الجهد الفعلي عبر المحلول بدون مرور تيار في دائرة الجهد، مما يلغي تماماً أخطاء استقطاب السطح وترسب الأملاح ومقاومة الأسلاك.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Glassy Carbon / Platinum-Black Electrodes & Epoxy/PEEK Protective Shroud',
          titleAr: 'أقطاب بلاتين مسوّد / كربون زجاجي وغلاف حماية من الإيبوكسي و PEEK',
          contentEn:
            'Sensing Rings: Either electrochemically platinized Platinum (Pt/Pt-black increasing active surface area 1000-fold) or ultra-hard isotropic Glassy Carbon rings (completely immune to abrasion, zero catalytic H₂O₂ breakdown, and no need for fragile re-platinization). Shroud Body: Chemical-resistant Epoxy / PEEK tubular guard enforcing fixed electrical field lines.',
          contentAr:
            'حلقات القياس: حلقات بلاتين مطلي بالبلاتين الأسود المسامي لمضاعفة المساحة النشطة أو حلقات كربون زجاجي صلب لا تتأثر بالخدش ولا تحتاج لإعادة طلاء ولا تحفّز تفكك البيروكسيدات. الغلاف الواقي: أنبوب من الإيبوكسي المقوى أو PEEK يحدد مسار خطوط المجال الكهربائي بدقة.',
        },
      ],
      specifications: [
        { keyEn: 'Cell Constant & Linearity', keyAr: 'ثابت الخلية والخطية', valueEn: 'K = 0.475 to 1.00 cm⁻¹ (±0.5% linearity up to 1 S/cm)', valueAr: '0.475 – 1.00 cm⁻¹ خطية تامة حتى 1,000 mS/cm' },
        { keyEn: 'Polarization Rejection', keyAr: 'رفض خطأ الاستقطاب', valueEn: '4-wire Kelvin architecture eliminates electrode impedance', valueAr: 'معمارية كلفن رباعية الأقطاب تلغي مقاومة السطح' },
        { keyEn: 'Chemical Durability', keyAr: 'المتانة الكيميائية', valueEn: 'Immune to strong acids, bases, and organic co-solvents', valueAr: 'مقاوم للأحماض والقواعد القوية والمذيبات المختلطة' },
      ],
    },
    {
      id: 'cond_pt1000_thermal_sensor',
      nameEn: 'Class AA Embedded Pt1000 RTD Temperature Transducer (±0.1 °C)',
      nameAr: 'حساس الحرارة البلاتيني المدمج فائق الدقة Pt1000 Class AA (±0.1 °C)',
      subtitleEn: 'Essential thermal precision because aqueous conductivity shifts 2%–5.2% per °C',
      subtitleAr: 'دقة حرارية بالغة الأهمية لتغير التوصيلية بمقدار 2% إلى 5.2% لكل درجة مئوية واحدة',
      roleType: 'core',
      visualKey: 'column_oven',
      descriptionEn:
        'Directly mounted inside the conductivity slot adjacent to the electrodes to measure the true temperature of the water volume under test. Because ionic mobility and water auto-ionization (Kw) depend strongly on temperature (pure water conductivity shifts ~5.2% per °C, while KCl shifts ~2.0% per °C), USP <645> strictly mandates temperature accuracy of ±0.1 °C (resolution 0.1 °C) when evaluating WFI Stage 1 thresholds.',
      descriptionAr:
        'مسبار حرارة بلاتيني دقيق (Class AA) مزروع مباشرة داخل تجويف الخلية لقياس درجة الحرارة الحقيقية للماء بين الأقطاب دون فجوة زمنية. نظراً لأن حركة الأيونات وثابت التأين الذاتي للماء (Kw) يتأثران بقوة بالحرارة (تتغير توصيلية الماء النقي بنحو 5.2% لكل 1 °C، والأملاح بنحو 2.0% لكل 1 °C)، يشترط دستور USP <645> دقة حرارية لا تقل عن ±0.1 °C.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Ceramic-Encapsulated Platinum RTD inside Thin-Wall Titanium/316L Tip',
          titleAr: 'بلاتين Pt1000 مغلف بالسيراميك داخل مسبار تيتانيوم/فولاذ 316L رقيق الجدار',
          contentEn:
            'Sensing Core: High-purity Platinum film trimmed to 1000.00 Ω at 0 °C (IEC 60751 Class AA, ±0.1 °C). Thermal Housing: Thin-wall Titanium sheath filled with thermally conductive aluminum nitride (AlN) potting compound for millisecond thermal tracking without lag.',
          contentAr:
            'القلب الحساس: شريحة بلاتين عالية النقاوة مضبوطة عند 1000.00 أوم عند الصفر المئوي (معيار Class AA). الغلاف: أنبوب تيتانيوم رقيق معبأ بمادة سيراميكية موصلة للحرارة (نيتريد الألمنيوم) لنقل تغيرات الحرارة فورياً دون تأخير.',
        },
      ],
      specifications: [
        { keyEn: 'USP <645> Requirement', keyAr: 'متطلب USP <645> الحراري', valueEn: 'Class AA (±0.1 °C across 0–100 °C)', valueAr: 'فئة Class AA (±0.1 °C على مدى 0–100 °C)' },
        { keyEn: 'Pure Water Sensitivity', keyAr: 'حساسية الماء النقي للحرارة', valueEn: '~5.2% conductivity shift per 1 °C at 25 °C', valueAr: 'تغير ~5.2% في التوصيلية لكل درجة مئوية' },
        { keyEn: 'Salt Linear Coefficient α', keyAr: 'معامل الحرارة الخطي للأملاح', valueEn: 'Adjustable 0.00% to 10.00% / °C (2.0%/°C default)', valueAr: 'قابل للضبط من 0 إلى 10%/°C (الافتراضي 2.0%)' },
      ],
    },
    {
      id: 'cond_ac_oscillator_dsp',
      nameEn: 'Adaptive Multi-Frequency AC Sinusoidal Oscillator & Lock-In Phase DSP',
      nameAr: 'مولد الموجة الجيبية المتناوبة متغير التردد ومعالج كشف الطور الرقمي (Lock-In DSP)',
      subtitleEn: 'Auto-ranges excitation from 50 Hz to 50 kHz isolating pure ionic conductance G',
      subtitleAr: 'يغير التردد آلياً بين 50 Hz و 50 kHz لفصل الموصلية الأيونية الحقيقية عن السعة الكهربائية',
      roleType: 'core',
      visualKey: 'electrometer_data',
      descriptionEn:
        'Generates a precision low-amplitude (< 50 mV rms) symmetrical AC waveform that switches polarity thousands of times per second so no net electrolysis or gas evolution occurs on the electrodes. A quadrature lock-in digital signal processor measures only the in-phase (0° resistive) current component, rejecting out-of-phase (90° capacitive) double-layer and shielded-cable reactive currents.',
      descriptionAr:
        'وحدة إلكترونية تولد إشارة متناوبة جيبية متناظرة منخفضة السعة (< 50 mV rms) تعكس القطبية آلاف المرات بالثانية لمنع حدوث تحليل كهربائي أو تصاعد فقاعات غازية على الأقطاب. يلتقط معالج الطور الرقمي (Lock-In) المركبة المتوافقة بالطور (المقاومة الأومية الصرفة G) ويرفض تماماً التيارات السعوية المشوشة للكابل والطبقات المزدوجة.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Ultra-Low-TCR Vishay Foil Calibration Resistors & Shielded Analog Front-End',
          titleAr: 'مقاومات معايرة دقيقة منخفضة الانجراف الحراري ودارات حراسة نحاسية مطلية',
          contentEn:
            'Reference Bridge: Precision metal-foil internal resistors (0.01% tolerance, TCR < 2 ppm/°C) used for USP <645> electronic meter accuracy validation (< ±0.1 µS/cm) independent of the sensor cell. Shielding: Nickel-silver RF shield can isolating the analog measurement bridge from laboratory EMI.',
          contentAr:
            'قنطرة المرجع: مقاومات رقائقية معدنية بدقة 0.01% ومعامل انجراف حراري < 2 ppm/°C للتحقق الذاتي من دقة الإلكترونيات وفق USP <645>. الدرع الكهرومغناطيسي: غلاف معدني من النيكل-فضة يعزل دائرة القياس عن الضجيج الكهربائي.',
        },
      ],
      specifications: [
        { keyEn: 'Excitation Frequencies', keyAr: 'ترددات التشغيل الآلية', valueEn: 'Auto-switching 50 Hz (low µS/cm) to 50 kHz (high mS/cm)', valueAr: 'تبديل آلي من 50 هرتز (ماء نقي) إلى 50 كيلوهرتز (تركيز عالٍ)' },
        { keyEn: 'Meter Electronic Accuracy', keyAr: 'دقة الإلكترونيات وفق USP <645>', valueEn: '± 0.1 µS/cm or ± 0.5% of reading (whichever greater)', valueAr: '± 0.1 µS/cm أو ± 0.5% (معيار USP <645>)' },
        { keyEn: 'TDS & Salinity Factor', keyAr: 'معامل التحويل للأملاح TDS', valueEn: '0.40 to 1.00 factor (default 0.65 / NaCl curve)', valueAr: 'معامل قابل للضبط 0.40–1.00 ومنحنى NaCl' },
      ],
    },
    {
      id: 'cond_sealed_wfi_flow_chamber',
      nameEn: 'Sealed Zero-CO₂ Flow-Through WFI Sampling Chamber & Isolation Valves',
      nameAr: 'حجرة تدفق مغلقة لفحص المياه الصيدلانية (USP <645>) بمعزل عن غاز CO₂ الجوي',
      subtitleEn: 'Isolates Purified Water & WFI from atmospheric carbon dioxide dissolution during Stage 1 testing',
      subtitleAr: 'تعزل عينة ماء الحقن عن هواء المختبر لمنع ذوبان CO₂ وتحوّله لحمض الكربونيك الرافع للتوصيلية',
      roleType: 'core',
      visualKey: 'degasser',
      descriptionEn:
        'Ultrapure water (0.055 µS/cm) exposed to normal laboratory air rapidly absorbs ~420 ppm CO₂, forming H⁺ and HCO₃⁻ ions that push conductivity past 1.0 µS/cm within seconds. This sealed stainless/borosilicate sampling chamber threads directly onto the 2-pole conductivity cell, enabling closed grab-sample flushing or inline sampling directly from the WFI point-of-use port without atmospheric air contact.',
      descriptionAr:
        'يؤدي تعرض الماء النقي (0.055 µS/cm) لهواء المختبر إلى ذوبان سريع لثاني أكسيد الكربون الجوي وتشكيل أيونات H⁺ و HCO₃⁻ التي تقفز بالتوصيلية خلال ثوانٍ لتتجاوز الحد الدستوري 1.3 µS/cm. تلتف هذه الحجرة المحكمة مباشرة حول خلية التوصيلية لتتيح تمرير العينة من نقطة السحب في مصنع الدواء ضمن دائرة مغلقة خالية من الهواء.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Electropolished AISI 316L / Borosilicate 3.3 Body & EPDM Sanitary Gaskets',
          titleAr: 'غرفة فولاذ 316L مصقول / بوروسيليكات وحلقات إغلاق طبية من EPDM',
          contentEn:
            'Chamber Body: Electropolished AISI 316L stainless steel (surface roughness Ra < 0.4 µm) or Class A Borosilicate 3.3 flow sleeve preventing biofilm adhesion and zero plasticizer leaching. O-rings & Valves: USP Class VI peroxide-cured EPDM or PTFE gaskets ensuring complete hermetic isolation during flow-stop Stage 1 readout.',
          contentAr:
            'جسم الحجرة: فولاذ 316L مصقول كهربائياً (خشونة أقل من 0.4 ميكرون) أو بوروسيليكات 3.3 يمنع التصاق الأغشية الحيوية أو تحرير أي لدائن. الحشوات والصمامات: مطاط EPDM طبي معتمد USP Class VI أو PTFE لضمان العزل التام عن الهواء.',
        },
      ],
      specifications: [
        { keyEn: 'Chamber Volume', keyAr: 'الحجم الداخلي الميت', valueEn: '< 15 mL rapid-flush low dead volume', valueAr: 'حجم ميت أقل من 15 مل لسرعة التبديل والغسيل' },
        { keyEn: 'Max Line Pressure', keyAr: 'الضغط التشغيلي الأقصى', valueEn: 'Up to 6.0 bar (for inline WFI loop hookup)', valueAr: 'يتحمل حتى 6.0 بار للتوصيل المباشر بخطوط المياه' },
        { keyEn: 'Sanitization', keyAr: 'مقاومة التعقيم', valueEn: 'CIP/SIP compatible up to 121 °C', valueAr: 'قابل للتعقيم الحراري والكيماوي حتى 121 °C' },
      ],
    },
    {
      id: 'cond_usp645_compliance_console',
      nameEn: 'USP <645> Stage 1–3 Validator & Multi-Parameter Metrology Console',
      nameAr: 'وحدة التقييم الدستوري المدمجة لمراحل USP <645> ومعايرة ثوابت الخلايا',
      subtitleEn: 'Automated Uncompensated Pass/Fail validation, NIST KCl cell factor logs & TDS/Salinity tables',
      subtitleAr: 'برمجة مدمجة لجدول USP <645> غير المعوض وحفظ شهادات معايرة KCl وتقارير 21 CFR Part 11',
      roleType: 'optional_config',
      visualKey: 'workstation',
      descriptionEn:
        'Provides dedicated pharmaceutical compliance firmware with built-in USP <645> and Ph. Eur. 2.2.38 Pass/Fail step-by-step guidance. Automatically switches off temperature compensation during Stage 1, interpolates the exact maximum allowed conductivity limit at measured water temperature, tracks Stage 2/Stage 3 equilibration and pH limits, and stores traceable NIST KCl cell constant verification certificates.',
      descriptionAr:
        'وحدة معالجة وبرمجيات امتثال دوائي مزودة ببروتوكول USP <645> و EP 2.2.38 المدمج؛ حيث تعطل التعويض الحراري آلياً عند بدء المرحلة الأولى، وتقارن القراءة الخام بالجدول الدستوري عند درجة الحرارة المقاسة لتعطي نتيجة فورية (مطابق / ينتقل للمرحلة 2)، مع توثيق معايرة ثابت الخلية K عبر محاليل KCl المعتمدة.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Sealed PBT Housing, Gold-Plated Mini-DIN/ISM Socket & 1000-Record Audit Memory',
          titleAr: 'غلاف PBT معزول ومقبس Mini-DIN مطلي بالذهب وذاكرة تدقيق 21 CFR Part 11',
          contentEn:
            'Housing: Chemical-resistant PBT/PC IP54 enclosure shielding digital ADC electronics from wet-bench drips. Connector: Gold-plated 8-pin Mini-DIN / ISM socket carrying both 4-pole AC conductivity leads and shielded Pt1000 Kelvin sense wires inside one lockable plug.',
          contentAr:
            'الهيكل: بوليمر PBT مقاوم للرذاذ وفق IP54. المقبس الرقمي: موصل ذهبي متعدد الأقطاب يحمل أسلاك الخلية الرباعية ومسبار الحرارة المحمي ضمن قابس واحد محكم القفل.',
        },
      ],
      specifications: [
        { keyEn: 'Display Parameters', keyAr: 'القيم المقاسة المعروضة', valueEn: 'µS/cm, mS/cm, MΩ·cm, TDS (mg/L), Salinity (PSU), °C', valueAr: 'التوصيلية، المقاومة MΩ·cm، الأملاح TDS، الملوحة، الحرارة' },
        { keyEn: 'Conductivity Resolution', keyAr: 'دقة التفريق المعروضة', valueEn: '0.001 µS/cm (ultra-pure range) auto-ranging', valueAr: '0.001 µS/cm (تدرج آلي حسب المجال)' },
        { keyEn: 'Compendial Firmware', keyAr: 'الامتثال الدستوري المبرمج', valueEn: 'Native USP <645> Stage 1–3 & Ph. Eur. 2.2.38', valueAr: 'تقييم مدمج لمراحل USP <645> الثلاث و EP 2.2.38' },
      ],
    },
  ],
  structuralHotspots: [
    { id: 'hs_cond_2pole', x: 0.24, y: 0.56, componentId: 'cond_2pole_titanium_cell', labelEn: '2-Pole Ti Cell (K=0.1)', labelAr: 'خلية التيتانيوم (WFI)', roleType: 'core' },
    { id: 'hs_cond_4pole', x: 0.42, y: 0.56, componentId: 'cond_4pole_graphite_cell', labelEn: '4-Pole Cell (K=1.0)', labelAr: 'الخلية رباعية الأقطاب', roleType: 'core' },
    { id: 'hs_cond_pt1000', x: 0.24, y: 0.78, componentId: 'cond_pt1000_thermal_sensor', labelEn: 'Pt1000 Class AA', labelAr: 'حساس الحرارة Pt1000', roleType: 'core' },
    { id: 'hs_cond_chamber', x: 0.32, y: 0.36, componentId: 'cond_sealed_wfi_flow_chamber', labelEn: 'Zero-CO₂ Flow Cell', labelAr: 'حجرة التدفق المعزولة', roleType: 'core' },
    { id: 'hs_cond_dsp', x: 0.62, y: 0.44, componentId: 'cond_ac_oscillator_dsp', labelEn: 'AC Lock-In DSP', labelAr: 'مولد AC ومعالج الطور', roleType: 'core' },
    { id: 'hs_cond_console', x: 0.74, y: 0.68, componentId: 'cond_usp645_compliance_console', labelEn: 'USP <645> Console', labelAr: 'وحدة التقييم USP <645>', roleType: 'optional_config' },
  ],
  troubleshootingMatrix: [
    {
      faultNameEn: 'False Failure of USP <645> Stage 1 WFI Limit Due to Open-Beaker CO₂ Absorption',
      faultNameAr: 'فشل كاذب في اختبار المرحلة الأولى لمياه الحقن (USP <645>) بسبب ذوبان CO₂ الجوي',
      rootCauseEn: 'Analyst poured hot/ambient WFI into an open beaker and measured conductivity on the bench, letting atmospheric CO₂ acidify the sample into H⁺ and HCO₃⁻.',
      rootCauseAr: 'صب عينة ماء الحقن في كأس زجاجي مفتوح وقياسها في الهواء، مما سمح بامتصاص ثاني أكسيد الكربون وتشكيل أيونات حمض الكربونيك.',
      analyticalImpactEn: 'True 0.06 µS/cm WFI shoots up to 1.4–2.5 µS/cm within 30 seconds, triggering an unnecessary Out-of-Specification (OOS) water loop investigation.',
      analyticalImpactAr: 'قفز قراءة الماء الفعلي من 0.06 إلى 1.4–2.5 µS/cm خلال 30 ثانية وفتح تحقيق OOS زائف لإيقاف خط الإنتاج.',
      correctiveActionEn: 'Measure Stage 1 strictly inside a sealed flow-through cell without air exposure, or execute USP <645> Stage 2 (sealed 25.0 °C equilibration < 2.1 µS/cm) and Stage 3.',
      correctiveActionAr: 'تنفيذ فحص المرحلة 1 داخل حجرة تدفق مغلقة خالية من الهواء، أو الانتقال فوراً للمرحلة 2 (التوازن عند 25.0 °C تحت ≤ 2.1 µS/cm) ثم المرحلة 3.',
    },
    {
      faultNameEn: 'Accidental Temperature Compensation Active During USP <645> Stage 1 Testing',
      faultNameAr: 'تفعيل التعويض الحراري الخطي (2.0%/°C) بالخطأ أثناء فحص المياه الصيدلانية USP <645>',
      rootCauseEn: 'Operator left Linear ATC (2.0%/°C referenced to 25 °C) enabled while testing hot WFI (75 °C) or cold Purified Water (15 °C) against the USP <645> Stage 1 table.',
      rootCauseAr: 'ترك وضع التعويض الحراري (ATC 2%/°C) مفعلاً أثناء قياس مياه ساخنة (75 °C) أو مبردة (15 °C) ومقارنتها بجدول الدستور.',
      analyticalImpactEn: 'USP <645> Stage 1 values are raw uncompensated limits; applying ATC misrepresents actual conductivity by 20%–65%, invalidating GMP compliance.',
      analyticalImpactAr: 'جدول المرحلة الأولى في USP <645> مبني على القيم الخام غير المعوضة؛ وتفعيل التعويض يشوّه النتيجة بنسبة تصل إلى 65% ويخالف التفتيش الدوائي.',
      correctiveActionEn: 'Set Temperature Compensation strictly to OFF (Raw / Non-compensated) in the USP <645> profile and verify raw reading against the temperature-indexed compendial table.',
      correctiveActionAr: 'إيقاف التعويض الحراري (TC = OFF / Raw) إلزامياً أثناء فحص المرحلة 1 واستخدام جدول التوصيلية غير المعوض المقابل لدرجة الحرارة.',
    },
    {
      faultNameEn: 'Artificially Low Conductivity Caused by Micro-Air Bubbles Inside Concentric Cell Slot',
      faultNameAr: 'انخفاض كاذب وتذبذب في القراءة نتيجة انحباس فقاعات هواء داخل فجوة الخلية',
      rootCauseEn: 'Dissolved gases outgassed inside the narrow concentric gap of a K = 0.1 cm⁻¹ cell or during rapid sample immersion without tapping.',
      rootCauseAr: 'تجمع فقاعات هواء أو غازات مذابة داخل الفجوة الضيقة بين أسطوانتي خلية التيتانيوم أو فتحات الخلية الرباعية.',
      analyticalImpactEn: 'Air pockets physically block the ionic cross-sectional area A, artificially dropping apparent conductivity by 15%–40% (reading falsely "purer" than reality).',
      analyticalImpactAr: 'تقليص المقطع العرضي الموصّل للتيار مما يعطي قراءة منخفضة كاذبة (تظهر المياه وكأنها أنقى من حقيقتها بنسبة خطأ 15–40%).',
      correctiveActionEn: 'Tap and tilt the probe gently upward at 45° beneath the liquid surface to purge trapped air through the top vent hole, and degas flow chambers prior to locking readouts.',
      correctiveActionAr: 'إمالة المسبار بزاوية 45 درجة وهزه بلطف لطرد الفقاعات من فتحة التهوية العلوية للغلاف، مع تفريغ الهواء من خلية التدفق قبل اعتماد القراءة.',
    },
    {
      faultNameEn: 'Severe Non-Linearity Above 10 mS/cm Due to Using Low-Constant 2-Pole Cell or Stripped Pt-Black',
      faultNameAr: 'خطأ خطية وانخفاض حاد في القراءات فوق 10 mS/cm بسبب ظاهرة الاستقطاب',
      rootCauseEn: 'Measuring concentrated buffer/brine using a small-area 2-pole cell (K = 0.1 cm⁻¹) or after scrubbing fragile platinum-black coating off a standard 2-pole cell with a brush.',
      rootCauseAr: 'استخدام خلية ثنائية الأقطاب للمحاليل عالية الأملاح، أو تنظيف خلية بلاتين مسوّد بفرشاة خشنة مما أزال الطبقة المسامية وضاعف ممانعة الاستقطاب.',
      analyticalImpactEn: 'Double-layer capacitance impedance dominates the measurement, causing 12.88 mS/cm KCl standard to read only 7.5–9.0 mS/cm.',
      analyticalImpactAr: 'طغيان ممانعة استقطاب السطح على مقاومة المحلول، فتُقرأ عينة 12.88 mS/cm بقيمة خاطئة منخفضة (7.5–9.0 mS/cm).',
      correctiveActionEn: 'Switch to a 4-pole Glassy Carbon / Platinum conductivity cell (K = 1.0 cm⁻¹) for all solutions > 1 mS/cm; never wipe or brush platinized surfaces.',
      correctiveActionAr: 'استخدام الخلية رباعية الأقطاب (4-Pole, K=1.0) للمحاليل فوق 1 mS/cm، وعدم مسح أو فرك أسطح البلاتين الأسود ميكانيكياً أبداً.',
    },
    {
      faultNameEn: 'Cell Constant (K) Drift > ±2% From Calcium/Silica Scale or Organic Surfactant Film',
      faultNameAr: 'انحراف ثابت الخلية (> ±2%) بسبب ترسب أملاح الكالسيوم أو طبقة مواد خافضة للتوتر السطحي',
      rootCauseEn: 'Hard water carbonate scaling or oily pharmaceutical excipients coated the inner electrode geometry, shrinking effective surface area.',
      rootCauseAr: 'تراكم ترسبات كلسية أو طبقات دهنية/صابونية على جدران الأقطاب غيرت الأبعاد الهندسية الفعالة لثابت الخلية L/A.',
      analyticalImpactEn: 'Measured conductivity drifts systematically low across the entire dynamic range, failing daily NIST KCl verification.',
      analyticalImpactAr: 'انخفاض منهجي في جميع القراءات ورسب الخلية في اختبار التحقق اليومي بمحلول KCl المرجعي.',
      correctiveActionEn: 'Rinse with dilute warm detergent followed by 0.1 M HCl (for carbonate scale) and Type I water, then recalibrate K_cell using fresh 1413 µS/cm NIST KCl standard.',
      correctiveActionAr: 'غسل الخلية بمنظف غير أيوني دافئ ثم غسل سريع في 0.1 M HCl لإزالة التكلسات فالماء فائق النقاء، وإعادة معايرة ثابت الخلية بمحلول KCl 1413 µS/cm.',
    },
  ],
};

/**
 * ============================================================================
 * 3. ION-SELECTIVE ELECTRODE (ISE) & POTENTIOMETRIC ION ANALYZER
 * ============================================================================
 * Standard Pharmacopeial & International References:
 * - Ph. Eur. 2.2.36 Potentiometric Determination of Ionic Concentration Using Ion-Selective Electrodes
 * - USP <191> / USP Sodium Fluoride & Ammonium Monograph Tests
 * - ASTM D1179 Standard Test Methods for Fluoride Ion in Water
 * - ISO 10359 Water Quality — Determination of Fluoride (Electrochemical Probe Method)
 */
export const GENERIC_ISE_METER_DATA: Instrument = {
  id: 'generic_ise_meter',
  nameEn: 'Ion-Selective Electrode (ISE) & Potentiometric Ion Analyzer',
  nameAr: 'جهاز تحليل الأيونات بالأقطاب الانتقائية للأيونات (Ion-Selective Electrode / ISE Analyzer)',
  techniqueEn: 'Nikolsky–Eisenman Selective Membrane Potentiometry (Solid-State, PVC Ionophore & Gas-Sensing)',
  techniqueAr: 'القياس الجهدي الانتقائي للأيونات النوعية (أغشية البلورة الصلبة والبلورات البوليمرية وحساسات الغاز)',
  taglineEn: 'F⁻, Cl⁻, Na⁺, K⁺, Ca²⁺, NH₃, NO₃⁻ • 10⁻⁶ to 1 M • Known Addition & Gran Plot • Ph. Eur. 2.2.36 Compliant',
  taglineAr: 'تقدير الفلوريد والكلوريد والصوديوم والأمونيا • مجال 10⁻⁶ إلى 1 M • طرق الإضافة القياسية • مطابق لـ EP 2.2.36',
  descriptionEn:
    'A dedicated multi-channel potentiometric ion meter engineered for direct quantitative determination of specific inorganic and organic ions—including Fluoride (F⁻), Chloride (Cl⁻), Sodium (Na⁺), Potassium (K⁺), Calcium (Ca²⁺), Nitrate (NO₃⁻), and Ammonia (NH₃)—per Ph. Eur. 2.2.36 and ASTM D1179. Unlike non-selective conductivity probes that sum all ions indiscriminately, an Ion-Selective Electrode incorporates a specialized solid-state crystal (e.g., Eu-doped LaF₃), neutral-carrier polymeric ionophore (e.g., Valinomycin in PVC), or hydrophobic gas-permeable membrane generating a selective Nikolsky–Eisenman EMF proportional to target ion activity. Built-in Total Ionic Strength Adjustment Buffer (TISAB) protocols, automatic monovalent/divalent slope checking (±59.16 / ±29.58 mV/decade), Known Addition, and Gran Plot routines deliver sub-ppm accuracy in complex pharmaceutical and water matrices.',
  descriptionAr:
    'جهاز تحليل جهدي متخصص لتحديد تركيز أيونات نوعية محددة بدقة فائقة—مثل الفلوريد (F⁻) والكلوريد (Cl⁻) والصوديوم (Na⁺) والبوتاسيوم (K⁺) والكالسيوم (Ca²⁺) والنترات (NO₃⁻) والأمونيا (NH₃)—وفق دستور الأدوية الأوروبي Ph. Eur. 2.2.36 و ASTM D1179. بخلاف مقياس التوصيلية الذي يقيس مجموع الأيونات كافة، يعتمد جهاز ISE على أغشية انتقائية متخصصة (مثل بلورة فلوريد اللانثانوم المفردة LaF₃ للفلوريد، أو أغشية البوليمر الحاملة للأيونوفور مثل الفالينومايسين للبوتاسيوم، أو أغشية الانتشار الغازي لـ NH₃) لتوليد جهد كهربائي وفق معادلة نيكولسكي–أيزنمان يتناسب لوغاريتمياً مع نشاط الأيون الهدف فقط. يدعم الجهاز التحضير بمحاليل ضبط القوة الأيونية (TISAB) وخوارزميات الإضافة القياسية ومنحنيات غران (Gran Plot).',
  workflowStepsEn: [
    'Electrode Selection & Conditioning: Mount the specific ISE sensor (Solid-State LaF₃/Ag₂S, Polymeric Ionophore, or NH₃ Gas Probe) and soak in a dilute 10⁻³ M primary ion conditioning solution for 15–30 minutes.',
    'Reference Salt-Bridge Filling: Fill the outer chamber of the Double-Junction Reference Electrode with an interference-free electrolyte (e.g., 1 M KNO₃ when testing Cl⁻ or K⁺ so KCl cannot leak into the sample).',
    'TISAB Buffer & Decomplexing Addition: Mix equal or fixed proportions of Total Ionic Strength Adjustment Buffer (e.g., TISAB II with CDTA for F⁻) into all standards and samples to equalize ionic strength (constant activity coefficient γ), buffer pH, and release metal-bound complexes.',
    'Multi-Decade Calibration & Nernst Slope Check: Calibrate across 3–5 serial decade standards (e.g., 0.1, 1.0, 10.0, 100.0 mg/L) under constant non-heating magnetic stirring; verify Nernstian slope falls within ±54 to ±60 mV/decade (monovalent) or ±26 to ±30 mV/decade (divalent).',
    'Direct Readout or Known-Addition Measurement: Measure conditioned sample directly in mg/L or mol/L, or apply Known Addition (spiking a known standard aliquot) in complex matrices to automatically cancel background interferences per Ph. Eur. 2.2.36.',
    'Surface Polishing / Dry-vs-Wet Storage: Rinse thoroughly with ultrapure water; polish solid-state crystal surfaces with 0.3 µm alumina strips if drift occurs, and store dry (solid-state) or in recommended conditioning electrolyte (polymer/gas probes).',
  ],
  workflowStepsAr: [
    'اختيار القطب الانتقائي وتنشيطه: تركيب المسبار الخاص بالأيون المطلوب (بلوري صلب أو بوليمري أو غازي) ونقعه في محلول مخفف من نفس الأيون (10⁻³ M) لمدة 15–30 دقيقة لثبات الغشاء.',
    'تعبئة الجسر الملحي المرجعي الخالي من التداخل: تعبئة الحجرة الخارجية للقطب المرجعي بمحلول لا يحتوي على الأيون المقاس (مثلاً استخدام 1 M KNO₃ بدلاً من KCl عند قياس الكلوريد أو البوتاسيوم).',
    'إضافة محلول ضبط القوة الأيونية (TISAB / ISA): خلط نسب ثابتة من محلول TISAB مع جميع المعايير والعينات لتثبيت معامل النشاط الأيوني (γ)، وضبط pH (لمنع HF أو تداخل OH⁻)، وتحرير الأيونات المعقدة مع الحديد والألمنيوم.',
    'المعايرة متعددة العقود والتحقق من ميل نيكولسكي: المعايرة بـ 3–5 تراكيز متضاعفة (مثل 0.1 و 1 و 10 و 100 ppm) تحت تحريك مغناطيسي ثابت غير مسخّن، والتأكد من أن الميل ضمن ±54 إلى ±60 mV/decade (أحادي التكافؤ) أو ±26 إلى ±30 (ثنائي التكافؤ).',
    'القياس المباشر أو بطريقة الإضافة القياسية (Known Addition): قراءة التركيز بـ mg/L أو ppm، أو تطبيق طريقة الإضافة القياسية المبرمجة في العينات المعقدة لإلغاء أثر المصفوفة وفق EP 2.2.36.',
    'صيانة الغشاء والتخزين الصحيح: غسل الغشاء بالماء النقي، وصقل البلورات الصلبة بشريط ألومينا ناعم (0.3 ميكرون) عند الحاجة، ثم التخزين جافاً للأقطاب الصلبة أو في المحلول المخصص للأغشية البوليمرية والغازية.',
  ],
  components: [
    {
      id: 'ise_solid_state_crystal',
      nameEn: 'Single-Crystal LaF₃(Eu²⁺) & Pressed Ag₂S/AgX Solid-State Membrane',
      nameAr: 'غشاء البلورة الصلبة المفردة (LaF₃ المطعم باليوروبيوم أو Ag₂S/AgCl)',
      subtitleEn: 'Vacancy-hopping solid ionic conductor achieving near-absolute fluoride or halide selectivity',
      subtitleAr: 'بلورة أيونية صلبة توصل عبر فجوات الشبكة البلورية لتحقيق انتقائية شبه تامة لأيون الفلوريد أو الهاليدات',
      roleType: 'core',
      visualKey: 'detector',
      descriptionEn:
        'A dense, non-porous ionic crystal sealed flush into an inert polymer tip. In the Fluoride ISE, a single crystal of Lanthanum Fluoride (LaF₃) doped with ~0.5% Europium(II) Fluoride (EuF₂) creates mobile anion vacancies that permit exclusively F⁻ ions to hop across the crystal lattice (with only OH⁻ having a close enough radius to compete above pH 8). Pressed Ag₂S / AgCl / CuS / PbS pellets provide equally rugged selectivity for halides, sulfide, silver, copper, and lead.',
      descriptionAr:
        'قرص بلوري صلب عديم المسام مثبت بإحكام في طرف القطب. في قطب الفلوريد، تتكون البلورة من فلوريد اللانثانوم النقي (LaF₃) المطعم بنسبة 0.5% من فلوريد اليوروبيوم (EuF₂) لإنشاء فراغات شبكية تسمح حصراً بقفز أيونات الفلوريد (F⁻) عبر البلورة دون غيرها (باستثناء تداخل OH⁻ فوق pH 8). أما أقطاب الكلوريد والفضة والرصاص فتستخدم أقراص كبريتيد الفضة المضغوطة (Ag₂S/AgCl/PbS).',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Eu²⁺-Doped LaF₃ Single Crystal / Polycrystalline Ag₂S–AgCl & Chemical Epoxy/PTFE Barrel',
          titleAr: 'بلورة LaF₃(Eu²⁺) المفردة / أقراص Ag₂S وهيكل إيبوكسي/PTFE مقاوم للخدش والتآكل',
          contentEn:
            'Crystal Element: Czochralski-grown optical-grade LaF₃ crystal doped with 0.5 mol% EuF₂ (melting point 1493 °C, virtually insoluble in water, K_sp ≈ 10⁻²⁹) or hot-pressed Ag₂S/AgCl matrix. Shaft & Seal: Solvent-resistant high-density Epoxy / PTFE body bonded with chemically inert fluoroelastomer (FKM) perimeter seals preventing capillary sample wicking.',
          contentAr:
            'البلورة الحساسة: بلورة مفردة مزروعة لفلوريد اللانثانوم المطعم باليوروبيوم (عديمة الذوبان عملياً في الماء) أو أقراص مضغوطة من كبريتيد وهاليد الفضة. الهيكل والحشوات: ساق من الإيبوكسي عالي الكثافة أو PTFE مع حشوة مطاطية FKM تمنع تسرب العينة حول البلورة.',
        },
      ],
      specifications: [
        { keyEn: 'Linear Concentration Range', keyAr: 'المجال الخطي للقياس', valueEn: '10⁻⁶ M to 1 M (0.02 ppm to saturated F⁻)', valueAr: 'من 10⁻⁶ إلى 1 مولار (0.02 ppm حتى التشبع)' },
        { keyEn: 'Nernstian Theoretical Slope', keyAr: 'ميل نيرنست النظري (25 °C)', valueEn: '-59.16 mV/decade (Monovalent anion F⁻ / Cl⁻)', valueAr: '-59.16 ميلي فولت لكل عشرية تركيز (أحادي سالب)' },
        { keyEn: 'pH Operating Window (F⁻)', keyAr: 'مجال pH المسموح (للفوريد)', valueEn: 'pH 5.0 to 5.5 optimal (controlled via TISAB)', valueAr: 'مثالي عند pH 5.0–5.5 عبر محلول TISAB' },
      ],
    },
    {
      id: 'ise_polymer_liquid_membrane',
      nameEn: 'Ionophore-Doped PVC Polymeric Liquid Membrane Cartridge',
      nameAr: 'خرطوشة الغشاء البوليمري الحامل للأيونوفور الانتقائي (PVC Ionophore Membrane)',
      subtitleEn: 'Macrocyclic molecular recognition (e.g., Valinomycin for K⁺, ETH-1001 for Ca²⁺)',
      subtitleAr: 'جزيئات تاجية انتقائية مدمجة في غشاء PVC لاقتناص أيونات البوتاسيوم أو الكالسيوم أو النترات حصراً',
      roleType: 'optional_config',
      visualKey: 'column',
      descriptionEn:
        'Replaceable sensing modules employing a hydrophobic plasticized Polyvinyl Chloride (PVC) membrane matrix loaded with lipophilic ion-exchangers or selective macrocyclic neutral ionophores. For example, Valinomycin forms an exact geometric pocket matching Potassium (K⁺, ionic radius 1.33 Å) with 10,000:1 selectivity over Sodium (Na⁺, 0.95 Å), while organophosphate/ETH-1001 carriers enable direct divalent Ca²⁺ (+29.58 mV/decade) and water-hardness assays.',
      descriptionAr:
        'رؤوس قياس قابلة للاستبدال تحتوي على غشاء بوليمري مرن من PVC الملدّن والمشبع بحاملات أيونية انتقائية (Ionophores)؛ حيث يعمل الفالينومايسين مثلاً على اصطياد أيون البوتاسيوم (K⁺) بحجم تجويف هندسي مطابق لقطره بنسبة انتقائية تفوق 10,000:1 مقارنة بالصوديوم (Na⁺)، كما تتيح حاملات أخرى قياس الكالسيوم والنترات والأمونيوم.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Plasticized High-MW PVC Matrix, Lipophilic Ionophore & PEEK Screw Module',
          titleAr: 'مصفوفة PVC عالية الوزن الجزيئي، أيونوفور انتقائي، وغلاف PEEK قابل للتبديل',
          contentEn:
            'Membrane: ~30% High-Molecular-Weight PVC blended with ~65% hydrophobic plasticizer (DOS / o-NPOE) and 1–5% Valinomycin / Ionophore + lipophilic borate salt (KTpClPB) eliminating anion Donnan interference. Module Housing: Replaceable PEEK threaded tip cartridge.',
          contentAr:
            'الغشاء: ~30% PVC عالي الوزن الجزيئي ممزوج بـ 65% ملدّن كاره للماء و 1–5% حامل أيوني انتقائي مع ملح بورات محب للدهون لمنع تداخل الأنيونات. الحاضنة: رأس ملولب من PEEK سريع التبديل.',
        },
      ],
      specifications: [
        { keyEn: 'K⁺/Na⁺ Selectivity', keyAr: 'معامل الانتقائية K⁺ مقابل Na⁺', valueEn: 'K_pot(K,Na) < 1 × 10⁻⁴ (10,000:1 selectivity)', valueAr: 'انتقائية تفوق 10,000:1 عن الصوديوم' },
        { keyEn: 'Divalent Slope (Ca²⁺)', keyAr: 'ميل الأيونات ثنائية التكافؤ', valueEn: '+29.58 mV/decade at 25.0 °C (z = +2)', valueAr: '+29.58 mV لكل عشرية عند 25.0 °C' },
        { keyEn: 'Module Lifetime', keyAr: 'العمر التشغيلي للخرطوشة', valueEn: '3–6 months active bench service', valueAr: '3–6 أشهر تشغيل مخبري مع تجديد الخرطوشة' },
      ],
    },
    {
      id: 'ise_gas_sensing_probe',
      nameEn: 'Hydrophobic ePTFE Gas-Sensing Diffusion Electrode (NH₃ / CO₂)',
      nameAr: 'مسبار الغازات الانتقائي ذو الغشاء الكاره للماء (Gas-Sensing NH₃ / CO₂ Probe)',
      subtitleEn: 'Isolates internal pH micro-bulb behind a microporous gas-only PTFE diffusion barrier',
      subtitleAr: 'يفصل قطب pH الداخلي خلف غشاء ePTFE يسمح بمرور غاز الأمونيا فقط دون أي أيونات سائلة',
      roleType: 'optional_config',
      visualKey: 'degasser',
      descriptionEn:
        'A self-contained electrochemical cell without an external liquid junction. When NaOH adjusts sample pH > 11, all ammonium ions (NH₄⁺) convert quantitatively into dissolved ammonia gas (NH₃). Free NH₃ diffuses across a microporous hydrophobic ePTFE gas-permeable membrane into a thin internal NH₄Cl electrolyte film, shifting internal pH sensed by a flat-bulb glass electrode—completely immune to sample color, turbidity, or dissolved salts.',
      descriptionAr:
        'خلية قياس مكتفية ذاتياً لا تتأثر بأيونات العينة السائلة أو لونها أو عكورتها. عند رفع قلوية العينة بهيدروكسيد الصوديوم (pH > 11)، تتحول جميع أيونات الأمونيوم (NH₄⁺) إلى غاز الأمونيا المذاب (NH₃) الذي ينتشر حصراً عبر غشاء تيفلون مسامي كاره للماء نحو طبقة رقيقة من كلوريد الأمونيوم خلفها قطب pH داخلي مسطح يقيس التغير الكمي بدقة متناهية.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Expanded Hydrophobic PTFE Membrane (0.2 µm) & Flat-Tip pH/AgCl Micro-Cell',
          titleAr: 'غشاء تيفلون ممدد كاره للماء (0.2 µm ePTFE) وقطب pH داخلي مسطح الرأس',
          contentEn:
            'Gas Barrier: Expanded Polytetrafluoroethylene (ePTFE, 0.2 µm pore size, 80% porosity) whose extreme hydrophobicity rejects liquid water and all non-volatile ions while passing gaseous NH₃ / CO₂ rapidly. Body: Chemical-resistant Delrin/Polypropylene housing with precision-tensioned replaceable membrane cap.',
          contentAr:
            'الحاجز الغازي: غشاء ePTFE مسامي (0.2 ميكرون) شديد النفور من الماء يمنع عبور القطرات والأملاح الذائبة ويسمح بعبور جزيئات الغاز الحر فقط. الهيكل: بولي بروبيلين/ديلرين مقاوم للقلويات المركزة.',
        },
      ],
      specifications: [
        { keyEn: 'NH₃ Detection Range', keyAr: 'مجال قياس الأمونيا NH₃', valueEn: '0.05 mg/L to 17,000 mg/L (NH₃-N)', valueAr: '0.05 ملغ/لتر إلى 17,000 ملغ/لتر' },
        { keyEn: 'Membrane Pore Rating', keyAr: 'مسامية الغشاء الغازي', valueEn: '0.2 µm hydrophobic expanded PTFE', valueAr: '0.2 ميكرون من تيفلون ePTFE الكاره للماء' },
        { keyEn: 'Ionic Interference', keyAr: 'التداخلات الأيونية', valueEn: 'Zero interference from dissolved cations/anions', valueAr: 'تداخل أيوني معدوم تماماً (غازات متطايرة فقط)' },
      ],
    },
    {
      id: 'ise_double_junction_ref',
      nameEn: 'Interference-Free Sleeve / Annular Double-Junction Reference Electrode',
      nameAr: 'القطب المرجعي ثنائي الوصلة القابل لتخصيص المحلول الملحي (Sleeve Double-Junction Reference)',
      subtitleEn: 'Allows ion-free outer bridge electrolytes (KNO₃, NH₄NO₃, LiOAc) preventing sample contamination',
      subtitleAr: 'يتيح تعبئة الجسر الخارجي بمحلول KNO₃ أو NH₄NO₃ لمنع تسرب الكلوريد أو البوتاسيوم أثناء تحليلهما',
      roleType: 'core',
      visualKey: 'flow_cell',
      descriptionEn:
        'A specialized separate reference half-cell featuring a removable outer salt-bridge chamber and easy-clean movable PTFE/ground-glass sleeve junction. Standard pH references leach K⁺ and Cl⁻ from 3 M KCl—which would destroy a Chloride (Cl⁻) or Potassium (K⁺) ISE assay! This modular reference lets analysts fill the outer chamber with 1.0 M KNO₃, 1.0 M NH₄NO₃, or 0.1 M Lithium Acetate specifically chosen to have zero interference with the target ISE ion.',
      descriptionAr:
        'نصف خلية مرجعي منفصل ذو حجرة خارجية قابلة للتعبئة بمحاليل مختلفة ووصلة كمّية (Sleeve Junction) سهلة التنظيف. نظراً لأن القطب المرجعي التقليدي يسرّب أيونات K⁺ و Cl⁻ التي تفسد قياس الكلوريد أو البوتاسيوم، يسمح هذا المرجع بملء الحجرة الخارجية بمحول ملحي انتقائي مثل نترات البوتاسيوم (1 M KNO₃) لقياس الكلوريد، أو أسيتات الليثيوم لقياس البوتاسيوم والنترات.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Inner Ag/AgCl Cartridge, Movable PTFE/Glass Sleeve & Borosilicate/PEEK Barrel',
          titleAr: 'خرطوشة Ag/AgCl داخلية، كم تيفلون/زجاج متحرك، وهيكل بوروسيليكات',
          contentEn:
            'Outer Bridge Body: Borosilicate 3.3 or durable Polyoxymethylene/PEEK shaft. Junction: Precision-tapered movable PTFE or ground-glass sleeve establishing a high-stability, reproducible annular flow (20–50 µL/h) that resists clogging in dirty slurries and cleans in seconds by pressing the top spring cap.',
          contentAr:
            'جسم الجسر الملحي: زجاج بوروسيليكات 3.3 أو PEEK. الوصلة المحيطية: كم مصقول من التيفلون PTFE أو الزجاج يضمن تدفقاً أيونياً ثابتاً ويمكن فكه وغسله بضغطة واحدة من الغطاء العلوي لإزالة أي شوائب.',
        },
      ],
      specifications: [
        { keyEn: 'Outer Bridge Electrolytes', keyAr: 'محاليل الجسر الخارجي المتاحة', valueEn: '1 M KNO₃ (for Cl⁻/F⁻), 1 M NH₄NO₃ (for K⁺), LiOAc', valueAr: '1M KNO₃ للكلوريد، 1M NH₄NO₃ للبوتاسيوم، أو أسيتات الليثيوم' },
        { keyEn: 'Liquid Junction Stability', keyAr: 'استقرار جهد الوصلة', valueEn: '± 0.2 mV repeatability across low-ionic waters', valueAr: 'ثبات ± 0.2 mV حتى في المياه منخفضة الأيونات' },
        { keyEn: 'Electrolyte Outflow', keyAr: 'معدل انسياب الملح الجسري', valueEn: '20–50 µL/h annular sleeve flow', valueAr: '20–50 ميكرولتر/ساعة عبر الوصلة الكمّية' },
      ],
    },
    {
      id: 'ise_tisab_magnetic_stirrer',
      nameEn: 'Constant-Speed Non-Heating Magnetic Stirrer & TISAB Mixing Stand',
      nameAr: 'محرك التحريك المغناطيسي ثابت السرعة عديم الحرارة ومنصة TISAB',
      subtitleEn: 'Stabilizes diffusion boundary layer thickness (δ) without heating sample or altering Nernst slope',
      subtitleAr: 'يثبت سماكة طبقة الانتشار الأيوني عند سطح البلورة دون تسخين العينة أو تغيير ميل نيرنست',
      roleType: 'core',
      visualKey: 'mixer',
      descriptionEn:
        'A brushless DC optical-tachometer stirrer operating beneath the ISE beaker. Because ISE response depends on steady mass transfer across the stagnant boundary layer (δ) and temperature shifts Nernstian EMF by ~0.2 mV/°C per decade, keeping an exact identical stir rate (e.g., 450 RPM) without motor heat transfer ensures identical diffusion kinetics between calibration standards and unknown samples.',
      descriptionAr:
        'وحدة تحريك مغناطيسية باردة تعمل بمحرك DC عديم الفحمات مع توازن بصري لتثبيت السرعة بدقة (مثلاً 450 دورة/دقيقة). نظراً لأن سرعة وصول الأيونات إلى سطح الغشاء تتأثر بسماكة طبقة الانتشار، ولأن أي تسخين صادر عن المحرك يغيّر جهد نيرنست، يضمن التحريك البارد المتطابق تطابق الظروف الحركية بين معايير المعايرة والعينات.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'PTFE Encapsulated Stir Bar, Polypropylene Top Plate & Insulated Brushless Drive',
          titleAr: 'قضيب تحريك مغلف بـ PTFE وسطح بولي بروبيلين معزول حرارياً',
          contentEn:
            'Stirring Plate: Chemically inert white Polypropylene / Ceramic-coated aluminum providing high contrast for visual dissolution checks and thermal insulation blocking motor heat. Stir Bar: Alnico V magnet hermetically molded inside seamless Virgin PTFE preventing trace fluoride/chloride leaching.',
          contentAr:
            'منصة التحريك: سطح أبيض من البولي بروبيلين أو السيراميك الخامل المقاوم للأحماض والقلويات مع عزل حراري تام عن المحرك. قضيب التحريك: مغناطيس Alnico مغلف بالكامل في PTFE بكر خالٍ من الشوائب.',
        },
      ],
      specifications: [
        { keyEn: 'Speed Control Stability', keyAr: 'استقرار سرعة التحريك', valueEn: '200–1,200 RPM (± 5 RPM optical feedback)', valueAr: '200 إلى 1,200 دورة/دقيقة (± 5 RPM)' },
        { keyEn: 'Thermal Rise (2h run)', keyAr: 'الارتفاع الحراري خلال ساعتين', valueEn: '< 0.1 °C (Zero heat transfer to beaker)', valueAr: 'أقل من 0.1 °C (عزل حراري كامل عن الكأس)' },
      ],
    },
    {
      id: 'ise_gran_calibration_processor',
      nameEn: 'High-Impedance Dual-BNC Analyzer with Known-Addition & Gran Plot Engine',
      nameAr: 'محلل الإضافة القياسية ومنحنيات غران (Known Addition & Gran Plot Processor)',
      subtitleEn: 'Built-in incremental standard addition, slope validation & direct ion concentration readout',
      subtitleAr: 'خوارزميات مدمجة لطريقة الإضافة القياسية وإضافة العينة وتصحيح التراكيز بالملغ/لتر والمولارية',
      roleType: 'core',
      visualKey: 'workstation',
      descriptionEn:
        'A dual-channel > 10¹³ Ω electrometer analyzer featuring dedicated ISE mathematical modes per Ph. Eur. 2.2.36: Multi-Point Non-Linear Low-Level Calibration (for curved response near detection limit 10⁻⁶ M), Known Addition (spiking a standard volume V_s of concentration C_s and solving ΔE automatically without calibrating separately), Sample Addition, Known Subtraction, and linearizing Gran Plot extrapolation.',
      descriptionAr:
        'وحدة تحليل جهدية ثنائية القناة بممانعة مدخل تفوق 10¹³ أوم تحتوي على خوارزميات متخصصة مطابقـة لـ Ph. Eur. 2.2.36: المعايرة متعددة النقاط غير الخطية للمجالات شديدة التخفيف (قرب 10⁻⁶ M)، وطريقة الإضافة القياسية (Known Addition) التي تحسب التركيز آلياً من ΔE عند حقن كمية قياسية في العينة لتجاوز أثر المصفوفة، وطريقة غران الخطية.',
      informationSections: [
        {
          id: 'materials',
          titleEn: '24-Bit Sigma-Delta ADC, PTFE Input Guard & Gold-Plated Differential Reference Pin',
          titleAr: 'محول رقمي 24-بت، حراسة PTFE عالية المقاومة، ومدخل مرجعي تفاضلي ذهبي',
          contentEn:
            'ADC & Input Stage: 24-bit Sigma-Delta analog-to-digital converter resolving 0.01 mV paired with PTFE-isolated differential FET amplifiers supporting both combination ISE (BNC) and half-cell ISE + separate 4 mm banana-pin reference electrodes.',
          contentAr:
            'دائرة التحويل والمدخل: محول رقمي فائق الحساسية 24-بت بدقة تفريق 0.01 mV مع مدخلين (BNC للأقطاب المدمجة ومدخل مرجعي 4 مم مطلي بالذهب للأقطاب المنفصلة ثنائية الوصلة).',
        },
      ],
      specifications: [
        { keyEn: 'ISE Concentration Units', keyAr: 'وحدات عرض التركيز', valueEn: 'mg/L (ppm), µg/L (ppb), mol/L, mmol/L, % w/v', valueAr: 'mg/L (ppm)، µg/L (ppb)، mol/L، %' },
        { keyEn: 'Incremental Methods', keyAr: 'الطرق المبرمجة المدمجة', valueEn: 'Direct Log, Non-Linear Low-Level, Known/Sample Addition, Gran', valueAr: 'المعايرة اللوغاريتمية، الإضافة القياسية، الطرح القياسي، غران' },
        { keyEn: 'Voltage Resolution', keyAr: 'دقة قراءة الجهد الفولتي', valueEn: '0.01 / 0.1 mV across ± 2,000.0 mV', valueAr: '0.01 / 0.1 ميلي فولت ضمن ± 2,000.0 mV' },
      ],
    },
  ],
  structuralHotspots: [
    { id: 'hs_ise_crystal', x: 0.24, y: 0.78, componentId: 'ise_solid_state_crystal', labelEn: 'Solid-State LaF₃/Ag₂S', labelAr: 'البلورة الصلبة LaF₃', roleType: 'core' },
    { id: 'hs_ise_pvc', x: 0.38, y: 0.78, componentId: 'ise_polymer_liquid_membrane', labelEn: 'Ionophore Membrane', labelAr: 'غشاء PVC الأيونوفوري', roleType: 'optional_config' },
    { id: 'hs_ise_gas', x: 0.52, y: 0.78, componentId: 'ise_gas_sensing_probe', labelEn: 'ePTFE Gas Probe', labelAr: 'مسبار الغاز ePTFE', roleType: 'optional_config' },
    { id: 'hs_ise_ref', x: 0.24, y: 0.52, componentId: 'ise_double_junction_ref', labelEn: 'Double-Junction Ref', labelAr: 'المرجع قابل التخصيص', roleType: 'core' },
    { id: 'hs_ise_stir', x: 0.36, y: 0.88, componentId: 'ise_tisab_magnetic_stirrer', labelEn: 'Non-Heating Stirrer', labelAr: 'محرك تحريك بارد', roleType: 'core' },
    { id: 'hs_ise_proc', x: 0.74, y: 0.58, componentId: 'ise_gran_calibration_processor', labelEn: 'Known-Add / Gran Engine', labelAr: 'وحدة الإضافة القياسية', roleType: 'core' },
  ],
  troubleshootingMatrix: [
    {
      faultNameEn: 'Falsely High or Low Fluoride (F⁻) Readout Due to Missing TISAB (OH⁻ / Al³⁺ Interference)',
      faultNameAr: 'خطأ فادح في قراءة الفلوريد (F⁻) بسبب غياب محلول TISAB (تداخل OH⁻ أو تعقيد Al³⁺/Fe³⁺)',
      rootCauseEn: 'Without TISAB pH buffering and CDTA chelator, alkaline samples (> pH 8) generate OH⁻ interference on LaF₃ crystal (falsely high), while acidic samples form undissociated HF or AlF₆³⁻ complexes (falsely low).',
      rootCauseAr: 'إهمال إضافة محلول TISAB؛ ففي الوسط القلوي (pH > 8) تتسلل أيونات OH⁻ وتعطي قراءة فلوريد مرتفعة كاذبة، وفي الوسط الحمضي يتكون HF غير المتأين أو معقدات الألمنيوم AlF₆³⁻ فتظهر القراءة منخفضة كاذبة.',
      analyticalImpactEn: 'Apparent F⁻ concentration shifts by 30% to 500%, invalidating drinking water and dental pharmaceutical assays.',
      analyticalImpactAr: 'تشوّه قيمة الفلوريد الحقيقية بنسبة تتراوح بين 30% إلى 500% ورسوب الاختبار وفق ASTM D1179 و EP 2.2.36.',
      correctiveActionEn: 'Add an exact 1:1 volume ratio of fresh TISAB II (with CDTA) to all standards and samples so pH locks cleanly between 5.0 and 5.5 with identical ionic strength.',
      correctiveActionAr: 'إضافة نسبة حجمية متطابقة (1:1) من محلول TISAB II الحاوي على CDTA لجميع المعايير والعينات لتثبيت pH بين 5.0–5.5.',
    },
    {
      faultNameEn: 'Contamination & Elevated Blank From Wrong Reference Fill Solution (KCl in Cl⁻/K⁺ Test)',
      faultNameAr: 'تلوث العينة وارتفاع الشاهد (Blank) بسبب وجود KCl داخل القطب المرجعي أثناء قياس الكلوريد أو البوتاسيوم',
      rootCauseEn: 'Analyst used a standard pH Ag/AgCl electrode filled with 3.0 M KCl while measuring low-level Chloride (Cl⁻) or Potassium (K⁺); junction outflow continuously leaked Cl⁻/K⁺ into the beaker.',
      rootCauseAr: 'استخدام قطب مرجعي معبأ بـ 3.0 M KCl أثناء قياس الكلوريد أو البوتاسيوم، مما سرّب هذه الأيونات عبر المسام ورفع تركيز العينة.',
      analyticalImpactEn: 'Sub-10 ppm Cl⁻ or K⁺ standards collapse into a flat baseline near 20–50 ppm, making low-level calibration impossible.',
      analyticalImpactAr: 'انهيار خطية المنحنى تحت 10 ppm وارتفاع الخلفية بشكل مستمر مع ثبات القراءة حول 20–50 ppm.',
      correctiveActionEn: 'Drain and flush the outer double-junction sleeve reference completely and refill exclusively with ion-compatible bridge electrolyte (1 M KNO₃ for Cl⁻, or 0.1 M LiOAc / NH₄NO₃ for K⁺).',
      correctiveActionAr: 'تفريغ وغسل حجرة المرجع الخارجية تماماً وتعبئتها بجسر ملحي متوافق خالٍ من الأيون المقاس (1M KNO₃ للكلوريد، أو 1M NH₄NO₃ للبوتاسيوم).',
    },
    {
      faultNameEn: 'Activity Coefficient Error in Brine/Buffer Samples (Ionic Strength Mismatch)',
      faultNameAr: 'انحراف النتيجة في المحاليل المالحة والمنظمة بسبب اختلاف القوة الأيونية (Activity vs Concentration)',
      rootCauseEn: 'Standards were prepared in pure water (γ ≈ 1.0) while the unknown sample contained 0.5 M background salts (γ ≈ 0.65), lowering free ionic activity.',
      rootCauseAr: 'تحضير معايير المعايرة في ماء نقي (معامل نشاط γ ≈ 1.0) بينما تحتوي العينة على أملاح خلفية عالية تخفض نشاط الأيون الحر إلى 0.65.',
      analyticalImpactEn: 'ISE reports only 65% of the true analytical ion concentration even though the probe slope is 100% healthy.',
      analyticalImpactAr: 'ظهور النتيجة أقل بنسبة 35% من التركيز الفعلي للأيون رغم سلامة القطب وميل المعايرة.',
      correctiveActionEn: 'Mix high-concentration Ionic Strength Adjuster (ISA, e.g., 5 M NaNO₃) into both standards and samples, or use the Known Addition mode inside the actual sample matrix.',
      correctiveActionAr: 'إضافة محلول موازنة القوة الأيونية (ISA مثل 5 M NaNO₃) للمعايير والعينات معاً، أو استخدام طريقة الإضافة القياسية (Known Addition) في نفس وسط العينة.',
    },
    {
      faultNameEn: 'Collapsed Slope (< 48 mV/decade) & Slow Drift From Passivated Crystal or Leached PVC Membrane',
      faultNameAr: 'هبوط ميل نيرنست (< 48 mV/decade) نتيجة تأكسد/تلوث البلورة الصلبة أو انتهاء عمر الغشاء البوليمري',
      rootCauseEn: 'Sulfide/halide film or insoluble carbonate passivated the solid-state crystal, or hydrophobic Valinomycin/plasticizer leached out of an aged PVC cartridge.',
      rootCauseAr: 'تراكم طبقة معتمة مؤكسدة أو راسب غير ذائب على سطح البلورة الصلبة، أو نفاد مادة الأيونوفور/الملدن من غشاء PVC بعد انتهاء عمره.',
      analyticalImpactEn: 'Calibration slope falls below Ph. Eur. 2.2.36 acceptance criteria (54–60 mV/decade), magnifying random millivolt noise into huge % concentration errors.',
      analyticalImpactAr: 'خروج الميل عن الحدود المقبولة في EP 2.2.36، مما يضاعف أخطاء التركيز العشوائية بشكل هائل.',
      correctiveActionEn: 'Lightly polish solid-state crystals (LaF₃ / Ag₂S) for 10 seconds in figure-8 motion using 0.3 µm wet alumina polishing paper and recondition; replace spent PVC ionophore cartridges.',
      correctiveActionAr: 'صقل سطح البلورة الصلبة برفق بحركة رقم 8 باستخدام ورق ألومينا ناعم (0.3 ميكرون) مبلل لمدة 10 ثوانٍ ثم التنشيط، أو استبدال خرطوشة PVC المستهلكة.',
    },
    {
      faultNameEn: 'Sluggish Ammonia (NH₃) Response & Membrane Wetting Drift in Gas Probe',
      faultNameAr: 'بطء شديد أو تسرّب في مسبار غاز الأمونيا بسبب تبلل غشاء ePTFE بالمنظفات أو المذيبات',
      rootCauseEn: 'Sample contained surfactants or > 10% ethanol/methanol, lowering surface tension so liquid water penetrated the 0.2 µm hydrophobic PTFE gas pores and shorted internal electrolyte.',
      rootCauseAr: 'احتواء العينة على مواد خافضة للتوتر السطحي (Surfactants) أو مذيبات عضوية سمحت بتبلل مسام غشاء التيفلون واختلاط المحلول الداخلي بالعينة.',
      analyticalImpactEn: 'Response takes > 10 minutes or drifts wildly off-scale as sample pH leaks onto the internal flat pH glass electrode.',
      analyticalImpactAr: 'امتداد زمن الاستجابة لأكثر من 10 دقائق وانحراف القراءة كلياً لتسرب محلول العينة إلى قطب pH الداخلي.',
      correctiveActionEn: 'Unscrew cap, replace the wetted hydrophobic ePTFE gas membrane, refill fresh internal NH₄Cl electrolyte, and dilute surfactant/organic samples below wetting threshold.',
      correctiveActionAr: 'فك الرأس واستبدال غشاء ePTFE التالف مع تجديد محلول التعبئة الداخلي، وتخفيف العينات الحاوية على منظفات قبل القياس.',
    },
  ],
};

/**
 * ============================================================================
 * 4. TOTAL ORGANIC CARBON (TOC) ANALYZER (UV-PERSULFATE & MEMBRANE CONDUCTIVITY)
 * ============================================================================
 * Standard Pharmacopeial & International References:
 * - USP <643> Total Organic Carbon
 * - Ph. Eur. 2.2.44 Total Organic Carbon in Water for Pharmaceutical Use
 * - JP 2.59 Test for Total Organic Carbon
 * - ISO 8245 / ASTM D5173 Water Quality — Guidelines for TOC Determination
 */
export const GENERIC_TOC_ANALYZER_DATA: Instrument = {
  id: 'generic_toc_analyzer',
  nameEn: 'Total Organic Carbon (TOC) Analyzer (UV-Persulfate / Membrane Conductivity)',
  nameAr: 'جهاز تحليل الكربون العضوي الكلي (Total Organic Carbon / TOC Analyzer)',
  techniqueEn: 'UV-Persulfate Wet Chemical Oxidation & Selective ePTFE Membrane Conductometry',
  techniqueAr: 'الأكسدة الضوئية الكيميائية بالأشعة فوق البنفسجية (UV/Persulfate) والكشف بالتوصيلية الغشائية الانتقائية',
  taglineEn: '0.03 ppb – 50 ppm Dynamic Range • USP <643> & EP 2.2.44 Compliant • WFI Release & Cleaning Validation',
  taglineAr: 'مجال 0.03 ppb إلى 50 ppm • مطابق لـ USP <643> و EP 2.2.44 • تحرير مياه الحقن والتحقق من التنظيف',
  descriptionEn:
    'A high-sensitivity benchtop Total Organic Carbon (TOC) analyzer mandated alongside USP <645> Conductivity for pharmaceutical Water for Injection (WFI), Purified Water (PW), and cGMP cleaning validation swab/rinse testing per USP <643> and Ph. Eur. 2.2.44. Aqueous samples are acidified with phosphoric acid to strip Total Inorganic Carbon (TIC / dissolved CO₂), then irradiated by dual-wavelength 185 nm / 254 nm synthetic quartz UV lamps with sodium persulfate oxidant to quantitatively oxidize organic contaminants into CO₂. Dissolved CO₂ diffuses across a hydrophobic gas-permeable PTFE membrane into an ultra-pure water sensing loop monitored by differential conductivity cells—eliminating false positives from nitric acid, chlorine, or inorganic salts.',
  descriptionAr:
    'جهاز تحليل مخبري فائق الحساسية لقياس الكربون العضوي الكلي (TOC)، وهو الشريك الدستوري الإلزامي لمقياس التوصيلية لتحرير المياه النقية (PW) ومياه الحقن (WFI) واختبارات التحقق من التنظيف (Cleaning Validation) وفق دستور الأدوية الأمريكي USP <643> والأوروبي Ph. Eur. 2.2.44. يتم أولاً تحميض العينة بحمض الفوسفوريك لإزالة الكربون غير العضوي (TIC)، ثم تُؤكسد المركبات العضوية كمياً إلى غاز CO₂ داخل مفاعل كوارتز بأشعة UV (185 و 254 نانومتر) وبيركبريتات الصوديوم، لينتشر غاز CO₂ حصراً عبر غشاء PTFE مسامي كاره للماء نحو خليتي توصيلية تفاضليتين تقيسان التغير الناتج عن الكربون العضوي دون أي تداخل من الأملاح أو الأحماض القوية.',
  workflowStepsEn: [
    'System Suitability Test (USP <643> SST): Analyze 0.500 mg C/L Sucrose standard (R_s) and 0.500 mg C/L 1,4-Benzoquinone standard (R_ss) against Reagent Water (R_w); verify recovery efficiency falls strictly within 85%–115%.',
    'Acidification & Inorganic Carbon (TIC) Stripping: Aspirate sample from septum-sealed borosilicate vials on the autosampler; inject H₃PO₄ to shift carbonate equilibrium (pH < 2) and measure/sparge baseline Total Inorganic Carbon.',
    'Reagent Dosing & UV/Persulfate Oxidation: Meter trace Na₂S₂O₈ oxidizer into the synthetic quartz spiral reactor illuminated at 185 nm (photolysis of H₂O into •OH radicals) and 254 nm (persulfate cleavage into SO₄•⁻ radicals).',
    'Membrane CO₂ Diffusion Isolation: Flow reacted stream past the hydrophobic PTFE gas-permeable membrane so only volatile neutral CO₂ transfers into the internal high-purity measurement water stream.',
    'Differential Conductometric Quantification: Measure initial (IC) and oxidized (TC) conductivities via thermistor-matched titanium cells; compute TOC = TC − IC in µg/L (ppb C) and verify against the 500 ppb USP <643> water limit.',
    'Automated Rinse & Drift Guard: Flush reaction loop with Type I ultrapure water between samples to eliminate carryover below 0.5% before reporting FDA 21 CFR Part 11 audit-trailed results.',
  ],
  workflowStepsAr: [
    'اختبار صلاحية النظام الدستوري (USP <643> SST): قياس محلول السكروز القياسي (0.500 mg C/L) ومحلول 1,4-بنزوكوينون (0.500 mg C/L) مقارنة بماء الكواشف والتأكد من أن نسبة الاسترجاع بين 85% و 115%.',
    'التحميض وفصل الكربون غير العضوي (TIC): سحب العينة تلقائياً من قوارير البوروسيليكات محكمة الإغلاق عبر القرص الدوار، وحقن حمض الفوسفوريك لخفض pH < 2 وطرد أو قياس البيكربونات الذائبة.',
    'الأكسدة الضوئية الكيميائية (UV / Persulfate): ضخ بيركبريتات الصوديوم داخل مفاعل الكوارتز الحلزوني المضاء بمصباح UV ثنائي الطول الموجي (185 nm لتوليد جذور •OH و 254 nm لتنشيط البيركبريتات) لتحويل كل المواد العضوية إلى CO₂.',
    'عزل CO₂ الانتقائي عبر غشاء PTFE: تمرير السائل المؤكسد بجانب غشاء تيفلون مسامي كاره للماء يسمح بعبور جزيئات غاز CO₂ المتكونة فقط نحو حلقة القياس الداخلية مع حجب أيونات الأملاح والأحماض.',
    'القياس التوصيلي التفاضلي وحساب TOC: مقارنة توصيلية قناة الكربون غير العضوي (IC) مع قناة الكربون الكلي (TC) بالمعادلة TOC = TC − IC والتأكد من بقاء مياه الحقن تحت الحد الدستوري (≤ 500 ppb).',
    'دورة الغسيل التلقائي وتوثيق النتائج: شطف المسار بالماء فائق النقاء لمنع التلوث المتبادل (< 0.5%) وتصدير التقرير بسجل تدقيق متوافق مع FDA 21 CFR Part 11.',
  ],
  components: [
    {
      id: 'toc_uv_quartz_reactor',
      nameEn: 'Dual-Wavelength (185 / 254 nm) UV Quartz Spiral Oxidation Reactor',
      nameAr: 'مفاعل الأكسدة الحلزوني بالكوارتز ومصباح الأشعة فوق البنفسجية (185/254 nm)',
      subtitleEn: 'Vacuum-UV hydroxyl radical photolysis & persulfate cleavage ensuring >99% refractory carbon conversion',
      subtitleAr: 'مفاعل كوارتز نقي يولّد جذور الهيدروكسيل والكبريتات الحرة لأكسدة المركبات العضوية الصعبة (> 99%)',
      roleType: 'core',
      visualKey: 'detector',
      descriptionEn:
        'A coiled high-purity synthetic fused-silica (Suprasil quartz) capillary tubing assembly tightly wrapped around a low-pressure mercury vapor UV lamp emitting both 185 nm vacuum-UV and 254 nm germicidal lines. The 185 nm photons directly split H₂O into potent hydroxyl radicals (•OH) while 254 nm photons homolytically cleave Sodium Persulfate (S₂O₈²⁻ → 2 SO₄•⁻), achieving rapid complete oxidation of refractory aromatics such as 1,4-Benzoquinone.',
      descriptionAr:
        'ملف حلزوني من كوارتز السيليكا المنصهرة النقية يحيط بمصباح بخار الزئبق منخفض الضغط الذي يبث طولين موجيين (185 و 254 نانومتر). تقوم أشعة 185 nm بشطر جزيئات الماء إلى جذور هيدروكسيل فائقة النشاط (•OH) بينما تنشّط أشعة 254 nm بيركبريتات الصوديوم لإنتاج جذور الكبريتات المؤكسدة، مما يضمن أكسدة تامة حتى للمركبات الحلقية المقاومة مثل 1,4-بنزوكوينون.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'OH-Free Synthetic Fused Silica (Suprasil Quartz) & Anodized Reflector Housing',
          titleAr: 'كوارتز السيليكا الاصطناعي النقي النافذ لـ 185 nm وعاكس ألمنيوم مؤكسد',
          contentEn:
            'Reactor Tubing: Synthetic fused silica (Suprasil 300, SiO₂ > 99.99%) engineered specifically to transmit vacuum-UV 185 nm photons without solarization browning (ordinary borosilicate or standard quartz blocks < 200 nm). Jacket: Mirror-polished UV-grade aluminum housing maximizing photon flux density.',
          contentAr:
            'أنبوب المفاعل: سيليكا منصهرة اصطناعية عالية النقاء منفذة للأشعة تحت 200 nm دون تعتيم ضوئي (حيث يحجب الزجاج العادي والكوارتز التجاري موجة 185 nm). الغلاف: عاكس ألمنيوم مصقول لتعظيم الكثافة الفوتونية.',
        },
      ],
      specifications: [
        { keyEn: 'Lamp Wavelengths', keyAr: 'الأطوال الموجية للمصباح', valueEn: 'Dual 185 nm (VUV) & 254 nm (UV-C)', valueAr: 'مزدوج 185 نانومتر و 254 نانومتر' },
        { keyEn: 'USP <643> Benzoquinone SST', keyAr: 'كفاءة استجابة البنزوكوينون', valueEn: '95% – 105% (Limit: 85% – 115%)', valueAr: '95% – 105% (الحد الدستوري 85–115%)' },
        { keyEn: 'Rated Lamp Lifetime', keyAr: 'العمر التشغيلي للمصباح', valueEn: '4,500 – 6,000 continuous UV hours', valueAr: '4,500 إلى 6,000 ساعة تشغيل مستمرة' },
      ],
    },
    {
      id: 'toc_membrane_conductivity_block',
      nameEn: 'Selective Hydrophobic PTFE Membrane & Differential Conductivity Cells',
      nameAr: 'كتلة الغشاء الانتقائي PTFE وخليتا التوصيلية التفاضلية (IC / TC Block)',
      subtitleEn: 'Passively rejects halides, sulfate, and strong acids while quantifying diffused CO₂ to 0.03 ppb',
      subtitleAr: 'تعزل غاز CO₂ وتمنع عبور الأملاح والأحماض لقياس التوصيلية بدقة تصل إلى 0.03 جزء بالمليار',
      roleType: 'core',
      visualKey: 'flow_cell',
      descriptionEn:
        'Instead of fragile NDIR infrared gas benches requiring carrier tanks, this dual-channel membrane conductometric block separates oxidized water from an internal high-purity measurement loop via a thin microporous hydrophobic PTFE membrane. Dissolved CO₂ gas permeates into pure water forming carbonic acid (H₂CO₃ ⇌ H⁺ + HCO₃⁻), increasing conductivity measured by precision Ti/316L electrodes, while Persulfate, H₃PO₄, Cl⁻, and NO₃⁻ ions cannot cross the hydrophobic barrier.',
      descriptionAr:
        'تغني هذه التقنية عن أسطوانات الغاز الحامل ومحللات الأشعة تحت الحمراء NDIR المعقدة؛ إذ تمر العينة المؤكسدة على أحد جانبي غشاء تيفلون كاره للماء لتعبر جزيئات غاز CO₂ فقط نحو ماء قياس فائق النقاء وتتحول إلى حمض الكربونيك الذي تقيس خلايا التيتانيوم تفاضل توصيليته بين قناتي IC و TC، بينما تنحجب الأيونات الحمضية والملحية تماماً.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Porous ePTFE Membrane, Grade 2 Titanium Electrodes & PEEK Thermal Block',
          titleAr: 'غشاء ePTFE مسامي، أقطاب تيتانيوم Grade 2، وحاضنة PEEK معزولة حرارياً',
          contentEn:
            'Membrane: 50 µm expanded PTFE gas-transfer film resistant to strong persulfate oxidizers and acids. Cells: Passivated CP Grade 2 Titanium concentric electrodes inside a thermally stabilized PEEK block equipped with paired Class AA Pt1000 thermistors resolving 0.01 °C.',
          contentAr:
            'الغشاء: فيلم ePTFE بسماكة 50 ميكرون مقاوم للمؤكسدات القوية والأحماض. الخلايا: أقطاب تيتانيوم خاملة داخل كتلة PEEK مستقرة حرارياً مزودة بحساسات Pt1000 متطابقة بدقة 0.01 °C.',
        },
      ],
      specifications: [
        { keyEn: 'TOC Detection Limit (LOD)', keyAr: 'حد الكشف الأدنى (LOD)', valueEn: '0.03 µg/L (ppb C)', valueAr: '0.03 ميكروغرام كربون/لتر (ppb)' },
        { keyEn: 'Linear Calibration Range', keyAr: 'المدى الخطي للقياس', valueEn: '0.03 ppb to 50,000 ppb (50 ppm)', valueAr: '0.03 ppb إلى 50,000 ppb (50 ppm)' },
        { keyEn: 'Interference Rejection', keyAr: 'عزل التداخلات الأيونية', valueEn: '> 99.99% rejection of Cl⁻, NO₃⁻, SO₄²⁻', valueAr: 'حجب > 99.99% للأيونات والأحماض القوية' },
      ],
    },
    {
      id: 'toc_reagent_dosing_module',
      nameEn: 'Acid (H₃PO₄) & Oxidizer (Na₂S₂O₈) Micro-Syringe Dosing Module',
      nameAr: 'وحدة الحقن الدقيق للكواشف (حمض الفوسفوريك وبيركبريتات الصوديوم)',
      subtitleEn: 'Fixed-ratio micro-peristaltic / ceramic syringe pumps driving TOC & TIC chemistry',
      subtitleAr: 'مضخات ميكروية عالية الدقة تضيف الحمض لطرد الكربون غير العضوي والمؤكسد لتفكيك العضويات',
      roleType: 'core',
      visualKey: 'pump',
      descriptionEn:
        'A dual-reagent liquid delivery module housing amber/HDPE bottles for 6 M Phosphoric Acid (H₃PO₄) and 15% w/v Sodium Persulfate (Na₂S₂O₈). Inert micro-pumps dispense exact microliter ratios synchronized with sample flow rate so Total Inorganic Carbon (bicarbonates/carbonates) shifts completely to dissolved CO₂ gas without excess reagent blank contamination.',
      descriptionAr:
        'وحدة تلقيم الكواشف المزودة بزجاجتي حمض الفوسفوريك (لتحويل الكربونات إلى CO₂) ومحلول بيركبريتات الصوديوم المؤكسد (لتعزيز أكسدة العينات عالية التركيز كعينات التحقق من التنظيف). تتحكم المضخات الميكروية بالجرعة بدقة فائقة لتقليل شاهد الكواشف.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Amber Borosilicate / High-Purity PFA Bottles & FEP Fluoroelastomer Tubing',
          titleAr: 'زجاجات بوروسيليكات كهرمانية / PFA وأنابيب FEP مقاومة للمؤكسدات',
          contentEn:
            'Tubing & Valves: Fluorinated Ethylene Propylene (FEP) and Kalrez FFKM check valves exhibiting ultra-low carbon extractables (preventing polymer plasticizer leaching that would inflate reagent blank readings).',
          contentAr:
            'الأنابيب والصمامات: مصنوعة من FEP و Kalrez عديمي الملدنات الكربونية القابلة للارتشاح، مما يمنع تلوث الخلفية وتجاوز حد الشاهد.',
        },
      ],
      specifications: [
        { keyEn: 'Acidification Target pH', keyAr: 'درجة الحموضة المستهدفة للـ TIC', valueEn: 'Sample pH < 2.0 (Phosphoric Acid)', valueAr: 'pH العينة < 2.0 بحمض الفوسفوريك' },
        { keyEn: 'Reagent Blank Contribution', keyAr: 'مساهمة شاهد الكواشف', valueEn: '< 2.0 ppb C automated baseline subtraction', valueAr: '< 2.0 ppb C يتم طرحها آلياً' },
      ],
    },
    {
      id: 'toc_autosampler_carousel',
      nameEn: 'Septum-Piercing TOC Vial Autosampler Carousel (40 / 64 Positions)',
      nameAr: 'القرص الدوار التلقائي لقوارير TOC المحكمة (Autosampler Carousel)',
      subtitleEn: 'Keeps WFI/PW and cleaning-validation vials sealed behind PTFE septa against ambient air VOCs',
      subtitleAr: 'يحافظ على عينات مياه الحقن معزولة خلف أغطية تيفلون لمنع امتصاص أبخرة المذيبات من هواء المخبر',
      roleType: 'core',
      visualKey: 'autosampler',
      descriptionEn:
        'An automated XYZ polar rotary rack holding low-TOC (< 10 ppb certified) 40 mL borosilicate glass vials capped with PTFE-faced silicone septa. Because laboratory air contains volatile organic compounds (ethanol, acetone, IPA wipes) and CO₂ that rapidly contaminate open WFI samples within minutes, a sharp concentric stainless piercing needle penetrates the septum only at the moment of aspiration.',
      descriptionAr:
        'قرص سحب عينات آلي يحمل 40–64 قارورة بوروسيليكات معتمدة منخفضة الكربون (40 مل) مغلقة بحاجز سيليكون مبطن بالتيفلون (PTFE Septum). تحمي هذه العزلة عينات المياه النقية من امتصاص غاز CO₂ وأبخرة الإيثانول والأسيتون من هواء المختبر حتى لحظة ثقبها بإبرة السحب المزدوجة.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Pre-Cleaned Borosilicate Vials (<10 ppb C), PTFE-Faced Septa & 316L Concentric Needle',
          titleAr: 'قوارير بوروسيليكات منخفضة الكربون (<10 ppb)، سدادات PTFE/سيليكون، وإبرة 316L',
          contentEn:
            'Vials: Pyrogen-free, acid-washed, and baked Type I Borosilicate vials certified < 10 ppb TOC leachables. Needle: Electropolished AISI 316L dual-lumen vent/sample piercing needle minimizing septum coring.',
          contentAr:
            'القوارير: زجاج بوروسيليكات معالج حرارياً ومعتمد أقل من 10 ppb كربون مرتشح. الإبرة: فولاذ 316L مصقول كهربائياً بفتحة موازنة ضغط لمنع الفراغ الداخلي.',
        },
      ],
      specifications: [
        { keyEn: 'Standard Vial Capacity', keyAr: 'سعة القارورة القياسية', valueEn: '40 mL EPA/USP low-TOC vials (up to 64 pos)', valueAr: '40 مل منخفضة الكربون (حتى 64 موضعاً)' },
        { keyEn: 'Carryover Between Runs', keyAr: 'نسبة التلوث المتبادل', valueEn: '< 0.5% with automated DI rinse cycles', valueAr: '< 0.5% مع دورات شطف آلية بالماء النقي' },
      ],
    },
    {
      id: 'toc_tic_sparger_chamber',
      nameEn: 'Acid-Strip Inorganic Carbon (TIC / IC) Removal & Delay Loop',
      nameAr: 'حجرة فصل الكربون غير العضوي ومحلول إزالة الغازات (IC Scrubber / Delay Loop)',
      subtitleEn: 'Isolates inorganic carbonate interference before reporting true organic carbon TOC',
      subtitleAr: 'تستبعد البيكربونات والكربونات الذائبة بدقة لتجنب قراءات كربون عضوي مضللة',
      roleType: 'core',
      visualKey: 'degasser',
      descriptionEn:
        'When samples contain elevated alkalinity or dissolved atmospheric CO₂ (IC >> TOC), directly subtracting IC from TC loses statistical precision. The integrated IC sparge chamber and high-purity gas scrubber purge acidified CO₂ out to vent prior to UV oxidation—allowing Non-Purgeable Organic Carbon (NPOC) determination or dual-channel differential IC + TOC measurement.',
      descriptionAr:
        'في العينات الغنية بالكربونات والبيكربونات الذائبة، يؤدي الطرح الرياضي المباشر إلى تذبذب الدقة؛ لذا تتيح حجرة الطرد الغازية المدمجة تفريغ CO₂ غير العضوي بعد التحميض لقياس الكربون العضوي غير المتطاير (NPOC) بدقة فائقة أو قياس القناتين بالتوازي.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Chemical-Resistant PVDF Manifold & Soda-Lime CO₂ Scrubber Cartridge',
          titleAr: 'مشعب PVDF مقاوم للأحماض وخرطوشة امتصاص CO₂ بجير الصودا',
          contentEn:
            'Manifold: Virgin Polyvinylidene Fluoride (PVDF) inert to phosphoric acid and oxidizing radicals. Gas Scrubber: CO₂/VOC dual-stage soda-lime & activated charcoal cartridge supplying zero-carbon purge air.',
          contentAr:
            'المشعب: PVDF بكر غير نافذ للغازات ومقاوم للأحماض. فلتر الغاز: خرطوشة جير الصودا وكربون منشط لإزالة أي CO₂ من هواء الطرد.',
        },
      ],
      specifications: [
        { keyEn: 'Measurement Modes', keyAr: 'أوضاع القياس المدعومة', valueEn: 'TC − IC (Differential) & NPOC (Acid-Sparge)', valueAr: 'الفرق التفاضلي (TC − IC) وطرد الحمض (NPOC)' },
        { keyEn: 'Max Tolerable IC:TOC Ratio', keyAr: 'أقصى نسبة IC إلى TOC مسموحة', valueEn: 'Up to 50:1 in differential / unlimited in NPOC', valueAr: 'حتى 50:1 تفاضلياً وغير محدودة في وضع NPOC' },
      ],
    },
    {
      id: 'toc_audit_console',
      nameEn: 'GLP / USP <643> SST Validation & 21 CFR Part 11 Controller',
      nameAr: 'وحدة التحكم والتوثيق الدستوري (USP <643> SST & 21 CFR Part 11)',
      subtitleEn: 'Automated Sucrose vs. Benzoquinone recovery math, electronic signatures & audit trail',
      subtitleAr: 'حساب آلي لاختبار صلاحية النظام SST، والتوقيعات الإلكترونية، وسجلات التدقيق المحمية',
      roleType: 'core',
      visualKey: 'workstation',
      descriptionEn:
        'Industrial touchscreen embedded workstation executing automated USP <643> / EP 2.2.44 System Suitability calculations: computing r_e = 100 × (R_ss − R_w)/(R_s − R_w) directly after each Sucrose/1,4-Benzoquinone run. Enforces role-based user access, time-stamped audit trails, and direct LIMS export via Ethernet/USB.',
      descriptionAr:
        'حاسوب تحكم مدمج بشاشة لمس صناعية يحسب آلياً كفاءة الاسترجاع الدستورية لاختبار السكروز وبنزوكوينون وفق USP <643> و EP 2.2.44، ويفرض صلاحيات المستخدمين والتوقيعات الإلكترونية غير القابلة للتعديل وفق FDA 21 CFR Part 11.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Sealed Capacitive Touch Glass, Stainless Bezel & Non-Volatile Audit Memory',
          titleAr: 'شاشة زجاجية سعوية معزولة وإطار فولاذي مقاوم للرذاذ الكيميائي',
          contentEn:
            'Front Interface: IP65 splash-proof chemically toughened glass display framed by powder-coated aluminum alloy with dual Gigabit Ethernet & RS-485 industrial ports.',
          contentAr:
            'الواجهة: زجاج مقسى مقاوم للمذيبات والأحماض بمعيار IP65 وإطار ألمنيوم مؤكسد مع منافذ شبكة LIMS آمنة.',
        },
      ],
      specifications: [
        { keyEn: 'Analysis Cycle Time', keyAr: 'زمن دورة التحليل الواحدة', valueEn: '3.5 – 6.0 minutes per replicate (IC + TOC)', valueAr: '3.5 إلى 6 دقائق لكل عينة مكررة' },
        { keyEn: 'Data Integrity Compliance', keyAr: 'معيار سلامة البيانات', valueEn: 'FDA 21 CFR Part 11 / EU Annex 11 Audit Trail', valueAr: 'متوافق تماماً مع FDA 21 CFR Part 11' },
      ],
    },
  ],
  structuralHotspots: [
    { id: 'hs_toc_uv', x: 0.44, y: 0.36, componentId: 'toc_uv_quartz_reactor', labelEn: 'UV Quartz Reactor', labelAr: 'مفاعل الكوارتز UV', roleType: 'core' },
    { id: 'hs_toc_mem', x: 0.30, y: 0.60, componentId: 'toc_membrane_conductivity_block', labelEn: 'PTFE Membrane Cell', labelAr: 'كتلة غشاء PTFE', roleType: 'core' },
    { id: 'hs_toc_reag', x: 0.16, y: 0.68, componentId: 'toc_reagent_dosing_module', labelEn: 'Acid/Persulfate Pumps', labelAr: 'مضخات الحمض والمؤكسد', roleType: 'core' },
    { id: 'hs_toc_auto', x: 0.78, y: 0.74, componentId: 'toc_autosampler_carousel', labelEn: 'Septum Autosampler', labelAr: 'قرص القوارير التلقائي', roleType: 'core' },
    { id: 'hs_toc_ic', x: 0.44, y: 0.72, componentId: 'toc_tic_sparger_chamber', labelEn: 'TIC Acid Stripper', labelAr: 'فصل الكربون غير العضوي', roleType: 'core' },
    { id: 'hs_toc_ctrl', x: 0.42, y: 0.22, componentId: 'toc_audit_console', labelEn: 'USP <643> Controller', labelAr: 'شاشة التحكم والامتثال', roleType: 'core' },
  ],
  troubleshootingMatrix: [
    {
      faultNameEn: 'USP <643> System Suitability Failure: Low 1,4-Benzoquinone Recovery (< 85%)',
      faultNameAr: 'فشل اختبار صلاحية النظام USP <643>: انخفاض استرجاع 1,4-بنزوكوينون عن 85%',
      rootCauseEn: 'UV lamp 185 nm output decayed after > 4,500 hours, quartz spiral sleeve scaled with iron/silica film, or Na₂S₂O₈ persulfate bottle degraded (> 30 days old).',
      rootCauseAr: 'ضعف شدة إشعاع 185 nm في مصباح UV بعد انتهاء عمره، أو اتساخ أنبوب الكوارتز، أو تحلل محلول بيركبريتات الصوديوم القديم.',
      analyticalImpactEn: 'Instrument oxidizes simple Sucrose near 100% yet under-reports difficult pharmaceutical/aromatics molecules, failing mandatory SST.',
      analyticalImpactAr: 'استرجاع طبيعي للسكروز مع فشل واضح في أكسدة المركبات الحلقية الصعبة، مما يوقف تحرير دفعات المياه الدوائية.',
      correctiveActionEn: 'Replace UV lamp, prepare fresh 15% Na₂S₂O₈ oxidizer, flush quartz spiral with 5% citric/nitric clean cycle, and re-run USP <643> SST.',
      correctiveActionAr: 'استبدال مصباح الأشعة فوق البنفسجية، وتحضير محلول بيركبريتات طازج، وغسل ملف الكوارتز ثم إعادة اختبار SST.',
    },
    {
      faultNameEn: 'Falsely High TOC Blank (> 50 ppb) in Type I Water & Reagent Blank Runs',
      faultNameAr: 'ارتفاع كاذب في قراءات الشاهد والماء فائق النقاء (> 50 ppb)',
      rootCauseEn: 'Laboratory volatile organic vapors (alcohol sanitizer, HPLC solvents) permeated pierced septa or aged peristaltic/resin cartridges leached organic carbon.',
      rootCauseAr: 'امتصاص أبخرة المعقمات الكحولية أو المذيبات المخبرية داخل القوارير مثقوبة السدادة، أو انتهاء صلاحية خراطيش تنقية الماء الداخلي.',
      analyticalImpactEn: 'Purified Water / WFI falsely exceeds the 500 ppb limit or yields excessive R_w blank values.',
      analyticalImpactAr: 'تسجيل ارتفاع كاذب لقيم TOC في المياه النقية ورسوب العينات أو ارتفاع خلفية الشاهد R_w.',
      correctiveActionEn: 'Store septum-capped vials away from alcohol wipes/solvents, use freshly baked low-TOC vials, replace internal DI polishing resin pack, and verify DI loop baseline.',
      correctiveActionAr: 'إبعاد القوارير عن أبخرة الإيثانول، واستخدام قوارير معقمة حرارياً منخفضة الكربون، وتجديد عمود تنقية المياه الداخلي.',
    },
    {
      faultNameEn: 'Elevated IC/TOC Cross-Talk & Acid Breakthrough Across Hydrophobic Membrane',
      faultNameAr: 'تداخل أيوني وارتفاع مضلل في القراءة بسبب تسرّب السائل عبر غشاء PTFE',
      rootCauseEn: 'Surfactants from cleaning-validation swab samples wetted the hydrophobic PTFE pores, or excessive differential back-pressure punctured the 50 µm gas membrane.',
      rootCauseAr: 'احتواء عينات التحقق من التنظيف على منظفات خافضة للتوتر السطحي بللت مسام غشاء التيفلون أو حدوث ثقب مجهري فيه.',
      analyticalImpactEn: 'Acidic H₃PO₄ and persulfate electrolytes cross into the pure sensing loop, spiking conductivity readings off-scale (> 100 ppm artifact).',
      analyticalImpactAr: 'عبور أيونات الحمض والأملاح لخلية التوصيلية مما يتسبب بقراءات شاذة متضخمة لا تمثل الكربون الفعلي.',
      correctiveActionEn: 'Replace the hydrophobic PTFE gas-transfer membrane cassette, flush the internal sensing water loop with Type I water, and dilute high-surfactant cleaning samples.',
      correctiveActionAr: 'استبدال خرطوشة غشاء PTFE، وشطف حلقة القياس الداخلية بالماء فائق النقاء، وتخفيف عينات المنظفات المركزة.',
    },
    {
      faultNameEn: 'High-IC Overload Drift During Hard Water or Alkaline Buffer Analysis',
      faultNameAr: 'تذبذب نتيجة TOC بسبب ارتفاع الكربون غير العضوي (البيكربونات) في العينة',
      rootCauseEn: 'Ratio of Inorganic Carbon (IC) to TOC exceeded 50:1, exhausting phosphoric acid dosing capacity or amplifying subtraction noise in differential mode.',
      rootCauseAr: 'تجاوز نسبة البيكربونات والقلوية أكثر من 50 ضعفاً مقارنة بـ TOC، مما يضعف دقة الطرح التفاضلي (TC − IC).',
      analyticalImpactEn: 'Poor % RSD (> 10%) or occasional negative/erratic TOC outputs in mineral or buffered media.',
      analyticalImpactAr: 'تذبذب كبير في التكرارية (% RSD > 10%) أو ظهور قيم مضللة/سالبة في المحاليل المنظمة والقلوية.',
      correctiveActionEn: 'Switch instrument method from Differential (TC − IC) to Acid-Sparge NPOC mode and verify H₃PO₄ reagent flow keeps sample pH < 2.0.',
      correctiveActionAr: 'تحويل وضع التحليل إلى الطرد الحمضي (NPOC) وضمان ضخ كافٍ من حمض الفوسفوريك لخفض pH < 2.0.',
    },
    {
      faultNameEn: 'Autosampler Carryover (> 2%) After High-Concentration Cleaning Swab Sample',
      faultNameAr: 'استمرار أثر العينة السابقة (Carryover > 2%) بعد عينات التحقق من التنظيف عالية التركيز',
      rootCauseEn: 'Insufficient inter-sample Type I water rinse volume or viscous API/excipient film adsorbed inside FEP sample transfer tubing.',
      rootCauseAr: 'عدم كفاية دورة الشطف بين العينات أو التصاق بقايا لزجة من المواد الدوائية على جدران أنابيب السحب.',
      analyticalImpactEn: 'Subsequent low-ppb WFI or blank samples show steadily decaying elevated TOC memory peaks.',
      analyticalImpactAr: 'تلوث العينات اللاحقة منخفضة التركيز بقيم متناقصة تدريجياً تؤدي لرفض عينات نظيفة.',
      correctiveActionEn: 'Enable 3× automated acidified DI rinse flushes after samples > 5 ppm C and arrange sample sequences from lowest to highest concentration.',
      correctiveActionAr: 'تفعيل 3 دورات شطف آلية بالماء النقي المحمّض بعد كل عينة مرتفعة التركيز، وترتيب تسلسل الحقن من الأقل تركيزاً إلى الأعلى.',
    },
  ],
};

/**
 * ============================================================================
 * 5. OPTICAL LUMINESCENCE (LDO) & POLAROGRAPHIC DISSOLVED OXYGEN / BOD METER
 * ============================================================================
 * Standard Pharmacopeial & International References:
 * - ISO 17289 Water Quality — Determination of Dissolved Oxygen (Optical Sensor Method)
 * - ISO 5814 / EN 25814 Electrochemical Probe Method (Clark Polarographic)
 * - ASTM D888 Standard Test Methods for Dissolved Oxygen in Water
 * - Standard Methods 4500-O (Membrane Electrode & Optical Luminescence)
 */
export const GENERIC_DISSOLVED_OXYGEN_METER_DATA: Instrument = {
  id: 'generic_dissolved_oxygen_meter',
  nameEn: 'Optical Luminescence (LDO) & Polarographic Dissolved Oxygen / BOD Meter',
  nameAr: 'جهاز قياس الأكسجين المذاب البصري والكهروكيميائي (Optical LDO & BOD Meter)',
  techniqueEn: 'Dynamic Fluorescence Lifetime Quenching (Stern–Volmer) & Clark Membrane Amperometry',
  techniqueAr: 'القياس البصري بإخماد الوميض الضوئي (Stern–Volmer LDO) والأمبيرومترية القطبية (Clark Cell)',
  taglineEn: '0.00 – 50.00 mg/L O₂ (0–500% Sat) • Zero-Flow LDO Cap • Barometric & Salinity Comp • ISO 17289 / ASTM D888',
  taglineAr: 'مدى 0.00–50.00 mg/L O₂ • مستشعر بصري لا يستهلك الأكسجين • تعويض بارومتري وملحي • مطابق لـ ISO 17289',
  descriptionEn:
    'A dual-technology laboratory Dissolved Oxygen (DO) and 5-Day Biochemical Oxygen Demand (BOD₅) workstation integrating both modern Optical Luminescence (LDO) and classical Clark Polarographic amperometric sensing per ISO 17289 and ASTM D888. In LDO optical mode, a blue LED excites a Platinum-Porphyrin or Ruthenium luminophore embedded inside an oxygen-permeable silicone cap; molecular O₂ collides dynamically with excited dye states, shortening fluorescence lifetime proportionally without consuming oxygen or requiring sample stirring—ideal for sealed 300 mL BOD glass bottles, pharmaceutical purified-water deaeration checks, and beverage headspace QA. An integrated barometer and salinity compensation yield accuracy to ±0.1 mg/L.',
  descriptionAr:
    'محطة مخبرية مزدوجة التقنية لقياس الأكسجين المذاب (DO) والطلب البيوكيميائي للأكسجين (BOD₅) وفق المعيار الدولي ISO 17289 و ASTM D888. تعتمد التقنية البصرية الحديثة (Optical LDO) على إثارة صبغة بلاتينيوم-بورفيرين بضوء LED أزرق؛ حيث يؤدي تصادم جزيئات الأكسجين المذاب مع الصبغة المثارة إلى إخماد زمن التألق الضوئي وفق معادلة ستيرن–فولمر دون أي استهلاك للأكسجين ودون حاجة لتحريك العينة داخل قوارير BOD الزجاجية المغلقة (300 مل). كما يدعم الجهاز مسابير كلارك الكهروكيميائية (Clark Cell) مع تعويض آلي للضغط البارومتري والملوحة.',
  workflowStepsEn: [
    'Sensor Cap Check & Hydration: Inspect the Pt-porphyrin LDO optical sensing foil for scratches or biofilm; hydrate for 15 minutes in tap water (no electrolyte refilling required for LDO; verify KCl fill & PTFE membrane on standby Clark probes).',
    '100% Water-Saturated Air Calibration: Place the probe inside the moistened calibration sleeve or BOD bottle neck above 10 mL water without touching liquid; allow internal barometer (mmHg/hPa) and thermistor to stabilize 100.0% saturation.',
    'Zero-Oxygen Check (Sodium Sulfite): Periodically verify 0.00 mg/L zero point in freshly prepared saturated Sodium Sulfite (Na₂SO₃) + trace CoCl₂ oxygen-scavenger solution.',
    'Barometric Pressure & Salinity Entry: Confirm automatic built-in barometer reading (e.g., 1013.2 hPa) and enter sample salinity (0.0–50.0 ppt) using Weiss solubility equations before measuring brines or fermentation broths.',
    'Zero-Flow Immersion in 300 mL BOD Bottle: Insert the self-sealing tapered LDO probe directly into a bubble-free 300 mL glass BOD bottle, measure Initial DO₀, incubate 5 days at 20.0 ± 1.0 °C, and log Final DO₅.',
    'Clean Storage & Cap Replacement: Rinse tip gently with DI water and keep sensor cap inside a damp storage sleeve (or humidified chamber) to prevent desiccation cracking; replace RFID-tagged LDO cap annually.',
  ],
  workflowStepsAr: [
    'فحص الغطاء البصري والترطيب: فحص طبقة الوميض في غطاء LDO للتأكد من خلوها من الخدوش والترسبات ونقعها 15 دقيقة (بدون محاليل تعبئة في التقنية البصرية، مع فحص KCl عند استخدام مسبار كلارك التقليدي).',
    'المعايرة في الهواء المشبع ببخار الماء (100% Saturation): وضع المسبار داخل غرفة المعايرة المرطبة أو عنق قارورة تحوي طبقة رقيقة من الماء دون ملامستها حتى استقرار البارومتر والحساس الحراري عند 100.0%.',
    'التحقق الدوري من نقطة الصفر (Zero-DO Verification): غمر المسبار في محلول كبريتيت الصوديوم الطازج (Na₂SO₃) للتأكد من استقرار قراءة 0.00 mg/L.',
    'ضبط التعويض البارومتري والملوحة: تفعيل البارومتر المدمج وإدخال نسبة الملوحة (ppt) لتصحيح ذوبانية الأكسجين وفق معادلات وايس الدستورية.',
    'القياس الساكن داخل قوارير BOD (300 مل): إدخال المسبار البصري المخروطي داخل قارورة BOD الخالية من الفقاعات لتسجيل DO₀ ثم إعادة القراءة بعد الحضن 5 أيام عند 20 °C لحساب قيمة BOD₅.',
    'التخزين الرطب واستبدال الغطاء الذكي: غسل رأس المسبار بالماء المقطر وحفظه في غمد مرطب دون فرك السطح المضيء، وتبديل غطاء LDO المزود بشريحة معايرة دورياً.',
  ],
  components: [
    {
      id: 'do_ldo_luminophore_cap',
      nameEn: 'Pt-Porphyrin Luminophore Optical LDO Sensing Cap & Dual-LED Optics',
      nameAr: 'غطاء استشعار الوميض البصري LDO (صبغة Pt-Porphyrin وعدسات الإثارة المزدوجة)',
      subtitleEn: 'Measures Stern–Volmer phase shift / luminescence lifetime with zero O₂ consumption or flow requirement',
      subtitleAr: 'يقيس تغير زمن إخماد الوميض الضوئي دون استهلاك للأكسجين ودون حاجة لتحريك العينة',
      roleType: 'core',
      visualKey: 'detector',
      descriptionEn:
        'A snap-on optical cartridge housing an oxygen-permeable polydimethylsiloxane (PDMS) membrane doped with immobilized Platinum(II) or Ruthenium porphyrin luminophore complexes and covered by an opaque carbon-black optical isolation layer. A modulated 470 nm blue LED excites the dye into emitting ~650 nm red luminescence; a reference red LED corrects optical drift, and a photodiode measures phase delay Δφ governed by the Stern–Volmer equation (τ₀/τ = 1 + K_sv[O₂]).',
      descriptionAr:
        'خرطوشة بصرية قابلة للتبديل تحتوي على مصفوفة سيليكون منفذة للأكسجين ومشبعة بمجمّع البلاتينيوم-بورفيرين المحمي بطبقة عازلة سوداء تمنع تداخل الإضاءة الخارجية أو فلورة العينة. يبث صمام LED أزرق (470 nm) ومضات مثيرة للصبغة فتُصدر إشعاعاً أحمر (650 nm) يتناقص عمره الزمني تناسبياً مع تركيز O₂ وفق معادلة ستيرن–فولمر.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Pt-Porphyrin Silicone Matrix, Carbon-Black Optical Barrier & Sapphire Window',
          titleAr: 'مصفوفة سيليكون بصبغة Pt-Porphyrin، حاجز أسود معتم، ونافذة ياقوت (Sapphire)',
          contentEn:
            'Optics & Foil: Synthetic Sapphire optical window sealed against stainless barrel, topped by a UV-stabilized PDMS silicone sensing layer + black hydrophobic silicone overcoat that blocks ambient light and sample color interference while admitting dissolved O₂ molecules.',
          contentAr:
            'النافذة والطبقة: نافذة ياقوتية صناعية مقاومة للخدش مغطاة بغشاء سيليكون PDMS حامل للصبغة وفوقه طبقة حماية معتمة كربونية تمنع تداخل ألوان العينة أو إضاءة المختبر.',
        },
      ],
      specifications: [
        { keyEn: 'Excitation / Emission λ', keyAr: 'أطوال الإثارة والانبعاث', valueEn: 'Blue LED 470 nm → Red Luminescence 650 nm', valueAr: 'إثارة زرقاء 470 nm ← وميض أحمر 650 nm' },
        { keyEn: 'Minimum Stirring Flow', keyAr: 'سرعة تدفق العينة المطلوبة', valueEn: '0.00 cm/s (True Static Zero-Flow Sensing)', valueAr: 'صفر سم/ث (يعمل في العينات الساكنة تماماً)' },
        { keyEn: 'Cap Memory & Lifetime', keyAr: 'ذاكرة الغطاء وعمره التشغيلي', valueEn: 'Factory RFID cal curve • 12–24 months typical', valueAr: 'شريحة معايرة RFID مدمجة • 12–24 شهراً' },
      ],
    },
    {
      id: 'do_clark_polarographic_cell',
      nameEn: 'Secondary Clark-Type Polarographic Cell (Au Cathode / Ag Anode)',
      nameAr: 'مسبار كلارك القطبي الثانوي (مهبط ذهب / مصعد فضة وغشاء PTFE)',
      subtitleEn: 'Classical ISO 5814 electrochemical O₂ reduction cell for rapid high-temperature or solvent checks',
      subtitleAr: 'خلية أمبيرومترية تقليدية لاختزال الأكسجين عبر غشاء PTFE عند -700 mV وفق ISO 5814',
      roleType: 'optional_config',
      visualKey: 'flow_cell',
      descriptionEn:
        'Mounted alongside the optical probe in the standby rack for classical pharmacopeial/ISO 5814 cross-verification and heated streams > 50 °C. Polarized at −0.68 V, dissolved oxygen diffuses across a 25 µm PTFE/FEP membrane and reduces electrochemically at a micro-gold cathode (O₂ + 2H₂O + 4e⁻ → 4OH⁻), producing microampere current proportional to O₂ partial pressure.',
      descriptionAr:
        'مسبار أمبيرومتري ثانوي يوضع في حامل الصيانة للتحقق المقارن وفق ISO 5814. يطبق جهد استقطاب (-0.68 فولت) بين مهبط ذهبي نقي ومصعد فضي داخل إلكتروليت KCl مخفف خلف غشاء PTFE بسمك 25 ميكرون، فيتولد تيار ميكروأمبيري يتناسب خطياً مع الضغط الجزئي للأكسجين المذاب.',
      informationSections: [
        {
          id: 'materials',
          titleEn: '99.99% Pure Gold Cathode, Ag/AgCl Anode, PTFE Gas Membrane & 1 M KCl Gel',
          titleAr: 'مهبط ذهب نقي، مصعد فضة، غشاء PTFE بسماكة 25 µm، وإلكتروليت KCl',
          contentEn:
            'Electrodes & Barrier: High-purity micro-machined Gold (Au) disc cathode paired with massive Chloridized Silver (Ag/AgCl) anode inside alkaline buffered KCl fill behind a stretch-tensioned 25 µm PTFE oxygen diffusion membrane.',
          contentAr:
            'الأقطاب والحاجز: قرص ذهب مصقول كمهبط ومصعد فضي كبير داخل محلول KCl محمي بغشاء تيفلون بسمك 25 ميكرون ومثبت بحلقة مطاطية Viton.',
        },
      ],
      specifications: [
        { keyEn: 'Polarization Voltage', keyAr: 'جهد الاستقطاب المطبق', valueEn: '-680 mV DC (Au vs. Ag/AgCl)', valueAr: '-680 ميلي فولت مستمر' },
        { keyEn: 'Flow Requirement (Clark)', keyAr: 'التدفق اللازم لمسبار كلارك', valueEn: '≥ 15 cm/s (via built-in BOD impeller)', valueAr: '≥ 15 سم/ث عبر مروحة تحريك BOD' },
      ],
    },
    {
      id: 'do_bod_bottle_taper_neck',
      nameEn: '300 mL Borosilicate BOD Bottle & Self-Sealing Tapered Probe Collar',
      nameAr: 'قارورة BOD زجاجية (300 مل) مع طوق الإغلاق المخروطي للمسبار',
      subtitleEn: 'Prevents atmospheric O₂ intrusion during 5-day 20 °C BOD₅ incubation & initial/final readings',
      subtitleAr: 'تمنع تسرب الأكسجين الجوي أثناء الحضن لمدة 5 أيام والقياس المباشر دون فقاعات هوائية',
      roleType: 'core',
      visualKey: 'column',
      descriptionEn:
        'A standardized 300 mL borosilicate glass Biochemical Oxygen Demand (BOD) bottle featuring a flared water-seal lip and numbered serialization. Its matching tapered POM/PTFE cone collar around the LDO probe seals directly into the ground-glass bottle neck (24/40 flare), allowing direct zero-flow initial DO₀ and post-incubation DO₅ readings without oxygen uptake from laboratory air.',
      descriptionAr:
        'قارورة زجاجية معيارية سعة 300 مل مزودة بشفة علوية مائلة مانعة للهواء (Water Seal) وترقيم دائم لمتابعة الطلب الحيوي للأكسجين. يطابق القطر المخروطي لمسبار LDO عنق القارورة ليغلقها بإحكام أثناء القياس الساكن دون التقاط فقاعات أو اختلاط بالهواء.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Wheaton Type I Borosilicate 3.3 Glass & Tapered Ground-Glass / PTFE Collar',
          titleAr: 'زجاج بوروسيليكات 3.3 مصنفر العنق وطوق إغلاق PTFE مخروطي',
          contentEn:
            'Bottle & Seal: Low-expansion Type I Borosilicate 3.3 glass (autoclavable at 121 °C, non-adsorptive to trace organics) paired with precision-ground neck and inert PTFE/Delrin probe sealing collar.',
          contentAr:
            'الزجاج والختم: زجاج بوروسيليكات من الدرجة الأولى قابل للتعقيم البخاري مع عنق مصنفر وطوق مسبار من الديلرين/PTFE يمنع تبادل الغازات.',
        },
      ],
      specifications: [
        { keyEn: 'Standard BOD Volume', keyAr: 'سعة قارورة BOD القياسية', valueEn: '300 mL nominal (160 × 69 mm OD)', valueAr: '300 مل قياسية بأرقام متسلسلة' },
        { keyEn: 'BOD₅ Incubation Temp', keyAr: 'حرارة التحضين المعيارية', valueEn: '20.0 ± 1.0 °C for 5 days (dark)', valueAr: '20.0 ± 1.0 °C لمدة 5 أيام في الظلام' },
      ],
    },
    {
      id: 'do_barometric_salinity_engine',
      nameEn: 'MEMS Atmospheric Barometer & Salinity Compensation Engine',
      nameAr: 'حساس الضغط الجوي البارومتري (MEMS) ومحرك تعويض الملوحة والحرارة',
      subtitleEn: 'Corrects O₂ saturation solubility across altitude, weather fronts, and high-TDS brines',
      subtitleAr: 'يصحح ذوبانية الأكسجين النظري تلقائياً تبعاً للارتفاع الجغرافي والضغط الجوي والملوحة',
      roleType: 'core',
      visualKey: 'mixer',
      descriptionEn:
        'Oxygen probes sense partial pressure (pO₂) rather than mass concentration directly. An internal solid-state MEMS piezoresistive barometer (450–1,100 hPa) combined with a probe-tip NTC thermistor and salinity input solves the Benson & Krause / Weiss solubility equations—converting % saturation accurately into mg/L (ppm) even at high elevation or in saline fermentation broths.',
      descriptionAr:
        'نظراً لأن مسابير الأكسجين تستجيب للضغط الجزئي (pO₂) وليس للتركيز الكتلي مباشرة، يدمج الجهاز حساس ضغط بارومتري صلب (MEMS) مع حساس حرارة ومعامل الملوحة لحل معادلات بنسون–كراوس وايس وتحويل النسبة المئوية للتشبع بدقة إلى ملغ/لتر عند أي ارتفاع أو تركيز ملحي.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Piezoresistive Silicon MEMS Barometer & Stainless-Sheathed NTC Thermistor',
          titleAr: 'حساس بارومتري سيليكوني MEMS وحساس حرارة مغلف بفولاذ 316L',
          contentEn:
            'Sensors: Factory-calibrated silicon piezoresistive absolute pressure transducer behind hydrophobic vent membrane plus fast-response 316L/Titanium-encapsulated NTC 30 kΩ temperature element.',
          contentAr:
            'الحساسات: محول ضغط مطلق MEMS محمي بغشاء مسامي، مع عنصر حرارة NTC سريع الاستجابة مغلف بالتيتانيوم أو فولاذ 316L.',
        },
      ],
      specifications: [
        { keyEn: 'Barometric Pressure Range', keyAr: 'مجال الضغط الجوي المقاس', valueEn: '450 – 1,100 hPa (337 – 825 mmHg, ±1.5 hPa)', valueAr: '450 – 1,100 هكتوباسكال (±1.5 hPa)' },
        { keyEn: 'Salinity Compensation', keyAr: 'مجال تعويض الملوحة', valueEn: '0.0 to 70.0 ppt (manual or conductivity-linked)', valueAr: '0.0 إلى 70.0 جزء بالألف (ppt)' },
      ],
    },
    {
      id: 'do_articulated_probe_arm',
      nameEn: '316L / Titanium Probe Body & Counterbalanced BOD Stand Arm',
      nameAr: 'هيكل المسبار التيتانيومي وذراع الحامل المرن لمراقبة BOD',
      subtitleEn: 'Ergonomic vertical lowering into 300 mL glass bottles with corrosion-proof IP68 probe housing',
      subtitleAr: 'ذراع موزون يسمح بإنزال المسبار عمودياً داخل قوارير BOD وحماية مسبار IP68 ضد الصدأ',
      roleType: 'core',
      visualKey: 'autosampler',
      descriptionEn:
        'A weighted aluminum benchtop stand with an articulated spring-balanced probe arm engineered specifically to plunge cleanly straight down into narrow-neck BOD bottles without striking rims or entrapping air under the flat optical sensing cap.',
      descriptionAr:
        'حامل مخبري ثقيل القاعدة مزود بذراع مفصلي موزون بنابض يسهل إنزال المسبار رأسياً باستقامة تامة داخل عنق قوارير BOD الضيقة دون اصطدام أو احتجاز فقاعات هوائية أسفل الغشاء البصري.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Passivated 316L Stainless Probe Barrel & Anodized Counterbalanced Arm',
          titleAr: 'جسم مسبار من فولاذ 316L وذراع حامل من الألمنيوم المؤكسد',
          contentEn:
            'Probe Barrel: Seamless AISI 316L stainless steel / Grade 2 Titanium (IP68 waterproof to 10 m) preventing saline pitting in wastewater or marine samples; Viton dual O-ring cord grip.',
          contentAr:
            'المسبار: أسطوانة غير ملحومة من فولاذ 316L أو التيتانيوم مقاومة للتآكل في مياه الصرف والبحر بمعيار غمر IP68.',
        },
      ],
      specifications: [
        { keyEn: 'Probe Ingress Rating', keyAr: 'حماية المسبار ضد الغمر', valueEn: 'IP68 Waterproof (1.5–10 m immersion rated)', valueAr: 'مقاوم للغمر الكامل IP68' },
        { keyEn: 'Probe Diameter', keyAr: 'قطر المسبار القياسي', valueEn: '12.0 mm / 15.8 mm (fits 24/40 BOD neck)', valueAr: '12.0 / 15.8 مم يطابق عنق قارورة BOD' },
      ],
    },
    {
      id: 'do_digital_controller',
      nameEn: 'Dual-Readout OLED DO/BOD₅ Processor & Water-Saturated Cal Sleeve',
      nameAr: 'وحدة المعالجة الرقمية وحاسبة BOD₅ التلقائية بشاشة OLED',
      subtitleEn: 'Displays mg/L O₂, % saturation, temperature & 5-day BOD calculation with GLP audit lock',
      subtitleAr: 'تعرض التركيز بـ mg/L ونسبة التشبع والحرارة وتحسب BOD₅ آلياً مع سجل GLP',
      roleType: 'core',
      visualKey: 'workstation',
      descriptionEn:
        'High-contrast benchtop console processing phase-shift signals from the digital LDO probe (via noise-immune digital interface) or microampere current from Clark cells. Automates BOD₅ dilution calculations, seed corrections, and min/max saturation validation against USP/EP and ISO 17289 water-quality criteria.',
      descriptionAr:
        'وحدة التحكم المخبرية عالية التباين التي تعالج إشارة الطور البصرية الرقمية خالية الضجيج أو تيار مسبار كلارك، وتجري آلياً حسابات تخفيف BOD₅ وتصحيح البكتيريا البذرية وتوثق المعايرات بتاريخها والضغط الجوي المصاحب.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Glass-Filled Polycarbonate Housing & IP54 Chemically Sealed Keypad',
          titleAr: 'هيكل بولي كربونات مقوى بالألياف ولوحة مفاتيح معزولة IP54',
          contentEn:
            'Enclosure: Impact-resistant PBT/PC polymer housing paired with solvent-resistant membrane keypad and recessed 5-pin stainless bayonet / BNC connector.',
          contentAr:
            'الهيكل: بولي كربونات مقوى مقاوم للرطوبة والانسكابات الكيميائية مع موصل بايونيت معدني محكم ضد الأكسدة.',
        },
      ],
      specifications: [
        { keyEn: 'DO Measuring Range', keyAr: 'مدى قياس الأكسجين المذاب', valueEn: '0.00 to 50.00 mg/L (0.0 – 500.0% Sat)', valueAr: '0.00 إلى 50.00 mg/L (حتى 500% تشبع)' },
        { keyEn: 'Accuracy (LDO Mode)', keyAr: 'دقة القياس في الوضع البصري', valueEn: '± 0.1 mg/L (0–8 mg/L) | ± 0.2 mg/L (>8 mg/L)', valueAr: '± 0.1 mg/L حتى 8 mg/L و ± 0.2 mg/L أعلاه' },
        { keyEn: 'Data & GLP Logging', keyAr: 'التخزين وبروتوكولات GLP', valueEn: '5,000 GLP points w/ barometric stamp & USB', valueAr: '5,000 سجل موثق بالضغط الجوي و USB' },
      ],
    },
  ],
  structuralHotspots: [
    { id: 'hs_do_ldo', x: 0.62, y: 0.56, componentId: 'do_ldo_luminophore_cap', labelEn: 'Optical LDO Sensor', labelAr: 'المستشعر البصري LDO', roleType: 'core' },
    { id: 'hs_do_clark', x: 0.88, y: 0.58, componentId: 'do_clark_polarographic_cell', labelEn: 'Clark Au/Ag Probe', labelAr: 'مسبار كلارك القطبي', roleType: 'optional_config' },
    { id: 'hs_do_bod', x: 0.62, y: 0.78, componentId: 'do_bod_bottle_taper_neck', labelEn: '300 mL BOD Bottle', labelAr: 'قارورة BOD (300 مل)', roleType: 'core' },
    { id: 'hs_do_baro', x: 0.24, y: 0.42, componentId: 'do_barometric_salinity_engine', labelEn: 'MEMS Barometer', labelAr: 'البارومتر والملوحة', roleType: 'core' },
    { id: 'hs_do_arm', x: 0.50, y: 0.36, componentId: 'do_articulated_probe_arm', labelEn: 'Probe Arm & 316L Body', labelAr: 'حامل المسبار 316L', roleType: 'core' },
    { id: 'hs_do_ctrl', x: 0.22, y: 0.58, componentId: 'do_digital_controller', labelEn: 'OLED BOD Console', labelAr: 'شاشة القياس والتحليل', roleType: 'core' },
  ],
  troubleshootingMatrix: [
    {
      faultNameEn: 'Falsely High DO Readout After Dry Air Calibration (Incorrect 100% Calibration Slope)',
      faultNameAr: 'قراءة مرتفعة كاذبة للأكسجين المذاب بعد المعايرة في هواء جاف غير مشبع بالبخار',
      rootCauseEn: 'Analyst calibrated the LDO probe in dry room air (50% RH) instead of 100% water-saturated air or air-saturated water; water vapor pressure difference shifted span by ~2–3%.',
      rootCauseAr: 'إجراء معايرة الـ 100% في هواء الغرفة الجاف بدلاً من الغمد المرطب المشبع ببخار الماء (100% RH)، مما أحدث انحرافاً في ضغط بخار الماء.',
      analyticalImpactEn: 'All subsequent mg/L readings read 2–4% too high, invalidating oxygen-scavenger deaeration tests.',
      analyticalImpactAr: 'انحراف جميع القياسات بنسبة +2% إلى +4% وفشل اختبارات نزع الأكسجين في المياه الصيدلانية.',
      correctiveActionEn: 'Wet the calibration sleeve sponge cleanly (no droplets on sensor foil), seal probe inside for 10 minutes until thermal equilibrium, and recalibrate 100.0%.',
      correctiveActionAr: 'ترطيب إسفنجة غرفة المعايرة بالماء المقطر دون تبلل مباشر لسطح المسبار، والانتظار 10 دقائق للاتزان الحراري ثم إعادة المعايرة.',
    },
    {
      faultNameEn: 'Sluggish Response & Negative Bias (> 5 min to stabilize) in LDO Optical Mode',
      faultNameAr: 'بطء شديد في الاستجابة (> 5 دقائق) أو قراءة منخفضة كاذبة في المسبار البصري',
      rootCauseEn: 'Grease, biofilm, or mineral scale fouled the black optical membrane or micro-air bubbles remained trapped under the flat luminophore tip inside the BOD bottle.',
      rootCauseAr: 'تراكم طبقة دهنية أو حيوية/كلسية على الغطاء الأسود للمسبار، أو احتجاز فقاعة هواء تحت سطحه المستوي داخل قارورة BOD.',
      analyticalImpactEn: 'Delayed O₂ diffusion causes premature auto-lock readings off by 0.5–1.5 mg/L.',
      analyticalImpactAr: 'تأخر وصول الأكسجين للصبغة مما يعطي قياساً خاطئاً ومبتوراً بانحراف 0.5–1.5 mg/L.',
      correctiveActionEn: 'Tap probe gently at a 45° angle when immersing to shed bubbles, rinse gently with warm mild soap + DI water (never abrasive wipes or acetone!), or replace aged sensor cap.',
      correctiveActionAr: 'إدخال المسبار بزاوية مائلة ثم تسويته لطرد الفقاعات، وغسله بمنظف لطيف وماء مقطر دون فرك خشن أو مذيبات عضوية.',
    },
    {
      faultNameEn: 'Erratic Clark Probe Readings & Missing Flow Compensation in Polarographic Mode',
      faultNameAr: 'تذبذب وهبوط مستمر لقراءة مسبار كلارك القطبي داخل العينة الساكنة',
      rootCauseEn: 'Polarographic cathode consumes O₂ continuously, depleting the stationary boundary layer unless sample velocity ≥ 15 cm/s, or silver anode tarnished / electrolyte dried out.',
      rootCauseAr: 'استهلاك مهبط الذهب للأكسجين في المحيط المباشر عند غياب التحريك (أقل من 15 سم/ث)، أو جفاف محلول KCl وتأكسد مصعد الفضة.',
      analyticalImpactEn: 'Readout drops continuously toward zero even in air-saturated water whenever stirring stops.',
      analyticalImpactAr: 'تناقص تدريجي مستمر في قراءة الأكسجين حتى في العينات المشبعة بالهواء بمجرد توقف التحريك.',
      correctiveActionEn: 'Switch to zero-flow Optical LDO probe for static BOD bottles, or turn on BOD impeller stirrer, polish Ag anode, refill fresh KCl gel, and fit a new 25 µm PTFE cap.',
      correctiveActionAr: 'التحويل إلى مسبار LDO البصري للعينات الساكنة، أو تشغيل مروحة التحريك وتنظيف المصعد وتجديد غشاء PTFE ومحلول KCl.',
    },
    {
      faultNameEn: 'False Super-Saturation (> 115%) in Saline / Bioreactor Media',
      faultNameAr: 'قراءة مغلوطة في المحاليل المالحة ومفاعلات التخمير (> 115% أو mg/L مبالغ فيها)',
      rootCauseEn: 'Meter salinity setting left at 0.0 ppt while testing 35 ppt seawater or concentrated fermentation broth; true O₂ solubility is ~20% lower in brine.',
      rootCauseAr: 'بقاء معامل الملوحة مضبوطاً على صفر رغم احتواء العينة على أملاح مذابة (35 ppt)، مما يهمل أثر التمليح الطارد للأكسجين.',
      analyticalImpactEn: 'Reported mg/L overestimates true dissolved oxygen content by 15%–25% even though % saturation is accurate.',
      analyticalImpactAr: 'تضخم تركيز الأكسجين المبلغ عنه بنسبة 15–25% رغم صحة نسبة الضغط الجزئي للتشبع.',
      correctiveActionEn: 'Measure sample conductivity or TDS in CH-PH-02 and enter the exact salinity (ppt) into the DO meter menu before logging concentration.',
      correctiveActionAr: 'قياس التوصيلية أو الأملاح الكلية وإدخال قيمة الملوحة الفعلية (ppt) في إعدادات الجهاز لتصحيح الذوبانية.',
    },
    {
      faultNameEn: 'Negative BOD₅ or > 100% Dilution Water Blank Depletion',
      faultNameAr: 'فشل اختبار الشاهد المائي في BOD₅ أو ظهور نتائج BOD سالبة',
      rootCauseEn: 'BOD incubator drifted outside 20.0 ± 1.0 °C, residual chlorine or copper contaminated dilution water, or bottle water-seal evaporated during the 5-day incubation.',
      rootCauseAr: 'انحراف حرارة الحاضنة عن 20 °C، أو وجود بقايا كلور/نحاس في ماء التخفيف، أو جفاف الختم المائي لعنق القارورة خلال الأيام الخمسة.',
      analyticalImpactEn: 'Invalidates entire 5-day BOD₅ batch per Standard Methods 5210 B (blank depletion > 0.20 mg/L).',
      analyticalImpactAr: 'رفض الدفعة الكاملة لاختبار BOD₅ وفق المعيار القياسي لتجاوز استنزاف الشاهد حد 0.20 mg/L.',
      correctiveActionEn: 'Use ultrapure chlorine-free aerated BOD dilution water buffered at pH 7.0–7.2, fit plastic evaporation caps over bottle water seals, and verify 20.0 °C calibration.',
      correctiveActionAr: 'تحضير ماء تخفيف منقى ومهوّى خالٍ من الكلور ومنظم عند pH 7.0–7.2، وتركيب أغطية منع التبخر فوق ختم القوارير.',
    },
  ],
};

/**
 * ============================================================================
 * 6. PRECISION CIRCULATING THERMOSTATIC CALIBRATION WATER BATH (25.0 °C)
 * ============================================================================
 * Standard Pharmacopeial & International References:
 * - USP <791> pH (Standardization & Sample Equilibration at 25.0 ± 2 °C / ± 0.1 °C)
 * - USP <645> Water Conductivity (25.0 °C Reference Standards & Stage 2 Temperature Equilibrium)
 * - DIN 12876 / ISO 17025 Calibration Bath Stability Specifications
 * - ASTM D1125 Standard Test Methods for Electrical Conductivity and Resistivity of Water
 */
export const GENERIC_THERMOSTATIC_WATER_BATH_DATA: Instrument = {
  id: 'generic_thermostatic_water_bath',
  nameEn: 'Precision Circulating Thermostatic Calibration Water Bath (25.0 °C)',
  nameAr: 'الحمام المائي الحراري الدوراني للمعايرة (Thermostatic Calibration Water Bath 25.0 °C)',
  techniqueEn: 'PID Immersion Circulation & Forced-Convection Isothermal Buffer/KCl Equilibration',
  techniqueAr: 'التدوير الحراري المضبوط بتقنية PID لتحقيق الاتزان الحراري الدقيق (25.00 ± 0.03 °C)',
  taglineEn: '25.00 ± 0.03 °C Stability • 316L Electropolished Tank • Gable Condensation Lid • USP <791> / <645> / DIN 12876',
  taglineAr: 'ثبات حراري ± 0.03 °C • حوض فولاذي 316L • غطاء هرمي مانع للتقطير • مطابق لـ USP <791> و <645> و DIN 12876',
  descriptionEn:
    'A dedicated metrological isothermal water bath engineered specifically for the pH & Conductivity suite (CH-ROOM-06) to equilibrate NIST-traceable pH buffers (pH 4.01, 7.00, 10.01), certified KCl conductivity standards (84 / 1413 µS/cm), and USP <645> Stage 2 water samples to strictly controlled 25.00 ± 0.03 °C. Because the electrical conductivity of KCl shifts ~2.0%/°C and pH borate/phthalate buffers shift up to 0.01–0.02 pH/°C without strict isothermal equilibrium, a digital PID immersion circulator with duplex Pt100 probes, centrifugal impeller, and sloped gable polycarbonate lid eliminates thermal stratification across the bath.',
  descriptionAr:
    'حمام مائي دوراني مخصص لمعايرة الأقطاب الكهروكيميائية في غرفة الأس الهيدروجيني والتوصيلية (CH-ROOM-06) لرفع أو خفض حرارة بفرات المعايرة المعتمدة (pH 4.01 و 7.00 و 10.01) ومحاليل KCl القياسية (84 / 1413 µS/cm) وعينات المرحلة الثانية من USP <645> وتثبيتها بدقة عند 25.00 ± 0.03 °C. ونظراً لأن التوصيلية تتغير بمعدل ~2% لكل درجة مئوية، فإن التدوير الميكانيكي المستمر ونظام التحكم PID المزدوج بحساسات Pt100 يضمنان تجانساً حرارياً تاماً خالياً من التدرج الحراري.',
  workflowStepsEn: [
    'Bath Filling & Algicide Protection: Fill the 316L stainless tank with distilled or Type II deionized water (never raw chloride tap water that corrodes stainless welds, nor unbuffered ultrapure water that pits brass fittings) to 30 mm below rim.',
    '25.00 °C PID Setpoint & Over-Temperature Safety Cutout: Set digital PID controller to 25.00 °C (DIN 12876 Class I/III) and adjust the independent mechanical capillary Safety Limit thermostat to 40–50 °C (or 5 °C above setpoint).',
    'Buffer & KCl Bottle Immersion Depth Verification: Place sealed NIST pH buffer flasks, KCl standards, and sample tubes on the perforated 316L submerged tray so liquid levels sit below the bath water line for 20–30 minutes.',
    'Spatial Uniformity & Calibrated Reference Check: Verify bath water temperature using an ISO 17025 calibrated digital reference thermometer before initiating USP <791> or <645> electrode calibration.',
    'Low-Level & Pump Protection Guard: Confirm water level remains safely above the minimum float switch and immersion heater coils during extended shifts.',
    'Drain, Clean & Descale Maintenance: Drain periodically through the side stainless ball valve, wipe clean with soft microfiber cloth, and leave dry if inactive for > 72 hours to prevent biofilm.',
  ],
  workflowStepsAr: [
    'التعبئة بالماء المقطر الخالي من الكلوريد: ملء حوض الفولاذ 316L بماء مقطر أو منزوع الأيونات من النوع الثاني حتى مستوى 3 سم أسفل الحافة (مع تجنب ماء الصنبور لمنع التكلس وتآكل الفولاذ بالكلوريد).',
    'ضبط حرارة المعايرة (25.00 °C) ومنظم الأمان المستقل: ضبط وحدة PID على 25.00 °C وتحديد مفتاح الفصل الحراري الآمن (Safety Cutout) فوق درجة التشغيل بـ 5–15 °C.',
    'غمر قوارير البفر ومحاليل KCl للاتزان: ترتيب زجاجات البفرات القياسية وعينات الفحص على الصينية المثقبة المغمورة بحيث يكون مستوى السائل داخل الزجاجة تحت مستوى ماء الحمام لمدة 20–30 دقيقة.',
    'التحقق بمحرار مرجعي متعقب: مقارنة قراءة الحمام الرقمية بمحرار مرجعي معتمد ISO 17025 قبل البدء بمعايرة ثابت خلية التوصيلية أو قطب pH.',
    'مراقبة عوامة الحماية ومستوى الماء: التأكد من غمر حساس المستوى والسخان بالكامل وتغطية الحمام بالغطاء الهرمي لمنع التبخر وفقدان الحرارة.',
    'التصريف والتنظيف الدوري: تفريغ الحمام عبر صمام التصريف الجانبي وتجفيفه وتنظيفه دورياً لمنع نمو الطحالب والأغشية الحيوية.',
  ],
  components: [
    {
      id: 'bath_pid_circulator_head',
      nameEn: 'PID Digital Immersion Circulator Head & Centrifugal Impeller',
      nameAr: 'رأس التدوير الحراري الرقمي (PID Circulator) والمروحة الطاردة',
      subtitleEn: 'Sub-0.03 °C adaptive PID regulation paired with forced circulation eliminating hot/cold dead zones',
      subtitleAr: 'منظم حرارة رقمي متكيف PID بدقة ±0.03 °C مع ضخ دوار يزيل الطبقات الحرارية الراكدة',
      roleType: 'core',
      visualKey: 'pump',
      descriptionEn:
        'A detachable top-mounted stainless bridge controller integrating a microprocessor PID loop (0.01 °C display resolution), quiet brushless magnetic-drive centrifugal pump (12 L/min circulation), and dual Class AA Pt100 resistance thermometers. Continuous hydraulic circulation homogenizes tank temperature to ±0.02 °C across all corners—essential for DIN 12876 and USP <645> Stage 2 conductivity baths.',
      descriptionAr:
        'رأس تحكم علوي يجمع معالج PID الدقيق (بدقة عرض 0.01 °C)، ومضخة طاردة صامتة بمعدل تدوير 12 لتر/دقيقة تمنع تكون مناطق باردة أو ساخنة في زوايا الحوض، مما يحقق تجانساً حرارياً يصل إلى ±0.02 °C مطابقاً لمعايير DIN 12876 و USP <645>.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'AISI 316L Wetted Pump Shaft, PPS Impeller & Brushed Stainless Controller Bridge',
          titleAr: 'عمود ضخ فولاذي 316L، مروحة PPS مقاومة للحرارة، وجسر تثبيت معدني',
          contentEn:
            'Wetted Hardware: Sub-surface drive shaft machined from corrosion-resistant AISI 316L stainless steel paired with glass-reinforced Polyphenylene Sulfide (PPS) centrifugal impeller tolerant from -20 °C to +150 °C without warping.',
          contentAr:
            'الأجزاء المغمورة: عمود حركة من الفولاذ المقاوم للصدأ 316L مع مروحة تدوير من بوليمر PPS المقوى المقاوم للحرارة والتآكل الكيميائي دون تشوه.',
        },
      ],
      specifications: [
        { keyEn: 'Temperature Working Range', keyAr: 'مجال العمل الحراري', valueEn: 'Ambient +5 °C to 99.9 °C (25.00 °C default)', valueAr: 'فوق حرارة الغرفة بـ 5° حتى 99.9 °C' },
        { keyEn: 'Temperature Stability (DIN 12876)', keyAr: 'الاستقرار الحراري في الحوض', valueEn: '± 0.02 °C to ± 0.03 °C at 25.00 °C', valueAr: '± 0.02 °C إلى ± 0.03 °C عند 25 °C' },
        { keyEn: 'Circulation Flow Rate', keyAr: 'معدل التدوير الهيدروليكي', valueEn: '12 L/min internal/external circulation', valueAr: '12 لتر/دقيقة لضمان التجانس الحراري' },
      ],
    },
    {
      id: 'bath_316l_tank_basin',
      nameEn: 'Seamless Deep-Drawn AISI 316L Insulated Bath Basin & Drain Valve',
      nameAr: 'الحوض المعزول من فولاذ 316L الملحوم بسلاسة وصمام التصريف',
      subtitleEn: 'Rounded coved corners prevent biofilm traps while polyurethane foam locks thermal efficiency',
      subtitleAr: 'حوض مصقول بزوايا دائرية مانعة لتراكم الطحالب مع عزل حراري خارجي من البولي يوريثان',
      roleType: 'core',
      visualKey: 'column',
      descriptionEn:
        'A deep-drawn single-piece inner basin stamped with generous corner radii (zero crevice weld seams) inside a powder-coated outer steel jacket insulated by 35 mm closed-cell polyurethane foam. Includes a recessed side 316L quarter-turn ball valve for clean, spill-free water changes.',
      descriptionAr:
        'حوض داخلي مسحوب من قطعة واحدة بزوايا دائرية ملساء خالية من الشقوق التي تأوي البكتيريا، محاط بعزل حراري سميك من رغوة البولي يوريثان وهيكل خارجي مطلي بالإيبوكسي المقاوم للأحماض، مع صمام تصريف جانبي محكم.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Electropolished AISI 316L Tank, Closed-Cell PU Insulation & Epoxy Outer Coat',
          titleAr: 'فولاذ 316L مصقول كهربائياً وعزل بولي يوريثان مغلق الخلايا',
          contentEn:
            'Basin Material: 18/10/2.5 Molybdenum-alloyed AISI 316L stainless steel (vastly superior to standard 304 steel against trace buffer salts and KCl splashes); insulated with CFC-free closed-cell polyurethane.',
          contentAr:
            'معدن الحوض: فولاذ 316L الغني بالموليبدينوم المصقول كهربائياً (متفوق على فولاذ 304 ضد أملاح البفر والكلوريد)، مع عازل رغوي عالي الكفاءة.',
        },
      ],
      specifications: [
        { keyEn: 'Bath Working Volume', keyAr: 'سعة الحوض التشغيلية', valueEn: '12 Liters (holds 6 × 250 mL buffer bottles)', valueAr: '12 لتر (يتسع لـ 6 زجاجات معايرة قياسية)' },
        { keyEn: 'Basin Corner Radius', keyAr: 'هندسة زوايا الحوض', valueEn: 'R15 mm deep-drawn seamless coved corners', valueAr: 'زوايا مسحوبة دائرية خالية من الحواف الحادة' },
      ],
    },
    {
      id: 'bath_gable_polycarbonate_lid',
      nameEn: 'Hinged Sloped Polycarbonate Gable Condensation Lid',
      nameAr: 'الغطاء الهرمي الشفاف المفصلي المانع للتقطير (Gable Polycarbonate Lid)',
      subtitleEn: 'Channels condensed water droplets back down the tank walls instead of dripping into open calibration flasks',
      subtitleAr: 'يوجه قطرات التكاثف إلى جوانب الحوض بدلاً من سقوطها داخل زجاجات المعايرة والعينات',
      roleType: 'core',
      visualKey: 'autosampler',
      descriptionEn:
        'An essential contamination-prevention feature: rather than a flat lid whose condensation drops directly into uncapped pH buffers or KCl calibration beakers (diluting standards!), this crystal-clear hinged polycarbonate gable roof angles condensate cleanly down to the side walls and cuts evaporative heat loss by > 70%.',
      descriptionAr:
        'ميزة هندسية حاسمة لمنع تخفيف المعايير؛ فبخلاف الأغطية المسطحة التي تسقط قطرات بخار الماء المتكثف مباشرة داخل كؤوس البفر أو KCl المفتوحة، يوجّه الغطاء الهرمي المائل القطرات إلى الجدار الجانبي للحوض ويقلل التبخر بنسبة تفوق 70%.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'UV-Stabilized Makrolon Polycarbonate & 316L Piano Hinge',
          titleAr: 'بولي كربونات شفاف مقاوم للحرارة (Makrolon) ومفصل 316L',
          contentEn:
            'Lid Polymer: High-impact optical-grade Polycarbonate rated to +135 °C continuous steam exposure with cool-touch stainless lift handle.',
          contentAr:
            'مادة الغطاء: بولي كربونات بصري عالي المتانة يتحمل البخار والحرارة حتى 135 °C مع مقبض فولاذي بارد الملمس.',
        },
      ],
      specifications: [
        { keyEn: 'Evaporation Reduction', keyAr: 'تقليل فقد التبخر', valueEn: '> 70% moisture retention & ±0.02 °C boost', valueAr: 'خفض التبخر > 70% ورفع الثبات الحراري' },
        { keyEn: 'Lid Thermal Rating', keyAr: 'التحمل الحراري للغطاء', valueEn: 'Up to +135 °C impact-resistant polycarbonate', valueAr: 'حتى +135 °C مقاوم للبخار والصدمات' },
      ],
    },
    {
      id: 'bath_heater_coil_safety',
      nameEn: 'Incoloy 825 Tubular Heater, Low-Level Float & Over-Temp Cutout',
      nameAr: 'سخان أنبوبي من سبيكة إنكولوي (Incoloy 825) وعوامة الحماية من الجفاف',
      subtitleEn: 'DIN 12876 Class III independent dry-boil cutoff prevents thermal runaway and heater burnout',
      subtitleAr: 'حماية مزدوجة مستقلة تفصل السخان تلقائياً عند انخفاض مستوى الماء أو تجاوز الحرارة',
      roleType: 'core',
      visualKey: 'degasser',
      descriptionEn:
        'Located beneath the perforated false bottom, an armored tubular resistive heating coil paired with a magnetic low-liquid float switch and an independent liquid-expansion capillary over-temperature limiter (DIN 12876 Class III FL). Immediately cuts mains power if bath water evaporates below the coil or primary Triac fails.',
      descriptionAr:
        'ملف تسخين أنبوبي سريع الاستجابة أسفل الصينية المثقبة، محمي بمفتاح عوامة مغناطيسي لانخفاض مستوى الماء وقاطع حراري مستقل تماماً عن المعالج (DIN 12876 Class III) يفصل التيار فوراً عند أي فشل إلكتروني أو تبخر الماء.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Incoloy 825 Nickel-Iron-Chromium Sheath & Viton Float Switch',
          titleAr: 'غلاف سبيكة Incoloy 825 المقاومة للتآكل وعوامة مستوى Viton',
          contentEn:
            'Heater Alloy: Incoloy 825 (42% Ni, 21.5% Cr, 3% Mo, Cu) offering exceptional resistance to stress-corrosion cracking and pitting even if minor mineral deposits accumulate.',
          contentAr:
            'سبيكة السخان: سبيكة إنكولوي 825 الغنية بالنيكل والكروم لمنع التآكل الإجهادي والحفر الحراري أثناء التشغيل طويل الأمد.',
        },
      ],
      specifications: [
        { keyEn: 'Heating Power Rating', keyAr: 'قدرة التسخين الحراري', valueEn: '1,200 W low-watt-density tubular coil', valueAr: '1,200 واط بكثافة حرارية متوازنة' },
        { keyEn: 'Safety Classification', keyAr: 'تصنيف الأمان الحراري', valueEn: 'DIN 12876 Class III (FL) Independent Cutoff', valueAr: 'DIN 12876 الفئة الثالثة فصل مستقل' },
      ],
    },
    {
      id: 'bath_perforated_tray_buffers',
      nameEn: 'Submerged 316L Perforated False Bottom & NIST Buffer / KCl Flask Rack',
      nameAr: 'الصينية المثقبة المغمورة (False Bottom) وحامل قوارير البفر و KCl',
      subtitleEn: 'Isolates glass flasks from direct heater contact while ensuring 360° convective water flow',
      subtitleAr: 'تفصل قوارير المعايرة عن ملامسة السخان وتسمح بدوران الماء أسفلها وحولها بحرية',
      roleType: 'core',
      visualKey: 'mixer',
      descriptionEn:
        'A removable perforated stainless steel floor sitting 25 mm above the heater coil, fitted with adjustable spring-clip bottle holders keeping NIST pH 4.01, pH 7.00, and 1413 µS/cm KCl standard flasks upright and buoyant-stable—eliminating tipping when liquid levels drop.',
      descriptionAr:
        'أرضية مثقبة قابلة للإزالة ترتفع 25 مم فوق ملف التسخين وتضم حوامل زنبركية تثبت زجاجات البفرات ومحاليل KCl القياسية في وضع عمودي ثابت لمنع طفوها أو انقلابها أثناء الاتزان الحراري.',
      informationSections: [
        {
          id: 'materials',
          titleEn: 'Perforated AISI 316L Plate & Silicone-Sleeved Spring Clamps',
          titleAr: 'صفيحة 316L مثقبة ومشابك زنبركية مبطنة بالسيليكون',
          contentEn:
            'Tray: Heavy-gauge perforated 316L stainless sheet (> 45% open area for vertical laminar convection) paired with stainless bottle spring rings preventing glass-on-metal rattling.',
          contentAr:
            'الصينية: صفيحة فولاذية 316L مثقبة بنسبة تفتح > 45% لتمرير التيارات المائية، مع حلقات تثبيت مرنة تحمي القوارير الزجاجية من الاهتزاز.',
        },
      ],
      specifications: [
        { keyEn: 'Submersion Depth Control', keyAr: 'ضبط عمق غمر القوارير', valueEn: '25 mm bottom stand-off; holds 50–500 mL flasks', valueAr: 'ارتفاع 25 مم عن السخان؛ قوارير 50–500 مل' },
        { keyEn: 'Convection Open Area', keyAr: 'نسبة التهوية المائية', valueEn: '48% perforated circular pitch grid', valueAr: '48% ثقوب دائرية لتجانس التدفق الصاعد' },
      ],
    },
    {
      id: 'bath_duplex_pt100_probe',
      nameEn: 'Duplex Class AA Pt100 Immersion Probe & Over-Temp Sensor Stem',
      nameAr: 'مسبار الحرارة المزدوج Pt100 Class AA ومجس قطع الأمان المستقل',
      subtitleEn: 'Independent measurement & safety channels ensure verifiable ±0.03 °C metrology',
      subtitleAr: 'قناتان حراريتان منفصلتان للتحكم والقياس الآمن لضمان موثوقية 25.00 °C الدستورية',
      roleType: 'core',
      visualKey: 'detector',
      descriptionEn:
        'A dual-element 4-wire Class AA Pt100 resistance temperature detector (IEC 60751) mounted beside a completely independent safety thermistor inside sealed 316L sheaths—preventing single-sensor failure from misreporting bath temperature during compendial USP <645> Stage 2 water testing.',
      descriptionAr:
        'حساس مقاومة بلاتينية رباعي الأسلاك من الفئة AA المزدوجة (Pt100) بجوار مجس أمان منفصل كلياً داخل غلاف فولاذي محكم 316L، بحيث لا يؤدي تعطل أي حساس مفرد إلى عرض حرارة كاذبة أثناء معايرة الكيمياء الكهربائية.',
      informationSections: [
        {
          id: 'materials',
          titleEn: '4-Wire Wire-Wound Platinum RTD inside Laser-Welded 316L Probe Sheath',
          titleAr: 'سلك بلاتيني نقي رباعي الأطراف داخل غلاف 316L ملحوم بالليزر',
          contentEn:
            'Element: Ceramic-encapsulated high-purity Platinum resistance wire (100.00 Ω at 0 °C) hermetically laser-welded into an AISI 316L micro-tube packed with magnesium oxide thermal paste.',
          contentAr:
            'العنصر: سلك بلاتين ملفوف على سيراميك (100 Ω عند الصفر) معزول بأكسيد المغنيسيوم داخل أنبوب فولاذي 316L ملحوم بالليزر.',
        },
      ],
      specifications: [
        { keyEn: 'Sensor Standard Accuracy', keyAr: 'دقة الحساس البلاتيني', valueEn: '± 0.10 °C raw / ± 0.02 °C via 2-pt offset cal', valueAr: '± 0.10 °C خام و ± 0.02 °C بعد التصفير' },
        { keyEn: 'Display / Control Step', keyAr: 'دقة العرض والضبط', valueEn: '0.01 °C digital resolution (25.00 °C)', valueAr: '0.01 درجة مئوية على شاشة OLED' },
      ],
    },
  ],
  structuralHotspots: [
    { id: 'hs_bath_circ', x: 0.24, y: 0.26, componentId: 'bath_pid_circulator_head', labelEn: 'PID Circulator Head', labelAr: 'رأس التدوير PID', roleType: 'core' },
    { id: 'hs_bath_tank', x: 0.56, y: 0.68, componentId: 'bath_316l_tank_basin', labelEn: '316L Insulated Tank', labelAr: 'حوض الفولاذ 316L', roleType: 'core' },
    { id: 'hs_bath_lid', x: 0.60, y: 0.28, componentId: 'bath_gable_polycarbonate_lid', labelEn: 'Gable Drip-Free Lid', labelAr: 'الغطاء الهرمي الشفاف', roleType: 'core' },
    { id: 'hs_bath_heat', x: 0.52, y: 0.80, componentId: 'bath_heater_coil_safety', labelEn: 'Incoloy Coil & Float', labelAr: 'سخان إنكولوي والعوامة', roleType: 'core' },
    { id: 'hs_bath_tray', x: 0.64, y: 0.56, componentId: 'bath_perforated_tray_buffers', labelEn: 'Buffer Flask Tray', labelAr: 'صينية قوارير البفر', roleType: 'core' },
    { id: 'hs_bath_pt100', x: 0.30, y: 0.52, componentId: 'bath_duplex_pt100_probe', labelEn: 'Duplex Pt100 Probe', labelAr: 'حساس Pt100 المزدوج', roleType: 'core' },
  ],
  troubleshootingMatrix: [
    {
      faultNameEn: 'Bath Cannot Hold 25.00 °C in Warm Laboratories (Ambient ≥ 24.5 °C)',
      faultNameAr: 'عجز الحمام عن الحفاظ على 25.00 °C عندما تقارب حرارة المختبر 25 °C أو تتجاوزها',
      rootCauseEn: 'Heating-only circulators generate ~15–25 W of continuous pump motor waste heat; whenever ambient temperature exceeds 23.0 °C, bath temperature drifts upward to 26–28 °C without Peltier/refrigerated cooling.',
      rootCauseAr: 'الحمامات المسخّنة فقط تضيف حرارة الاحتكاك من محرك المضخة؛ لذا عندما تقترب حرارة المختبر من 24–26 °C يرتفع ماء الحمام فوق 25.00 °C دون وحدة تبريد.',
      analyticalImpactEn: 'KCl 1413 µS/cm standard shifts +2% per °C (+5% error at 27.5 °C) if uncompensated or mis-referenced.',
      analyticalImpactAr: 'انحراف توصيلية محلول KCl القياسي بنحو 2% لكل درجة مئوية زائدة وفشل معايرة ثابت الخلية.',
      correctiveActionEn: 'Verify room HVAC sits ≤ 21–22 °C per CH-ROOM-06 design limits or activate auxiliary cooling coil / refrigerated immersion cooler.',
      correctiveActionAr: 'التأكد من ثبات تكييف المختبر عند 21–22 °C أو تشغيل ملف التبريد الملحق عند إجراء معايرة عند 25.00 °C.',
    },
    {
      faultNameEn: 'Spatial Temperature Gradient (> 0.3 °C Between Corners) Near Buffer Flasks',
      faultNameAr: 'اختلاف درجة الحرارة بين أركان الحوض (> 0.3 °C) عند قوارير البفر',
      rootCauseEn: 'Centrifugal impeller jammed by debris or glass shards, false bottom inverted blocking convection, or tightly packed flasks blocking water circulation.',
      rootCauseAr: 'توقف مروحة التدوير بسبب شوائب أو شظايا زجاجية، أو تزاحم قوارير البفر بشكل يمنع دوران الماء بينها.',
      analyticalImpactEn: 'NIST pH 10.01 borate buffer (-0.01 pH/°C) and KCl standards fail to reach true 25.00 °C despite display showing 25.00 °C at the sensor.',
      analyticalImpactAr: 'بفرات pH ومحاليل KCl لا تصل إلى 25.00 °C الفعلية رغم إظهار الشاشة للرقم المضبوط عند المسبار.',
      correctiveActionEn: 'Inspect and clear pump impeller, keep ≥ 15 mm water gap around every buffer flask, and verify corner temperatures with a calibrated reference thermometer.',
      correctiveActionAr: 'فحص وتنظيف مروحة الضخ، وترك مسافة 1.5 سم حول كل زجاجة، وفحص زوايا الحوض بمحرار مرجعي.',
    },
    {
      faultNameEn: 'Low-Water Alarm Cutoff & Dry-Boil Error Code ("ERR-LVL")',
      faultNameAr: 'انطلاق إنذار انخفاض مستوى الماء وفصل التسخين التلقائي ("ERR-LVL")',
      rootCauseEn: 'Evaporation dropped water level below the magnetic float switch because gable polycarbonate lid was left open over an overnight shift.',
      rootCauseAr: 'تبخر الماء وانخفاض مستواه دون مستوى عوامة الأمان نتيجة ترك الغطاء الهرمي مفتوحاً لساعات طويلة.',
      analyticalImpactEn: 'Bath powers off heater, dropping sample temperature unpredictably toward ambient.',
      analyticalImpactAr: 'فصل التسخين التلقائي وهبوط حرارة الحمام مما يعطل توازن العينات.',
      correctiveActionEn: 'Refill basin with pre-warmed distilled/Type II water to the fill line, close the hinged polycarbonate gable lid, and reset safety latch.',
      correctiveActionAr: 'تعبئة الحوض بماء مقطر حتى علامة الامتلاء، وإغلاق الغطاء الهرمي الشفاف، وإعادة ضبط الإنذار.',
    },
    {
      faultNameEn: 'Pitting Rust Spots Inside 316L Stainless Tank & Mineral Scale on Heater Coil',
      faultNameAr: 'ظهور بقع صدأ نقطية في حوض 316L وتراكم تكلسات على السخان',
      rootCauseEn: 'Tap water rich in Chloride (> 50 ppm) or hardness ions filled the bath instead of distilled water, or acidic HCl/buffer spills sat un-rinsed on tank floor.',
      rootCauseAr: 'استخدام ماء الصنبور الغني بالكلوريد وأملاح الكالسيوم بدلاً من الماء المقطر، أو عدم شطف انسكابات الأحماض وبفرات القياس.',
      analyticalImpactEn: 'Insulation scale reduces heater efficiency, creates overshoot spikes, and risks tank perforation.',
      analyticalImpactAr: 'ضعف استجابة التسخين وتذبذب التحكم PID وتلف معدن الحوض على المدى الطويل.',
      correctiveActionEn: 'Drain immediately, descale with 5% warm citric acid solution, passivate/rinse thoroughly, and refill exclusively with Type II distilled/deionized water + non-halide algaecide.',
      correctiveActionAr: 'تصريف الحوض فوراً، إزالة التكلسات بمحلول حامض الستريك 5% ثم الشطف الجيد، وإعادة التعبئة بماء مقطر فقط.',
    },
    {
      faultNameEn: 'Calibration Offset Drift Between PID Display and Reference Thermometer',
      faultNameAr: 'فارق حرارة بين شاشة الحمام والمحرار المرجعي المعتمد (± > 0.15 °C)',
      rootCauseEn: 'Pt100 calibration offset unadjusted after mechanical shock, or condensation crept into bridge connector pins creating series contact resistance.',
      rootCauseAr: 'انحراف معايرة حساس Pt100 بعد صدمة ميكانيكية، أو تسرب رطوبة لأطراف التوصيل أضاف مقاومة طفيلية غيرت القراءة.',
      analyticalImpactEn: 'Systematic temperature bias shifts all calibrated conductivity and pH slope calculations.',
      analyticalImpactAr: 'انحراف منهجي في حرارة المعايرة ينعكس كخطأ دائم في جميع قياسات الغرفة.',
      correctiveActionEn: 'Dry electrical pins, immerse an ISO 17025 certified reference thermometer next to the Pt100 probe, and enter the 2-point user offset correction in the PID menu.',
      correctiveActionAr: 'تجفيف أقطاب التوصيل وإدخال معامل التصحيح المرجعي (Offset) مقارنة بمحرار ISO 17025 معتمد.',
    },
  ],
};

