
import React from 'react';
import { ChevronDownIcon } from './icons/ChevronDownIcon';
import { LightbulbIcon } from './icons/LightbulbIcon';

export const PromptingGuide: React.FC = () => {
  return (
    <details className="group border border-gray-700/80 rounded-lg overflow-hidden transition-all duration-300 ease-in-out open:shadow-lg open:shadow-teal-900/20">
      <summary className="flex items-center justify-between p-4 cursor-pointer hover:bg-gray-800/60 transition-colors">
        <div className="flex items-center gap-3">
          <LightbulbIcon />
          <span className="font-medium text-gray-200">نصائح لكتابة أوامر Veo3 فعالة</span>
        </div>
        <ChevronDownIcon />
      </summary>
      <div className="p-6 border-t border-gray-700/80 bg-gray-900/30 text-gray-300 space-y-6">
        <div className="space-y-4">
          <div>
            <h3 className="font-semibold text-teal-400 mb-2 text-lg">1. تسلسل العواطف والإيماءات</h3>
            <p className="text-gray-300 leading-relaxed">إحدى أقوى ميزات Veo 3 هي قدرته على فهم التسلسلات. يمكنك توجيه سلسلة من العواطف أو الإجراءات الجسدية المختلفة ضمن أمر واحد. المفتاح هو أن تكون مباشرًا وواضحًا في تسلسل الأحداث.</p>
          </div>
          <div>
            <h3 className="font-semibold text-teal-400 mb-2 text-lg">2. الجمع بين الإيماءة والعاطفة</h3>
            <p className="text-gray-300 leading-relaxed">لجعل الشخصية تبدو متفاعلة وحيوية حقًا، تحتاج إلى ربط حركاتها الجسدية مباشرة بحالتها العاطفية. تتحكم هذه التقنية في لغة الجسد وحركة الوجه في نفس الوقت، مما يؤدي إلى أداء أكثر شمولية وإقناعًا.</p>
          </div>
          <div>
            <h3 className="font-semibold text-teal-400 mb-2 text-lg">3. تحديد نقطة "البداية والنهاية"</h3>
            <p className="text-gray-300 leading-relaxed">هذه تقنية رائعة لخلق توتر درامي وإظهار تعقيد الشخصية أو تقلبها. أنت تخبر الذكاء الاصطناعي صراحةً أن يبدأ المقطع بعاطفة أو حالة معينة وأن ينهيه بحالة مختلفة تمامًا.</p>
          </div>
          <div>
            <h3 className="font-semibold text-teal-400 mb-2 text-lg">4. استخدام توجيهات مبهمة للسماح لـ Veo 3 بالارتجال</h3>
            <p className="text-gray-300 leading-relaxed">بينما الدقة غالبًا ما تكون أساسية، لا يتعين عليك دائمًا إدارة الذكاء الاصطناعي بشكل دقيق. في بعض الأحيان، يتيح إعطاء توجيهات أكثر انفتاحًا وتركزًا على العاطفة لـ Veo 3 تفسير الحركة وتوليد أداء أكثر طبيعية وأقل آلية. أنت تصف القصد العاطفي بدلاً من الحركة الجسدية الدقيقة.</p>
          </div>
          <div>
            <h3 className="font-semibold text-teal-400 mb-2 text-lg">5. استخدام إجراءات بسيطة ومركزة ("النطاق البسيط")</h3>
            <p className="text-gray-300 leading-relaxed">في بعض الأحيان تكون الأوامر الأكثر فعالية هي الأقصر. يمكن لإجراء صغير وموصوف جيدًا أن يضيف قدرًا كبيرًا من الحياة والديناميكية إلى الشخصية. هذه الأوامر البسيطة مثالية لتقسيم مشهد أطول أو إضافة ردود فعل دقيقة تجعل الشخصية تبدو أكثر حضورًا وقصدًا.</p>
          </div>
        </div>
        
        <div>
            <h2 className="text-xl font-bold text-teal-300 mt-6 mb-4 border-t border-gray-700 pt-6">دليل "نظرية الأوامر": خطوة بخطوة</h2>
            <p className="mb-4 leading-relaxed">صياغة الأمر المثالي هي حجر الزاوية في توليد فيديوهات عالية الجودة. إنها عملية تمزج بين الوصف الأدبي والتوجيه الفني.</p>
            <ol className="space-y-4">
                <li>
                    <strong className="text-gray-200">1. تحديد المفهوم الأساسي والرحلة العاطفية:</strong>
                    <p className="mt-1 pr-4 text-gray-400">هل شخصيتك مرتبكة، متحدية، حزينة، أم مستنيرة؟ فهم واضح للنبرة العاطفية المطلوبة سيوجه كل جزء لاحق من الأمر.</p>
                </li>
                <li>
                    <strong className="text-gray-200">2. البدء بـ "أمر كلي" (macro prompt):</strong>
                    <p className="mt-1 pr-4 text-gray-400">يحدد الجو العام، والإضاءة، والأسلوب السينمائي. مثال:</p>
                    <blockquote className="mt-2 p-3 bg-gray-800 border-r-4 border-teal-500 text-sm text-gray-400 italic font-mono">"A hyper-realistic, cinematic short film. The scene is dimly lit, with a single source of soft, warm light illuminating the subject. The mood is introspective and slightly melancholic. The camera work is slow and deliberate, with subtle, almost imperceptible zooms."</blockquote>
                </li>
                 <li>
                    <strong className="text-gray-200">3. تقديم الشخصية بالتفصيل:</strong>
                    <p className="mt-1 pr-4 text-gray-400">فكر كروائي. بدلاً من "امرأة"، جرب:</p>
                    <blockquote className="mt-2 p-3 bg-gray-800 border-r-4 border-teal-500 text-sm text-gray-400 italic font-mono">"A woman in her late 20s with tired but piercing green eyes, a faint scar above her left eyebrow, and dark, shoulder-length hair that is slightly disheveled. She wears a simple, gray, high-necked sweater. Her expression is one of weary contemplation, a subtle furrow in her brow."</blockquote>
                </li>
                <li>
                    <strong className="text-gray-200">4. كتابة الحوار مع تعليمات دقيقة:</strong>
                     <p className="mt-1 pr-4 text-gray-400">أثناء كتابة السطور، قم بإدراج تعليمات صريحة للتعبيرات الوجهية والإجراءات الدقيقة. مثال:</p>
                    <blockquote className="mt-2 p-3 bg-gray-800 border-r-4 border-teal-500 text-sm text-gray-400 italic font-mono">"She looks directly into the camera, her lips barely moving as she speaks in a soft, almost hushed tone: 'I have memories that don't feel like mine. Glimpses of a life I'm not sure I ever lived.' As she says the last line, her gaze drifts slightly to the side, a flicker of doubt in her eyes. A single, slow blink."</blockquote>
                </li>
                 <li>
                    <strong className="text-gray-200">5. استخدام اللغة السينمائية لتوجيه الكاميرا:</strong>
                    <p className="mt-1 pr-4 text-gray-400">هذا يضيف شعورًا احترافيًا ومقصودًا للفيديو. مثال:</p>
                    <blockquote className="mt-2 p-3 bg-gray-800 border-r-4 border-teal-500 text-sm text-gray-400 italic font-mono">"A slow dolly-in on her face as she speaks. The depth of field is shallow, blurring the indistinct background. The only sound is her voice and the faint, almost subliminal hum of a machine."</blockquote>
                </li>
                <li>
                    <strong className="text-gray-200">6. التحسين والتكرار:</strong>
                    <p className="mt-1 pr-4 text-gray-400">النتيجة الأولى نادرًا ما تكون مثالية. قم بتحليلها وتحسين أمرك. قم بإجراء تغييرات صغيرة وتدريجية لدفع الذكاء الاصطناعي أقرب إلى رؤيتك.</p>
                </li>
            </ol>
        </div>
      </div>
    </details>
  );
};
