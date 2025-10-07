
import type { StyleOption, InspirationPreset } from './types';

export const ARABIC_DIALECTS: StyleOption[] = [
  { value: 'Colloquial', label: 'عامية' },
  { value: 'Egyptian', label: 'مصرية' },
  { value: 'Saudi', label: 'سعودية' },
  { value: 'Levantine', label: 'شامية' },
  { value: 'Gulf', label: 'خليجية' },
  { value: 'Maghrebi', label: 'مغاربية' },
  { value: 'Iraqi', label: 'عراقية' },
];

// FIX: Add missing constants for unused CameraStyleSelector component to resolve build errors.
export const CAMERA_MOVEMENTS: StyleOption[] = [
  { value: "static", label: "ثابت" },
  { value: "pan", label: "بان" },
  { value: "tilt", label: "إمالة" },
  { value: "dolly", label: "دوللي" },
  { value: "crane", label: "رافعة" },
];

export const CAMERA_ANGLES: StyleOption[] = [
  { value: "eye-level", label: "مستوى العين" },
  { value: "high-angle", label: "زاوية مرتفعة" },
  { value: "low-angle", label: "زاوية منخفضة" },
  { value: "dutch-angle", label: "زاوية هولندية" },
];

export const LIGHTING_STYLES: StyleOption[] = [
  { value: "natural", label: "طبيعي" },
  { value: "cinematic", label: "سينمائي" },
  { value: "commercial", label: "إعلانية" },
  { value: "studio", label: "استوديو" },
  { value: "product-focused", label: "للمنتجات" },
  { value: "beauty", label: "تجميلية" },
  { value: "clean", label: "نظيفة" },
  { value: "dramatic", label: "درامي" },
  { value: "soft", label: "ناعم" },
  { value: "hard", label: "حاد" },
  { value: "high-key", label: "إضاءة عالية" },
  { value: "low-key", label: "إضاءة منخفضة" },
  { value: "backlight", label: "إضاءة خلفية" },
  { value: "rembrandt", label: "إضاءة رامبرانت" },
  { value: "split", label: "إضاءة مقسومة" },
  { value: "golden-hour", label: "الساعة الذهبية" },
  { value: "blue-hour", label: "الساعة الزرقاء" },
  { value: "neon", label: "نيون" },
];

export const FILMING_STYLES: StyleOption[] = [
  { value: "cinematic", label: "سينمائي" },
  { value: "product-showcase", label: "عرض المنتج" },
  { value: "lifestyle", label: "أسلوب حياة" },
  { value: "fast-paced-editing", label: "مونتاج سريع" },
  { value: "vfx-heavy", label: "مؤثرات بصرية" },
  { value: "testimonial", label: "شهادة عميل" },
  { value: "macro-videography", label: "تصوير ماكرو" },
  { value: "documentary", label: "وثائقي" },
  { value: "handheld", label: "محمول باليد" },
  { value: "found-footage", label: "لقطات عثر عليها" },
];

// FIX: Add missing constants for unused SceneSettings component to resolve build errors.
export const COMMERCIAL_LOCATIONS: StyleOption[] = [
  { value: "", label: "اختر موقعًا" },
  { value: "modern-loft", label: "شقة عصرية فاخرة" },
  { value: "luxury-corporate-office", label: "مكتب شركة فاخر" },
  { value: "car-showroom", label: "صالة عرض سيارات" },
  { value: "minimalist-studio", label: "استوديو أبيض بسيط" },
  { value: "rooftop-city-view", label: "سطح بإطلالة على المدينة" },
  { value: "high-end-kitchen", label: "مطبخ حديث مجهز بالكامل" },
  { value: "modern-office", label: "مكتب عصري مفتوح" },
  { value: "industrial-warehouse", label: "مستودع صناعي واسع" },
  { value: "beach-sunset", label: "شاطئ عند غروب الشمس" },
  { value: "boutique-cafe", label: "مقهى أنيق" },
  { value: "luxury-hotel-lobby", label: "ردهة فندق فخم" },
  { value: "art-gallery", label: "معرض فني معاصر" },
  { value: "green-screen-studio", label: "استوديو كروما (شاشة خضراء)" },
  { value: "gym", label: "صالة ألعاب رياضية حديثة" },
  { value: "serene-garden", label: "حديقة هادئة ومنسقة" },
  { value: "urban-street", label: "شارع مدينة مزدحم بالأضواء" },
  { value: "cozy-bookstore", label: "مكتبة دافئة" },
  { value: "poolside", label: "منطقة مسبح فاخرة" },
  { value: "airport-terminal", label: "صالة مطار حديثة" },
  { value: "gourmet-restaurant", label: "مطعم راقٍ" },
  { value: "Other", label: "آخر (مخصص)" },
];

