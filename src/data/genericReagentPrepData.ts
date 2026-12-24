import { Instrument } from '../types/models';

// ============================================================================
// 1. DIGITAL HOTPLATE MAGNETIC STIRRER WITH PT1000 PROBE
// ============================================================================
export const GENERIC_MAGNETIC_STIRRER_DATA: Instrument = {
  id: 'generic_magnetic_stirrer',
  nameEn: 'Digital Hotplate Magnetic Stirrer with Pt1000 Probe',
  nameAr: 'جهاز التحريك المغناطيسي مع التسخين الرقمي ومستشعر الحرارة المغمور',
  techniqueEn: 'Rotating Electromagnetic Flux Induction & Closed-Loop PID Thermal Control',
  techniqueAr: 'الحث الكهرومغناطيسي الدوار مع التحكم الحراري المغلق PID',
  taglineEn: 'Chemical-Resistant Glass Ceramic Plate • Brushless DC Motor (1500 rpm) • External Pt1000 Class A Immersion Probe • Supports USP <621> / <791> Solution Prep',
  taglineAr: 'قرص سيراميك زجاجي أبيض مقاوم للمواد الكيميائية • محرك BLDC حتى 1500 دورة/د • مسبار Pt1000 بلاتيني للحرارة • أداة مساعدة لتحضير محاليل USP <621> و <791>',
  descriptionEn:
    'The Digital Hotplate Magnetic Stirrer with external immersion feedback is the primary preparation workhorse in pharmaceutical QC and analytical laboratories. Operating on rotating electromagnetic induction driven by permanent neodymium (NdFeB) magnetic couplings, it delivers hermetic, friction-free stirring of analytical solutions up to 1,500 rpm without mechanical shaft seals. The heating sub-assembly features a chemically inert white glass-ceramic top plate with an insulated heating coil and a microprocessor-driven PID feedback loop linked to a Pt1000 Class A platinum temperature sensor. This ensures rapid, overshoot-free thermal equilibration (ambient to 350 °C) and complete kinetic dissolution of analytical buffer salts, ion-pairing reagents, and standard active pharmaceutical matrices without thermal degradation.',
  descriptionAr:
    'يُعد جهاز التحريك المغناطيسي المزود بسطح تسخين ومسبار حراري مغمور الركيزة الأساسية الأولى في غرفة تحضير المحاليل والكواشف الكيميائية الصيدلانية. يعتمد على توليد مجال كهرومغناطيسي دوراني فائق الاستقرار عبر محرك حثي متصل بمغناطيسات نيوديميوم دائمة تقترن بمغناطيس تحريك مغلف بالتيفلون داخل الوعاء الزجاجي، مما يضمن خلطاً هيدروديناميكياً متجانساً ومغلقاً بالكامل بسرعات تصل إلى 1500 دورة في الدقيقة دون تعرض المحلول للتلوث الجوي. يتميز الجهاز بسطح تسخين زجاجي سيراميكي أبيض ناصع مقاوم لانسكاب الأحماض والقلويات المركزة، مع دارة تحكم رقمية تناسبية تكاملية تفاضلية (PID) مرتبطة بمسبار حراري بلاتيني خارجي Pt1000، مما يتيح إذابة أملاح الدارئات الكروماتوغرافية والكواشف الحساسة بدرجة حرارة محددة بدقة ±0.2 °C ودون أي تجاوز حراري.',
  workflowStepsEn: [
    'Bench Inspection & Power-Up: Place the stirrer on a vibration-damped bench, plug in the Pt1000 probe, and turn on the master safety switch.',
    'Vessel & Stir Bar Selection: Pour the solvent into a Class A borosilicate beaker; place a clean, chemically-inert octagonal PTFE stir bar with a center pivot ring.',
    'External Probe Immersion: Submerge the Pt1000 stainless steel/glass sensor into the liquid center, ensuring it stays at least 15 mm above the spinning stir bar.',
    'Agitation Speed Setpoint: Gradually ramp the stirring knob from 0 to 400–600 rpm to initiate smooth liquid vortex without turbulence or bubble entrapment.',
    'Reagent Dissolution: Quantitatively transfer buffer salts or APIs slowly into the vortex to prevent localized supersaturation or bottom crusting.',
    'Thermal PID Activation: Select the target temperature and engage the heating toggle; the microprocessor tracks the Pt1000 reading to prevent overshoot.',
    'Equilibration & Shutdown: Maintain stirring until complete optical clarity is achieved; disengage heat and retrieve the stir bar using a PTFE magnetic retriever.',
  ],
  workflowStepsAr: [
    'فحص التجهيز والتشغيل: وضع الجهاز على سطح أفقي مستقر، توصيل مسبار الحرارة البلاتيني Pt1000 وتفعيل مفتاح الأمان الرئيسي.',
    'اختيار الوعاء وقضيب التحريك: سكب المذيب في كأس زجاجي بوروسيليكات فئة A، ووضع قضيب تحريك مغناطيسي مثمن مغلف بالتيفلون PTFE مع حلقة ارتكاز مركزية.',
    'تثبيت مسبار الحرارة المغمور: إنزال مسبار Pt1000 في عمق السائل بحيث يكون مغموراً بالكامل ويبعد مسافة 15 مم على الأقل عن مسار دوران المغناطيس السفلي.',
    'ضبط سرعة الدوران تدريجياً: رفع سرعة التحريك تدريجياً من 0 إلى 400-600 دورة في الدقيقة لتشكيل دوامة خلط سلسة دون تناثر السائل أو سحب فقاعات هواء.',
    'الإضافة التدريجية لأملاح الكاشف: إضافة مساحيق أملاح الدارئات أو المواد الفعالة ببطء إلى مركز الدوامة لمنع ترسبها في القاع وتكتلها.',
    'تفعيل التسخين المنضبط بالـ PID: ضبط درجة الحرارة المستهدفة؛ تراقب دارة الـ PID قراءة السائل الفعلية للوصول لنقطة الإذابة دون تجاوز حراري.',
    'اكتمال التجنيس والاستخراج: الاستمرار بالخلط حتى ذوبان كامل الجزيئات وتحقيق الشفافية البصرية التامة، إطفاء التسخين وسحب المغناطيس بقضيب مغناطيسي معزول.',
  ],
  components: [
    {
      id: 'stirrer_ceramic_top_plate',
      nameEn: 'Chemically-Inert White Glass-Ceramic Top Plate',
      nameAr: 'سطح التسخين الزجاجي السيراميكي الأبيض الخامل كيميائياً',
      subtitleEn: 'Seamless Ceran glass-ceramic plate offering extreme acid resistance and visual contrast',
      subtitleAr: 'لوح مصمت من زجاج السيراميك الأبيض المقاوم للأحماض والمذيبات مع تباين بصري ممتاز',
      roleType: 'core',
      visualKey: 'housing',
      descriptionEn:
        'The primary working surface accommodating beakers, volumetric flasks, and boiling vessels. Formed from an unblemished 4 mm Pyroceram glass-ceramic substrate, it delivers near-zero thermal expansion coefficient and withstands thermal shock differentials up to 550 °C without fracturing.',
      descriptionAr:
        'السطح التشغيلي الأساسي الذي توضع عليه الكؤوس والدوارق الزجاجية أثناء التحضير. صُنع من لوح زجاجي سيراميكي متطور بسمك 4 مم يتميز بمعامل تمدد حراري يقارب الصفر ومقاومة استثنائية للصدمات الحرارية حتى 550 °C دون تشقق، بالإضافة إلى لونه الأبيض الناصع الذي يسهل مراقبة تغيرات اللون ونقاط نهاية المعايرة بدقة.',
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Thermal Conduction & Chemical Barrier Function',
          titleAr: 'التوصيل الحراري وحاجز الصمود الكيميائي',
          contentEn:
            'Engineered to conduct infrared heat uniformly while providing an impervious barrier against aggressive analytical reagents. The pristine surface prevents chemical micro-pitting, allowing instant decontamination after accidental spills of concentrated nitric, sulfuric, or perchloric acids.',
          contentAr:
            'صُمم اللوح لنقل الحرارة بالأشعة تحت الحمراء بكفاءة وتجانس عالي مع تشكيل حاجز كتيم ومصمت يمنع تغلغل الكواشف الكيميائية الحارقة. يمنع السطح الأملس حدوث أي تنقر مجهري ويسهل تنظيفه وتطهيره فوراً بعد انسكاب الأحماض المعدنية المركزة مثل حمض النتريك أو الكبريتيك.',
        },
        {
          id: 'materials',
          titleEn: 'Material Engineering: Glass-Ceramic Micro-Crystalline Matrix',
          titleAr: 'هندسة المواد: مصفوفة السيراميك الزجاجي الدقيقة',
          contentEn:
            'Constructed from high-purity lithium aluminosilicate glass-ceramic (LAS system). The interlocking nanocrystals embedded within the amorphous glass phase suppress thermal expansion and deliver compressive strength exceeding 800 MPa, with total immunity to non-fluorinated acids and organic solvents.',
          contentAr:
            'مصنوع من زجاج السيراميك القائم على مصفوفة ألومينوسيليكات الليثيوم (LAS). تعمل البلورات النانوية المتشابكة المغمورة في الطور الزجاجي غير المتبلور على منع التمدد الحراري وتمنح اللوح قوة تحمل ميكانيكية فائقة تفوق 800 ميغاباسكال، مع خمول كيميائي تام ضد المذيبات والأحماض غير الهيدروفلورية.',
        },
        {
          id: 'common_problems',
          titleEn: 'Failure Modes & Crack Prevention SOP',
          titleAr: 'أبرز المشكلات وكيفية تفادي التشقق الحراري والميكانيكي',
          contentEn:
            'The primary vulnerability is severe localized mechanical impact from heavy metal clamps or dropping glass vessels. Scratching with diamond/carbide cutters disrupts the surface tension, causing stress-induced micro-fractures under rapid heating cycles.',
          contentAr:
            'تتمثل نقطة الضعف في الصدمات الميكانيكية الحادة الناتجة عن سقوط الملاقط المعدنية الثقيلة أو ضربات حواف الزجاج. قد تؤدي الخدوش العميقة بأدوات معدنية صلبة إلى كسر حاجز الإجهاد السطحي مما يسبب تشققات شعرية تتسع مع دورات التسخين السريع.',
          troubleshooting: [
            {
              problem: 'تصدع سطحي أو تشقق في اللوح الخزفي (Ceramic Top Plate Micro-Cracking)',
              problemAr: 'تصدع سطحي أو تشقق في اللوح الخزفي',
              possibleCauses: [
                'تعرض اللوح لصدمة ميكانيكية حادة بأداة معدنية ثقيلة أثناء التسخين',
                'انسكاب حمض الهيدروفلوريك (HF) أو قلويات مصهورة حارة تهاجم مصفوفة السيليكا',
                'وضع وعاء ذو قعر معدني مقعر غير مستوي يركز الضغط الحراري في نقطة واحدة',
              ],
              possibleCausesAr: [
                'تعرض اللوح لصدمة ميكانيكية حادة بأداة معدنية ثقيلة أثناء التسخين',
                'انسكاب حمض الهيدروفلوريك (HF) أو قلويات مصهورة حارة تهاجم مصفوفة السيليكا',
                'وضع وعاء ذو قعر معدني مقعر غير مستوي يركز الضغط الحراري في نقطة واحدة',
              ],
              consequences: [
                'تسرب المحاليل المنسكبة إلى حجرة التدفئة والملفات الكهربائية مسبباً تماساً كهربائياً',
                'تفاوت توزيع الحرارة وعدم تجانس إذابة محاليل الدارئات الدستورية',
              ],
              consequencesAr: [
                'تسرب المحاليل المنسكبة إلى حجرة التدفئة والملفات الكهربائية مسبباً تماساً كهربائياً',
                'تفاوت توزيع الحرارة وعدم تجانس إذابة محاليل الدارئات الدستورية',
              ],
              verificationSteps: [
                'فحص بصري دوري لسطح اللوح باستخدام ضوء مائل للتأكد من خلوه من التشققات الشعرية',
                'إيقاف الجهاز فوراً في حال رصد أي صدع واستبدال اللوح كقطعة كاملة مع حشية العزل السيليكونية',
              ],
              verificationStepsAr: [
                'فحص بصري دوري لسطح اللوح باستخدام ضوء مائل للتأكد من خلوه من التشققات الشعرية',
                'إيقاف الجهاز فوراً في حال رصد أي صدع واستبدال اللوح كقطعة كاملة مع حشية العزل السيليكونية',
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'stirrer_magnetic_drive',
      nameEn: 'Permanent Neodymium (NdFeB) Magnetic Drive Assembly',
      nameAr: 'منظومة الدفع والاقتران المغناطيسي بنيوديميوم N52',
      subtitleEn: 'High-torque dual-pole magnet rotor generating strong magnetic flux through thick glass vessels',
      subtitleAr: 'دوار مغناطيسي مزدوج الأقطاب يولد عزماً مغناطيسياً قوياً يخترق قعور الكؤوس السميكة',
      roleType: 'core',
      visualKey: 'motor_assembly',
      descriptionEn:
        'The magnetic coupling engine positioned directly beneath the heating plate. Incorporates twin high-grade Neodymium-Iron-Boron (NdFeB Grade N52) permanent magnets housed in a thermally shielded brass yoke, driven by a continuous-duty brushless DC motor.',
      descriptionAr:
        'المحرك الميكانيكي المسؤول عن نقل الحركة الدورانية إلى داخل المحلول. يضم زوجاً من أقوى المغناطيسات الدائمة المصنوعة من سبيكة النيوديميوم والحديد والبورون (NdFeB N52) مثبتة على قاعدة نحاسية معزولة حرارياً، ويدور بواسطة محرك حثي عديم الفحمات عالي العزم.',
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Torque Transfer & Hydrodynamic Coupling',
          titleAr: 'نقل العزم والاقتران الهيدروديناميكي المغلق',
          contentEn:
            'Generates a concentrated magnetic field lines gradient that penetrates the glass bottom of analytical beakers. Maintains strong magnetic hold even when stirring highly viscous glycerol, polymer matrices, or dense pharmaceutical syrups at 1200 rpm.',
          contentAr:
            'يولد خطوط تدفق مغناطيسي عمودية مركزة تخترق قعور الأواني الزجاجية السميكة. يضمن اقتراناً محكماً بقضيب التحريك الداخلي ويمنع انفصاله حتى عند خلط المحاليل عالية اللزوجة مثل الغليسرين أو المعلقات الصيدلانية الكثيفة عند سرعات تفوق 1200 دورة/د.',
        },
        {
          id: 'materials',
          titleEn: 'Material Specification: Sintered NdFeB N52 with Nickel-Copper-Nickel Plating',
          titleAr: 'مواصفات المواد: مغناطيسات النيوديميوم الملبدة المطلية بالنيكل والنحاس',
          contentEn:
            'Magnets are sintered NdFeB with high remanence (Br > 1.45 Tesla) and maximum energy product (BH_max > 50 MGOe). Plated with triple Ni-Cu-Ni corrosion-resistant coatings and isolated from plate heat via aerogel thermal barrier pads.',
          contentAr:
            'المغناطيسات مصنوعة من النيوديميوم الملبد فائق النقاء بقوة مغناطيسية متبقية تفوق 1.45 تسلا. مطلية بثلاث طبقات من النيكل والنحاس والنيكل لمقاومة الصدأ، ومفصولة عن سطح التسخين العلوي بواسطة ألواح عزل حراري من الإيروجيل لمنع فقدان مغناطيسيتها بالحرارة العالية.',
        },
        {
          id: 'common_problems',
          titleEn: 'Decoupling, Spin-Out & Vibration Elimination',
          titleAr: 'ظاهرة انفصال المغناطيس والاهتزاز العشوائي وعلاجها',
          contentEn:
            'Stir bar "spin-out" occurs when the hydrodynamic drag of the solution exceeds the magnetic attraction force, typically triggered by jumping speed too quickly or using a stir bar too small for the beaker diameter.',
          contentAr:
            'تحدث ظاهرة قفز أو انفصال المغناطيس (Spin-out) عندما تتجاوز قوى المقاومة الهيدروديناميكية للسائل قوة الجذب المغناطيسي، ويحدث ذلك غالباً عند رفع السرعة فجأة دون تدرج، أو استخدام مغناطيس صغير جداً في دورق عريض القعر.',
          troubleshooting: [
            {
              problem: 'انفصال مغناطيس التحريك وقفزه واهتزازه العشوائي (Stir Bar Spin-Out / Decoupling)',
              problemAr: 'انفصال مغناطيس التحريك وقفزه واهتزازه العشوائي',
              possibleCauses: [
                'التسارع المفاجئ لسرعة الدوران من الصفر إلى سرعة عالية دفعة واحدة',
                'عدم تطابق حجم أو شكل قضيب التحريك مع قطر قعر الوعاء الزجاجي',
                'فقدان المغناطيس السفلي لجزء من مغناطيسيته نتيجة تعرضه لحرارة مفرطة سابقة',
              ],
              possibleCausesAr: [
                'التسارع المفاجئ لسرعة الدوران من الصفر إلى سرعة عالية دفعة واحدة',
                'عدم تطابق حجم أو شكل قضيب التحريك مع قطر قعر الوعاء الزجاجي',
                'فقدان المغناطيس السفلي لجزء من مغناطيسيته نتيجة تعرضه لحرارة مفرطة سابقة',
              ],
              consequences: [
                'توقف عملية الخلط والتجنيس وتكتل أملاح الدارئات الكروماتوغرافية في القاع',
                'احتمال كسر قعر الوعاء الزجاجي بفعل اصطدام المغناطيس المتذبذب به بعنف',
              ],
              consequencesAr: [
                'توقف عملية الخلط والتجنيس وتكتل أملاح الدارئات الكروماتوغرافية في القاع',
                'احتمال كسر قعر الوعاء الزجاجي بفعل اصطدام المغناطيس المتذبذب به بعنف',
              ],
              verificationSteps: [
                'تصفير سرعة التحريك إلى الصفر لإعادة التقاط المغناطيس واستقراره في المركز',
                'رفع السرعة تدريجياً بمعدل 100 دورة/دقيقة كل 5 ثوانٍ لتمكين الدوامة من التكون بسلاسة',
                'اختيار قضيب تحريك مزود بحلقة ارتكاز مركزية (Center Pivot Ring) لتقليل مساحة الاحتكاك',
              ],
              verificationStepsAr: [
                'تصفير سرعة التحريك إلى الصفر لإعادة التقاط المغناطيس واستقراره في المركز',
                'رفع السرعة تدريجياً بمعدل 100 دورة/دقيقة كل 5 ثوانٍ لتمكين الدوامة من التكون بسلاسة',
                'اختيار قضيب تحريك مزود بحلقة ارتكاز مركزية (Center Pivot Ring) لتقليل مساحة الاحتكاك',
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'stirrer_pt1000_sensor',
      nameEn: 'External Pt1000 Class A Platinum Immersion Temperature Sensor',
      nameAr: 'مسبار قياس درجة الحرارة المغمور البلاتيني Pt1000 الفئة A',
      subtitleEn: 'High-precision RTD immersion probe for direct solution temperature feedback control',
      subtitleAr: 'مسبار بلاتيني مغمور فائق الدقة لقياس حرارة المحلول الفعلية بدقة ±0.15 °C',
      roleType: 'core',
      visualKey: 'detector',
      descriptionEn:
        'The precision RTD sensor inserted directly into the core of the stirred liquid. Constructed with a thin-film platinum element inside an electropolished 316L stainless steel or chemical-resistant borosilicate glass sheath, wired to the microprocessor PID loop.',
      descriptionAr:
        'المستشعر الحراري المرجعي الذي يُغمر مباشرة في قلب المحلول الجاري تحضيره. يحتوي على شريحة بلاتينية رقيقة ذات مقاومة 1000 أوم عند 0 °C محاطة بغمد فولاذ مقاوم للصدأ 316L مصقول كهربائياً، ويتصل بدارة الـ PID ليتحكم في قوة التسخين بناءً على حرارة السائل الفعلية وليس حرارة السطح المعدني.',
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Closed-Loop PID Control vs Hotplate Plate Temperature',
          titleAr: 'التحكم بالدارة المغلقة مقارنة بحرارة السطح الخارجية',
          contentEn:
            'Without an external probe, the hotplate controls only its own surface temperature, which can differ by up to 40 °C from the liquid interior. The Pt1000 probe feeds instantaneous real-time liquid thermal kinetics to prevent API denaturation or solvent boiling.',
          contentAr:
            'بدون مسبار مغمور، يتحكم الجهاز فقط بحرارة سطحه السيراميكي، والتي تختلف كثيراً (حتى 40 °C) عن حرارة المحلول الفعلية داخل الوعاء. يوفر مسبار Pt1000 استجابة فورية تمكن المعالج من خفض طاقة السخان تدريجياً عند الاقتراب من الحرارة المستهدفة لمنع أي تجاوز حراري يفكك المواد الفعالة.',
        },
        {
          id: 'materials',
          titleEn: 'Material Quality: Platinum Film & AISI 316L Electropolished Sheath',
          titleAr: 'جودة المواد: شريحة البلاتين وغمد الفولاذ 316L المصقول كهربائياً',
          contentEn:
            'Pt1000 element complies with IEC 60751 Class A (tolerance ±0.15 °C at 0 °C). The sheath is surgical AISI 316L stainless steel (Ra < 0.4 µm) resistant to organic solvents, salts, and non-halogenated acids.',
          contentAr:
            'يتطابق عنصر القياس مع المواصفة القياسية العالمية IEC 60751 الفئة A بسماحية خطأ لا تتجاوز ±0.15 °C عند الصفر المئوي. الغمد مصنوع من فولاذ مقاوم للصدأ AISI 316L معالَج بالصقل الكهربائي لضمان خمول سطحي ومقاومة كاملة للأملاح والمذيبات الصيدلانية.',
        },
        {
          id: 'common_problems',
          titleEn: 'Thermal Drift, Probe Positioning & Open-Circuit Faults',
          titleAr: 'الانحراف الحراري وعيوب التثبيت وخطأ الدارة المفتوحة',
          contentEn:
            'If the probe is allowed to contact the hot glass bottom, it reads hotplate temperature rather than liquid temperature, causing under-heating of the solution. Cable flexing wear can trigger an open-circuit error (Error 02).',
          contentAr:
            'إذا لامس طرف المسبار قعر الوعاء الزجاجي الملاصق للسخان مباشرة، فإنه سيقرأ حرارة السطح بدلاً من حرارة السائل، مما يؤدي إلى عدم وصول المحلول للحرارة المطلوبة. كما أن ثني سلك المسبار المتكرر يسبب انقطاعاً في التوصيل وظهور خطأ E02.',
          troubleshooting: [
            {
              problem: 'تجاوز حراري أو قراءة خاطئة للحرارة (Temperature Overshoot / Drift)',
              problemAr: 'تجاوز حراري أو قراءة خاطئة للحرارة',
              possibleCauses: [
                'ملامسة رأس المسبار لقعر الكأس الزجاجي الساخن بدلاً من تعليقه في وسط السائل',
                'تلف في كابل التوصيل أو وجود أكسدة على دبابيس موصل LEMO/DIN',
                'عدم غمر المسبار بالعمق الكافي (أقل من 30 مم داخل السائل)',
              ],
              possibleCausesAr: [
                'ملامسة رأس المسبار لقعر الكأس الزجاجي الساخن بدلاً من تعليقه في وسط السائل',
                'تلف في كابل التوصيل أو وجود أكسدة على دبابيس موصل LEMO/DIN',
                'عدم غمر المسبار بالعمق الكافي (أقل من 30 مم داخل السائل)',
              ],
              consequences: [
                'ارتفاع حرارة المحلول وتفكك المواد الحساسة للحرارة (Thermal Degradation)',
                'تبخر المذيبات المتطايرة (مثل الميثانول أو الأسيتونيتريل) وتغير تركيز الطور المتحرك',
              ],
              consequencesAr: [
                'ارتفاع حرارة المحلول وتفكك المواد الحساسة للحرارة (Thermal Degradation)',
                'تبخر المذيبات المتطايرة (مثل الميثانول أو الأسيتونيتريل) وتغير تركيز الطور المتحرك',
              ],
              verificationSteps: [
                'تعديل موضع الملقط الحامل لضمان تعليق المسبار في منتصف ارتفاع المحلول تماماً',
                'فحص مقاومة المسبار بمقياس أوم رقمي عند 0 °C (يجب أن تقرأ 1000 ± 0.6 Ω في حمام جليدي نقي)',
                'تنظيف موصلات المسبار برذاذ ملامسات كيميائي وجاف لضمان جودة الإشارة الرقمية',
              ],
              verificationStepsAr: [
                'تعديل موضع الملقط الحامل لضمان تعليق المسبار في منتصف ارتفاع المحلول تماماً',
                'فحص مقاومة المسبار بمقياس أوم رقمي عند 0 °C (يجب أن تقرأ 1000 ± 0.6 Ω في حمام جليدي نقي)',
                'تنظيف موصلات المسبار برذاذ ملامسات كيميائي وجاف لضمان جودة الإشارة الرقمية',
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'stirrer_stir_bars',
      nameEn: 'PTFE Octagonal Magnetic Stir Bars with Pivot Ring',
      nameAr: 'قضبان ومغناطيسات التحريك المغناطيسية المثمنة المغلفة بالتيفلون',
      subtitleEn: 'Chemically-inert Alnico/NdFeB core encased in seamless virgin Teflon with low-friction pivot ring',
      subtitleAr: 'مغناطيس ملبس بطبقة مصمتة من التيفلون النقي مع حلقة ارتكاز لتقليل الاحتكاك',
      roleType: 'core',
      visualKey: 'mixer',
      descriptionEn:
        'The mobile agitation component introduced directly into the chemical matrix. Encapsulated in chemically pure, non-porous PTFE (Teflon), it features an octagonal profile with facets that maximize turbulence and a center pivot ring minimizing contact friction against the curved glass bottom.',
      descriptionAr:
        'عنصر الخلط المتحرك الذي يوضع مباشرة داخل السائل الكيميائي. يتكون من قلب مغناطيسي قوي محاط بطبقة مصمتة من بولي تترافلورو إيثيلين (PTFE) الخامل. يتميز بمقطع مثمن الأضلاع يولد قوى قص هيدروديناميكية عالية مع حلقة ارتكاز دائرية في المنتصف لتقليل مساحة الاحتكاك بقعر الزجاج.',
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Fluid Shear Generation & Dissolution Kinetics',
          titleAr: 'توليد قوى القص المائعة وتسريع حركية الإذابة',
          contentEn:
            'The octagonal edges create localized micro-vortices that shear agglomerated crystal clusters of buffer salts (e.g., potassium phosphate, sodium acetate). The pivot ring acts as an ultra-low friction bearing point, preventing wobble and scratch marks on analytical glassware.',
          contentAr:
            'تولد حواف القضيب المثمنة دوامات مجهرية تعمل على تفتيت كتل بلورات الأملاح الصيدلانية وتسريع ذوبانها في المذيب. تعمل حلقة الارتكاز المركزية كنقطة استناد كروية ملساء تقلل عزم الاحتكاك وتمنع تآكل الزجاج أو إصدار ضجيج أثناء الدوران بسرعات عالية.',
        },
        {
          id: 'materials',
          titleEn: 'Material Specification: Virgin FDA-Approved PTFE (Polytetrafluoroethylene)',
          titleAr: 'مواصفات المواد: التيفلون البكر النقي 100% المعتمد صيدلانياً',
          contentEn:
            'Encapsulation is hot-isostatic molded Virgin PTFE (USP Class VI / FDA 21 CFR 177.1550 compliant). Chemically inert to pH 0–14, withstands continuous temperatures up to 260 °C, and exhibits zero porosity preventing solvent sorption or cross-contamination.',
          contentAr:
            'الغلاف مصبوب بالضغط الحراري من بوليمر PTFE النقي المطابق لمواصفات USP Class VI ومعايير إدارة الغذاء والدواء الأمريكية. يتميز بخمول كيميائي تام في كامل نطاق الحموضة (pH 0 إلى 14)، ويتحمل حرارة مستمرة حتى 260 °C، وخالٍ تماماً من المسام لمنع امتزاز الأدوية أو التلوث التبادلي بين التحضيرات.',
        },
        {
          id: 'common_problems',
          titleEn: 'Pinhole Corrosion, Discoloration & Chemical Leaching',
          titleAr: 'ثقوب الغلاف الدقيقة وتآكل القلب وتسرب الحديد',
          contentEn:
            'With extended use, stir bars exposed to abrasive slurries develop microscopic pinholes in the PTFE sheath. Aggressive acids penetrate and attack the iron core, leaching trace iron ions (Fe2+/Fe3+) that catalyze oxidative degradation of pharmaceutical compounds.',
          contentAr:
            'مع الاستخدام الطويل وسقوط المغناطيس في أوانٍ خشنة، قد تتكون ثقوب مجهرية في غلاف التيفلون. تنفذ الأحماض القوية إلى القلب المغناطيسي وتؤكسد الحديد، مما يؤدي إلى تسرب شوائب الحديد النزرة (Fe2+/Fe3+) التي تحفز التفكك التأكسدي للمركبات الدوائية الحساسة.',
          troubleshooting: [
            {
              problem: 'تلف غلاف التيفلون وتلوث المحاليل بشوائب الحديد (PTFE Pinhole / Iron Leaching)',
              problemAr: 'تلف غلاف التيفلون وتلوث المحاليل بشوائب الحديد',
              possibleCauses: [
                'تشقق مجهري في غلاف التيفلون نتيجة السقوط على أسطح صلبة أو التقليب مع مساحيق كاشطة',
                'استخدام مغناطيسات تحريك رديئة الصنع تحتوي فقاعات هواء داخل طبقة البوليمر',
                'تجاوز درجة الحرارة القصوى للتيفلون (> 260 °C) مما يسبب تليين البوليمر وانتفاخه',
              ],
              possibleCausesAr: [
                'تشقق مجهري في غلاف التيفلون نتيجة السقوط على أسطح صلبة أو التقليب مع مساحيق كاشطة',
                'استخدام مغناطيسات تحريك رديئة الصنع تحتوي فقاعات هواء داخل طبقة البوليمر',
                'تجاوز درجة الحرارة القصوى للتيفلون (> 260 °C) مما يسبب تليين البوليمر وانتفاخه',
              ],
              consequences: [
                'ظهور قمم شائبة غريبة (Ghost Peaks) في كروماتوغرام الـ HPLC بسبب معقدات الحديد',
                'تغير لون المحاليل المنظمة الدستورية للون البني المصفر نتيجة أكسدة الحديد المترسب',
              ],
              consequencesAr: [
                'ظهور قمم شائبة غريبة (Ghost Peaks) في كروماتوغرام الـ HPLC بسبب معقدات الحديد',
                'تغير لون المحاليل المنظمة الدستورية للون البني المصفر نتيجة أكسدة الحديد المترسب',
              ],
              verificationSteps: [
                'غمر قضيب التحريك في محلول حمض هيدروكلوريك 6N لمدة ساعتين ثم اختبار الرشح بمحلول ثيوسيانات البوتاسيوم (تكون لون أحمر دموي يؤكد تلف الغلاف فوراً)',
                'التخلص من أي قضيب تحريك يظهر عليه اصفرار أو خدوش سطحية واستبداله بقضبان معتمدة USP Class VI',
              ],
              verificationStepsAr: [
                'غمر قضيب التحريك في محلول حمض هيدروكلوريك 6N لمدة ساعتين ثم اختبار الرشح بمحلول ثيوسيانات البوتاسيوم (تكون لون أحمر دموي يؤكد تلف الغلاف فوراً)',
                'التخلص من أي قضيب تحريك يظهر عليه اصفرار أو خدوش سطحية واستبداله بقضبان معتمدة USP Class VI',
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'stirrer_safety_cutout',
      nameEn: 'Independent Dual-Channel Hardware Thermal Safety Circuit',
      nameAr: 'دارة الأمان المستقلة ثنائية القنوات للحماية من فرط الحرارة',
      subtitleEn: 'Hardware-level fail-safe bimetallic and electronic circuit preventing thermal runaway',
      subtitleAr: 'دارة كهروميكانيكية مستقلة تفصل الطاقة فوراً عند تجاوز الحدود الحرارية الآمنة',
      roleType: 'core',
      visualKey: 'electronics',
      descriptionEn:
        'An autonomous protective system completely independent of the digital microcontroller. Constantly monitors plate and internal temperature via hardwired limit switches, immediately interrupting heating power if the hotplate exceeds the adjustable safe temperature limit (e.g., 360 °C).',
      descriptionAr:
        'نظام حماية كهروميكانيكي يعمل باستقلالية تامة عن المعالج الرقمي للجهاز. يراقب حرارة السطح والحرارة الداخلية عبر قواطع حرارية صلبة، ويفصل تيار التسخين فوراً في حال تجاوزت الحرارة الحد الآمن المضبوط (مثل 360 °C) أو في حال جفاف وعاء التبخير أو انقطاع سلك المستشعر.',
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Fire Prevention & Unattended Operation Compliance',
          titleAr: 'منع الحرائق والامتثال لمعايير التشغيل الليلي غير المراقب',
          contentEn:
            'Critical for compliance with laboratory safety standard DIN EN 61010-2-010. Prevents laboratory fires if an unattended beaker boils dry, boiling solvents ignite, or the primary temperature control Triac fails in a short-circuit state.',
          contentAr:
            'عنصر أساسي للامتثال لمعيار السلامة المخبرية العالمي DIN EN 61010-2-010. يمنع نشوب الحرائق الكيميائية في حال جفاف السائل في الكأس أثناء التشغيل الليلي غير المراقب، أو في حال تعطل ترانزستور الطاقة في وضع التوصيل المستمر (Triac Short-Circuit).',
        },
        {
          id: 'materials',
          titleEn: 'Material Specification: Hermetic Snap-Action Bimetal & Flame-Retardant Relays',
          titleAr: 'مواصفات المواد: قاطع ثنائي المعدن محكم ومرحلات مقاومة للاشتعال',
          contentEn:
            'Features ceramic-insulated snap-action bimetallic thermostats with gold-plated silver alloy contacts, encapsulated in flame-retardant glass-reinforced PBT housings rated to UL 94 V-0.',
          contentAr:
            'يحتوي على منظمات حرارية كهروميكانيكية ثنائية المعدن معزولة بالسيراميك مع ملامسات من سبيكة الفضة والذهب، ومغلفة بحاويات بوليمر PBT مقوى بالألياف الزجاجية ومقاوم للاشتعال وفق تصنيف UL 94 V-0.',
        },
        {
          id: 'common_problems',
          titleEn: 'Error Codes E02/E03 & Safety Circuit Calibration',
          titleAr: 'أكواد الخطأ E02 و E03 ومعايرة دارة الأمان',
          contentEn:
            'Error E02 indicates that the safety circuit limit was breached or the Pt1000 probe was pulled out of the liquid while heating was engaged. The device locks into an alarm state and requires manual power reset.',
          contentAr:
            'يشير كود الخطأ E02 إلى انقطاع إشارة مسبار الحرارة أو خروجه من السائل أثناء عمل السخان، مما يدفع الجهاز إلى حالة القفل الآمن (Safety Lockout) وإطلاق إنذار صوتي لمنع التسخين الأعمى، وتتطلب إعادة التشغيل إزالة سبب العطل وتصفير الطاقة.',
          troubleshooting: [
            {
              problem: 'ظهور كود الخطأ E02 أو E03 وتوقف التسخين المفاجئ (Error Code E02 / Thermal Alarm)',
              problemAr: 'ظهور كود الخطأ E02 أو E03 وتوقف التسخين المفاجئ',
              possibleCauses: [
                'انفصال مسبار Pt1000 أو خروجه في الهواء أثناء تشغيل السخان بأقصى طاقة',
                'ضبط عتبة الأمان الحرارية (Safety Limit Temperature) على قيمة أقل من حرارة الهدف',
                'عطل داخلي في مرحل الأمان (Safety Relay Contact Failure)',
              ],
              possibleCausesAr: [
                'انفصال مسبار Pt1000 أو خروجه في الهواء أثناء تشغيل السخان بأقصى طاقة',
                'ضبط عتبة الأمان الحرارية (Safety Limit Temperature) على قيمة أقل من حرارة الهدف',
                'عطل داخلي في مرحل الأمان (Safety Relay Contact Failure)',
              ],
              consequences: [
                'توقف عملية إذابة الكواشف الدستورية الحساسة وتعطل تحضير الطور المتحرك في المختبر',
                'تبريد المحلول وترسب أملاح الدارئات غير المذابة بعد قطع التسخين الآلي',
              ],
              consequencesAr: [
                'توقف عملية إذابة الكواشف الدستورية الحساسة وتعطل تحضير الطور المتحرك في المختبر',
                'تبريد المحلول وترسب أملاح الدارئات غير المذابة بعد قطع التسخين الآلي',
              ],
              verificationSteps: [
                'التأكد من غمر مسبار Pt1000 بالكامل في السائل وتثبيت الكابل بإحكام في المقبس الخلفي',
                'إعادة ضبط قرص عتبة الأمان الحرارية بواسطة مفك المعايرة إلى قيمة أعلى بـ 25 °C من الحرارة المستهدفة',
                'فصل التيار الكهربائي لمدة 60 ثانية لإعادة تعيين الذاكرة الإلكترونية للمعالج (MCU Reset)',
              ],
              verificationStepsAr: [
                'التأكد من غمر مسبار Pt1000 بالكامل في السائل وتثبيت الكابل بإحكام في المقبس الخلفي',
                'إعادة ضبط قرص عتبة الأمان الحرارية بواسطة مفك المعايرة إلى قيمة أعلى بـ 25 °C من الحرارة المستهدفة',
                'فصل التيار الكهربائي لمدة 60 ثانية لإعادة تعيين الذاكرة الإلكترونية للمعالج (MCU Reset)',
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'stirrer_spill_proof_housing',
      nameEn: 'Die-Cast Aluminum Sealed Spill-Proof Enclosure & Drainage Trough',
      nameAr: 'الهيكل الخارجي المائل المصنوع من الألمنيوم المصبوب والمحمي من الانسكابات',
      subtitleEn: 'IP42 ingress-protected housing with sloped front fascia routing spills away from electronics',
      subtitleAr: 'هيكل معزول بدرجة حماية IP42 مع واجهة مائلة تصرف السوائل المنسكبة بعيداً عن أزرار التحكم',
      roleType: 'core',
      visualKey: 'housing',
      descriptionEn:
        'The structural base engineered from heavy die-cast aluminum alloy. Features an integrated drainage perimeter channel and an angled forward fascia that channels accidental acid/solvent boil-overs away from the digital LED display, keypad, and internal circuitry.',
      descriptionAr:
        'الهيكل الميكانيكي الحامل للجهاز والمصنوع من سبائك الألمنيوم المصبوبة تحت الضغط. يتميز بتصميم مائل وواجهة أمامية منسدلة مع مجرى تصريف محيطي يوجه أي سوائل كيميائية منسكبة بعيداً عن شاشة العرض الرقمية ومفاتيح التحكم واللوحات الإلكترونية الداخلية.',
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Corrosion Shielding & Physical Mass Stabilization',
          titleAr: 'مقاومة التآكل والتثبيت بالكتلة الفيزيائية المانعة للانزلاق',
          contentEn:
            'The substantial aluminum mass (approx. 4.5 kg) lowers the center of gravity, preventing creeping or sliding across the bench even when spinning large, off-center liquid loads. IP42 sealing prevents chemical vapor ingress into power electronics.',
          contentAr:
            'تمنح كتلة الألمنيوم الكبيرة (حوالي 4.5 كغ) مركز ثقل منخفضاً يمنع انزلاق أو زحف الجهاز على طاولة المختبر عند تحريك حجوم سائلة كبيرة بسرعات عالية. يوفر الختم المحكم بدرجة IP42 حماية تامة ضد تسرب الأبخرة الحمضية إلى الدوائر الإلكترونية الحساسة.',
        },
        {
          id: 'materials',
          titleEn: 'Material Specification: Die-Cast ADC12 Aluminum with Acid-Resistant Polyurethane Finish',
          titleAr: 'مواصفات المواد: ألمنيوم ADC12 مصبوب مع طلاء بولي يوريثان مقاوم للأحماض',
          contentEn:
            'Fabricated from high-silicon aluminum alloy ADC12 coated with thick electrostatic powder-baked polyurethane enamel, impervious to spilled acetone, methanol, acetonitrile, and concentrated buffer salts.',
          contentAr:
            'صُنع من سبائك ألمنيوم ADC12 عالية المقاومة المصبوبة بالقوالب، ومطلية كهربائياً بمسحوق البولي يوريثان الحراري المخبوز، مما يوفر صموداً تاماً ضد المذيبات العضوية مثل الأسيتونيتريل والميثانول والأحماض المنسكبة دون تقشر أو صدأ.',
        },
        {
          id: 'common_problems',
          titleEn: 'Vibration Creeping, Foot Pad Degradation & Cable Corrosion',
          titleAr: 'الاهتزاز وتآكل أقدام التثبيت المطاطية والوقاية منها',
          contentEn:
            'Solvent spills can dissolve standard rubber feet, destabilizing the stirrer. Chemical vapors can attack power cable entries if the rear grommet seal is compromised.',
          contentAr:
            'تؤدي المذيبات العضوية المنسكبة إلى إذابة وتلف الأقدام المطاطية العادية إذا لم تكن مصنوعة من مطاط النتريل المقاوم، مما يفقد الجهاز ثباته الأفقي ويزيد الاهتزازات. كما قد تتسرب الأبخرة للوصلات الخلفية إذا لم يتم فحص الحلقات المطاطية العازلة دورياً.',
          troubleshooting: [
            {
              problem: 'اهتزاز الجهاز وزحفه على طاولة التحضير (Benchtop Vibration & Creeping)',
              problemAr: 'اهتزاز الجهاز وزحفه على طاولة التحضير',
              possibleCauses: [
                'تآكل أو فقدان إحدى الأقدام المطاطية السفلية الماصة للاهتزاز',
                'استخدام وعاء زجاجي بقعر محدب أو غير منتظم يسبب تذبذب مركز الثقل',
                'دوران المغناطيس بسرعة غير متوافقة مع لزوجة وحجم السائل',
              ],
              possibleCausesAr: [
                'تآكل أو فقدان إحدى الأقدام المطاطية السفلية الماصة للاهتزاز',
                'استخدام وعاء زجاجي بقعر محدب أو غير منتظم يسبب تذبذب مركز الثقل',
                'دوران المغناطيس بسرعة غير متوافقة مع لزوجة وحجم السائل',
              ],
              consequences: [
                'خطر سقوط الوعاء الزجاجي وانسكاب الكواشف الصيدلانية السامة على الطاولة',
                'توليد ضجيج واهتزازات تؤثر على الموازين الحساسة المجاورة في المختبر',
              ],
              consequencesAr: [
                'خطر سقوط الوعاء الزجاجي وانسكاب الكواشف الصيدلانية السامة على الطاولة',
                'توليد ضجيج واهتزازات تؤثر على الموازين الحساسة المجاورة في المختبر',
              ],
              verificationSteps: [
                'فحص الأقدام السفلية الأربعة واستبدال أي قدم متآكلة بأقدام أصلية من مطاط الفلوروسليكون المقاوم للمذيبات',
                'التأكد من نظافة وجفاف طاولة المختبر تحت الجهاز وخلوها من بودرة الأملاح المنسكبة',
              ],
              verificationStepsAr: [
                'فحص الأقدام السفلية الأربعة واستبدال أي قدم متآكلة بأقدام أصلية من مطاط الفلوروسليكون المقاوم للمذيبات',
                'التأكد من نظافة وجفاف طاولة المختبر تحت الجهاز وخلوها من بودرة الأملاح المنسكبة',
              ],
            },
          ],
        },
      ],
    },
  ],
  structuralHotspots: [
    {
      id: 'hotspot_plate',
      x: 0.50,
      y: 0.22,
      componentId: 'stirrer_ceramic_top_plate',
      labelEn: 'Glass-Ceramic Plate',
      labelAr: 'سطح السيراميك الزجاجي',
      roleType: 'core',
    },
    {
      id: 'hotspot_pt1000',
      x: 0.72,
      y: 0.16,
      componentId: 'stirrer_pt1000_sensor',
      labelEn: 'Pt1000 Probe',
      labelAr: 'مسبار الحرارة Pt1000',
      roleType: 'core',
    },
    {
      id: 'hotspot_stir_bar',
      x: 0.50,
      y: 0.28,
      componentId: 'stirrer_stir_bars',
      labelEn: 'PTFE Stir Bar',
      labelAr: 'مغناطيس التحريك بالتيفلون',
      roleType: 'core',
    },
    {
      id: 'hotspot_motor',
      x: 0.50,
      y: 0.48,
      componentId: 'stirrer_magnetic_drive',
      labelEn: 'NdFeB Magnetic Rotor',
      labelAr: 'الدوار المغناطيسي للنيوديميوم',
      roleType: 'core',
    },
    {
      id: 'hotspot_safety',
      x: 0.32,
      y: 0.62,
      componentId: 'stirrer_safety_cutout',
      labelEn: 'Safety Cutout Circuit',
      labelAr: 'دارة الأمان الحرارية',
      roleType: 'core',
    },
    {
      id: 'hotspot_housing',
      x: 0.50,
      y: 0.82,
      componentId: 'stirrer_spill_proof_housing',
      labelEn: 'Die-Cast Base & Controls',
      labelAr: 'هيكل الألمنيوم وأزرار التحكم',
      roleType: 'core',
    },
  ],
};

// ============================================================================
// 2. ALL-GLASS VACUUM SOLVENT FILTRATION & DEGASSER ASSEMBLY
// ============================================================================
export const GENERIC_SOLVENT_FILTRATION_DATA: Instrument = {
  id: 'generic_solvent_filtration',
  nameEn: 'All-Glass Vacuum Solvent Filtration & Degassing Assembly (47 mm)',
  nameAr: 'منظومة ترشيح وتفريغ غازات الأطوار المتحركة بالتفريغ (Vacuum Solvent Filtration)',
  techniqueEn: 'Differential Vacuum Membrane Micro-Filtration (0.22/0.45 µm) & Dissolved Gas Degassing',
  techniqueAr: 'الترشيح الغشائي الميكروبوري بالتفريغ (0.22 / 0.45 µm) وإزالة الغازات المذابة',
  taglineEn: 'Type 1 Class A Borosilicate Glass 3.3 • Porous Fritted Disc (Porosity 2) • Anodized Aluminum Clamp • USP <621> / EP 2.2.46 Compliant',
  taglineAr: 'زجاج بوروسيليكات 3.3 مقسى فئة A • قرص تلبيد زجاجي مسامي • ملقط ألمنيوم مؤكسد سريع القفل • مطابق لدستور الأدوية USP <621>',
  descriptionEn:
    'The All-Glass Vacuum Solvent Filtration and Degassing Assembly is the mandatory compendial preparation unit for liquid chromatography mobile phases, buffer salts, and analytical reagent matrices under USP <621> and EP 2.2.46. Operating by differential vacuum pressure generated by a dedicated oil-free chemical PTFE diaphragm pump, it draws solvents through a 47 mm microporous membrane (0.22 µm or 0.45 µm nylon, PTFE, or regenerated cellulose) supported on an integral fritted glass base. This dual-action process simultaneously purges insoluble particulate matter (preventing HPLC pump check valve fouling and column head blockage) and degasses dissolved atmospheric oxygen and nitrogen via Henry’s Law depressurization, eliminating baseline pump cavitation and UV detector noise.',
  descriptionAr:
    'تُعد منظومة الترشيح وتفريغ الهواء من المذيبات الزجاجية بالكامل الوحدة الدستورية الإلزامية لتحضير وتجهيز أطوار الكروماتوغرافيا السائلة (HPLC/UHPLC) ومحاليل الدارئات المعيارية وفق دستور الأدوية الأمريكي USP <621> والأوروبي EP 2.2.46. تعمل المنظومة بضغط التفريغ التفاضلي المتولد عبر مضخة كيميائية غشائية جافة خالية من الزيت، حيث تسحب المذيب عبر غشاء ترشيح ميكروبوري قطره 47 مم (بمسامية 0.22 أو 0.45 ميكرومتر من النايلون أو التيفلون أو السليلوز المجدد) مستند على قاعدة تلبيد زجاجية مسامية متكاملة. تحقق هذه المنظومة وظيفتين متزامنتين: احتجاز الجسيمات الصلبة والميكروبية لمنع انسداد صمامات مضخات الـ HPLC وحبيبات الأعمدة التحليلية، وتفريغ الغازات الجوية المذابة (الأكسجين والنيتروجين) وفق قانون هنري لمنع تكون الفقاعات الهوائية والضجيج في كواشف الامتصاص الضوئي.',
  workflowStepsEn: [
    'System Rigging & Clamp Inspection: Mount the fritted glass support base onto the heavy-wall receiving flask using the ground glass 40/35 joint or silicone stopper.',
    'Membrane Placement: Using smooth, non-serrated PTFE-coated forceps, center an intact 47 mm microporous membrane (0.22 µm for UHPLC, 0.45 µm for HPLC) onto the fritted disc.',
    'Funnel Clamping: Position the graduated 300/500 mL borosilicate funnel squarely over the membrane; secure the anodized aluminum spring clamp with uniform tension.',
    'Vacuum Line Connection: Attach thick-walled vacuum tubing from the side arm to a liquid trap bottle connected to an oil-free PTFE diaphragm vacuum pump.',
    'Solvent Transfer: Pour the prepared mobile phase or buffer solution into the graduated funnel; power on the vacuum pump and adjust pressure to -600 to -800 mbar.',
    'Filtration & Degassing: Observe uniform laminar flow through the membrane; the vacuum pressure forces micro-bubbles of dissolved air to nucleate and escape.',
    'Vent & Vacuum Release: Vent the vacuum trap slowly before turning off the pump; release the clamp, discard the used membrane, and cover the clean filtrate with aluminum foil.',
  ],
  workflowStepsAr: [
    'تجميع المنظومة وفحص الوصلات: تثبيت قاعدة التلبيد الزجاجية فوق عنق دورق الاستقبال سميك الجدران عبر الوصلة الزجاجية المصقولة 40/35 أو السدادة السيليكونية المحكمة.',
    'وضع غشاء الترشيح الدستوري: استخدام ملقط مسطح خامل مغلف بالتيفلون لوضع غشاء ترشيح سليم قطره 47 مم (مسامية 0.22 µm لـ UHPLC أو 0.45 µm لـ HPLC) في مركز القرص تماماً.',
    'تثبيت القمع بالمشبك السريع: تركيب القمع المدرج سعة 300 أو 500 مل فوق الغشاء وإحكام إغلاق مشبك الألمنيوم المؤكسد بضغط متجانس يمنع التسريب الجانبي.',
    'توصيل خط التفريغ الآمن: توصيل خرطوم تفريغ سميك الجدران من المخرج الجانبي للقاعدة إلى زجاجة مصيدة السوائل (Trap Bottle) المتصلة بمضخة تفريغ خالية من الزيت.',
    'صب المذيب وبدء التفريغ: سكب محلول الطور المتحرك في القمع، تشغيل مضخة التفريغ وضبط الضغط السلبي بين -600 إلى -800 ميلي بار لبدء السحب.',
    'الترشيح وطرد الغازات المذابة: تدفق السائل بانسيابية عبر مسام الغشاء، حيث يجبر التفريغ فقاعات الهواء والغازات المذابة على التجمع والهروب من السائل وفق قانون هنري.',
    'تنفيس التفريغ وحفظ الطور المرشح: فتح صمام التنفيس برفق قبل إيقاف المضخة لمنع الارتداد العكسي، فك المشبك والتخلص من الغشاء المستهلك وحفظ المذيب المرشح بغطاء خامل.',
  ],
  components: [
    {
      id: 'filtration_graduated_funnel',
      nameEn: 'Graduated Borosilicate Funnel (300 mL / 500 mL)',
      nameAr: 'قمع الترشيح المخروطي المدرج من زجاج البوروسيليكات',
      subtitleEn: 'Heavy-wall Type 1 Class A borosilicate funnel with permanently baked ceramic graduation marks',
      subtitleAr: 'قمع زجاجي مقسى ذو حواف مصقولة وتدريجات حجمية دائمة من المينا الخزفية',
      roleType: 'core',
      visualKey: 'column',
      descriptionEn:
        'The upper reservoir receiving raw solvents and buffer salts. Manufactured from thick-walled (3.5 mm) Borosilicate Glass 3.3, it features an optically flat ground-glass bottom flange that interfaces precisely with the filter support base, preventing liquid bypass.',
      descriptionAr:
        'الخزان العلوي الذي يستقبل المذيبات الخام والدارئات قبل الترشيح. مصنوع من زجاج البوروسيليكات 3.3 سميك الجدران (3.5 مم)، ويتميز بشفة سفلية مصقولة بدقة لتتطابق تماماً مع قاعدة الترشيح، مما يمنع أي تسريب جانبي للمذيب دون المرور عبر الغشاء.',
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Gravitational Staging & Flange Sealing Dynamics',
          titleAr: 'تجميع المذيب وديناميكية إحكام الشفة الزجاجية',
          contentEn:
            'Engineered to hold up to 500 mL of solvent without mechanical distortion. The ground interface utilizes precision micro-lapping to achieve leak-tight sealing under clamp pressure without requiring grease or elastomers that could contaminate the mobile phase.',
          contentAr:
            'صُمم القمع ليتسع لـ 500 مل من المذيب دون أي تشوه ميكانيكي. تتم معالجة شفة الإغلاق السفلية بالصقل البصري الدقيق لتحقيق إحكام تام تحت ضغط المشبك دون الحاجة لأي شحوم تفريغ أو موانع تسرب مطاطية قد تلوث الطور المتحرك.',
        },
        {
          id: 'materials',
          titleEn: 'Material Specification: Schott DURAN / Pyrex Borosilicate 3.3',
          titleAr: 'مواصفات المواد: زجاج البوروسيليكات 3.3 عالي النقاء',
          contentEn:
            'Complies with ISO 3585 and ASTM E438 Type 1, Class A. Exhibits hydrolytic resistance Class 1 (DIN ISO 719) and acid resistance Class 1 (DIN 12116), guaranteeing zero alkaline ion leaching into sensitive HPLC buffers.',
          contentAr:
            'مطابق للمواصفات القياسية العالمية ISO 3585 و ASTM E438 الفئة A. يتميز بمقاومة مائية من الدرجة الأولى ومقاومة أحماض من الدرجة الأولى، مما يضمن عدم تحرر أو رشح أي شوائب قلوية أو أيونات الصوديوم إلى محاليل الدارئات الحساسة.',
        },
        {
          id: 'common_problems',
          titleEn: 'Chipping, Thermal Cracking & Flange Bypassing',
          titleAr: 'تكسر الحواف والتشقق والتسريب الجانبي للمذيب',
          contentEn:
            'Rough handling or over-tightening the spring clamp can chip the ground flange. A chipped rim compromises seal integrity, allowing un-filtered particles to bypass the membrane directly into the clean filtrate flask.',
          contentAr:
            'قد يؤدي التعامل العنيف أو الشد المائل للمشبك إلى تقصف وتكسر الحواف المصقولة للقمع. تسمح الشفة المشروخة بتسرب المذيب غير المرشح والجسيمات العالقة مباشرة إلى دورق الاستقبال متجاوزة غشاء الترشيح ومسببة انسداد حاقن الـ HPLC.',
          troubleshooting: [
            {
              problem: 'تسريب جانبي للمذيب غير المرشح وتلوث الدورق (Solvent Flange Bypass / Rim Chipping)',
              problemAr: 'تسريب جانبي للمذيب غير المرشح وتلوث الدورق',
              possibleCauses: [
                'وجود كسر مجهري أو شظية مفقودة في الشفة السفلية المصقولة للقمع الزجاجي',
                'عدم توسيط غشاء الترشيح 47 مم ووجود جزء مكشوف من قرص التلبيد الزجاجي',
                'تركيب مشبك التثبيت بشكل مائل مما يولد ضغطاً غير متكافئ على أطراف الغشاء',
              ],
              possibleCausesAr: [
                'وجود كسر مجهري أو شظية مفقودة في الشفة السفلية المصقولة للقمع الزجاجي',
                'عدم توسيط غشاء الترشيح 47 مم ووجود جزء مكشوف من قرص التلبيد الزجاجي',
                'تركيب مشبك التثبيت بشكل مائل مما يولد ضغطاً غير متكافئ على أطراف الغشاء',
              ],
              consequences: [
                'تسلل جسيمات الغبار وبلورات الأملاح إلى الطور المتحرك وانسداد عمود الفصل C18',
                'تذبذب ضغط مضخة الـ HPLC وتلف صمامات عدم الرجوع الياقوتية',
              ],
              consequencesAr: [
                'تسلل جسيمات الغبار وبلورات الأملاح إلى الطور المتحرك وانسداد عمود الفصل C18',
                'تذبذب ضغط مضخة الـ HPLC وتلف صمامات عدم الرجوع الياقوتية',
              ],
              verificationSteps: [
                'فحص الشفة الزجاجية بتمرير ظفر الإصبع بحذر للتأكد من استوائها وخلوها التام من الشظايا',
                'وضع غشاء الترشيح وتثبيت القمع والتحقق بصرياً بزاوية 360° من تغطية حواف الغشاء البيضاء بالكامل',
                'إعادة ترشيح المحلول بالكامل عبر طقم زجاجي سليم في حال الاشتباه بحدوث تسريب',
              ],
              verificationStepsAr: [
                'فحص الشفة الزجاجية بتمرير ظفر الإصبع بحذر للتأكد من استوائها وخلوها التام من الشظايا',
                'وضع غشاء الترشيح وتثبيت القمع والتحقق بصرياً بزاوية 360° من تغطية حواف الغشاء البيضاء بالكامل',
                'إعادة ترشيح المحلول بالكامل عبر طقم زجاجي سليم في حال الاشتباه بحدوث تسريب',
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'filtration_fritted_base',
      nameEn: 'Porous Fritted Glass Filter Support Base with Vacuum Sidearm',
      nameAr: 'قاعدة الدعم الزجاجية المسامية الملبدة مع مخرج التفريغ الجانبي',
      subtitleEn: 'Porosity Grade 2 sintered glass disc providing flat, rigid support for 47 mm membranes',
      subtitleAr: 'قرص تلبيد زجاجي مسامي بدرجة 2 يوفر استناداً مستوياً ومتيناً لأغشية 47 مم دون تمزقها',
      roleType: 'core',
      visualKey: 'frit_base',
      descriptionEn:
        'The critical hydrodynamic support structure beneath the membrane filter. Incorporates a fused sintered glass disc (Porosity Grade 2, pore size 40–100 µm) ground optically flat on top, sealed to an integral glass delivery stem and an evacuation sidearm with olive hose connector.',
      descriptionAr:
        'الهيكل الزجاجي الداعم لغشاء الترشيح والذي يفصل بين القمع العلوي ودورق الاستقبال. يحتوي على قرص تلبيد زجاجي مسامي (Porosity Grade 2 بمسامات 40-100 µm) مصقول ومستوٍ تماماً، ملحوم بأنبوب تنقيط سفلي ومخرج تفريغ جانبي لتوصيل خرطوم السحب بالتفريغ.',
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Uniform Vacuum Distribution & Membrane Protection',
          titleAr: 'توزيع التفريغ المتجانس وحماية الأغشية من التمزق',
          contentEn:
            'Prevents the ultra-thin (100–150 µm) microporous membrane from tearing or distorting under full vacuum pressure (-0.8 bar). Sintered glass pores distribute differential pressure evenly across the entire 47 mm circular active filtration area.',
          contentAr:
            'يحمي غشاء الترشيح الرقيق (100-150 ميكرومتر) من التمزق أو التمدد الميكانيكي تحت قوة سحب التفريغ البالغة -0.8 بار. توزع مسامات الزجاج الملبد فرق الضغط السلبي بتجانس مثالي عبر كامل المساحة الدائرية النشطة للغشاء.',
        },
        {
          id: 'materials',
          titleEn: 'Material Specification: Fused Borosilicate 3.3 Micro-Glass Beads',
          titleAr: 'مواصفات المواد: حبيبات زجاج البوروسيليكات الدقيقة الملبدة حرارياً',
          contentEn:
            'Manufactured by sintering crushed, graded borosilicate glass microspheres at controlled melting temperatures (approx. 780 °C). Entirely metallic-free, eliminating heavy metal extraction risks into acidic or complexing buffers.',
          contentAr:
            'صُنع القرص من حبيبات زجاج بوروسيليكات منتقاة وملبدة حرارياً تحت درجات حرارة منضبطة (حوالي 780 °C). القرص خامل وخالٍ تماماً من أي مكونات معدنية، مما يلغي تماماً خطر تلوث المحاليل بأيونات المعادن الثقيلة.',
        },
        {
          id: 'common_problems',
          titleEn: 'Frit Pore Clogging, Chemical Cleaning & Flow Resistance',
          titleAr: 'انسداد مسامات التلبيد الزجاجي وبروتوكول التنظيف الكيميائي',
          contentEn:
            'Over time, sub-micron particulates, bacterial biofilm, and buffer precipitates lodge inside the sintered pores, dramatically reducing flow rate. Mechanical brushing is strictly forbidden as it destroys the delicate glass micro-structure.',
          contentAr:
            'مع الاستخدام المتكرر، تستقر الجسيمات الدقيقة والترسبات الملحية داخل مسامات قرص التلبيد الزجاجي، مما يؤدي إلى هبوط حاد في سرعة الترشيح. يُحظر تماماً حك السطح بفرشاة معدنية خشنة لأنها تكسر البنية المسامية الدقيقة للزجاج.',
          troubleshooting: [
            {
              problem: 'انسداد مسامات قرص التلبيد الزجاجي وبطء الترشيح الشديد (Fritted Disc Pore Clogging)',
              problemAr: 'انسداد مسامات قرص التلبيد الزجاجي وبطء الترشيح الشديد',
              possibleCauses: [
                'تراكم بلورات الأملاح الصيدلانية غير الذائبة داخل المسامات الدقيقة للقرص',
                'ترسب بقايا ألياف السليلوز أو الشوائب البوليمرية العالقة من محاليل سابقة',
                'إهمال غسل قاعدة الترشيح بالماء النقي الفائق فور الانتهاء من تحضير الدارئات',
              ],
              possibleCausesAr: [
                'تراكم بلورات الأملاح الصيدلانية غير الذائبة داخل المسامات الدقيقة للقرص',
                'ترسب بقايا ألياف السليلوز أو الشوائب البوليمرية العالقة من محاليل سابقة',
                'إهمال غسل قاعدة الترشيح بالماء النقي الفائق فور الانتهاء من تحضير الدارئات',
              ],
              consequences: [
                'استغراق عملية ترشيح لتر واحد من الطور المتحرك أكثر من 45 دقيقة بدلاً من 5 دقائق',
                'احتمال غليان المذيبات العضوية المتطايرة في القمع بسبب بقاء التفريغ لفترة طويلة',
              ],
              consequencesAr: [
                'استغراق عملية ترشيح لتر واحد من الطور المتحرك أكثر من 45 دقيقة بدلاً من 5 دقائق',
                'احتمال غليان المذيبات العضوية المتطايرة في القمع بسبب بقاء التفريغ لفترة طويلة',
              ],
              verificationSteps: [
                'عكس القاعدة وغسلها بضغط خلفي (Back-Flushing) بالماء فائق النقاء المسخن إلى 60 °C',
                'نقع القرص المسامي في محلول حمض النتريك الدافئ (20% HNO3) لمدة ساعة لإذابة كافة الرواسب العضوية والأملاح، ثم شطفه بكثافة بماء Type 1',
              ],
              verificationStepsAr: [
                'عكس القاعدة وغسلها بضغط خلفي (Back-Flushing) بالماء فائق النقاء المسخن إلى 60 °C',
                'نقع القرص المسامي في محلول حمض النتريك الدافئ (20% HNO3) لمدة ساعة لإذابة كافة الرواسب العضوية والأملاح، ثم شطفه بكثافة بماء Type 1',
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'filtration_clamp',
      nameEn: 'Anodized Aluminum Quick-Release Heavy-Duty Spring Clamp',
      nameAr: 'مشبك التثبيت السريع من الألمنيوم المؤكسد المقسى',
      subtitleEn: 'High-leverage pivoted collar applying uniform circumferential clamping force',
      subtitleAr: 'ملقط مفصلي عالي القوة يضغط شفتي القمع والقاعدة بالتساوي دون كسر الزجاج',
      roleType: 'core',
      visualKey: 'clamp',
      descriptionEn:
        'The mechanical fastening component compressing the funnel flange firmly against the support base. Engineered with articulated jaws, stainless steel pivot pins, and an ergonomic thumb-screw or spring latch.',
      descriptionAr:
        'عنصر التثبيت الميكانيكي الذي يطبق قوة إحكام متجانسة تضغط شفة القمع العلوي ضد قاعدة الترشيح. صُنع من سبائك الألمنيوم المؤكسد مع محاور من الفولاذ المقاوم للصدأ ومقبض لولبي يتيح فك وتركيب المنظومة بسرعة وأمان.',
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Circumferential Pressure Balancing & Glass Protection',
          titleAr: 'موازنة الضغط المحيطي وحماية الحواف الزجاجية',
          contentEn:
            'Ensures hermetic sealing around the 47 mm membrane perimeter. The precisely machined jaw radius matches the glass taper angle, distributing holding torque uniformly to prevent high-stress fracture points.',
          contentAr:
            'يضمن إحكام الإغلاق الكتيم حول محيط غشاء الترشيح بالكامل. صُمم القوس الداخلي لفكوك الملقط ليتطابق مع زاوية ميل الزجاج المخروطية، مما يوزع ضغط التثبيت بتوازن كامل ويمنع كسر الزجاج الناتج عن نقاط الإجهاد المتركزة.',
        },
        {
          id: 'materials',
          titleEn: 'Material Specification: Hard-Anodized Aircraft Aluminum & SUS304 Pins',
          titleAr: 'مواصفات المواد: ألمنيوم الطائرات المؤكسد مع محاور فولاذ مقاوم للصدأ 304',
          contentEn:
            'Manufactured from wrought aluminum alloy 6061-T6 treated with Type III hardcoat anodizing (MIL-A-8625). Resists organic solvent vapors, spills, and atmospheric corrosion in chemical hoods.',
          contentAr:
            'صُنع المشبك من سبائك الألومنيوم المقواة 6061-T6 والمعالجة بطبقة أكسدة أنودية صلبة من الدرجة الثالثة. توفر مقاومة تامة لأبخرة المذيبات العضوية والأحماض المنسكبة وتحمي المشبك من التآكل والأكسدة في بيئة المختبر.',
        },
        {
          id: 'common_problems',
          titleEn: 'Misalignment, Uneven Torquing & Flange Fracture',
          titleAr: 'انحراف زاوية الإطباق وكسر الحواف بالشد الزائد',
          contentEn:
            'Applying unequal clamping force or clamping over a misaligned funnel tilts the glass assembly, concentrating stresses that fracture the fragile ground glass lip.',
          contentAr:
            'تطبيق قوة شد مفرطة أو تثبيت الملقط بشكل غير متناظر يؤدي إلى ميلان القمع على أحد جانبيه، مما يولد إجهاد قص ميكانيكي يؤدي فوراً إلى تكسر الشفة الزجاجية المصقولة.',
          troubleshooting: [
            {
              problem: 'انكسار أو انشعار شفة القمع الزجاجي عند الشد (Glass Flange Fracture / Over-Torquing)',
              problemAr: 'انكسار أو انشعار شفة القمع الزجاجي عند الشد',
              possibleCauses: [
                'شد مقبض الملقط بقوة يدوية مفرطة تتجاوز عزم الإحكام المطلوب',
                'عدم استقرار القمع في منتصف القاعدة وتثبيت الملقط وهو مائل بزاوية',
                'وجود ذرات مسحوق أو شوائب صلبة بين فك المشبك وسطح الزجاج الخارجي',
              ],
              possibleCausesAr: [
                'شد مقبض الملقط بقوة يدوية مفرطة تتجاوز عزم الإحكام المطلوب',
                'عدم استقرار القمع في منتصف القاعدة وتثبيت الملقط وهو مائل بزاوية',
                'وجود ذرات مسحوق أو شوائب صلبة بين فك المشبك وسطح الزجاج الخارجي',
              ],
              consequences: [
                'تلف القمع الزجاجي وخروجه من الخدمة وتوقف تحضير محاليل الكروماتوغرافيا',
                'خطر إصابة أصابع المحلل بالشظايا الزجاجية الحادة أثناء الفك',
              ],
              consequencesAr: [
                'تلف القمع الزجاجي وخروجه من الخدمة وتوقف تحضير محاليل الكروماتوغرافيا',
                'خطر إصابة أصابع المحلل بالشظايا الزجاجية الحادة أثناء الفك',
              ],
              verificationSteps: [
                'الشد باليد فقط (Finger-Tight Only) دون استخدام أي مفاتيح عزم ميكانيكية خارجية',
                'التأكد من دوران المشبك بحرية 360° حول عنق الزجاج قبل البدء في تضييق اللولب',
              ],
              verificationStepsAr: [
                'الشد باليد فقط (Finger-Tight Only) دون استخدام أي مفاتيح عزم ميكانيكية خارجية',
                'التأكد من دوران المشبك بحرية 360° حول عنق الزجاج قبل البدء في تضييق اللولب',
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'filtration_vacuum_flask',
      nameEn: 'Heavy-Wall Borosilicate Receiving Flask (1000 mL / 2000 mL)',
      nameAr: 'دورق استقبال المذيبات المفرغة سميك الجدران المقاوم للانهيار',
      subtitleEn: 'Full vacuum-rated Erlenmeyer flask with ISO 4793 implosion safety design',
      subtitleAr: 'دورق مخروطي سميك الجدران يتحمل تفريغاً كاملاً وفق معايير السلامة الدستورية ISO 4793',
      roleType: 'core',
      visualKey: 'receiver_flask',
      descriptionEn:
        'The lower collection vessel capturing the clarified, degassed mobile phase. Constructed with extra-heavy walls (minimum 4.0 mm thickness) designed specifically to withstand full negative vacuum pressure (-1000 mbar / 0.1 MPa) without implosion risk.',
      descriptionAr:
        'الوعاء السفلي الذي يستقبل الطور المتحرك الصافي والمفرغ من الغازات. صُنع بجدران زجاجية فائقة السماكة (لا تقل عن 4.0 مم) ومصممة هندسياً لتحمل فرق ضغط تفريغ كامل (-1000 ميلي بار) دون أي خطر لحدوث انهيار انفجاري نحو الداخل (Implosion).',
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Implosion Dynamics & Vacuum Safety Engineering',
          titleAr: 'ديناميكية مقاومة الانهيار الداخلي وهندسة السلامة',
          contentEn:
            'Standard laboratory flasks can violently implode under deep vacuum, projecting sharp glass shards. The heavy-wall vacuum flask features a reinforced parabolic base and annealed glass structure conforming to DIN 12476 / ISO 4793 vacuum safety requirements.',
          contentAr:
            'قد تنهار الدوارق الزجاجية العادية بشكل انفجاري عنيف نحو الداخل تحت ضغط التفريغ القوي. يتميز هذا الدورق المخصص بقاعدة مقواة وجدران مسبوكة ومحمية بالمعالجة الحرارية المتدرجة (Annealing) لامتصاص إجهادات الشد وفق معيار الأمان DIN 12476.',
        },
        {
          id: 'materials',
          titleEn: 'Material Specification: Annealed Borosilicate 3.3 (DURAN Vacuum Grade)',
          titleAr: 'مواصفات المواد: زجاج البوروسيليكات 3.3 المعالج حرارياً ضد الإجهاد',
          contentEn:
            'Engineered from certified Borosilicate Glass 3.3. Undergoes comprehensive polarimetric polariscope inspection to certify zero residual internal stresses from manufacturing.',
          contentAr:
            'مصنوع من زجاج بوروسيليكات 3.3 عالي النقاء. يخضع كل دورق لاختبار الفحص الاستقطابي بالضوء المستقطب (Polariscope) لضمان خلوه التام من أي إجهادات تصنيعية داخلية متبقية قد تسبب انهياره تحت التفريغ.',
        },
        {
          id: 'common_problems',
          titleEn: 'Star Cracks, Scratch Hazards & Protective Coating SOP',
          titleAr: 'الشروخ النجمية ومخاطر الخدوش وتغليف الحماية من الشظايا',
          contentEn:
            'Deep external scratches or star cracks dramatically lower implosion resistance. Glassware with visible star cracks must be discarded from vacuum service immediately.',
          contentAr:
            'تؤدي الخدوش الخارجية العميقة أو الشروخ النجمية الدقيقة الناتجة عن الاصطدام بأدوات أخرى إلى خفض مقاومة الدورق للتفريغ بنسبة تزيد عن 70%. يجب استبعاد أي دورق يظهر عليه شرخ نجمي من خدمة التفريغ فوراً.',
          troubleshooting: [
            {
              problem: 'خطر الانهيار الانفجاري للدورق تحت التفريغ (Vacuum Implosion Risk / Star Cracking)',
              problemAr: 'خطر الانهيار الانفجاري للدورق تحت التفريغ',
              possibleCauses: [
                'وجود شرخ نجمي دقيق (Star Crack) في قعر أو جدار الدورق الزجاجي ناتج عن صدمة سابقة',
                'استخدام دورق زجاجي عادي غير مخصص للتفريغ (Standard Thin-Wall Flask)',
                'تجاوز ضغط التفريغ المسموح به واستخدام مضخات تفريغ صناعية شديدة العنف دون صمام تنفيس',
              ],
              possibleCausesAr: [
                'وجود شرخ نجمي دقيق (Star Crack) في قعر أو جدار الدورق الزجاجي ناتج عن صدمة سابقة',
                'استخدام دورق زجاجي عادي غير مخصص للتفريغ (Standard Thin-Wall Flask)',
                'تجاوز ضغط التفريغ المسموح به واستخدام مضخات تفريغ صناعية شديدة العنف دون صمام تنفيس',
              ],
              consequences: [
                'انهيار زجاجي مفاجئ وتطاير الشظايا وفقدان الطور المتحرك بالكامل وتلوث بيئة العمل',
                'احتمال دخول شظايا الزجاج وسحب السائل إلى داخل رأس مضخة التفريغ وتخريبها',
              ],
              consequencesAr: [
                'انهيار زجاجي مفاجئ وتطاير الشظايا وفقدان الطور المتحرك بالكامل وتلوث بيئة العمل',
                'احتمال دخول شظايا الزجاج وسحب السائل إلى داخل رأس مضخة التفريغ وتخريبها',
              ],
              verificationSteps: [
                'فحص الدورق دورياً بمصباح LED قوي للتأكد من خلو الجدران من الخدوش والشروخ النجمية',
                'تغليف الدورق بشبكة أمان بلاستيكية واقية (Safety Webbing Net) أو استخدام دوارق مغلفة بطبقة بوليمر خارجية تحبس الشظايا حال الانكسار',
              ],
              verificationStepsAr: [
                'فحص الدورق دورياً بمصباح LED قوي للتأكد من خلو الجدران من الخدوش والشروخ النجمية',
                'تغليف الدورق بشبكة أمان بلاستيكية واقية (Safety Webbing Net) أو استخدام دوارق مغلفة بطبقة بوليمر خارجية تحبس الشظايا حال الانكسار',
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'filtration_membranes',
      nameEn: 'HPLC/UHPLC Certified Microporous Membranes (0.22 µm / 0.45 µm)',
      nameAr: 'أغشية الترشيح الميكروبورية الدستورية المعتمدة (0.22 µm / 0.45 µm)',
      subtitleEn: '47 mm disk membranes in Nylon-66, PTFE, and PVDF delivering certified low extractables',
      subtitleAr: 'أقراص ترشيح دقيقة من النايلون والتيفلون خالية تماماً من الشوائب القابلة للاستخلاص',
      roleType: 'core',
      visualKey: 'filter_membrane',
      descriptionEn:
        'The functional filtration barrier placed over the fritted base. Sized at 47 mm diameter with uniform pore matrices (0.45 µm for conventional HPLC; 0.22 µm for sub-2 µm UHPLC columns), certified for low extractable organic artifacts under UV/MS detection.',
      descriptionAr:
        'الحاجز الفيزيائي الفعلي لعملية الترشيح والذي يستقر فوق قاعدة التلبيد الزجاجية. يبلغ قطره 47 مم وتتوفر بمسامية 0.45 ميكرومتر لـ HPLC و 0.22 ميكرومتر لـ UHPLC من خامات متعددة (نايلون للأطوار المائية، تيفلون PTFE للأطوار العضوية) مع شهادة خلو تام من المواد العضوية القابلة للرشح.',
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Pore Exclusion, Column Protection & Henry’s Law Degassing',
          titleAr: 'حجز الجسيمات وحماية الأعمدة وتطبيق قانون هنري لتفريغ الغازات',
          contentEn:
            'Blocks sub-micron particulate silica debris, dust, and microbial cells that would otherwise permanently foul UHPLC sub-2 µm column inlet frits. Under vacuum, dissolved air micro-bubbles nucleate and vent, preventing outgassing in the HPLC pump mixing chamber.',
          contentAr:
            'يحجز الجسيمات الدقيقة وجزيئات الغبار والأبواغ البكتيرية التي تسبب انسداداً دائماً في مرشح مدخل أعمدة الكروماتوغرافيا الدقيقة. يساعد السحب بالتفريغ على تنوية وفقاعات الغازات الجوية الذائبة وخروجها وفق قانون هنري، مما يمنع تشكل الجيوب الهوائية في كواشف التحليل.',
        },
        {
          id: 'materials',
          titleEn: 'Material Selection: Nylon-66 vs Hydrophobic/Hydrophilic PTFE vs Regenerated Cellulose',
          titleAr: 'اختيار المادة: النايلون المحب للماء مقابل التيفلون PTFE والسليلوز المجدد',
          contentEn:
            'Nylon-66 is naturally hydrophilic for aqueous/organic mixtures (pH 3–12). Hydrophilic PTFE offers universal chemical compatibility across 100% organic solvents (THF, DCM) and harsh buffers without surfactant wash-off.',
          contentAr:
            'يُستخدم غشاء النايلون-66 المحب للماء لترشيح المحاليل المائية ومخاليط الأسيتونيتريل والميثانول (pH 3 إلى 12). أما التيفلون المعالج PTFE فيُعد الخيار العالمي للمذيبات العضوية النقية (مثل الكلوروفورم وTHF) والأحماض القوية دون أي تحلل للغشاء.',
        },
        {
          id: 'common_problems',
          titleEn: 'Solvent Incompatibility, Surfactant Ghost Peaks & Membrane Rupture',
          titleAr: 'عدم التوافق الكيميائي وظهور قمم الأشباح وتمزق الغشاء',
          contentEn:
            'Using a membrane incompatible with the solvent dissolves the polymer matrix, generating severe ghost chromatographic peaks and irreversible column contamination. Trapped air pockets can rupture membranes under sudden vacuum.',
          contentAr:
            'يؤدي استخدام غشاء غير متوافق كيميائياً مع المذيب (مثل ترشيح حمض مركز عبر غشاء نايلون غير مخصص) إلى إذابة جزئية للبوليمر، وظهور قمم اصطناعية غريبة (Ghost Peaks) وتلف دائم لعمود الـ HPLC.',
          troubleshooting: [
            {
              problem: 'تلوث الطور المتحرك بمركبات بوليمرية مستخلصة وظهور قمم أشباح (Membrane Leaching / Ghost Peaks)',
              problemAr: 'تلوث الطور المتحرك بمركبات بوليمرية مستخلصة وظهور قمم أشباح',
              possibleCauses: [
                'استخدام نوع غشاء غير متوافق كيميائياً مع المذيب العضوي (مثل استخدام غشاء سيليلوز مع مذيب THF)',
                'استخدام أغشية ترشيح تجارية غير مخصصة لـ HPLC تحتوي على مواد ترطيب (Wetting Agents) سطحية قابلة للذوبان',
                'إعادة استخدام غشاء الترشيح لعدة دفعات مما يؤدي إلى تفتت مصفوفته',
              ],
              possibleCausesAr: [
                'استخدام نوع غشاء غير متوافق كيميائياً مع المذيب العضوي (مثل استخدام غشاء سيليلوز مع مذيب THF)',
                'استخدام أغشية ترشيح تجارية غير مخصصة لـ HPLC تحتوي على مواد ترطيب (Wetting Agents) سطحية قابلة للذوبان',
                'إعادة استخدام غشاء الترشيح لعدة دفعات مما يؤدي إلى تفتت مصفوفته',
              ],
              consequences: [
                'ارتفاع ضوضاء خط الأساس (Baseline Noise) وظهور قمم وهمية متكررة في الفحص الفارغ (Blank Run)',
                'تلوث أسطح عمود الفصل C18 وانخفاض عدد الصفائح النظرية وكفاءة الفصل الدستورية',
              ],
              consequencesAr: [
                'ارتفاع ضوضاء خط الأساس (Baseline Noise) وظهور قمم وهمية متكررة في الفحص الفارغ (Blank Run)',
                'تلوث أسطح عمود الفصل C18 وانخفاض عدد الصفائح النظرية وكفاءة الفصل الدستورية',
              ],
              verificationSteps: [
                'الالتزام بدليل التوافق الكيميائي للأغشية (Chemical Compatibility Chart) واختيار أغشية PTFE المعتمدة لـ HPLC',
                'غسل الغشاء بكمية 20 مل من المذيب النقي والتخلص منها قبل تجميع الطور المتحرك الفعلي للتخلص من أي آثار تصنيعية',
              ],
              verificationStepsAr: [
                'الالتزام بدليل التوافق الكيميائي للأغشية (Chemical Compatibility Chart) واختيار أغشية PTFE المعتمدة لـ HPLC',
                'غسل الغشاء بكمية 20 مل من المذيب النقي والتخلص منها قبل تجميع الطور المتحرك الفعلي للتخلص من أي آثار تصنيعية',
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'filtration_vacuum_pump',
      nameEn: 'Oil-Free Chemical-Resistant PTFE Diaphragm Vacuum Pump',
      nameAr: 'مضخة التفريغ الغشائية الجافة المقاومة للمواد الكيميائية الخالية من الزيت',
      subtitleEn: 'Two-stage PTFE diaphragm pump delivering clean, oil-free vacuum up to 8 mbar ultimate pressure',
      subtitleAr: 'مضخة تفريغ كيميائية بغشاء وصمامات PTFE توفر سحباً نظيفاً وخالياً تماماً من أبخرة الزيوت',
      roleType: 'core',
      visualKey: 'pump_module',
      descriptionEn:
        'The external vacuum source driving differential pressure across the membrane. Designed with pure PTFE diaphragms and Kalrez (FFKM) valves, delivering dry, hydrocarbon-free vacuum that prevents back-streaming oil contamination into analytical solvents.',
      descriptionAr:
        'مصدر الضغط السلبي الذي يقود عملية الترشيح. تتميز المضخة بأغشية ورؤوس وصمامات مصنوعة من التيفلون النقي PTFE وبوليمر الفلوروكربون FFKM المقاوم للأحماض والمذيبات، وتعمل بدون قطرة زيت واحدة لمنع أي ارتداد لأبخرة الزيوت الهيدروليكية نحو المذيبات المرشحة.',
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Dry Vacuum Generation & Hydrocarbon Elimination',
          titleAr: 'توليد التفريغ الجاف ومنع التلوث الهيدروكربوني',
          contentEn:
            'Rotary vane oil pumps emit hydrocarbon mist that contaminates laboratory air and solvent reservoirs. The dry PTFE diaphragm pump guarantees zero hydrocarbon emissions and handles condensable solvent vapors with an exhaust catchpot.',
          contentAr:
            'تطلق مضخات الزيت الدوارة العادية رذاذاً هيدروكربونياً يلوث هواء المختبر ودوارق التحضير. تضمن المضخة الغشائية الجافة خلو التفريغ من أي هيدروكربونات، وتتعامل مع أبخرة المذيبات المتكاثفة بأمان عبر وعاء تجميع خلفي لحماية المحللين.',
        },
        {
          id: 'materials',
          titleEn: 'Material Specification: Virgin PTFE Diaphragms & PEEK Valve Heads',
          titleAr: 'مواصفات المواد: أغشية التيفلون النقي ورؤوس صمامات PEEK',
          contentEn:
            'Wetted parts are molded virgin PTFE and PEEK, impervious to concentrated acids and halogenated solvents. Valve heads withstand continuous solvent vapor condensation.',
          contentAr:
            'الأجزاء الملامسة للغازات مصبوبة من التيفلون النقي وبوليمر PEEK المقاوم للمذيبات الهالوجينية والأحماض الغازية (مثل أبخرة HCl و TFA)، مما يمنح المضخة عمراً تشغيلياً طويلاً في بيئة تحضير الكواشف.',
        },
        {
          id: 'common_problems',
          titleEn: 'Condensate Ingress, Diaphragm Rupture & Vacuum Degradation',
          titleAr: 'دخول السوائل للرؤوس وتمزق الغشاء وهبوط قوة السحب',
          contentEn:
            'Allowing filtrate to overfill the flask and enter the vacuum tubing floods the pump heads with corrosive liquid. A protective safety trap bottle (Woulff bottle) is mandatory.',
          contentAr:
            'يؤدي امتلاء دورق الاستقبال عن آخره وتدفق السائل عبر خرطوم التفريغ إلى دخول المحاليل الملحية والحمضية إلى رؤوس المضخة، مما يسبب تآكل الصمامات وتمزق الأغشية. يجب دائماً استخدام زجاجة أمان وسيطة (Trap Bottle).',
          troubleshooting: [
            {
              problem: 'دخول السائل الحمضي إلى رأس المضخة وضعف التفريغ (Liquid Ingress / Pump Flooding)',
              problemAr: 'دخول السائل الحمضي إلى رأس المضخة وضعف التفريغ',
              possibleCauses: [
                'امتلاء دورق الاستقبال الزجاجي بأكثر من 80% من سعته دون تفريغه',
                'عدم تركيب زجاجة مصيدة السوائل (Vacuum Trap / Woulff Bottle) بين الدورق والمضخة',
                'إغلاق المضخة فجأة دون تنفيس التفريغ مما يسبب سحباً عكسياً للسائل نحو المضخة',
              ],
              possibleCausesAr: [
                'امتلاء دورق الاستقبال الزجاجي بأكثر من 80% من سعته دون تفريغه',
                'عدم تركيب زجاجة مصيدة السوائل (Vacuum Trap / Woulff Bottle) بين الدورق والمضخة',
                'إغلاق المضخة فجأة دون تنفيس التفريغ مما يسبب سحباً عكسياً للسائل نحو المضخة',
              ],
              consequences: [
                'تآكل صمامات الفلوروبوليمر الداخلية وانخفاض الضغط السلبي النهائي للمضخة',
                'تلف محرك المضخة وتكلفة صيانة باهظة وتوقف عمليات ترشيح الأطوار المتحركة',
              ],
              consequencesAr: [
                'تآكل صمامات الفلوروبوليمر الداخلية وانخفاض الضغط السلبي النهائي للمضخة',
                'تلف محرك المضخة وتكلفة صيانة باهظة وتوقف عمليات ترشيح الأطوار المتحركة',
              ],
              verificationSteps: [
                'تركيب زجاجة مصيدة سوائل زجاجية سميكة بين مخرج الدورق ومدخل المضخة',
                'تشغيل المضخة وسحب هواء جاف نقي لمدة 15 دقيقة بعد كل يوم عمل لتبخير أي قطرات مذيب متكاثفة داخل الرؤوس',
              ],
              verificationStepsAr: [
                'تركيب زجاجة مصيدة سوائل زجاجية سميكة بين مخرج الدورق ومدخل المضخة',
                'تشغيل المضخة وسحب هواء جاف نقي لمدة 15 دقيقة بعد كل يوم عمل لتبخير أي قطرات مذيب متكاثفة داخل الرؤوس',
              ],
            },
          ],
        },
      ],
    },
  ],
  structuralHotspots: [
    {
      id: 'hotspot_funnel',
      x: 0.50,
      y: 0.15,
      componentId: 'filtration_graduated_funnel',
      labelEn: 'Borosilicate Funnel',
      labelAr: 'قمع الترشيح البوروسيليكات',
      roleType: 'core',
    },
    {
      id: 'hotspot_clamp',
      x: 0.50,
      y: 0.32,
      componentId: 'filtration_clamp',
      labelEn: 'Aluminum Clamp',
      labelAr: 'مشبك الألمنيوم المؤكسد',
      roleType: 'core',
    },
    {
      id: 'hotspot_membrane',
      x: 0.50,
      y: 0.35,
      componentId: 'filtration_membranes',
      labelEn: '47 mm Membrane',
      labelAr: 'غشاء الترشيح 47 مم',
      roleType: 'core',
    },
    {
      id: 'hotspot_frit',
      x: 0.50,
      y: 0.38,
      componentId: 'filtration_fritted_base',
      labelEn: 'Fritted Glass Base',
      labelAr: 'قاعدة التلبيد الزجاجية',
      roleType: 'core',
    },
    {
      id: 'hotspot_flask',
      x: 0.50,
      y: 0.65,
      componentId: 'filtration_vacuum_flask',
      labelEn: 'Vacuum Receiving Flask',
      labelAr: 'دورق الاستقبال المفرغ',
      roleType: 'core',
    },
    {
      id: 'hotspot_pump',
      x: 0.82,
      y: 0.75,
      componentId: 'filtration_vacuum_pump',
      labelEn: 'PTFE Diaphragm Pump',
      labelAr: 'مضخة التفريغ الغشائية',
      roleType: 'core',
    },
  ],
};

// ============================================================================
// 3. PRECISION DIGITAL BOTTLE-TOP DISPENSER
// ============================================================================
export const GENERIC_BOTTLE_TOP_DISPENSER_DATA: Instrument = {
  id: 'generic_bottle_top_dispenser',
  nameEn: 'Precision Digital Bottle-Top Liquid Dispenser (0.5 – 50 mL)',
  nameAr: 'موزع السوائل الرقمي عالي الدقة لزجاجات الكواشف (Bottle-Top Dispenser)',
  techniqueEn: 'Positive Displacement Volumetric Dosing with Recirculation Valve Technology',
  techniqueAr: 'الجرعات الحجمية بالإزاحة الإيجابية مع صمام إعادة التدوير الآمن',
  taglineEn: 'Pure Alumina Ceramic Piston • PFA Safety-Coated Glass Cylinder • Platinum-Iridium Springs • ISO 8655-5 / USP <31> Compliant',
  taglineAr: 'مكبس سيراميك ألومينا نقي • أسطوانة زجاجية مغلفة بـ PFA • زنبرك بلاتين وإيريديوم • مطابق لمعايير ISO 8655-5 ودستور الأدوية USP <31>',
  descriptionEn:
    'The Precision Digital Bottle-Top Liquid Dispenser is the standard compendial volumetric instrument for repetitive, contamination-free dosing of concentrated analytical reagents, aggressive mineral acids, and volatile chromatographic solvents directly from storage reservoir bottles. Operating on the positive displacement volumetric principle, a high-purity (99.7% Al2O3) ceramic piston or PFA-sealed piston moves precisely inside an optically ground borosilicate glass cylinder. Equipped with an innovative safety recirculation purge valve, it eliminates solvent waste during priming by returning air-purged reagent directly back into the bottle without aerosol generation, fulfilling ISO 8655-5 inaccuracy (< ±0.5%) and imprecision (< 0.1% RSD) standards.',
  descriptionAr:
    'يُعد موزع السوائل الرقمي عالي الدقة والمثبت على فوهات زجاجات الكواشف الأداة المعيارية الدستورية لتوزيع وسحب حجوم دقيقة ومتكررة من الأحماض المعدنية الحارقة والمذيبات العضوية والكواشف الكيميائية المركزة مباشرة من زجاجات الحفظ دون أي تعرض للأبخرة السامة وفق مواصفة ISO 8655-5 ودستور الأدوية الأمريكي USP <31>. يعمل الجهاز بمبدأ الإزاحة الإيجابية الحجمية، حيث يتحرك مكبس مصمت مصنوع من سيراميك الألومينا عالي النقاء (99.7% Al2O3) أو زجاج البوروسيليكات المطلي بالتيفلون داخل أسطوانة زجاجية دقيقة الخراطة. يتميز بصمام أمان مبتكر لإعادة التدوير يتيح تفريغ فقاعات الهواء وإرجاع الكاشف الزائد مباشرة إلى الزجاجة دون هدر نقطة واحدة أو انبعاث رذاذ كيميائي، مع دقة حجمية تفوق ±0.5% وتكرارية مذهلة (RSD < 0.1%).',
  workflowStepsEn: [
    'Bottle Thread Adaptation: Select the correct polypropylene/ETFE thread adapter (GL32, GL38, S40) and thread the dispenser firmly onto the reagent bottle.',
    'Intake Tube Adjustment: Adjust the telescopic FEP suction tube length so its angled tip reaches within 2 mm of the bottle base; secure it to the intake valve.',
    'Recirculation Priming: Turn the safety valve lever to "Recirculate"; gently stroke the piston up and down 2–3 times to purge air bubbles back into the bottle.',
    'Digital Volume Calibration: Release the volume lock slider; rotate the micrometer dial to set the exact target volume (e.g., 25.00 mL) and re-engage the mechanical lock.',
    'Dispensing Mode Activation: Rotate the valve lever 90° to the "Dispense" position; place the receiving volumetric flask directly beneath the discharge orifice.',
    'Smooth Positive Stroke: Pull the piston head steadily upward to the stop limit to fill the cylinder; press downward with smooth, continuous motion to dispense.',
    'Tip Touch-off & Closure: Touch the dispensing tip against the inner glass wall of the receiver; close the integrated safety cap to prevent evaporation and drip.',
  ],
  workflowStepsAr: [
    'مواءمة حلقة التثبيت بالزجاجة: اختيار المحول اللولبي المناسب المصنوع من ETFE (قياس GL32 أو GL38 أو S40) وتثبيت الموزع بإحكام على عنق زجاجة الكاشف.',
    'ضبط طول أنبوب السحب التلسكوبي: ضبط طول أنبوب السحب المصنوع من الفلوروبوليمر FEP بحيث يلامس طرفه المائل قعر الزجاجة مع ترك خلوص 2 مم، وتثبيته في صمام السحب.',
    'تطهير وتفريغ الهواء بإعادة التدوير: تحويل ذراع صمام الأمان إلى وضع "إعادة التدوير" (Recirculate)، وسحب وضغط المكبس مرتين لطرد فقاعات الهواء وإرجاع السائل للزجاجة.',
    'الضبط الرقمي الدقيق للحجم: فتح مزلاج قفل الحجم، وتدوير قرص الميكرومتر الرقمي لضبط الحجم المستهدف بدقة (مثل 25.00 مل) ثم إعادة قفل المزلاج الميكانيكي.',
    'تفعيل وضع التوزيع: تدوير ذراع الصمام 90 درجة إلى وضع "التوزيع" (Dispense)، ووضع الدورق العياري المستقبل مباشرة تحت فوهة الصب.',
    'شوط السحب والصب المنتظم: سحب رأس المكبس للأعلى بهدوء حتى نقطة التوقف لملء الأسطوانة، ثم ضغطه للأسفل بحركة انسيابية متصلة لإفراغ الحجم المحدد تماماً.',
    'ملامسة الحافة والإغلاق الآمن: ملامسة طرف فوهة الصب للجدار الداخلي لوعاء الاستقبال لإسقاط آخر قطرة، وإغلاق غطاء الأمان لمنع التبخر والتنقيط.',
  ],
  components: [
    {
      id: 'dispenser_ceramic_piston',
      nameEn: 'High-Purity Sapphire-Grade Alumina (Al2O3) Ceramic Piston',
      nameAr: 'المكبس الخزفي فائق النقاء المصنوع من سيراميك الألومينا',
      subtitleEn: 'Zero-wear monocrystalline/polycrystalline ceramic piston with micro-honed sealing tolerance',
      subtitleAr: 'مكبس خزفي فائق الصلابة ومصقول ليزرياً يتحرك بدقة ميكرومترية دون الحاجة لحلقات مطاطية',
      roleType: 'core',
      visualKey: 'plunger',
      descriptionEn:
        'The primary volumetric displacement component. Diamond-machined from ultra-pure polycrystalline alumina ceramic (99.7% Al2O3), it fits into the glass barrel with sub-micron clearance, maintaining liquid displacement accuracy without soft polymer seals that degrade in aggressive solvents.',
      descriptionAr:
        'عنصر الإزاحة الحجمية الرئيسي داخل الموزع. صُنع بخراطة الألماس من سيراميك أكسيد الألمنيوم فائق النقاء (99.7% Al2O3)، ويتحرك داخل الأسطوانة الزجاجية بخلوص ميكرومتري دقيق للغاية يوفر إحكاماً هيدروليكياً تاماً دون الحاجة لموانع تسرب مطاطية لينة تتآكل بفعل الأحماض المركزة.',
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Positive Displacement Hydrodynamics & Wear Resistance',
          titleAr: 'هيدروديناميكية الإزاحة الإيجابية ومقاومة التآكل الفيزيائي',
          contentEn:
            'Unlike air-displacement pipettes, the piston directly contacts the liquid, wiping the inner glass wall clean with every downward stroke. This eliminates vapor pressure errors when dispensing highly volatile organic solvents like diethyl ether, pentane, or chloroform.',
          contentAr:
            'بخلاف الماصات الهوائية العادية، يتلامس المكبس الخزفي مباشرة مع السائل ويمسح الجدار الزجاجي الداخلي في كل شوط هابط. يلغي هذا مبدأ ضغط البخار الذي يسبب تنقيط المذيبات العضوية سريعة التطاير (مثل ثنائي إيثيل الإيثر والكلوروفورم) ويضمن دقة حجمية دستورية مطلقة.',
        },
        {
          id: 'materials',
          titleEn: 'Material Specification: High-Density Alumina Ceramic (99.7% Al2O3)',
          titleAr: 'مواصفات المواد: سيراميك أكسيد الألومنيوم كثيف البنية',
          contentEn:
            'Vickers hardness exceeds 1,800 HV, second only to diamond. Impervious to concentrated hydrochloric, sulfuric, and fuming nitric acids, with zero risk of plasticizer or heavy metal leaching into trace analytical preparations.',
          contentAr:
            'تتجاوز صلابة سيراميك الألومينا 1800 على مقياس فيكرز (أقسى مادة بعد الألماس). خامل كيميائياً بنسبة 100% ضد حمض الهيدروكلوريك والكبريتيك والنتريك المدخن، وخالٍ تماماً من الملدنات أو الأيونات المعدنية القابلة للرشح في محاليل التحليل النزر.',
        },
        {
          id: 'common_problems',
          titleEn: 'Crystallization Seizure & Hydrofluoric Acid Damage',
          titleAr: 'استعصاء المكبس بسبب ترسب البلورات وأضرار حمض الفلور',
          contentEn:
            'If dissolved alkaline buffer salts (e.g., concentrated NaOH or phosphate salts) dry between the piston and cylinder, the microscopic crystals fuse the surfaces. Forcing the piston snaps the ceramic rod.',
          contentAr:
            'إذا جفت محاليل القلويات المركزة (مثل هيدروكسيد الصوديوم) أو أملاح الفوسفات بين المكبس والأسطوانة، تتبلور الأملاح وتلتصق بالأسطح. تؤدي محاولة تحريك المكبس بالقوة وهو ملتصق إلى كسر قضيب السيراميك فوراً.',
          troubleshooting: [
            {
              problem: 'التصاق واستعصاء المكبس الخزفي في الأسطوانة (Piston Seizure / Salt Crystal Lock)',
              problemAr: 'التصاق واستعصاء المكبس الخزفي في الأسطوانة',
              possibleCauses: [
                'ترك محاليل هيدروكسيد الصوديوم أو الدارئات الملحية المركزة داخل الموزع دون غسيل بعد انتهاء العمل',
                'تبخر المذيب من الفتحات الدقيقة وترسب بلورات الأملاح الصيدلانية الصلبة بين المكبس والزجاج',
                'محاولة سحب محاليل تحتوي على بلورات غير ذائبة أو شوائب ميكانيكية خشنة',
              ],
              possibleCausesAr: [
                'ترك محاليل هيدروكسيد الصوديوم أو الدارئات الملحية المركزة داخل الموزع دون غسيل بعد انتهاء العمل',
                'تبخر المذيب من الفتحات الدقيقة وترسب بلورات الأملاح الصيدلانية الصلبة بين المكبس والزجاج',
                'محاولة سحب محاليل تحتوي على بلورات غير ذائبة أو شوائب ميكانيكية خشنة',
              ],
              consequences: [
                'توقف الموزع تماماً عن العمل وكسر قلب السيراميك الداخلي في حال محاولة الضغط العنيف',
                'خطر انسكاب الأحماض المركزة عند محاولة فك الأجزاء المستعصية بالقوة',
              ],
              consequencesAr: [
                'توقف الموزع تماماً عن العمل وكسر قلب السيراميك الداخلي في حال محاولة الضغط العنيف',
                'خطر انسكاب الأحماض المركزة عند محاولة فك الأجزاء المستعصية بالقوة',
              ],
              verificationSteps: [
                'يُحظر تماماً استخدام القوة العنيفة لتحريك المكبس العالق',
                'فك كتلة التوزيع ونقع الأسطوانة والمكبس بالكامل في حمام مائي دافئ منزوع الأيونات (50 °C) لمدة 4 ساعات لإذابة الأملاح المتبلورة تلقائياً',
                'تطبيق بروتوكول الغسيل اليومي العكسي بالكحول والماء النقي عند نهاية كل وردية تحضير',
              ],
              verificationStepsAr: [
                'يُحظر تماماً استخدام القوة العنيفة لتحريك المكبس العالق',
                'فك كتلة التوزيع ونقع الأسطوانة والمكبس بالكامل في حمام مائي دافئ منزوع الأيونات (50 °C) لمدة 4 ساعات لإذابة الأملاح المتبلورة تلقائياً',
                'تطبيق بروتوكول الغسيل اليومي العكسي بالكحول والماء النقي عند نهاية كل وردية تحضير',
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'dispenser_glass_cylinder',
      nameEn: 'Precision Borosilicate Cylinder with PFA Splatter-Proof Safety Sheath',
      nameAr: 'أسطوانة المعايرة الزجاجية المغلفة بغلاف PFA الواقي من التناثر',
      subtitleEn: 'Calibrated borosilicate glass barrel enclosed in transparent heat-shrink PFA anti-shatter sleeve',
      subtitleAr: 'أسطوانة زجاجية دقيقة المعايرة مغلفة بطبقة بوليمر PFA شفافة تمنع تناثر الأحماض عند الكسر',
      roleType: 'core',
      visualKey: 'column',
      descriptionEn:
        'The calibrated measuring chamber housing the liquid volume. Fabricated from precision-bore Borosilicate Glass 3.3, it is jacketed with an outer sleeve of transparent Perfluoroalkoxy (PFA) that contains hazardous liquids and glass shards in the event of accidental impact.',
      descriptionAr:
        'حجرة القياس الحجمية المعايرة التي ينسحب بداخلها السائل الكيميائي. صُنعت من زجاج البوروسيليكات 3.3 عالي الدقة، ومغلفة بغلاف خارجي من بوليمر PFA الشفاف المقاوم للحرارة والأحماض والذي يحبس أي شظايا زجاجية أو أحماض حارقة من التناثر في حال اصطدام الأسطوانة بجسم صلب.',
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Volumetric Precision & Operator Safety Containment',
          titleAr: 'الدقة الحجمية واحتواء المواد الحارقة لسلامة المحلل',
          contentEn:
            'Calibrated to deliver Grade A volumetric accuracy under DIN EN ISO 1042. The PFA outer layer provides secondary containment, ensuring that even if the inner glass wall fractures under hydrostatic pressure, corrosive acid is completely trapped.',
          contentAr:
            'معايرة لتقديم دقة حجمية مطابقة للفئة A وفق المواصفة القياسية DIN EN ISO 1042. يوفر غلاف الـ PFA الخارجي حماية ثانوية فورية، بحيث حتى لو انكسرت الأسطوانة الزجاجية الداخلية نتيجة ضغط مفاجئ، يُحبس الحمض المركز وشظايا الزجاج بالكامل دون إصابة المحلل.',
        },
        {
          id: 'materials',
          titleEn: 'Material Specification: Class A Borosilicate 3.3 & Fluoropolymer PFA',
          titleAr: 'مواصفات المواد: زجاج البوروسيليكات فئة A وبوليمر الفلوروالكوكسي PFA',
          contentEn:
            'Borosilicate glass delivers zero dimensional deformation under thermal shifts. The outer PFA sleeve is chemically bonded under vacuum, optically clear, and resistant to UV degradation and laboratory cleaning agents.',
          contentAr:
            'يتميز زجاج البوروسيليكات بثبات أبعاده الهندسية الدقيقة وعدم تشوهها مع تقلبات الحرارة. غلاف PFA الخارجي شفاف بصرياً ومقاوم للأشعة فوق البنفسجية والمذيبات القوية، مما يتيح فحص فقاعات الهواء بوضوح تام.',
        },
        {
          id: 'common_problems',
          titleEn: 'Hydrofluoric Attack, Scratches & PFA Blistering',
          titleAr: 'تأثير حمض الهيدروفلوريك والخدوش الداخلية وانتفاخ غلاف PFA',
          contentEn:
            'Dispensing hydrofluoric acid (HF) dissolves the inner glass cylinder, causing catastrophic seal failure. Only specialized HF dispensers with pure PTFE/platinum paths must be used.',
          contentAr:
            'يؤدي استخدام الموزع لصب حمض الهيدروفلوريك (HF) إلى إذابة زجاج الأسطوانة الداخلي فوراً وتدمير الموزع بالكامل. يتطلب حمض HF موزعات خاصة مصنوعة بالكامل من التيفلون والبلاتين وخالية من أي زجاج.',
          troubleshooting: [
            {
              problem: 'تآكل جدران الأسطوانة الداخلية وتلف مانع التسرب (Glass Etching / Chemical Attack)',
              problemAr: 'تآكل جدران الأسطوانة الداخلية وتلف مانع التسرب',
              possibleCauses: [
                'توزيع كواشف تحتوي على أيونات الفلوريد النشطة أو حمض HF في موزع زجاجي عادي',
                'ترك محاليل القلويات الشديدة (pH > 13) داخل الأسطوانة لأسابيع دون تفريغ',
              ],
              possibleCausesAr: [
                'توزيع كواشف تحتوي على أيونات الفلوريد النشطة أو حمض HF في موزع زجاجي عادي',
                'ترك محاليل القلويات الشديدة (pH > 13) داخل الأسطوانة لأسابيع دون تفريغ',
              ],
              consequences: [
                'خشونة السطح الداخلي للزجاج وتلف المكبس وتسرب السائل خلف المكبس نحو اليد',
                'فقدان المعايرة الحجمية الدستورية وخروج الخطأ عن حدود ISO 8655',
              ],
              consequencesAr: [
                'خشونة السطح الداخلي للزجاج وتلف المكبس وتسرب السائل خلف المكبس نحو اليد',
                'فقدان المعايرة الحجمية الدستورية وخروج الخطأ عن حدود ISO 8655',
              ],
              verificationSteps: [
                'التأكد من التوافق الكيميائي لكاشف التحضير مع زجاج البوروسيليكات',
                'إجراء فحص المعايرة الوزنية الدوري (Gravimetric Calibration) كل 3 أشهر وفق ISO 8655-6',
              ],
              verificationStepsAr: [
                'التأكد من التوافق الكيميائي لكاشف التحضير مع زجاج البوروسيليكات',
                'إجراء فحص المعايرة الوزنية الدوري (Gravimetric Calibration) كل 3 أشهر وفق ISO 8655-6',
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'dispenser_valve_block',
      nameEn: 'Recirculation Purge Valve Block with Synthetic Ruby Balls & Platinum Springs',
      nameAr: 'كتلة صمامات إعادة التدوير مع كرات الياقوت الأحمر والزنبرك البلاتيني',
      subtitleEn: 'Zero-loss chemical recirculation valve returning purged reagents directly to the bottle',
      subtitleAr: 'صمام تطهير ذكي يرجع الكاشف الزائد للزجاجة مباشرة مع كرات ياقوتية وزنبرك بلاتين وإيريديوم',
      roleType: 'core',
      visualKey: 'valves',
      descriptionEn:
        'The fluidic manifold controlling direction of liquid flow. Machined from solid Fluoropolymer (ECTFE / PTFE) with a spring-assisted valve assembly incorporating synthetic ruby balls and platinum-iridium (Pt-Ir) spring wire for instantaneous shut-off.',
      descriptionAr:
        'المجمع الهيدروليكي الذكي الذي يوجه مسار السائل أثناء السحب والتوزيع والتطهير. نُحتت الكتلة من كتلة فلوروبوليمر مصمتة (ECTFE/PTFE)، وتضم صمامات عدم رجوع دقيقة بكرات من الياقوت الأحمر الصناعي (Ruby Balls) وزنبرك من سبيكة البلاتين والإيريديوم لضمان إغلاق محكم فوري يمنع تسرب أي نقطة كاشف.',
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Priming Air Bubble Elimination & Reagent Conservation',
          titleAr: 'تطهير فقاعات الهواء والحفاظ على الكواشف باهظة الثمن',
          contentEn:
            'When priming a newly mounted dispenser, standard units purge air by spraying reagent into waste beakers. The recirculation valve diverts the aerated stream back into the reservoir bottle, saving expensive analytical reagents and protecting hood air.',
          contentAr:
            'عند تجهيز الموزع لأول مرة، تضطر الموزعات العادية إلى صب كمية من الكاشف في وعاء النفايات للتخلص من فقاعات الهواء. يقوم صمام إعادة التدوير بتحويل السائل المحمل بالهواء مباشرة إلى داخل زجاجة الحفظ، مما يوفر الكواشف الباهظة ويمنع تطاير الأبخرة الكيميائية.',
        },
        {
          id: 'materials',
          titleEn: 'Material Specification: ECTFE, Synthetic Ruby & Platinum-Iridium (90/10)',
          titleAr: 'مواصفات المواد: بوليمر ECTFE والياقوت الأحمر وسبيكة البلاتين والإيريديوم',
          contentEn:
            'Valve seat is synthetic sapphire/ruby. The internal spring is drawn from 90% Platinum / 10% Iridium alloy, immune to chloride stress corrosion cracking from concentrated HCl that destroys stainless steel springs.',
          contentAr:
            'مقر الصمام مصنوع من الياقوت الأحمر، وزنبرك الصمام مصنوع من سبيكة البلاتين والإيريديوم (90% بلاتين / 10% إيريديوم)، وهي سبيكة خاملة كلياً ومحصنة ضد التآكل الإجهادي الناجم عن حمض الكلور المركز (HCl) الذي يدمر نوابض الفولاذ المقاوم للصدأ.',
        },
        {
          id: 'common_problems',
          titleEn: 'Valve Sticking, Trapped Air Bubbles & Drip Formation',
          titleAr: 'التصاق كرات الصمام وفقاعات الهواء المتبقية والتنقيط المستمر',
          contentEn:
            'Particulate debris or crystallizing salts lodging beneath the ruby ball prevent complete seating. Liquid drips from the tip, introducing volumetric error and chemical drip hazards.',
          contentAr:
            'قد تستقر جزيئات الأتربة أو بلورات الأملاح تحت كرة الياقوت مما يمنع انطباقها المحكم على المقر. يؤدي ذلك إلى تنقيط مستمر من الفوهة ودخول فقاعات هواء تنقص حجم الجرعة المسكوبة.',
          troubleshooting: [
            {
              problem: 'تنقيط مستمر من فوهة الموزع وتكون فقاعات هواء (Dispenser Drip & Bubble Entrapment)',
              problemAr: 'تنقيط مستمر من فوهة الموزع وتكون فقاعات هواء',
              possibleCauses: [
                'عدم استقرار كرة الياقوت في مقرها بسبب ترسب بلورات ملحية مجهرية على الحواف',
                'رخاوة تثبيت صمام التصريف أو صمام السحب السفلي داخل كتلة الصمامات',
                'عدم تنفيس فقاعات الهواء بشكل كامل قبل التوزيع',
              ],
              possibleCausesAr: [
                'عدم استقرار كرة الياقوت في مقرها بسبب ترسب بلورات ملحية مجهرية على الحواف',
                'عدم تثبيت صمام التصريف أو صمام السحب السفلي بإحكام داخل كتلة الصمامات',
                'عدم تنفيس فقاعات الهواء بشكل كامل قبل التوزيع',
              ],
              consequences: [
                'نقص حجم الكاشف المصروف في الدورق العياري عن الحجم الدستوري المحدد',
                'خطر سقوط قطرات حمض مركزة على أيدي المحللين أو طاولة التحضير',
              ],
              consequencesAr: [
                'نقص حجم الكاشف المصروف في الدورق العياري عن الحجم الدستوري المحدد',
                'خطر سقوط قطرات حمض مركزة على أيدي المحللين أو طاولة التحضير',
              ],
              verificationSteps: [
                'تفعيل وضع إعادة التدوير وإجراء 4 أشواط سريعة لطرد أي بلورات عالقة تحت الصمام',
                'استخدام مفتاح الربط البلاستيكي الخاص لشد صمام التصريف برفق حتى إحكام الإغلاق',
                'تنظيف كتلة الصمام بتمرير كحول إيزوبروبانول وماء دافئ لإذابة الترسبات',
              ],
              verificationStepsAr: [
                'تفعيل وضع إعادة التدوير وإجراء 4 أشواط سريعة لطرد أي بلورات عالقة تحت الصمام',
                'استخدام مفتاح الربط البلاستيكي الخاص لشد صمام التصريف برفق حتى إحكام الإغلاق',
                'تنظيف كتلة الصمام بتمرير كحول إيزوبروبانول وماء دافئ لإذابة الترسبات',
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'dispenser_micrometer_lock',
      nameEn: 'Digital Micrometer Volume Control with Positive Click-Stop Lock',
      nameAr: 'نظام الضبط الرقمي للحجم مع مزلاج القفل الميكانيكي المانع للانزلاق',
      subtitleEn: 'Digital counter display with calibrated lead screw and positive locking slider',
      subtitleAr: 'شاشة عداد رقمية ميكانيكية مع برغي لولبي معاير ومزلاج قفل يمنع تغير الحجم أثناء العمل',
      roleType: 'core',
      visualKey: 'electronics',
      descriptionEn:
        'The user-interface setting mechanism governing piston stroke length. Employs a precision lead screw coupled to a mechanical digital drum counter, featuring a positive cam-action locking slider that prevents accidental volume shifts during rapid serial dispensing.',
      descriptionAr:
        'آلية ضبط الحجم التي تحدد شوط حركة المكبس العمودي. تعتمد على برغي لولبي معاير بدقة متصل بعداد رقمي ميكانيكي من الأقراص المرقمة، ومزودة بمزلاج قفل ميكانيكي صلب يثبت المكبس عند الحجم المضبوط ويمنع انزلاقه أثناء عمليات التوزيع السريعة والمتكررة.',
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Parallax-Free Reading & Metrological Repeatability',
          titleAr: 'القراءة الرقمية الخالية من خطأ اختلاف المنظر والتكرارية المترولوجية',
          contentEn:
            'Analog graduated scales introduce parallax reading errors depending on viewing angle. The mechanical digital display provides unambiguous volume resolution down to 0.05 mL with zero optical ambiguity.',
          contentAr:
            'تسبب التدريجات التناظرية العادية خطأ اختلاف المنظر (Parallax Error) بحسب زاوية نظر المحلل. يوفر العداد الرقمي الميكانيكي قراءة واضحة بدقة 0.05 مل تلغي أي التباس بصري وتضمن تكرارية حجمية ممتازة بين مختلف المحللين.',
        },
        {
          id: 'materials',
          titleEn: 'Material Specification: Carbon-Fiber Reinforced PEEK & Delrin Gears',
          titleAr: 'مواصفات المواد: بوليمر PEEK المقوى بألياف الكربون وتروس الديلرين',
          contentEn:
            'Constructed from polyether ether ketone (PEEK) reinforced with 30% carbon fiber for dimensional rigidity, with low-friction polyoxymethylene (POM/Delrin) internal drive gears.',
          contentAr:
            'صُنع هيكل الضبط من بوليمر PEEK المعزز بنسبة 30% بألياف الكربون لضمان متانة الأبعاد وعدم تشوهها، وتعمل التروس الداخلية من بوليمر البولي أوكسي ميثيلين (POM Delrin) منخفض الاحتكاك والمقاوم للاهتراء.',
        },
        {
          id: 'common_problems',
          titleEn: 'Lock Slippage, Thread Backlash & Volume Drift',
          titleAr: 'انزلاق مزلاج القفل وخلوص التروس وانحراف الحجم المعاير',
          contentEn:
            'Failing to engage the lock allows operational vibrations to rotate the micrometer screw, leading to creeping volume errors across 50 consecutive dispense cycles.',
          contentAr:
            'يؤدي نسيان إغلاق مزلاج القفل بعد ضبط الحجم إلى دوران البرغي اللولبي تدريجياً بفعل اهتزازات العمل، مما يسبب انحراف الحجم المصروف وتناقصه تدريجياً خلال عمليات الصب المتتالية.',
          troubleshooting: [
            {
              problem: 'انحراف تدريجي في حجم السائل المصروف (Volume Setting Drift / Lock Slippage)',
              problemAr: 'انحراف تدريجي في حجم السائل المصروف',
              possibleCauses: [
                'عدم إحكام مزلاج القفل الميكانيكي بعد ضبط قرص الحجم الرقمي',
                'تآكل سنون البرغي اللولبي الداخلي بسبب الاستخدام الطويل دون صيانة',
                'تراكم أبخرة الأحماض على مسننات العداد وتآكل مادة البوليمر',
              ],
              possibleCausesAr: [
                'عدم إحكام مزلاج القفل الميكانيكي بعد ضبط قرص الحجم الرقمي',
                'تآكل سنون البرغي اللولبي الداخلي بسبب الاستخدام الطويل دون صيانة',
                'تراكم أبخرة الأحماض على مسننات العداد وتآكل مادة البوليمر',
              ],
              consequences: [
                'خطأ كمي في عيار محاليل الفحص الصيدلاني ورسوب فحص ملائمة النظام (System Suitability Failure)',
                'عدم مطابقة حجوم المحاليل المعايرة لمتطلبات دساتير الأدوية',
              ],
              consequencesAr: [
                'خطأ كمي في عيار محاليل الفحص الصيدلاني ورسوب فحص ملائمة النظام (System Suitability Failure)',
                'عدم مطابقة حجوم المحاليل المعايرة لمتطلبات دساتير الأدوية',
              ],
              verificationSteps: [
                'التأكد دائماً من سماع صوت نقرة إغلاق القفل (Click-Lock) قبل بدء التوزيع',
                'إجراء التحقق الوزني (Gravimetric QC Check) بوزن 5 عينات ماء مقطر على ميزان تحليلي دقيق وتطبيق تصحيح الكثافة Z-factor وفق ISO 8655-6',
              ],
              verificationStepsAr: [
                'التأكد دائماً من سماع صوت نقرة إغلاق القفل (Click-Lock) قبل بدء التوزيع',
                'إجراء التحقق الوزني (Gravimetric QC Check) بوزن 5 عينات ماء مقطر على ميزان تحليلي دقيق وتطبيق تصحيح الكثافة Z-factor وفق ISO 8655-6',
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'dispenser_suction_tube',
      nameEn: 'Telescopic Flexible FEP Intake Suction Tube',
      nameAr: 'أنبوب السحب التلسكوبي القابل لضبط الطول من بوليمر FEP',
      subtitleEn: 'Chemically-inert extruded FEP telescoping tube custom-adjustable to reagent bottle depths',
      subtitleAr: 'أنبوب فلوروبوليمر خامل كلياً يتمدد تلسكوبياً ليتطابق مع قعر زجاجات الكواشف بمختلف السعات',
      roleType: 'core',
      visualKey: 'tubing',
      descriptionEn:
        'The intake fluid conduit reaching from the dispenser valve block down to the bottom of the reagent bottle. Constructed from dual-nested extruded Fluorinated Ethylene Propylene (FEP) tubing with an angled beveled bottom orifice.',
      descriptionAr:
        'أنبوب التغذية الغاطس الذي يمتد من صمام السحب السفلي إلى قعر زجاجة الكاشف الكيميائي. صُنع من أنبوبين متداخلين تلسكوبياً من بوليمر الإيثيلين بروبيلين المفلور (FEP) مع طرف سفلي مائل يضمن سحب السائل بالكامل حتى آخر مل دون انسداد طرف الأنبوب في قعر الزجاجة.',
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Fluid Scavenging & Dead Volume Minimization',
          titleAr: 'سحب السائل وتقليل الحجم الميت المتبقي في الزجاجة',
          contentEn:
            'Adjustable to fit reagent bottles ranging from 250 mL to 5,000 mL (lengths from 125 mm to 360 mm). The beveled 45° bottom cut prevents suction adhesion against flat glass bases, ensuring continuous flow without cavitation.',
          contentAr:
            'يمكن تعديل طوله بسلاسة ليتناسب مع زجاجات الكواشف ذات السعات المتنوعة من 250 مل وحتى 5 لتر (أطوال من 125 إلى 360 مم). تمنع الحافة المشطوفة بزاوية 45° التصاق فوهة الأنبوب بقاع الزجاجة المسطح مما يضمن تدفقاً سلساً وتفريغاً شبه كامل للكاشف.',
        },
        {
          id: 'materials',
          titleEn: 'Material Specification: Extruded FEP Fluoropolymer',
          titleAr: 'مواصفات المواد: بوليمر الفلور FEP المسحوب بالبثق الحراري',
          contentEn:
            'FEP provides the universal chemical inertness of PTFE combined with optical transparency, allowing instant visual inspection of liquid draw and bubble formation. Fully autoclavable at 121 °C.',
          contentAr:
            'يجمع بوليمر FEP بين الخمول الكيميائي المطلق للتيفلون والشفافية البصرية التامة، مما يسمح للمحلل برؤية حركة السائل وفقاعات الهواء بوضوح أثناء السحب. يتحمل التعقيم بالبخار المضغوط (Autoclave) عند 121 °C دون أي تشوه.',
        },
        {
          id: 'common_problems',
          titleEn: 'Air Leakage at Insertion Collar & Bottom Cracking',
          titleAr: 'تسرب الهواء عند وصلة التثبيت وتشقق الأطراف السفلية',
          contentEn:
            'If the tube is not pushed firmly over the intake valve barb, air is entrained during the suction stroke, causing erratic delivery volumes and splashing.',
          contentAr:
            'إذا لم يُدفع الأنبوب بإحكام فوق فوهة صمام السحب، يدخل الهواء إلى خط السحب أثناء شوط صعود المكبس، مما يؤدي إلى سحب مزيج من السائل والرذاذ الهوائي وعدم اكتمال حجم الجرعة.',
          troubleshooting: [
            {
              problem: 'دخول هواء مع خط السحب وعدم اكتمال ملء الأسطوانة (Air Entrainment / Loose Intake Tube)',
              problemAr: 'دخول هواء مع خط السحب وعدم اكتمال ملء الأسطوانة',
              possibleCauses: [
                'رخاوة وصلة تثبيت أنبوب السحب FEP على سن الصمام السفلي',
                'تشقق أو شق طولي في طرف أنبوب السحب نتيجة دفعه بأداة معدنية حادة',
                'قصر طول الأنبوب وبقاء فوهته معلقة في الهواء فوق مستوى السائل المتبقي في الزجاجة',
              ],
              possibleCausesAr: [
                'رخاوة وصلة تثبيت أنبوب السحب FEP على سن الصمام السفلي',
                'تشقق أو شق طولي في طرف أنبوب السحب نتيجة دفعه بأداة معدنية حادة',
                'قصر طول الأنبوب وبقاء فوهته معلقة في الهواء فوق مستوى السائل المتبقي في الزجاجة',
              ],
              consequences: [
                'سحب رغوة هوائية وفقدان تام لدقة الجرعة الحجمية المقررة صيدلانياً',
                'تناثر قطرات الكاشف الحارق من فوهة التوزيع بسبب ضغط الجيوب الهوائية',
              ],
              consequencesAr: [
                'سحب رغوة هوائية وفقدان تام لدقة الجرعة الحجمية المقررة صيدلانياً',
                'تناثر قطرات الكاشف الحارق من فوهة التوزيع بسبب ضغط الجيوب الهوائية',
              ],
              verificationSteps: [
                'قص الطرف المشقوق من الأنبوب بمشرط حاد بزاوية 90° وإعادة تثبيته بإحكام على سن الصمام',
                'سحب الأنبوب التلسكوبي للأسفل لملامسة قعر الزجاجة مع الحفاظ على زاوية الشطف 45° في الأسفل',
              ],
              verificationStepsAr: [
                'قص الطرف المشقوق من الأنبوب بمشرط حاد بزاوية 90° وإعادة تثبيته بإحكام على سن الصمام',
                'سحب الأنبوب التلسكوبي للأسفل لملامسة قعر الزجاجة مع الحفاظ على زاوية الشطف 45° في الأسفل',
              ],
            },
          ],
        },
      ],
    },
  ],
  structuralHotspots: [
    {
      id: 'hotspot_piston',
      x: 0.50,
      y: 0.20,
      componentId: 'dispenser_ceramic_piston',
      labelEn: 'Ceramic Piston',
      labelAr: 'المكبس الخزفي الألومينا',
      roleType: 'core',
    },
    {
      id: 'hotspot_micrometer',
      x: 0.70,
      y: 0.32,
      componentId: 'dispenser_micrometer_lock',
      labelEn: 'Digital Micrometer',
      labelAr: 'الميكرومتر الرقمي ومزلاج القفل',
      roleType: 'core',
    },
    {
      id: 'hotspot_cylinder',
      x: 0.50,
      y: 0.45,
      componentId: 'dispenser_glass_cylinder',
      labelEn: 'PFA Glass Cylinder',
      labelAr: 'الأسطوانة الزجاجية المغلفة بـ PFA',
      roleType: 'core',
    },
    {
      id: 'hotspot_valves',
      x: 0.50,
      y: 0.65,
      componentId: 'dispenser_valve_block',
      labelEn: 'Recirculation Valve Block',
      labelAr: 'كتلة صمامات إعادة التدوير',
      roleType: 'core',
    },
    {
      id: 'hotspot_suction',
      x: 0.50,
      y: 0.88,
      componentId: 'dispenser_suction_tube',
      labelEn: 'Telescopic FEP Tube',
      labelAr: 'أنبوب السحب التلسكوبي FEP',
      roleType: 'core',
    },
  ],
};

// ============================================================================
// 4. TYPE 1 ULTRAPURE WATER PURIFICATION SYSTEM (18.2 MΩ·cm)
// ============================================================================
export const GENERIC_ULTRAPURE_WATER_DATA: Instrument = {
  id: 'generic_ultrapure_water',
  nameEn: 'Type 1 Ultrapure Water Purification System (18.2 MΩ·cm)',
  nameAr: 'محطة إنتاج المياه فائقة النقاء للصناعات الدوائية Type 1',
  techniqueEn: 'Continuous Electrodeionization (CEDI), 185/254nm Dual-Wavelength UV Photo-Oxidation & Ultrafiltration',
  techniqueAr: 'التناضح العكسي والتأين الكهربائي المستمر (CEDI) والأكسدة الضوئية فوق البنفسجية 185/254 نانومتر مع الترشيح الفائق',
  taglineEn: 'Resistivity 18.2 MΩ·cm at 25°C • TOC < 2 ppb • Endotoxins < 0.001 EU/mL • 0.22 µm PES Final Filter • USP <1231> / EP Compliant',
  taglineAr: 'مقاومة نوعية 18.2 ميغا أوم.سم عند 25°C • كربون عضوي كلي TOC أقل من 2 ppb • سموم داخلية أقل من 0.001 EU/mL • مطابق لدستور الأدوية USP <1231>',
  descriptionEn:
    'The Type 1 Ultrapure Water System is the critical solvent generation cornerstone for trace analytical and laboratory operations meeting ISO 3696 Grade 1 specifications and aligned with USP <1231> guidance (note: pharmaceutical Water for Injections [WFI] requires a separate validated GMP production system). Delivering ultrapure water with a constant electrical resistivity of 18.2 MΩ·cm at 25 °C and Total Organic Carbon (TOC) levels below 2 ppb, it utilizes a multi-barrier purification train. Feed potable water passes through high-flux reverse osmosis membranes, followed by Continuous Electrodeionization (CEDI) that electrochemically regenerates ion-exchange resins without acid/caustic consumables. Polishing is achieved via dual-wavelength (185/254 nm) synthetic quartz UV photo-oxidation to cleave trace organic compounds into charged species, nuclear-grade mixed-bed polishing cartridges, a 5,000 Dalton polysulfone ultrafilter to eliminate pyrogens and nucleases, and a final 0.22 µm polyethersulfone point-of-use filter.',
  descriptionAr:
    'تُعد محطة إنتاج المياه فائقة النقاء (Type 1 Ultrapure Water System) المورد الحيوي الأهم في مخابر الرقابة النوعية والتحضيرات التحليلية الدقيقة وفق معايير ISO 3696 Grade 1 وبما ينسجم مع إرشادات USP <1231> (مع ملاحظة أن مياه الحقن الصيدلانية WFI تتطلب منظومة إنتاج GMP مستقلة ومؤهلة). تزود المحطة المحللين بمياه تحليلية فائقة النقاوة بمقاومة كهربائية مستمرة تبلغ 18.2 ميغا أوم.سم عند 25 °C، ومستوى كربون عضوي كلي (TOC) لا يتجاوز 2 جزء في المليار (ppb). تعتمد على مسار تنقية هرمي متعدد الحواجز يبدأ بالتناضح العكسي (RO)، ثم وحدة التأين الكهربائي المستمر (CEDI) التي تعيد تجديد الراتنجات التبادلية كهربائياً بشكل مستمر دون الحاجة لأحماض أو قلويات كيميائية، تليها وحدة أكسدة ضوئية بالأشعة فوق البنفسجية مزدوجة الطول الموجي (185/254 نانومتر) لتحطيم المركبات العضوية النزرة، ثم خراطيش الراتنجات النووية النقية، وغشاء الترشيح الفائق (Ultrafiltration) لحجز الذيفانات الداخلية والبيروجينات، وانتهاءً بفلتر التوزيع النهائي المعقم 0.22 ميكرومتر.',
  workflowStepsEn: [
    'System Diagnostic Self-Check: Power on the purification station; verify that feedwater pressure exceeds 2.0 bar and the recirculation loop is active.',
    'Sanitization & Recirculation Verification: Ensure automated periodic recirculation is maintaining loop sterility and TOC oxidation status.',
    'Quality Metric Monitoring: Confirm digital resistivity displays 18.2 MΩ·cm at 25.0 °C and in-line TOC monitor reads < 2 ppb.',
    'Dispenser Flush: Open the point-of-use volumetric dispenser and purge the first 500 mL of water to waste to rinse the 0.22 µm PES terminal capsule.',
    'Volumetric Dispensing: Select the desired volume (e.g., 1000 mL) or engage the ergonomic manual hand-dispenser trigger directly into a clean Class A volumetric flask.',
    'Vessel Protection: Immediately cap the receiving vessel to prevent atmospheric CO2 and VOC dissolution from lowering the resistivity.',
    'Auto-Standby: The unit automatically switches to standby intermittent recirculation mode to prevent biofilm formation.',
  ],
  workflowStepsAr: [
    'الفحص الذاتي الأولي للتشغيل: التأكد من ضغط مياه التغذية (> 2 بار)، واستقرار حلقة الدوران الداخلي وعمل شاشات المراقبة الرقمية.',
    'التحقق من التعقيم الذاتي والدوران: التحقق من أن نظام التدوير الآلي المستمر ينشط دورياً لمنع الركود الجرثومي وأكسدة بقايا الكربون العضوي.',
    'مراقبة معايير الجودة الدستورية: قراءة شاشة المقاومية للتأكد من وصولها إلى 18.2 MΩ·cm عند 25.0 °C وأن قراءة الـ TOC أقل من 2 ppb.',
    'تطهير وغسيل ذراع التوزيع: تصريف أول 500 مل من الماء فائق النقاوة إلى حوض الصرف لغسل كبسولة الفلتر النهائي PES 0.22 µm وتطهير الفوهة.',
    'السحب الحجمي المبرمج: ضبط الحجم المطلوب رقمياً (مثلاً 1000 مل) أو تشغيل الزناد اليدوي لسحب الماء مباشرة داخل دورق قياسي فئة A نظيف.',
    'الإغلاق الفوري للدورق: سد عنق الدورق فوراً لمنع امتصاص ثاني أكسيد الكربون الجوي (CO2) والمركبات العضوية المتطايرة التي تخفض المقاومية.',
    'العودة لوضع الحماية والاستعداد: يدخل الجهاز تلقائياً في وضع التدوير المتقطع لحماية الخراطيش والأغشية من تراكم الأغشية الحيوية (Biofilms).',
  ],
  components: [
    {
      id: 'water_ro_cedi_module',
      nameEn: 'Dual-Stage Reverse Osmosis & CEDI Stack',
      nameAr: 'غشاء التناضح العكسي ووحدة التأين الكهربائي المستمر (RO/CEDI)',
      subtitleEn: 'High-rejection polyamide membrane and self-regenerating electrochemical deionization stack',
      subtitleAr: 'أغشية بولي أميد مركبة مع وحدة إزالة الأيونات الكهروكيميائية ذاتية التجديد',
      roleType: 'core',
      visualKey: 'housing',
      descriptionEn:
        'The primary demineralization stage combining high-flux spiral-wound polyamide RO membranes and a continuous electrodeionization (CEDI) cell. The RO membrane strips over 98% of dissolved minerals, colloids, and organics. The downstream CEDI stack utilizes alternating cation and anion permeable membranes flanked by DC electrodes; electric current continuously forces captured ions into a reject stream while splitting water molecules into H+ and OH- to regenerate resin beds in-situ without chemical regenerants.',
      descriptionAr:
        'المرحلة الأولى لنزع الأملاح والأيونات تجمع بين أغشية التناضح العكسي الحلزونية المصنوعة من البولي أميد فائق الانتقائية ووحدة التأين الكهربائي المستمر (CEDI). يحجز غشاء الـ RO أكثر من 98% من الأملاح الذائبة والمواد الغروية والجسيمات. بعد ذلك، تمر المياه عبر وحدة CEDI المؤلفة من حجرات راتنجية محاطة بأغشية نفوذة انتقائياً للأيونات الموجبة والسالبة تحت تأثير حقل كهربائي مستمر (DC)، مما يطرد الأيونات باستمرار إلى تيار التصريف ويعيد توليد شوارد H+ و OH- لتجديد الراتنجات آنياً دون الحاجة لأي كواشف كيميائية حارقة.',
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Electrochemical Demineralization Mechanism',
          titleAr: 'آلية نزع الأيونات الكهروكيميائية المستمرة',
          contentEn:
            'CEDI eliminates the performance degradation and resin exhaustion associated with conventional DI tanks. By maintaining constant electrical current across the ion-exchange beds, ionic contaminants are continuously transported out of the dilute stream into concentrate channels, yielding a permanent feed stream with resistivity > 15 MΩ·cm.',
          contentAr:
            'تلغي تقنية CEDI التدهور التدريجي في نقاوة المياه ونفاد الراتنجات الشائع في خراطيش التبادل الأيوني التقليدية. من خلال تمرير تيار كهربائي مستمر وثابت عبر طبقات الراتنج، يتم التخلص المستمر من الأيونات الشاردية ونقلها إلى قنوات التصريف، مما يوفر تيار مياه نقي بصفة دائمة بمقاومة تفوق 15 ميغا أوم.سم كمدخل للمراحل الفائقة.',
        },
        {
          id: 'materials',
          titleEn: 'Cross-Linked Polyamide & Fluoropolymer Spacers',
          titleAr: 'البولي أميد المتشابك والفواصل الفلوروبوليميرية',
          contentEn:
            'Constructed from cross-linked aromatic polyamide thin-film composites and high-grade fluoropolymer (PVDF) internal channel spacers. These materials provide total hydrolytic stability, withstand differential pressures up to 10 bar, and demonstrate near-zero chemical extractables into pure water.',
          contentAr:
            'صُنعت الأغشية من مركبات البولي أميد العطرية المتشابكة مع فواصل داخلية للقنوات المائية من فلوريد متعدد الفينيليدين (PVDF). توفر هذه المواد استقراراً هيدروليكياً فائقاً، وتتحمل فروق ضغط تصل إلى 10 بار، وتتميز بانعدام الشوائب القابلة للترشيح إلى المياه.',
        },
      ],
    },
    {
      id: 'water_dual_uv_lamp',
      nameEn: '185/254 nm Dual-Wavelength Photo-Oxidation Chamber',
      nameAr: 'وحدة الأكسدة الضوئية بالأشعة فوق البنفسجية 185/254 نانومتر',
      subtitleEn: 'High-intensity synthetic Suprasil quartz chamber for organic carbon mineralization and germicidal destruction',
      subtitleAr: 'حجرة كوارتز صناعي نقي عالي النفاذية لأكسدة الكربون العضوي والتعقيم الجرثومي',
      roleType: 'core',
      visualKey: 'optics',
      descriptionEn:
        'A photochemical reactor comprising a low-pressure mercury-vapor lamp encased in a high-transmission synthetic Suprasil quartz sleeve within an electropolished 316L stainless steel reaction chamber. Emitting simultaneously at 254 nm (germicidal band for microbial DNA cross-linking) and 185 nm (vacuum UV band for homolytic water photolysis generating hydroxyl free radicals •OH), it rapidly mineralizes trace organic compounds into CO2 and H2O, maintaining TOC < 2 ppb.',
      descriptionAr:
        'مفاعل كيميائي ضوئي يتألف من مصباح زئبقي منخفض الضغط مغلف بغلاف حماية من الكوارتز الصناعي النقي (Suprasil) عالي النفاذية للأشعة فوق البنفسجية القصيرة داخل حجرة تفاعل أسطوانية من الفولاذ المقاوم للصدأ 316L المصقول إلكترونياً. يُصدر المصباح طولين موجيين متزامنين: 254 نانومتر (للقضاء على البكتيريا وتحطيم حمضها النووي) و 185 نانومتر (لتوليد جذور الهيدروكسيل الحرة •OH الفعالة التي تؤكسد المركبات العضوية النزرة وتحولها إلى CO2 وماء)، مما يضمن خفض الكربون العضوي الكلي TOC إلى ما دون 2 ppb.',
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Hydroxyl Radical Reaction Kinetics',
          titleAr: 'حركية تفاعلات جذور الهيدروكسيل الحرة',
          contentEn:
            'Vacuum UV photons at 185 nm possess sufficient quantum energy to dissociate water molecules into hydroxyl radicals (•OH), among the strongest chemical oxidants known (oxidation potential 2.80 V). These radicals non-selectively oxidize trace aliphatic, aromatic, and organometallic impurities into charged ionic species that are subsequently captured by the downstream polishing pack.',
          contentAr:
            'تمتلك فوتونات الأشعة فوق البنفسجية القصيرة عند 185 نانومتر طاقة كمية كافية لتفكيك جزيئات الماء وتوليد جذور الهيدروكسيل الحرة (•OH)، وهي من أقوى المؤكسدات الكيميائية المعروفة عالمياً (جهد أكسدة 2.80 فولت). تهاجم هذه الجذور الشوائب العضوية النزرة غير المشحونة وتؤكسدها إلى حمض الكربونيك ومركبات أيونية قطبية يسهل اقتناصها فوراً في خراطيش التلميع التالية.',
        },
        {
          id: 'materials',
          titleEn: 'Synthetic Suprasil Quartz & 316L Electropolished Steel',
          titleAr: 'كوارتز سوبراسيل الصناعي وفولاذ 316L المصقول كهربائياً',
          contentEn:
            'Utilizes Suprasil synthetic fused silica containing < 1 ppm metallic impurities to ensure maximum transmission at 185 nm without solarization darkening. The housing is machined from 316L stainless steel electropolished to Ra < 0.2 µm to prevent bacterial adhesion and biofilm formation.',
          contentAr:
            'صُنع الغلاف من السيليكا الصناعية المنصهرة (Suprasil) بنسبة شوائب معدنية أقل من 1 جزء في المليون لضمان نفاذية قصوى لأشعة 185 نانومتر دون تعرض الكوارتز للتعتيم مع الزمن. الهيكل الخارجي مصنوع من فولاذ 316L المقاوم للصدأ مصقول كهربائياً بنعومة سطحية فائقة Ra < 0.2 µm لمنع التصاق الميكروبات أو تشكل الأغشية الحيوية.',
        },
      ],
    },
    {
      id: 'water_polishing_pack',
      nameEn: 'Nuclear-Grade Mixed-Bed Ion-Exchange Polishing Pack',
      nameAr: 'خراطيش التلميع الأيوني فائقة النقاوة ذات الراتنجات النووية',
      subtitleEn: 'Semiconductor-grade cation/anion resins ensuring theoretical 18.2 MΩ·cm resistivity and zero ion leakage',
      subtitleAr: 'راتنجات تبادل كاتيوني وآنيوني نووية تضمن الوصول إلى المقاومية النظرية القصوى 18.2 ميغا أوم.سم',
      roleType: 'core',
      visualKey: 'filter',
      descriptionEn:
        'The primary chemical polishing module containing stoichiometric 1:1 ratios of nuclear-grade strongly acidic cation (sulfonic acid functionalized styrene-DVB) and strongly basic Type 1 anion (quaternary ammonium functionalized) ion-exchange resins. Processed to ultra-low ionic leaching thresholds (> 99% conversion to H+ and OH- forms), it scavenges the residual trace ions and oxidation by-products from the UV stage, achieving the theoretical physical limit of water purity (18.2 MΩ·cm at 25 °C).',
      descriptionAr:
        'وحدة التلميع الكيميائي النهائي تحتوي على مزيج متكافئ بنسبة 1:1 من راتنجات التبادل الأيوني النووية فائقة النقاء: راتنج كاتيوني قوي الحموضة (مجموعات سلفونيك على هيكل ستايرين-DVB) وراتنج آنيوني قوي القلوية فئة 1 (مجموعات أمونيوم رباعية). تُعالج الراتنجات بدرجة تحويل تفوق 99% إلى صيغتي الهيدروجين (H+) والهيدروكسيد (OH-) مع خلوها التام من أي بقايا بوليميرية ذائبة، مما يمكنها من اقتناص أدق الأيونات المشحونة ونواتج الأكسدة الضوئية لتحقيق الحد الفيزيائي الأقصى لنقاوة المياه المطلقة 18.2 MΩ·cm.',
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Theoretical Resistivity Equilibria',
          titleAr: 'توازن المقاومية الكهربائية النظرية للمياه النقية',
          contentEn:
            'At 25.0 °C, completely pure water auto-dissociates into H3O+ and OH- ions at concentrations of 1.0 × 10^-7 mol/L. Based on limiting equivalent ionic conductances (349.8 S·cm²/mol for H+ and 198.6 S·cm²/mol for OH-), the theoretical maximum resistivity is precisely 18.18 MΩ·cm (rounded to 18.2 MΩ·cm). Any presence of trace ionic contaminants immediately depresses this value.',
          contentAr:
            'عند درجة حرارة 25.0 °C، يتأين الماء النقي كلياً تلقائياً إلى شوارد H3O+ و OH- بتركيز متوازن قدره 1.0 × 10^-7 مول/لتر. وبناءً على الناقلية الأيونية المكافئة المحددة (349.8 لشارب الهيدروجين و 198.6 لشارب الهيدروكسيل)، تبلغ المقاومية الكهربائية النظرية القصوى للماء النقاء التام 18.18 ميغا أوم.سم (وتقرب إلى 18.2 MΩ·cm). إن وجود أي شائبة شاردية حتى بأجزاء من البليون يؤدي فوراً لانخفاض هذه القيمة.',
        },
        {
          id: 'materials',
          titleEn: 'Semiconductor-Grade Gel Resins & Virgin Polypropylene',
          titleAr: 'راتنجات هلامية فئة أشباه الموصلات وبولي بروبيلين بكر',
          contentEn:
            'Manufactured using non-leaching, highly cross-linked spherical polystyrene-divinylbenzene (PS-DVB) matrices housed within pure virgin polypropylene cartridges ultrasonic-welded without glues, plasticizers, or adhesives.',
          contentAr:
            'صُنعت الراتنجات من مصفوفات بولي ستايرين-ديفينيل بنزين (PS-DVB) عالية التشابك خالية من الراتنجات المتحللة، ومغلفة داخل أسطوانة من البولي بروبيلين البكر الطبي الملحوم بالموجات فوق الصوتية دون استخدام أي مواد لاصقة أو مذيبات تسبب تلوث المياه العضوي.',
        },
      ],
    },
    {
      id: 'water_ultrafilter',
      nameEn: 'Pyrogen & Nuclease Hollow-Fiber Ultrafiltration Cartridge',
      nameAr: 'غشاء الترشيح الفائق لإزالة السموم الداخلية والنوكليازات (UF)',
      subtitleEn: '5,000 Dalton molecular weight cut-off polysulfone hollow-fiber bundle for biological contaminant exclusion',
      subtitleAr: 'حزمة ألياف مجوفة من البولي سلفون بوزن جزيئي حرج 5000 دالتون لحجز البيروجينات والإنزيمات',
      roleType: 'core',
      visualKey: 'filter',
      descriptionEn:
        'A specialized tangential hollow-fiber ultrafilter membrane with a nominal molecular weight cut-off (MWCO) of 5,000 Daltons. Designed specifically for critical biological and LC-MS applications, it eliminates bacterial endotoxins (pyrogens), RNase, DNase, and biological proteases, producing certified endotoxin-free water (< 0.001 EU/mL) that meets sterile injectable preparation requirements.',
      descriptionAr:
        'غشاء ترشيح فائق متخصص من الألياف المجوفة المتوازية بوزن جزيئي حرج يبلغ 5000 دالتون. صُمم خصيصاً للتطبيقات البيولوجية الحساسة، واختبارات زراعة الخلايا، والكروماتوغرافيا المقترنة بمطيافية الكتلة (LC-MS). يحجز الغشاء بشكل قاطع الذيفانات الداخلية البكتيرية (البيروجينات) والإنزيمات الهاضمة للأحماض النووية (RNase و DNase)، مما يضمن إنتاج مياه خالية تماماً من السموم الداخلية بمستوى يقل عن 0.001 وحدة ذيفان داخلي/مل (EU/mL).',
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Size Exclusion & Charge Repulsion Mechanics',
          titleAr: 'آليات الإقصاء الحجمي والتنافر الشحني',
          contentEn:
            'Lipopolysaccharide (LPS) bacterial endotoxins have monomeric weights of 10–20 kDa but aggregate in aqueous media into micelles exceeding 100 kDa. The 5 kDa pore rating guarantees total physical sieving, while slight negative zeta surface potential provides secondary electrostatic repulsion.',
          contentAr:
            'تتكون السموم الداخلية البكتيرية (LPS) من جزيئات يتراوح وزنها بين 10 إلى 20 كيلو دالتون، وتتجمع في الأوساط المائية لتشكل مذيلات تفوق 100 كيلو دالتون. يضمن الحجم الحرج للغشاء البالغ 5000 دالتون حجزاً فيزيائياً تاماً للسموم، مدعوماً بشحنة سطحية سالبة طفيفة توفر تنافراً كهروستاتيكياً يمنع تغلغل الجزيئات الميكروبية.',
        },
        {
          id: 'materials',
          titleEn: 'Modified Hydrophilic Polysulfone (PSU) & Polyurethane Potting',
          titleAr: 'بولي سلفون مائي معدل وتثبيت بالبولي يوريثان الطبي',
          contentEn:
            'Extruded from high-tenacity modified hydrophilic polysulfone hollow fibers embedded in biocompatible, USP Class VI medical-grade polyurethane resin potting. Withstands continuous back-pressures up to 3.5 bar.',
          contentAr:
            'صُنعت الألياف المجوفة من مادة البولي سلفون (PSU) المعدلة هيدروفيلياً لتقليل التصاق البروتينات، ومثبتة براتنج بولي يوريثان طبي معتمد وفق معايير فئة USP Class VI يتحمل ضغوطاً تشغيلية مستمرة حتى 3.5 بار.',
        },
      ],
    },
    {
      id: 'water_resistivity_cell',
      nameEn: 'In-Line Coaxial Resistivity & TOC Monitoring Cell',
      nameAr: 'خلية قياس المقاومية الكهربائية والـ TOC المضمنة',
      subtitleEn: 'High-precision platinum-iridium coaxial electrodes with sub-ppb TOC oxidation analyzer and NIST-traceable RTD',
      subtitleAr: 'أقطاب بلاتينية-إيريدية محورية مع محلل كربون عضوي ومستشعر حراري مطابق لمعايير NIST',
      roleType: 'core',
      visualKey: 'detector',
      descriptionEn:
        'The analytical verification core of the ultrapure system. Features a coaxial conductivity cell equipped with two mirror-polished Platinum-Iridium electrodes with a calibrated cell constant of 0.01 cm^-1. It integrates a high-speed Class A Pt1000 temperature sensor programmed with temperature coefficient algorithms (0.054 °C^-1 pure water compensation according to ASTM D1125). An adjacent flow-through differential conductivity chamber continuously measures real-time TOC down to 0.5 ppb.',
      descriptionAr:
        'نواة المراقبة والتحقق التحليلي لنقاوة المياه في مسار التدفق المباشر. تتكون من خلية قياس ناقلية محورية مزودة بقطبين أسطوانيين متداخلين من سبيكة البلاتين والإيريديوم المصقولة بمرآة فائقة مع ثابت خلية معاير بدقة 0.01 سم^-1. تتضمن الخلية مستشعر حرارة بلاتيني فائق الحساسية Pt1000 Class A مع خوارزمية تعويض حراري دقيقة مخصصة للماء فائق النقاوة (0.054 °C^-1 وفق معيار ASTM D1125). ترتبط الخلية بحجرة أكسدة تفاضلية تقيس مستوى الكربون العضوي الكلي (TOC) بدقة تصل إلى 0.5 ppb.',
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Compendial Temperature Compensation Algorithmic Matrix',
          titleAr: 'مصفوفة التعويض الحراري الدستورية للمياه فائقة النقاء',
          contentEn:
            'Because pure water possesses a unique, highly non-linear temperature coefficient of electrical conductivity caused by the temperature dependence of water dissociation (Kw), standard 2.0%/°C compensation produces catastrophic errors. The cell calculates uncompensated conductivity first, applying exact polynomial corrections to report true 25.0 °C values under USP <645>.',
          contentAr:
            'نظراً لأن الماء فائق النقاوة يمتلك معاملاً حرارياً غير خطي فريداً لناقليته الكهربائية بسبب تغير ثابت تأين الماء (Kw) مع الحرارة، فإن التعويض الحراري الخطي التقليدي (2.0%/°C) يؤدي لأخطاء فادحة. تقيس الخلية الناقلية الخام أولاً ثم تطبق معادلات حدودية معتمدة وفق دستور الأدوية USP <645> لحساب المقاومية بدقة مطلقة عند 25.0 °C.',
        },
        {
          id: 'materials',
          titleEn: 'Platinum-Iridium (Pt90/Ir10) & Virgin PEEK Body',
          titleAr: 'سبيكة بلاتين-إيريديوم وجسم من بوليمر PEEK البكر',
          contentEn:
            'Constructed from passivated Platinum-Iridium (90:10) alloy electrodes that resist polar capacitive polarization. The cell body is machined from unfilled virgin PEEK offering zero trace metal leaching and extreme mechanical stability.',
          contentAr:
            'صُنعت الأقطاب من سبيكة البلاتين والإيريديوم (90:10) المقاومة للاستقطاب الكهربائي السطحي. وصُنع جسم الخلية من بوليمر PEEK البكر عالي الكثافة الخالي من أي إضافات معدنية أو ملدنات، مما يمنع انبعاث أي شوائب أثرية في مسار القياس.',
        },
      ],
    },
    {
      id: 'water_point_of_use_dispenser',
      nameEn: 'Volumetric Remote Dispenser with 0.22 µm Final Capsule',
      nameAr: 'ذراع التوزيع النهائي ذو الفلتر الميكروبوري 0.22 µm',
      subtitleEn: 'Ergonomic volumetric handset with dual-layer hydrophilic PES membrane for particulate and bacterial retention',
      subtitleAr: 'ذراع تحكم حجمي رقمي مع كبسولة ترشيح نهائية من بولي إيثر سلفون مزدوج المسامية',
      roleType: 'optional_config',
      visualKey: 'housing',
      descriptionEn:
        'The final point-of-use dispensing assembly mounted on an articulated arm or flexible tethered handset. Features variable drop-by-drop and full-rate (up to 2.0 L/min) volumetric flow control with automated calibration shut-off. Terminated by an integrity-tested dual-layer 0.22 µm hydrophilic Polyethersulfone (PES) capsule filter with a bell-shaped dispensing shroud to safeguard against ambient aerosol back-contamination.',
      descriptionAr:
        'وحدة التوزيع والتفريغ النهائية المتموضعة على ذراع مفصلي أو مسدس يدوي حر الحركة. يتيح الذراع التحكم الرقمي في تدفق المياه بدءاً من نقطة بنقطة بدقة فائقة وصولاً إلى التدفق السريع بمعدل 2 لتر/دقيقة مع ميزة المعايرة الحجمية والإيقاف التلقائي عند الحجم المحدد بدقة. ينتهي الذراع بكبسولة ترشيح نهائية معقمة بمسامية 0.22 ميكرومتر من غشاء البولي إيثر سلفون (PES) المزدوج، محاطة بغطاء حماية جرسي يمنع التلوث العكسي بالهباء الجوي المحيط.',
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Sterile Barrier & Micro-Particulate Capture',
          titleAr: 'حاجز التعقيم واحتجاز الدقائق المجهرية',
          contentEn:
            'The terminal 0.22 µm PES membrane provides 100% bacterial retention (Brevundimonas diminuta titer reduction > 10^7) and eliminates any microscopic resin fines that might shed from upstream packs, delivering particle-free water for UHPLC columns and ICP-MS nebulizers.',
          contentAr:
            'يوفر غشاء PES بمسامية 0.22 ميكرومتر حاجز تعقيم تام يحجز 100% من البكتيريا (معامل خفض جرثومي يتجاوز 10^7 لبكتيريا Brevundimonas diminuta) ويحجز أي دقائق مجهرية متناهية الصغر قد تتحرر من خراطيش التبادل الأيوني، مما يوفر مياه نقية كلياً لأعمدة الـ UHPLC وكواشف مطيافية الكتلة ICP-MS.',
        },
        {
          id: 'materials',
          titleEn: 'Hydrophilic Polyethersulfone (PES) & PVDF Wetted Core',
          titleAr: 'بولي إيثر سلفون مائي وجسم ملامس من PVDF',
          contentEn:
            'Assembled with naturally hydrophilic, low protein-binding Polyethersulfone membrane discs supported by high-purity virgin PVDF flow paths. Free from surfactants, wetting agents, and extractable impurities.',
          contentAr:
            'صُنع الفلتر من أقراص البولي إيثر سلفون (PES) الهيدروفيلية طبيعياً ذات الارتباط المنخفض بالمركبات، مع مسارات تدفق داخلية من PVDF النقي الخالي من أي مواد خافضة للتوتر السطحي أو زيوت تشحيم قد تتسرب للعينات.',
        },
      ],
    },
  ],
  troubleshootingMatrix: [
    {
      faultNameEn: 'Resistivity Drop Below 18.2 MΩ·cm Threshold',
      faultNameAr: 'انخفاض المقاومية الكهربائية عن عتبة 18.2 ميغا أوم.سم',
      rootCauseEn: 'Saturation of nuclear-grade polishing resin pack or organic breakthrough from exhausted RO/CEDI pre-treatment.',
      rootCauseAr: 'تشبع ونفاد راتنجات خرطوشة التلميع الأيوني أو تسرب شوائب أيونية بسبب خلل في وحدة التناضح العكسي/CEDI.',
      analyticalImpactEn: 'Drastic baseline drift in Ion Chromatography, elevated ghost peaks in HPLC, and severe background blank counts in ICP-MS.',
      analyticalImpactAr: 'انزياح شديد في خط أساس أجهزة الكروماتوغرافيا الأيونية IC، وظهور قمم وهمية متكررة في HPLC، وارتفاع ضجيج العينات الشاهدة في ICP-MS.',
      correctiveActionEn: 'Inspect feedwater conductivity; replace polishing cartridge pack and verify automated recirculation loop flush sequence.',
      correctiveActionAr: 'فحص ناقلية مياه التغذية، استبدال خرطوشة التلميع الأيوني المتشبعة فوراً وتفعيل دورة التطهير والتدوير التلقائي حتى استقرار القراءة عند 18.2 MΩ·cm.',
    },
    {
      faultNameEn: 'Elevated Total Organic Carbon (TOC > 5 ppb)',
      faultNameAr: 'ارتفاع مستوى الكربون العضوي الكلي (TOC يتجاوز 5 ppb)',
      rootCauseEn: 'UV photo-oxidation lamp emission decay at 185 nm, or organic leaching from contaminated distribution tubing.',
      rootCauseAr: 'تراجع كفاءة مصباح الأشعة فوق البنفسجية عند 185 نانومتر، أو تحرر ملوثات عضوية من أنابيب التوزيع.',
      analyticalImpactEn: 'Broad ghost peaks and baseline elevation during gradient reversed-phase UHPLC runs with UV/DAD detection at 210 nm.',
      analyticalImpactAr: 'ظهور قمم شبحية عريضة وارتفاع مضطرد في خط الأساس أثناء التدرج الكروماتوغرافي في أجهزة UHPLC عند أطوال موجية قصيرة (210 nm).',
      correctiveActionEn: 'Check 185 nm UV lamp operational hours; replace UV quartz lamp module and perform automated hydrogen peroxide sanitization.',
      correctiveActionAr: 'فحص ساعات تشغيل مصباح الـ UV واستبداله إذا تجاوز 8000 ساعة، وإجراء دورة تعقيم كيميائية مبرمجة لخطوط النظام بيروكسيد الهيدروجين.',
    },
    {
      faultNameEn: 'Point-of-Use Flow Rate Stoppage / Drop (< 0.5 L/min)',
      faultNameAr: 'انخفاض حاد أو توقف معدل تدفق التوزيع النهائي (< 0.5 لتر/د)',
      rootCauseEn: 'Severe particulate/biofilm fouling of the 0.22 µm terminal PES capsule filter or internal booster pump air-lock.',
      rootCauseAr: 'انسداد كبسولة الفلتر النهائي PES 0.22 µm بالشوائب المجهرية أو حدوث احتباس هوائي في مضخة الضخ الداعمة.',
      analyticalImpactEn: 'Prolonged dispensing times leading to atmospheric gas dissolution (CO2 absorption) while volumetric beakers sit open.',
      analyticalImpactAr: 'طول زمن سحب المياه مما يؤدي لامتصاص ثاني أكسيد الكربون الجوي وتدهور عيارية محاليل المعايرة الحساسة أثناء التحضير.',
      correctiveActionEn: 'Depressurize line, replace the 0.22 µm capsule filter, purge air from the dispenser manifold, and recalibrate volumetric sensor.',
      correctiveActionAr: 'تفريغ الضغط واستبدال كبسولة الفلتر 0.22 µm بأخرى معقمة جديدة، وتصريف الهواء المحتبس ومعايرة مستشعر الجرعات الحجمية.',
    },
    {
      faultNameEn: 'Endotoxin Contamination Detected in LAL Assay',
      faultNameAr: 'كشف تلوث بالسموم الداخلية في فحص الكاشف الأنزيمي LAL',
      rootCauseEn: 'Rupture of 5,000 Da hollow-fiber ultrafilter membrane or bacterial proliferation inside terminal dispensing bell shroud.',
      rootCauseAr: 'تمزق مجهري في غشاء الترشيح الفائق 5000 دالتون أو نمو بكتيري موضعي داخل غطاء فوهة التوزيع النهائي.',
      analyticalImpactEn: 'False positive results in injectable pyrogen release testing and cell culture matrix apoptosis.',
      analyticalImpactAr: 'إيجابية كاذبة في اختبارات فحص البيروجينات للأدوية القابلة للحقن وفشل دراسات السمية الخلوية.',
      correctiveActionEn: 'Perform pressure decay integrity test on ultrafilter; replace UF cartridge, autoclave dispensing nozzle, and conduct hot water sanitization.',
      correctiveActionAr: 'إجراء اختبار سلامة الضغط لغشاء الترشيح الفائق واستبداله، وتعقيم فوهة التوزيع بالبخار المضغوط وإجراء دورة غسيل حراري.',
    },
    {
      faultNameEn: 'Sudden Temperature Sensor Erratic Deviation (> 2.0 °C)',
      faultNameAr: 'تذبذب مفاجئ وانحراف في قراءة حساس الحرارة (> 2.0 °C)',
      rootCauseEn: 'Pt1000 RTD probe cable shield degradation or galvanic interference from ungrounded building electrical supply.',
      rootCauseAr: 'تلف درع كابل مسبار الحرارة Pt1000 أو وجود تشويش كلفاني بسبب غياب التأريض الكهربائي المخبري السليم.',
      analyticalImpactEn: 'Incorrect temperature-compensated resistivity calculations under USP <645>, causing false compendial out-of-spec (OOS) alerts.',
      analyticalImpactAr: 'حسابات خاطئة للمقاومية المعوضة حرارياً وفق USP <645>، مما يطلق إنذارات كاذبة بخروج المياه عن المواصفات الدستورية.',
      correctiveActionEn: 'Verify physical chassis ground impedance (< 1.0 Ω), inspect Pt1000 wiring resistance, and calibrate against NIST thermometer.',
      correctiveActionAr: 'فحص جودة التأريض الكهربائي للأرضي (< 1.0 أوم)، فحص مقاومة أسلاك مسبار Pt1000 ومعايرة القراءة مقابل ميزان حرارة عياري معتمد من NIST.',
    },
  ],
  structuralHotspots: [
    {
      id: 'hotspot_ro_cedi',
      x: 0.25,
      y: 0.70,
      componentId: 'water_ro_cedi_module',
      labelEn: 'RO & CEDI Stack',
      labelAr: 'وحدة التناضح العكسي و CEDI',
      roleType: 'core',
    },
    {
      id: 'hotspot_dual_uv',
      x: 0.45,
      y: 0.45,
      componentId: 'water_dual_uv_lamp',
      labelEn: '185/254nm Dual UV',
      labelAr: 'وحدة الأكسدة فوق البنفسجية',
      roleType: 'core',
    },
    {
      id: 'hotspot_polishing',
      x: 0.70,
      y: 0.65,
      componentId: 'water_polishing_pack',
      labelEn: 'Nuclear Polishing Pack',
      labelAr: 'خرطوشة التلميع الأيوني',
      roleType: 'core',
    },
    {
      id: 'hotspot_ultrafilter',
      x: 0.50,
      y: 0.25,
      componentId: 'water_ultrafilter',
      labelEn: '5kDa Ultrafilter',
      labelAr: 'غشاء الترشيح الفائق',
      roleType: 'core',
    },
    {
      id: 'hotspot_resistivity',
      x: 0.75,
      y: 0.35,
      componentId: 'water_resistivity_cell',
      labelEn: 'Coaxial Resistivity Cell',
      labelAr: 'خلية قياس المقاومية',
      roleType: 'core',
    },
    {
      id: 'hotspot_dispenser',
      x: 0.88,
      y: 0.50,
      componentId: 'water_point_of_use_dispenser',
      labelEn: '0.22µm Final Dispenser',
      labelAr: 'ذراع التوزيع النهائي 0.22µm',
      roleType: 'optional_config',
    },
  ],
};

// ============================================================================
// 5. AUTOMATIC LABORATORY GLASSWARE WASHER & DRYING STATION
// ============================================================================
export const GENERIC_GLASSWARE_WASHER_DATA: Instrument = {
  id: 'generic_glassware_washer',
  nameEn: 'Automatic Laboratory Glassware Washer & Hot-Air Drying Station',
  nameAr: 'غسالة ومجففة الزجاجيات المخبرية الأوتوماتيكية الحرارية',
  techniqueEn: 'Multi-Phase High-Pressure Impingement Jet Circulation, Thermal Disinfection (93°C A0=3000), & HEPA-Filtered Hot Forced-Air Drying',
  techniqueAr: 'الغسيل النفاث الدوراني عالي الضغط والتطهير الحراري عند 93°C مع التجفيف القسري بالهواء الساخن المفلتر عبر HEPA H14',
  taglineEn: '316L Stainless Steel Chamber • 93°C Thermal Disinfection • HEPA H14 Forced-Air Drying • Dual Independent Circulation Pumps • ISO 15883 / GLP Compliant',
  taglineAr: 'غرفة غسيل من فولاذ 316L المقاوم للصدأ • تطهير حراري 93°C • تجفيف قسري بهواء مفلتر عبر HEPA H14 • مطابق لـ ISO 15883 و GLP',
  descriptionEn:
    'The Automatic Laboratory Glassware Washer and Hot-Air Dryer is the validated cleaning workhorse safeguarding analytical accuracy under ISO 15883 and Good Laboratory Practice (GLP). Engineered to eliminate cross-contamination and manual wash variability in volumetric flasks, beakers, pipettes, and HPLC vials, it executes automated microprocessor-controlled multi-stage wash cycles. The wash architecture pairs dual independent high-flow circulation pumps (delivering up to 500 L/min impingement velocity through rotary wash arms and modular direct-injection spindle racks) with heating elements achieving 93 °C thermal disinfection (A0 = 3,000). Sequential chemical dosing introduces alkaline detergents and acid neutralizers via dedicated peristaltic pumps. Cycles conclude with triple purified-water rinses and forced HEPA H14 hot-air drying through internal spindle injectors, leaving zero chemical residue or water spots.',
  descriptionAr:
    'تُعد غسالة ومجففة الزجاجيات المخبرية الأوتوماتيكية الحرارية المنظومة الدستورية المعتمدة لغسيل وتعقيم وتجفيف الأواني الزجاجية التحليلية وفق معايير ISO 15883 والممارسات المخبرية الجيدة (GLP). صُممت للقضاء التام على التلوث المتبادل وضمان قابلية التكرار وتجنب أخطاء الغسيل اليدوي في الدوارق الحجمية، الكؤوس، الماصات، وقوارير الـ HPLC. تعتمد على حجرة مصمتة من الفولاذ 316L مع مضخات دوران هيدروليكية مزدوجة تضخ الماء والمنظفات بضغط عالٍ وتدفق يصل إلى 500 لتر/دقيقة عبر أذرع رش دوارة ورفوف حقن مغزلية موجهة لداخل الأواني، مع تسخين حراري يصل إلى 93 °C للتطهير والتعقيم الكامل (A0 = 3000). يتم حقن المنظفات القلوية ومحاليل التحييد الحمضية آلياً عبر مضخات تمعجية دقيقة، وتنتهي الدورة بشطف ثلاثي بمياه منزوعة الأيونات ثم تجفيف قسري بالهواء الساخن المفلتر عبر فلتر HEPA H14 لضمان جفاف تام وخلو مطلق من أي ترسبات أو بقع مائية.',
  workflowStepsEn: [
    'Rack Selection & Loading: Place volumetric flasks, cylinders, and beakers inverted onto dedicated silicone-collared injector spindles.',
    'Chemical Reservoir Check: Verify sufficient supply of liquid alkaline analytical detergent and organic acid neutralizer in peristaltic reservoirs.',
    'Program Selection: Select the validated compendial cycle (e.g., Pharma Intensive 93°C Thermal Disinfection + Purified Water Rinse + HEPA Dry).',
    'Pre-Wash & Main Wash: Cold pre-rinse flushes loose residue; heated alkaline wash (60–80°C) saponifies organic oils and dissolves polar residues.',
    'Acid Neutralization: An acid rinse step neutralizes detergent carry-over and removes mineral scale or metal oxides.',
    'Thermal Disinfection & Pure Water Rinse: Chamber heats to 93°C for 5–10 min followed by triple rinses using in-line Type 2/Type 1 pure water.',
    'HEPA Hot Forced-Air Drying: Filtered hot air (110°C) is blasted through the injector spindles into vessel interiors until total dryness is achieved.',
  ],
  workflowStepsAr: [
    'اختيار الرف وتحميل الزجاجيات: تنكيس الدوارق الحجمية والكؤوس والماصات على مغازل الحقن المباشر المزودة بحواضن سيليكونية آمنة لمنع الكسر.',
    'فحص خزانات المواد الكيميائية: التحقق من كفاية المنظف القلوي التحليلي ومحلول التحييد الحمضي في خطوط المضخات التمعجية الملحقة.',
    'اختيار البرنامج التحليلي المعتمد: اختيار دورة الغسيل الدستورية المطلوبة (برنامج الغسيل الصيدلاني المكثف مع تطهير حراري 93°C وتجفيف HEPA).',
    'الغسيل الأولي والرئيسي الساخن: شطف أولي بالماء البارد لطرد البقايا، يليه الغسيل القلوي الساخن (60-80°C) لإذابة الشحوم والمواد العضوية.',
    'التحييد الحمضي الدقيق: حقن محلول حمضي خفيف لمعادلة أي قلوية متبقية وإزالة ترسبات الأملاح المعدنية الكلسية.',
    'التطهير الحراري والشطف فائق النقاوة: تسخين الحجرة إلى 93°C لمدة 5-10 دقائق، يليه شطف نهائي متكرر بمياه منزوعة الأيونات عالية النقاوة.',
    'التجفيف القسري بهواء HEPA الساخن: ضخ هواء ساخن مفلتر (110°C) عبر فلاتر HEPA H14 ليمر داخل الأواني حتى الجفاف البصري والفيزيائي التام.',
  ],
  components: [
    {
      id: 'washer_316l_chamber',
      nameEn: 'Electropolished 316L Stainless Steel Wash Chamber',
      nameAr: 'غرفة الغسيل المصنوعة من فولاذ 316L المصقول كهربائياً',
      subtitleEn: 'Seamless deep-drawn chamber with sloped bottom and electropolished interior for complete drainage and zero crevices',
      subtitleAr: 'حجرة ملحومة بقوس الأرغون مع أرضية مائلة وسقف انسيابي وتشطيب كهربائي يمنع تراكم الرواسب',
      roleType: 'core',
      visualKey: 'housing',
      descriptionEn:
        'The primary containment vessel engineered from heavy-gauge AISI 316L (1.4404) stainless steel. Featuring seamless laser welds and an electropolished internal surface roughness of Ra < 0.4 µm, it prevents chemical corrosion from aggressive wash agents. The floor is engineered with multi-axis gravitational slopes directing all liquid to a self-cleaning sump, preventing stagnant water pooling and cross-contamination between successive wash phases.',
      descriptionAr:
        'حجرة الاحتواء الأساسية المصنوعة من ألواح الفولاذ المقاوم للصدأ الأوستنيتي فئة AISI 316L عالي المقاومة للأحماض والمذيبات. تتميز بلحام ليزري سلس وأسطح داخلية مصقولة كهربائياً بنعومة فائقة Ra < 0.4 µm تقاوم التآكل والتشقق الإجهادي. صُممت أرضية الحجرة بانحدار هندسي موجه نحو مجمع التصريف المركزي المزود بفلتر ثلاثي ذاتي التنظيف، مما يضمن التصريف الكامل ويمنع أي ركود للمياه الملوثة بين مراحل الغسيل المتتالية.',
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Hygienic Crevice-Free Design Philosophy',
          titleAr: 'فلسفة التصميم الصحي الخالي من التجاويف والشقوق',
          contentEn:
            'In pharmaceutical wash validation, internal dead legs or crevices harbor residual biofilms and detergent traces. The 316L chamber incorporates large-radius curved internal corners (R >= 20 mm) and an inclined roof that prevents condensation droplets from dripping back onto cleaned vessels.',
          contentAr:
            'في اختبارات التحقق من كفاءة الغسيل الدوائي، تتسبب الشقوق أو الزوايا الحادة في حبس بقايا المنظفات وتكون الأغشية الحيوية. تتميز الحجرة بزوايا داخلية دائرية بانحناءات كبيرة (R >= 20 مم) وسقف مائل يمنع قطرات التكثف من السقوط مجدداً على الأواني النظيفة أثناء التجفيف.',
        },
        {
          id: 'materials',
          titleEn: 'AISI 316L Austenitic Stainless Steel & EPDM Gaskets',
          titleAr: 'فولاذ AISI 316L الأوستنيتي وحواشي EPDM الدوائية',
          contentEn:
            'Constructed from certified low-carbon 316L stainless steel alloyed with 2.5% molybdenum to withstand chloride-induced pitting. Door perimeter seals utilize peroxide-cured EPDM compliant with FDA 21 CFR 177.2600 and USP Class VI biocompatibility.',
          contentAr:
            'صُنعت الحجرة من سبيكة 316L المنخفضة الكربون المطعمة بنسبة 2.5% من الموليبدينوم لمقاومة التنقر الكلوريدي. حواشي إحكام الباب الخارجي مصنوعة من مطاط EPDM المعالج بالبيروكسيد والمطابق لمواصفات FDA 21 CFR 177.2600 وفئة USP Class VI.',
        },
      ],
    },
    {
      id: 'washer_dual_circulation_pumps',
      nameEn: 'Dual High-Flow Variable-Speed Circulation Pumps',
      nameAr: 'مضخات الدوران الهيدروليكي المزدوجة متغيرة السرعة',
      subtitleEn: 'Frequency-inverter driven dual pumps delivering up to 500 L/min impingement volume to upper and lower spray circuits',
      subtitleAr: 'مضخات مزدوجة بمحركات إنفرتر تضخ حتى 500 لتر/دقيقة لتغذية أذرع الرش ومغازل الحقن',
      roleType: 'core',
      visualKey: 'pump',
      descriptionEn:
        'The dynamic hydraulic drive of the washer. Comprises two independent stainless steel centrifugal pumps controlled by variable frequency drives (VFD). One pump powers the rotary top and bottom chamber spray arms, while the dedicated second pump supplies pressurized direct-injection water (up to 400 mbar hydraulic head) through the rack coupling system into narrow-neck volumetric glassware, guaranteeing high-velocity mechanical cleaning across complex internal geometries.',
      descriptionAr:
        'المحرك الهيدروليكي الديناميكي لعملية التنظيف الميكانيكي. يتألف من مضختين طاردتين مركزيتين مستقلتين من الفولاذ المقاوم للصدأ تعملان بمحركات تردد متغير (VFD). تُخصص المضخة الأولى لتشغيل أذرع الرش الدوارة العلوية والسفلية لحجرة الغسيل، بينما تضخ المضخة الثانية تيار المياه المضغوط (بضغط هيدروليكي يصل إلى 400 ملي بار) عبر وصلات التوصيل الهيدروليكي لرفوف الحقن المباشر داخل أعناق الدوارق الزجاجية والماصات، مما يضمن غسيل ميكانيكي عالي الفعالية.',
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Dynamic Impingement Pressure Mechanics',
          titleAr: 'ميكانيكا ضغط الارتطام النفاث الديناميكي',
          contentEn:
            'Chemical dissolution alone is insufficient for baked-on residues or active pharmaceutical crystallizations. The dual pump architecture generates high kinetic impingement velocity that physically shears bound contaminants from glass walls, drastically reducing detergent chemical concentrations and wash times.',
          contentAr:
            'لا يكفي الذوبان الكيميائي وحده لإزالة البقايا الدوائية المتبلورة أو المستعصية. تولد المضخات المزدوجة سرعة ارتطام حركية عالية تقص الرواسب الملتصقة بالجدران الزجاجية، مما يقلل استهلاك المنظفات الكيميائية ويختصر زمن الدورة الإجمالي إلى النصف.',
        },
        {
          id: 'materials',
          titleEn: 'Silicon Carbide (SiC) Mechanical Seals & 316 Ti Impellers',
          titleAr: 'حواشي ميكانيكية من كربيد السيليكون (SiC) ومراوح 316Ti',
          contentEn:
            'Pump impellers and casings are cast from titanium-stabilized 316Ti stainless steel. Rotary shaft seals feature diamond-ground silicon carbide (SiC) vs. SiC running faces that endure thermal shocks up to 95 °C and zero abrasive wear from suspended solids.',
          contentAr:
            'مراوح المضخات وهياكلها مصبوبة من فولاذ 316Ti المثبت بالتيتانيوم. وتعتمد حواشي منع التسرب الميكانيكية الدوارة على وجوه احتكاك مصقولة من كربيد السيليكون (SiC) فائق الصلابة المقاوم للصدمات الحرارية حتى 95 °C والمانع للتآكل الاحتكاكي.',
        },
      ],
    },
    {
      id: 'washer_injector_spindle_racks',
      nameEn: 'Modular Direct-Injection Spindle Racks',
      nameAr: 'رفوف الحقن المباشر ذات المغازل الشعرية للأواني الحجمية',
      subtitleEn: 'Calibrated injector manifolds with chemical-resistant silicone holders for complete internal irrigation of Class A flasks',
      subtitleAr: 'موزعات حقن مدروسة هندسياً مع حوامل سيليكونية خاملة لضمان الري الداخلي الشامل لدوارق الفئة A',
      roleType: 'optional_config',
      visualKey: 'housing',
      descriptionEn:
        'Precision-engineered 316L stainless steel modular wash carriages designed for narrow-neck volumetric flasks (10 mL to 2000 mL), measuring cylinders, and pipettes. Each vessel sits inverted on a vertical injector spindle equipped with multi-directional jet nozzles. The water coupling engages automatically with the chamber hydraulic manifold via a leak-free spring-loaded Teflon docking port upon sliding the carriage in.',
      descriptionAr:
        'عربات ورفوف غسيل نمطية مصنوعة بدقة من فولاذ 316L مخصصة لتثبيت الدوارق الحجمية ضيقة العنق (من 10 مل حتى 2000 مل)، والمخابير المدرجة، والماصات. يرتكز كل وعاء منكس ومثبت بمشبك سيليكوني خامل فوق مغزل حقن عمودي مزود بنوزلات نفث موجهة متعددة الزوايا. ترتبط العربة آلياً بمنظومة الضخ الهيدروليكي للحجرة عبر منفذ إحكام زنبركي محكم التيفلون بمجرد إدخال الرف على سكك التوجيه.',
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Direct Internal Hydraulic Irrigation Geometry',
          titleAr: 'هندسة الري والتدفق الهيدروليكي الداخلي المباشر',
          contentEn:
            'Standard spray arms cannot penetrate narrow volumetric flask necks (> 200 mm length, < 15 mm ID). Injector spindles route pressurized water and HEPA air directly against the internal flask base, creating an intense cascading curtain of liquid that irrigates 100% of the internal glass boundary.',
          contentAr:
            'تعجز أذرع الرش التقليدية عن اختراق أعناق الدوارق الحجمية الطويلة والضيقة. تقوم مغازل الحقن بتوصيل تيار الماء المضغوط والهواء الساخن مباشرة إلى قعر الدورق الداخلي، ليرتد وينساب كستار مائي جارف يغسل 100% من السطح الزجاجي الداخلي دون ترك أي نقاط ميتة.',
        },
        {
          id: 'materials',
          titleEn: '316L Stainless Spindles & Food-Grade Medical Silicone',
          titleAr: 'مغازل من فولاذ 316L ودعامات سيليكونية طبية معتمدة',
          contentEn:
            'Constructed from electropolished 316L tubing with nozzle orifices drilled via micro-EDM. Flask neck centering collars are molded from medical-grade platinum-cured silicone rubber that cushions glass against vibration fracture and resists 150 °C heat.',
          contentAr:
            'صُنعت أنابيب المغازل من فولاذ 316L مصقول كهربائياً بنوزلات مثقوبة بالتفريغ الكهربائي الدقيق. دعامات تثبيت أعناق الدوارق مصبوبة من مطاط السيليكون الطبي المعالج بالبلاتين المقاوم للحرارة حتى 150 °C والمحمي من التفتت أو التآكل.',
        },
      ],
    },
    {
      id: 'washer_steam_condenser_drying',
      nameEn: 'HEPA H14 Forced-Air Hot Drying & Steam Condenser',
      nameAr: 'نظام التجفيف الحراري القسري بوحدة تكثيف الأبخرة وفلتر HEPA H14',
      subtitleEn: 'High-volume blower heating air up to 115°C filtered through 99.995% HEPA H14 media with water-cooled exhaust condenser',
      subtitleAr: 'نافخ هواء عالي القدرة يسخن الهواء حتى 115°C عبر فلتر HEPA H14 مع مكثف مائي للأبخرة',
      roleType: 'core',
      visualKey: 'filter',
      descriptionEn:
        'A high-performance thermal drying system combining an electric air heater (up to 115 °C), a high-pressure radial fan, an in-line HEPA H14 particulate filter (99.995% efficiency down to 0.3 µm), and a water-cooled steam condenser. Hot, sterile air is pumped through the chamber hydraulic circuit directly into the interior of glassware. The exhaust steam condenser condenses vapor into liquid waste, preventing hot, humid air from discharging into the laboratory prep room.',
      descriptionAr:
        'منظومة تجفيف حراري متطورة تجمع بين سخان هواء كهربائي عالي الاستطاعة (حتى 115 °C)، ومروحة ضغط شعاعية قوية، وفلتر HEPA H14 عالي الكفاءة (99.995% لاحتجاز الجسيمات حتى 0.3 ميكرومتر)، ومكثف أبخرة مائي مدمج. يتم توجيه الهواء الساخن المعقم عبر مسار المغازل الهيدروليكية مباشرة إلى داخل الأواني الزجاجية لتبخير الرطوبة بسرعة فائقة. يقوم مكثف الأبخرة بتحويل البخار الخارج إلى ماء سائل وتصريفه فوراً، مما يمنع انبعاث أي رطوبة أو روائح في هواء الغرفة.',
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Contamination-Free HEPA Convective Evaporation',
          titleAr: 'التبخير الحراري بالحمل القسري المعقم عبر HEPA',
          contentEn:
            'Drying glassware on bench racks or using ambient air exposes pristine volumetric glassware to airborne dust, mold spores, and plasticizer phthalates. The washer forces exclusively HEPA H14 clean-room grade air into the vessels, ensuring certified analytical residue-free drying.',
          contentAr:
            'إن تجفيف الزجاجيات على الرفوف المفتوحة أو بالهواء المحيط يعرض الأواني النظيفة للغبار الجوي وجراثيم العفن والملدنات الكيميائية. تضمن هذه المنظومة دفع هواء معقم بنقاء غرف العمليات النظيفة (Class 100 / ISO 5) داخل الأواني، مما يحقق جفافاً تحليلياً معتمداً وخالياً من أي شوائب ملتقطة.',
        },
        {
          id: 'materials',
          titleEn: 'Microglass Fiber H14 Media & Incoloy 800 Heating Elements',
          titleAr: 'ألياف زجاجية دقيقة H14 وعناصر تسخين من سبيكة إنكولوي 800',
          contentEn:
            'HEPA filter uses borosilicate microglass media in an anodized aluminum frame sealed with polyurethane. Air heating elements are encased in Incoloy 800 superalloy sheaths, preventing metallic oxide flaking during rapid thermal cycling.',
          contentAr:
            'صُنع فلتر HEPA من ألياف البوروسيليكات الدقيقة داخل إطار ألمنيوم مؤكسد محكم. وصُنعت عناصر تسخين الهواء من سبيكة الإنكولوي 800 (Incoloy 800) الفائقة المقاومة للأكسدة والتآكل، مما يمنع تقشر أي جزيئات معدنية أثناء دورات التسخين والتبريد السريعة.',
        },
      ],
    },
    {
      id: 'washer_dosing_pumps',
      nameEn: 'Dual Precision Peristaltic Detergent Dosing Pumps',
      nameAr: 'مضخات الجرعات التمعجية للمنظفات الأنزيمية ومحاليل التحييد',
      subtitleEn: 'Calibrated multi-roller peristaltic pumps with inductive flow meters for exact chemical volume metering',
      subtitleAr: 'مضخات تمعجية متعددة البكرات مع مقاييس تدفق حثية لضبط كمية المواد الكيميائية بدقة ملليمترية',
      roleType: 'core',
      visualKey: 'pump',
      descriptionEn:
        'Two independent microprocessor-calibrated peristaltic dosing pumps dedicated to liquid alkaline detergent (pH 11–13) and liquid organic acid neutralizer (citric or phosphoric acid). Operating on continuous stepper motors linked to magnetic flow meters, they dispense chemical volumes with +/- 1 mL accuracy, compensating automatically for detergent viscosity changes across seasonal temperature variations.',
      descriptionAr:
        'مضختان تمعجيتان مبرمجتان ومستقلتان مخصصتان لحقن المنظف القلوي السائل (pH 11-13) ومحلول التحييد الحمضي العضوي (حمض الستريك أو الفوسفوريك). تعملان بمحركات خطوية دقيقة متصلة بمقاييس تدفق كهرومغناطيسية لحقن الجرعات المطلوبة بدقة ±1 مل، مع التعويض التلقائي عن تغيرات لزوجة المنظف الناتجة عن درجات حرارة المحيط.',
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Closed-Loop Dispensing Volume Validation',
          titleAr: 'التحقق الحلقي المغلق من دقة الجرعات الكيميائية',
          contentEn:
            'Under-dosing leaves greasy API residues; over-dosing causes detergent carryover and cloudy glassware. The peristaltic system uses closed-loop optical and hall-effect sensors to verify that exact compendial chemical concentrations (typically 0.3% to 0.5% v/v) are reached in the wash bath.',
          contentAr:
            'يؤدي نقص جرعة المنظف إلى بقاء الرواسب الدهنية والمواد الفعالة، بينما تؤدي الزيادة المفرطة إلى صعوبة الشطف وتغبيش الزجاج. تضمن المنظومة الحلقية المغلقة مراقبة الجرعة المحقونة بدقة متناهية (عادة بين 0.3% و 0.5% حجماً)، لضمان توازن كيميائي مثالي دون أي فائض متبقٍ.',
        },
        {
          id: 'materials',
          titleEn: 'Santoprene Thermoplastic Elastomer & PTFE Check Valves',
          titleAr: 'مطاط سانتوبرين اللدن بالحرارة وصمامات عدم رجوع من PTFE',
          contentEn:
            'Pump tubing is extruded from Santoprene 73 Shore A thermoplastic vulcanizate, offering outstanding fatigue life (> 1,000 hours continuous pumping) and universal resistance to concentrated acids, bases, and oxidizing surfactants.',
          contentAr:
            'صُنعت خراطيم الضخ من مطاط السانتوبرين (Santoprene) الفلكاني المقاوم للإجهاد الحركي لأكثر من 1000 ساعة ضخ مستمر، مع صمود كيميائي استثنائي أمام الأحماض والقلويات المركزة والمواد الخافضة للتوتر السطحي.',
        },
      ],
    },
    {
      id: 'washer_conductivity_drain_sensor',
      nameEn: 'Conductivity Final Rinse Monitoring & Drain Diverter',
      nameAr: 'مستشعر مراقبة الشطف النهائي ومقاومة مياه الصرف',
      subtitleEn: 'In-line toroidal conductivity cell determining final rinse purity and automating additional rinse cycles if ions remain',
      subtitleAr: 'خلية قياس ناقلية حلقية تراقب نقاوة ماء الشطف النهائي وتفعل دورات شطف إضافية تلقائياً حتى زوال الشوارد',
      roleType: 'core',
      visualKey: 'detector',
      descriptionEn:
        'The validation sensor governing final rinse release. Features a non-contact toroidal inductive conductivity probe installed in the sump recirculation manifold. During the final purified-water rinse cycles, it measures the electrical conductivity of the runoff. If conductivity exceeds compendial limits (e.g., > 1.3 µS/cm at 25 °C), the controller automatically commands additional rinse cycles, guaranteeing that all detergent chemical traces have been eliminated before drying.',
      descriptionAr:
        'المستشعر الدستوري الحاسم المسؤول عن إجازة اكتمال عملية الغسيل والشطف النهائي. يتكون من مسبار قياس ناقلية كهربائية حلقي حثي غير تلامسي مدمج في مجرى سحب مياه الصرف للحجرة. أثناء دورات الشطف النهائي بالمياه النقية، يقيس المستشعر الناقلية الكهربائية لمياه الشطف الخارجة. إذا تجاوزت الناقلية المعيار الدستوري المحدد (> 1.3 ميكروسيمنز/سم عند 25 °C)، يصدر المتحكم أمراً تلقائياً بتنفيذ دورات شطف إضافية حتى تنخفض الناقلية وتطابق نقاوة المياه الداخلة، مما يضمن خلو الأواني 100% من أي بقايا كيميائية.',
      informationSections: [
        {
          id: 'definition',
          titleEn: 'Automated Cleaning Validation Compliance',
          titleAr: 'المطابقة الآلية للتحقق من كفاءة التنظيف الدوائي',
          contentEn:
            'Replaces manual conductivity swab testing required by regulatory agencies. By continuously monitoring the entire chamber effluent, the sensor provides verifiable, documented assurance that every square centimeter of glassware is free from ionic detergents.',
          contentAr:
            'تغني هذه المنظومة عن المسحات اليدوية المرهقة للتحقق من التنظيف المعتمد في الصناعات الدوائية. من خلال المراقبة الآنية الشاملة لكامل تدفق مياه الغسيل، يوفر المستشعر سجلاً رقمياً موثقاً يثبت خلو كل سنتيمتر مربع من الأواني الزجاجية من أي شوائب شاردية أو بقايا منظفات.',
        },
        {
          id: 'materials',
          titleEn: 'Polyetheretherketone (PEEK) Toroidal Sensor & 316L Flow Tube',
          titleAr: 'مسبار حلقي مغلف بـ PEEK وأنبوب تدفق من فولاذ 316L',
          contentEn:
            'The inductive sensor is completely encapsulated in virgin PEEK without exposed metal pins, eliminating contamination risk. The drain bypass valve body is investment cast from 316L stainless steel with a virgin PTFE diaphragm.',
          contentAr:
            'المسبار الحثي مغلف بالكامل بكتلة مصمتة من بوليمر PEEK البكر دون أي دبابيس معدنية مكشوفة، مما يلغي تماماً خطر تآكل الأقطاب أو تلوث المياه. صمام تحويل الصرف مصنوع من فولاذ 316L مع غشاء كتيم من التيفلون PTFE.',
        },
      ],
    },
  ],
  troubleshootingMatrix: [
    {
      faultNameEn: 'White Mineral Hazing or Water Spotting on Glassware',
      faultNameAr: 'ظهور غشاوة بيضاء كلسية أو بقع مائية على الزجاجيات',
      rootCauseEn: 'Exhausted final DI water rinse supply, or insufficient acid neutralizer volume during the neutralization stage.',
      rootCauseAr: 'نفاد أو تدهور نقاوة مياه الشطف النهائي منزوعة الأيونات (DI Water)، أو نقص جرعة المحلول الحمضي المنظم.',
      analyticalImpactEn: 'Severe volumetric calibration errors due to irregular meniscus curvature, and potential leaching of calcium/magnesium ions into analytical buffer preparations.',
      analyticalImpactAr: 'أخطاء حجمية جسيمة في تحديد خط الهلال المقعر للسوائل بالدوارق الحجمية، وتسرب شوائب الكالسيوم والمغنيسيوم للمحاليل الكروماتوغرافية الحساسة.',
      correctiveActionEn: 'Check incoming DI water conductivity (< 1.5 µS/cm); refill acid neutralizer reservoir, and run an automated citric acid descaling cycle.',
      correctiveActionAr: 'فحص ناقلية مياه الشطف النقية الداخلة والتأكد من أنها دون 1.5 µS/cm، إعادة ملء خزان سائل التحييد الحمضي وإجراء دورة غسيل بحمض الستريك لإزالة الترسبات.',
    },
    {
      faultNameEn: 'Incomplete Internal Irrigation / Washing of Flasks',
      faultNameAr: 'عدم اكتمال الغسيل الداخلي للدوارق وظهور بقع متسخة',
      rootCauseEn: 'Clogged spindle injector orifices due to glass shards or foreign particles, or misaligned rack hydraulic docking coupler.',
      rootCauseAr: 'انسداد في ثقوب مغازل الحقن بسبب شظايا زجاجية أو أتربة، أو عدم إحكام قفل وصلة الربط الهيدروليكي للرف مع الحجرة.',
      analyticalImpactEn: 'Carry-over contamination of previous drug substances, leading to false peak detection and failed HPLC API assay uniformity.',
      analyticalImpactAr: 'تلوث متبادل للمادة الفعالة السابقة في العينات الجديدة، مما يؤدي لظهور قمم دخيلة وفشل اختبارات العيار والمطابقة الدستورية.',
      correctiveActionEn: 'Remove and back-flush injector spindles with ultrasound; inspect Teflon docking gasket for mechanical wear and replace if leaking.',
      correctiveActionAr: 'فك مغازل الحقن وتنظيفها بالموجات فوق الصوتية لإزالة الشوائب، وفحص حاشية التيفلون لوصلة الربط الهيدروليكي واستبدالها في حال وجود تسريب للضغط.',
    },
    {
      faultNameEn: 'Persistent Foaming Triggering Chamber Level Alarm',
      faultNameAr: 'رغوة رغوية مفرطة تطلق إنذار ارتفاع مستوى الحجرة',
      rootCauseEn: 'Improper non-lab detergent used, or reaction between organic protein residues and high-alkali detergent.',
      rootCauseAr: 'استخدام منظف غير مخبري عالي الرغوة، أو تفاعل بين رواسب بروتينية عالية والمنظف القلوي بجرعة زائدة.',
      analyticalImpactEn: 'Pump cavitation reducing mechanical spray pressure, leading to aborted cycles and chemical residue on glassware.',
      analyticalImpactAr: 'تكهف مضخات الدوران وانخفاض ضغط الرش، مما يؤدي لإيقاف دورة الغسيل آلياً وترك بقايا كيميائية على الزجاجيات.',
      correctiveActionEn: 'Cancel cycle, drain chamber, add 50 mL of approved silicone antifoam emulsion, and reprogram detergent dosing concentration to 0.3%.',
      correctiveActionAr: 'إلغاء الدورة وتصريف الرغوة، إضافة 50 مل من محلول مضاد الرغوة السيليكوني المعتمد، وإعادة برمجة نسبة حقن المنظف القلوي إلى 0.3%.',
    },
    {
      faultNameEn: 'Residual Moisture Remaining on Flask Interiors Post-Drying',
      faultNameAr: 'بقاء رطوبة وقطرات ماء داخل الدوارق بعد انتهاء التجفيف',
      rootCauseEn: 'HEPA H14 filter differential pressure excessive (clogged filter), or heating element circuit thermal fuse trip.',
      rootCauseAr: 'انسداد فلتر HEPA H14 وتجاوز فرق الضغط المسموح، أو انقطاع في دارة حماية سخان الهواء الساخن.',
      analyticalImpactEn: 'Dilution errors in anhydrous organic solvent preparations (e.g., Karl Fischer titrations and GC solvent dilutions).',
      analyticalImpactAr: 'أخطاء تخفيف حرجة في تحضير المذيبات اللامائية واختبارات كارل فيشر لمعايرة الرطوبة وتحضيرات كروماتوغرافيا الغاز GC.',
      correctiveActionEn: 'Measure air temperature at spindle tip; replace clogged HEPA H14 filter cartridge and reset thermal overload switch.',
      correctiveActionAr: 'قياس حرارة الهواء عند فوهات المغازل، استبدال فلتر HEPA H14 المسدود وإعادة ضبط مفتاح الحماية الحراري لسخان الهواء.',
    },
    {
      faultNameEn: 'Final Rinse Conductivity Fails Acceptance Limit (> 1.3 µS/cm)',
      faultNameAr: 'فشل اختبار ناقلية ماء الشطف النهائي وتجاوز حد 1.3 µS/cm',
      rootCauseEn: 'Detergent dosing overshoot, drainage pump siphon restriction, or toroidal sensor scaling.',
      rootCauseAr: 'فرط في جرعة المنظف المحقونة، أو انسداد جزئي في مضخة التصريف، أو ترسب أملاح على مسبار قياس الناقلية.',
      analyticalImpactEn: 'Ionic detergent residue remaining on volumetric surfaces, affecting pH measurements and causing ion suppression in LC-MS.',
      analyticalImpactAr: 'بقاء بقايا منظفات شاردية على أسطح الأواني، مما يفسد معايرات الرقم الهيدروجيني pH ويسبب ظاهرة التثبيط الأيوني (Ion Suppression) في LC-MS.',
      correctiveActionEn: 'Inspect peristaltic dosing pump calibration; clean toroidal conductivity sensor with 5% nitric acid, and enable extended pure water rinse.',
      correctiveActionAr: 'معايرة مضخة الجرعات التمعجية، تنظيف مسبار الناقلية بمحلول حمض النتريك 5%، وتفعيل خاصية الشطف الممتد بالماء النقي حتى مطابقة المواصفة.',
    },
  ],
  structuralHotspots: [
    {
      id: 'hotspot_chamber',
      x: 0.50,
      y: 0.50,
      componentId: 'washer_316l_chamber',
      labelEn: '316L Wash Chamber',
      labelAr: 'غرفة الغسيل 316L',
      roleType: 'core',
    },
    {
      id: 'hotspot_pumps',
      x: 0.25,
      y: 0.85,
      componentId: 'washer_dual_circulation_pumps',
      labelEn: 'Dual Circulation Pumps',
      labelAr: 'مضخات الدوران المزدوجة',
      roleType: 'core',
    },
    {
      id: 'hotspot_spindles',
      x: 0.50,
      y: 0.40,
      componentId: 'washer_injector_spindle_racks',
      labelEn: 'Injector Spindle Racks',
      labelAr: 'رفوف الحقن المباشر',
      roleType: 'optional_config',
    },
    {
      id: 'hotspot_drying',
      x: 0.80,
      y: 0.25,
      componentId: 'washer_steam_condenser_drying',
      labelEn: 'HEPA H14 Drying Unit',
      labelAr: 'وحدة تجفيف HEPA H14',
      roleType: 'core',
    },
    {
      id: 'hotspot_dosing',
      x: 0.15,
      y: 0.55,
      componentId: 'washer_dosing_pumps',
      labelEn: 'Peristaltic Dosing Pumps',
      labelAr: 'مضخات المنظفات التمعجية',
      roleType: 'core',
    },
    {
      id: 'hotspot_conductivity',
      x: 0.50,
      y: 0.90,
      componentId: 'washer_conductivity_drain_sensor',
      labelEn: 'Conductivity Drain Sensor',
      labelAr: 'مستشعر ناقلية الشطف النهائي',
      roleType: 'core',
    },
  ],
};
