import React from 'react';
import { BookOpen, Clock, History, Calendar } from 'lucide-react';

export const GrammarGuide: React.FC = () => {
  return (
    <div className="w-full bg-indigo-900/80 border-2 border-indigo-400/30 rounded-3xl p-6 shadow-2xl space-y-6 text-white backdrop-blur-md">
      <div className="flex items-center gap-3 border-b border-indigo-800 pb-4">
        <span className="p-2 rounded-xl bg-yellow-400 text-indigo-950 font-black">
          <BookOpen className="w-6 h-6" />
        </span>
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-white">
            Իսպաներենի Անցյալ Ժամանակների Ուղեցույց (Guía de Pasados)
          </h2>
          <p className="text-xs sm:text-sm text-yellow-200">
            Pretérito Perfecto • Pretérito Indefinido • Pretérito Imperfecto
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Pretérito Perfecto */}
        <div className="p-5 rounded-2xl bg-indigo-950/90 border-2 border-yellow-400/50 flex flex-col justify-between shadow-lg">
          <div>
            <div className="flex items-center gap-2 mb-2 text-yellow-300">
              <Clock className="w-5 h-5" />
              <h3 className="font-black text-base">Pretérito Perfecto</h3>
            </div>
            <p className="text-xs text-yellow-100/90 mb-3 leading-relaxed">
              Օգտագործվում է գործողությունների համար, որոնք կատարվել են <strong className="text-white">դեռ չավարտված ժամանակահատվածում</strong> կամ կապված են ներկա պահի հետ:
            </p>
            <div className="p-3 rounded-xl bg-indigo-900/80 border border-yellow-400/30 mb-3 text-xs">
              <span className="font-bold text-yellow-300 block mb-1">Հուշող բառեր (Marcadores):</span>
              <ul className="list-disc list-inside text-indigo-100 space-y-0.5">
                <li>hoy (այսօր)</li>
                <li>esta mañana / tarde / semana</li>
                <li>este mes / año</li>
                <li>alguna vez / nunca / ya</li>
              </ul>
            </div>
          </div>
          <div className="text-[11px] font-mono font-bold p-2.5 rounded-lg bg-yellow-400 text-indigo-950 border border-yellow-300 shadow-sm">
            haber + participio (he, has, ha, hemos, habéis, han estudiado)
          </div>
        </div>

        {/* Pretérito Indefinido */}
        <div className="p-5 rounded-2xl bg-indigo-950/90 border-2 border-sky-400/50 flex flex-col justify-between shadow-lg">
          <div>
            <div className="flex items-center gap-2 mb-2 text-sky-300">
              <Calendar className="w-5 h-5" />
              <h3 className="font-black text-base">Pretérito Indefinido</h3>
            </div>
            <p className="text-xs text-sky-100/90 mb-3 leading-relaxed">
              Օգտագործվում է անցյալում <strong className="text-white">կոնկրետ ավարտված և սահմանափակված</strong> գործողությունների համար (հստակ ժամանակ):
            </p>
            <div className="p-3 rounded-xl bg-indigo-900/80 border border-sky-400/30 mb-3 text-xs">
              <span className="font-bold text-sky-300 block mb-1">Հուշող բառեր (Marcadores):</span>
              <ul className="list-disc list-inside text-indigo-100 space-y-0.5">
                <li>ayer / anoche (երեկ / երեկոյան)</li>
                <li>el año / mes / sábado pasado</li>
                <li>en 2020 / 2023 (տարեթիվ)</li>
                <li>hace dos años (երկու տարի առաջ)</li>
              </ul>
            </div>
          </div>
          <div className="text-[11px] font-mono font-black p-2.5 rounded-lg bg-sky-400 text-indigo-950 border border-sky-300 shadow-sm">
            estudié, jugaste, compró, vivimos, pusisteis, hablaron
          </div>
        </div>

        {/* Pretérito Imperfecto */}
        <div className="p-5 rounded-2xl bg-indigo-950/90 border-2 border-emerald-400/50 flex flex-col justify-between shadow-lg">
          <div>
            <div className="flex items-center gap-2 mb-2 text-emerald-300">
              <History className="w-5 h-5" />
              <h3 className="font-black text-base">Pretérito Imperfecto</h3>
            </div>
            <p className="text-xs text-emerald-100/90 mb-3 leading-relaxed">
              Օգտագործվում է անցյալում <strong className="text-white">կրկնվող սովորությունների</strong>, իրավիճակների, տարիքի և տևական վիճակների նկարագրության համար:
            </p>
            <div className="p-3 rounded-xl bg-indigo-900/80 border border-emerald-400/30 mb-3 text-xs">
              <span className="font-bold text-emerald-300 block mb-1">Հուշող բառեր (Marcadores):</span>
              <ul className="list-disc list-inside text-indigo-100 space-y-0.5">
                <li>antes (նախկինում)</li>
                <li>cuando era niño / de pequeño</li>
                <li>todos los días / veranos</li>
                <li>siempre / cada día</li>
              </ul>
            </div>
          </div>
          <div className="text-[11px] font-mono font-black p-2.5 rounded-lg bg-emerald-400 text-indigo-950 border border-emerald-300 shadow-sm">
            jugaba, vivía, comía, tenía, iba, era, veíamos
          </div>
        </div>
      </div>
    </div>
  );
};