export const SCI_FI_LOCATIONS: StyleOption[] = [
  { value: "starship-bridge", label: "جسر سفينة فضائية" },
  { value: "cyberpunk-alley", label: "زقاق مدينة سايبربانك مضاء بالنيون" },
  { value: "bioluminescent-jungle", label: "غابة فضائية ذات إضاءة حيوية" },
  { value: "martian-colony", label: "قبة مستعمرة على المريخ" },
  { value: "derelict-space-station", label: "محطة فضاء مهجورة" },
  { value: "dyson-sphere-interior", label: "داخل مجال دايسون" },
  { value: "gas-giant-floating-islands", label: "جزر عائمة فوق عملاق غازي" },
  { value: "crystalline-caves", label: "كهوف بلورية على كوكب خارج المجموعة الشمسية" },
  { value: "generation-ship-engine-room", label: "غرفة محرك سفينة أجيال" },
  { value: "holographic-simulation-chamber", label: "غرفة محاكاة هولوغرافية" },
  { value: "ancient-alien-ruins", label: "أطلال حضارة فضائية قديمة" },
  { value: "multi-species-spaceport-market", label: "سوق في ميناء فضائي متعدد الأجناس" },
  { value: "sci-fi-lab", label: "مختبر مستقبلي" },
];

export const INSPIRATION_PRESETS: InspirationPreset[] = [
  { id: 'preset-1', title: 'شاب في العمل', description: 'شاب مصري في مكتب حديث، يرفع نظره عن شاشة الكمبيوتر وينظر مباشرة إلى الكاميرا بابتسامة واثقة.', characters: [{ name: 'شاب', description: 'موظف في العشرينيات من عمره، يرتدي ملابس عصرية' }] },
  { id: 'preset-2', title: 'فلاح في الحقل', description: 'فلاح مصري مسن يجلس على حافة حقله الأخضر وقت الغروب، يرتشف الشاي من كوب زجاجي وينظر إلى الكاميرا بهدوء ورضا.', characters: [{ name: 'فلاح', description: 'رجل مسن يرتدي جلبابًا بسيطًا، وجهه تظهر عليه علامات العمل في الشمس' }] },
  { id: 'preset-3', title: 'أم وأبناؤها', description: 'أم مصرية تجلس مع أطفالها حول طاولة خشبية، تساعدهم في واجباتهم المدرسية، ثم ترفع نظرها نحو الكاميرا بابتسامة حنونة.', characters: [{ name: 'أم', description: 'سيدة في الثلاثينيات، تبدو صبورة وحنونة' }, { name: 'طفل', description: 'طفل في سن المدرسة الابتدائية' }] },
  { id: 'preset-4', title: 'رجل أعمال', description: 'رجل أعمال يرتدي بدلة أنيقة يقف في شرفة تطل على نيل القاهرة ليلاً، ينظر إلى الأفق ثم يلتفت إلى الكاميرا بنظرة طموحة.', characters: [{ name: 'رجل أعمال', description: 'رجل في الأربعينيات، يرتدي بدلة أنيقة وذو مظهر جاد' }] },
  { id: 'preset-5', title: 'بائع في السوق', description: 'بائع في سوق خان الخليلي يعرض بضاعته الملونة، يبتسم للكاميرا ويدعوها للاقتراب.', characters: [{ name: 'بائع', description: 'رجل مرح في سوق خان الخليلي، يرتدي ملابس تقليدية' }] },
  { id: 'preset-6', title: 'جدة تحكي قصة', description: 'جدة تجلس على أريكة قديمة، تحكي قصة لحفيدتها الصغيرة التي تنظر إليها باهتمام، ثم تنظر الجدة للكاميرا وتغمز.', characters: [{ name: 'جدة', description: 'سيدة مسنة ذات وجه طيب' }, { name: 'حفيدة', description: 'طفلة صغيرة تستمع باهتمام' }] },
  { id: 'preset-7', title: 'صياد على مركب', description: 'صياد على مركب صغير في النيل فجراً، يلقي شبكته ثم ينظر إلى الكاميرا بوجه هادئ.', characters: [{ name: 'صياد', description: 'رجل يعمل بجد، تظهر على ملامحه آثار الشمس' }] },
  { id: 'preset-8', title: 'طبيب في عيادته', description: 'طبيب يخلع نظارته الطبية ويفرك عينيه بتعب في نهاية يوم عمل طويل، ثم ينظر للكاميرا بابتسامة مرهقة ولكنها مطمئنة.', characters: [{ name: 'طبيب', description: 'رجل في منتصف العمر يرتدي معطفًا أبيض' }] },
  { id: 'preset-9', title: 'شيف في مطبخه', description: 'شيف في مطبخ مطعم مزدحم، يضع اللمسات الأخيرة على طبق فني، ثم ينظر للكاميرا بفخر.', characters: [{ name: 'شيف', description: 'يرتدي زي الشيف، ويبدو مركزاً ومبدعاً' }] },
  { id: 'preset-10', title: 'مدرسة في الفصل', description: 'مدرسة تشرح درساً بحماس لطلابها، تلتفت فجأة وتنظر للكاميرا وكأنها تشاركها سراً.', characters: [{ name: 'مدرسة', description: 'سيدة تبدو شغوفة بعملها' }] },
  { id: 'preset-11', title: 'مهندسة في موقع بناء', description: 'مهندسة ترتدي خوذة أمان تقف في موقع بناء، تراجع المخططات ثم تنظر للكاميرا بثقة.', characters: [{ name: 'مهندسة', description: 'امرأة واثقة ترتدي خوذة وملابس موقع' }] },
  { id: 'preset-12', title: 'فنان في مرسمه', description: 'فنان تشكيلي يقف أمام لوحته، يضيف لمسة لونية بفرشاته ثم يلتفت للكاميرا بنظرة تأمل.', characters: [{ name: 'فنان', description: 'شخص ذو مظهر بوهيمي وملابسه ملطخة بالألوان' }] },
  { id: 'preset-13', title: 'صانع فخار', description: 'حرفي يعمل على عجلة الفخار، يشكل قطعة طينية بمهارة، يرفع يديه الملطختين بالطين وينظر للكاميرا مبتسماً.', characters: [{ name: 'حرفي', description: 'رجل يعمل بيديه، يرتدي ملابس بسيطة' }] },
  { id: 'preset-14', title: 'أصدقاء في مقهى', description: 'مجموعة شباب يضحكون ويتحدثون في مقهى بلدي، أحدهم يلاحظ الكاميرا وينظر إليها مباشرة وهو يضحك.', characters: [{ name: 'شاب', description: 'أحد أفراد مجموعة أصدقاء في مقهى' }] },
  { id: 'preset-15', title: 'سائق تاكسي', description: 'سائق تاكسي في شوارع القاهرة المزدحمة، ينظر في مرآة الرؤية الخلفية مباشرة إلى الكاميرا ويومئ برأسه.', characters: [{ name: 'سائق تاكسي', description: 'رجل في منتصف العمر يعرف شوارع المدينة' }] },
  { id: 'preset-16', title: 'لاعبة رياضية', description: 'لاعبة رياضية في صالة ألعاب رياضية، تأخذ نفساً عميقاً بعد تمرين شاق، تنظر للكاميرا بعزيمة.', characters: [{ name: 'لاعبة رياضية', description: 'امرأة قوية ترتدي ملابس رياضية' }] },
  { id: 'preset-17', title: 'عازف عود', description: 'عازف عود يجلس في شرفة تطل على حارة قديمة، يعزف لحناً شجياً ثم يرفع عينيه نحو الكاميرا.', characters: [{ name: 'عازف', description: 'رجل شغوف بالموسيقى' }] },
  { id: 'preset-18', title: 'عائلة على الشاطئ', description: 'عائلة مصرية تستمتع بيوم على شاطئ الإسكندرية، الأب يداعب طفله الصغير ثم ينظران معاً نحو الكاميرا ويضحكان.', characters: [{ name: 'أب', description: 'رجل سعيد يلعب مع طفله' }, { name: 'طفل', description: 'طفل صغير يضحك بسعادة' }] },
  { id: 'preset-19', title: 'بدوية في الصحراء', description: 'امرأة بدوية تجلس أمام خيمتها في الصحراء، تنسج سجادة يدوياً، ترفع نظرها وتنظر للكاميرا بحكمة.', characters: [{ name: 'امرأة بدوية', description: 'ترتدي ملابس تقليدية وتظهر على وجهها الحكمة' }] },
  { id: 'preset-20', title: 'طفل يطير طائرة ورقية', description: 'طفل صغير يركض بسعادة على سطح منزل قديم وهو يطير طائرة ورقية، يلتفت وينظر للكاميرا بابتسامة بريئة.', characters: [{ name: 'طفل', description: 'طفل مليء بالبهجة والبراءة' }] },
  { id: 'preset-21', title: 'صيدلانية', description: 'صيدلانية تقف خلف المنضدة في صيدلية مضاءة جيداً، تسلم دواء لمريض ثم تنظر للكاميرا بمهنية.', characters: [{ name: 'صيدلانية', description: 'امرأة محترفة في معطف أبيض' }] },
  { id: 'preset-22', title: 'مذيع أخبار', description: 'مذيع في استوديو الأخبار، ينهي قراءة النشرة وينظر مباشرة إلى عدسة الكاميرا بنظرة جادة.', characters: [{ name: 'مذيع', description: 'رجل ذو مظهر أنيق وجاد' }] },
  { id: 'preset-23', title: 'محامية في المحكمة', description: 'محامية ترتدي روب المحاماة، تقف بثقة في قاعة المحكمة، تلتفت وتنظر للكاميرا بنظرة حادة.', characters: [{ name: 'محامية', description: 'امرأة قوية وواثقة في روب المحاماة' }] },
  { id: 'preset-24', title: 'عامل بناء', description: 'عامل بناء يأخذ استراحة، يجلس على سقالة ويشرب الماء، يمسح العرق عن جبينه وينظر للكاميرا.', characters: [{ name: 'عامل', description: 'رجل قوي يعمل بجد تحت الشمس' }] },
  { id: 'preset-25', title: 'مرشد سياحي', description: 'مرشد سياحي يشرح تاريخ أثر فرعوني لمجموعة من السياح، يلتفت وينظر للكاميرا بابتسامة ترحيبية.', characters: [{ name: 'مرشد سياحي', description: 'شخص مثقف وودود' }] },
  { id: 'preset-26', title: 'خباز في فرنه', description: 'خباز يخرج الخبز الساخن من فرن بلدي، رائحة الخبز تملأ المكان، ينظر للكاميرا بفخر وهو يحمل رغيفاً.', characters: [{ name: 'خباز', description: 'رجل بسيط وفخور بعمله' }] },
  { id: 'preset-27', title: 'موظفة بنك', description: 'موظفة بنك تعد النقود، ترفع رأسها وتنظر للكاميرا بابتسامة احترافية.', characters: [{ name: 'موظفة بنك', description: 'امرأة ذات مظهر مهني' }] },
  { id: 'preset-28', title: 'أمين مكتبة', description: 'أمين مكتبة في مكتبة الإسكندرية يقف بين أرفف الكتب الشاهقة، يضع كتاباً في مكانه ثم ينظر للكاميرا بهدوء.', characters: [{ name: 'أمين مكتبة', description: 'رجل هادئ ومثقف' }] },
  { id: 'preset-29', title: 'بائع عصير قصب', description: 'بائع عصير قصب يدير ماكينته القديمة، يقدم كوباً من العصير ثم ينظر للكاميرا بانتعاش.', characters: [{ name: 'بائع', description: 'رجل بسيط يقدم مشروباً منعشاً' }] },
  { id: 'preset-30', title: 'زوجان حديثان', description: 'زوجان حديثان يسيران يداً بيد على كورنيش النيل، يتبادلان نظرة حب ثم يلتفتان معاً نحو الكاميرا ويبتسمان.', characters: [{ name: 'زوج', description: 'شاب في بداية حياته الزوجية' }, { name: 'زوجة', description: 'شابة سعيدة' }] },
  { id: 'preset-31', title: 'غضب الرجل الأخضر', description: 'في زقاق مظلم وممطر، يتحول عالم هادئ إلى وحش أخضر ضخم. يمزق ملابسه، وتتوهج عيناه بغضب شديد، ثم ينظر مباشرة إلى الكاميرا ويزأر بقوة تهز الشاشة.', characters: [{ name: 'الرجل الأخضر', description: 'وحش ضخم مفتول العضلات بجلد أخضر، يرتدي بقايا بنطال ممزق، تعابير وجهه تظهر غضباً جامحاً.' }] },
  { id: 'preset-32', title: 'هبوط الرجل الحديدي', description: 'يهبط الرجل الحديدي بقوة على سطح ناطحة سحاب، محدثاً شرراً عند تلامس معدنه بالأرض. تنفتح خوذته لتكشف عن وجه مبتسم وواثق، ثم يغمز للكاميرا.', characters: [{ name: 'الرجل الحديدي', description: 'رجل يرتدي بدلة مدرعة عالية التقنية باللونين الأحمر والذهبي، مع مفاعل قوسي متوهج في صدره.' }] },
  { id: 'preset-33', title: 'انطلاق مازنجر زد', description: 'يخرج مازنجر زد من مخبئه تحت الماء، قطرات الماء تتناثر من هيكله المعدني العملاق. تستقر عيناه الصفراوان المتوهجتان على الكاميرا بنظرة حازمة استعداداً للمعركة.', characters: [{ name: 'مازنجر زد', description: 'روبوت عملاق مصنوع من السبيكة الخارقة "زد"، لونه أسود وأزرق وفضي، مع أجنحة حمراء وصدرية على شكل حرف V.' }] },
  { id: 'preset-34', title: 'سبايدرمان فوق المدينة', description: 'سبايدرمان يجلس القرفصاء على حافة مبنى مرتفع، يطل على شوارع المدينة المزدحمة ليلاً. يلتفت رأسه فجأة نحو الكاميرا، وعدسات قناعه البيضاء تتسع قليلاً كأنه فوجئ بوجودها.', characters: [{ name: 'سبايدرمان', description: 'شاب يرتدي زياً باللونين الأحمر والأزرق مع تصميم شبكة عنكبوت، يتمتع برشاقة وقوة خارقة.' }] },
  { id: 'preset-35', title: 'نظرة المرأة الخارقة', description: 'تقف المرأة الخارقة في وسط ساحة معركة قديمة، سيفها في يدها ودرعها مرفوع. تنظر مباشرة إلى الكاميرا بعيون تملؤها الحكمة والقوة، وتومئ برأسها بتصميم.', characters: [{ name: 'المرأة الخارقة', description: 'أميرة محاربة من الأمازون، ترتدي درعاً ذهبياً وأحمر، معصميها مزينان بأساور فضية، وتتمتع بقوة لا مثيل لها.' }] },
];
