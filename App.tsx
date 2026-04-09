
import React, { useState, useRef, useMemo, useEffect } from 'react';
import { Layout } from './components/Layout';
import { AppMode, ClerkProfile, ClientProfile, SuggestionResult, Product } from './types';
import { getPharmacyAdvice } from './services/geminiService';

const CIMED_CATALOG: Product[] = [
  // Gripe e Respiratório
  { id: 'c1', name: 'Cimegripe 20 Cápsulas', category: 'Gripe e Resfriado', price: 17.80, stock: 54, description: 'Alívio completo de febre, dor e congestão nasal.' },
  { id: 'c50', name: 'Cimegripe 77 Líquido 100ml', category: 'Gripe e Resfriado', price: 19.90, stock: 25, description: 'Fórmula líquida para alívio rápido de sintomas gripais.' },
  { id: 'c7', name: 'Ambroxol Xarope Adulto', category: 'Tosse e Catarro', price: 19.20, stock: 15, description: 'Expectorante para facilitar a eliminação de secreções pulmonares.' },
  { id: 'c11', name: 'Sinustrat Descongestionante', category: 'Respiratório', price: 16.50, stock: 30, description: 'Alívio rápido da congestão nasal e coriza.' },
  { id: 'c21', name: 'Sorimed Spray Nasal', category: 'Higiene Nasal', price: 12.40, stock: 45, description: 'Solução para limpeza e hidratação das narinas.' },
  { id: 'c25', name: 'Carbocisteína Cimed Xarope', category: 'Tosse e Catarro', price: 18.90, stock: 22, description: 'Fluidifica o muco, facilitando a expectoração.' },
  { id: 'c27', name: 'Acetilcisteína 600mg (16 Env)', category: 'Respiratório', price: 34.50, stock: 18, description: 'Mucolítico potente para secreções densas.' },
  { id: 'c30', name: 'Acebrofilina Adulto 120ml', category: 'Respiratório', price: 24.90, stock: 12, description: 'Broncodilatador para asma e bronquite.' },
  { id: 'c54', name: 'Soro Fisiológico Cimed 500ml', category: 'Higiene', price: 8.90, stock: 100, description: 'Para nebulização, limpeza de ferimentos e lentes.' },

  // Dor e Inflamação
  { id: 'c4', name: 'Dipirona Cimed 500mg (10 cpr)', category: 'Dor e Febre', price: 4.90, stock: 120, description: 'Analgésico e antitérmico clássico.' },
  { id: 'c31', name: 'Paracetamol 750mg (10 cpr)', category: 'Dor e Febre', price: 8.50, stock: 90, description: 'Dose forte para dor intensa e febre.' },
  { id: 'c6', name: 'Nevralgex 30 Comprimidos', category: 'Dor Muscular', price: 15.90, stock: 40, description: 'Relaxante muscular para tensões e torcicolos.' },
  { id: 'c14', name: 'Nimesulida Cimed 100mg', category: 'Anti-inflamatório', price: 14.20, stock: 65, description: 'Para inflamações agudas e dores articulares.' },
  { id: 'c32', name: 'Ibuprofeno Cimed 600mg', category: 'Anti-inflamatório', price: 16.90, stock: 35, description: 'Alívio de dor de dente e cólicas.' },
  { id: 'c19', name: 'Diclofenaco Dietilamônio Gel', category: 'Tópico', price: 12.60, stock: 28, description: 'Gel para massagem em áreas inflamadas.' },

  // Digestão e Estômago
  { id: 'c13', name: 'Gastrogel Suspensão 240ml', category: 'Digestão', price: 24.90, stock: 20, description: 'Antiacido para azia e queimação.' },
  { id: 'c33', name: 'Omeprazol Cimed 20mg', category: 'Estômago', price: 18.20, stock: 50, description: 'Protetor gástrico para gastrite e refluxo.' },
  { id: 'c34', name: 'Simeticona Cimed Gotas', category: 'Digestão', price: 11.90, stock: 45, description: 'Alívio rápido de gases e estufamento.' },
  { id: 'c35', name: 'Bisacodil Cimed (Laxante)', category: 'Digestão', price: 9.50, stock: 30, description: 'Para tratamento da prisão de ventre.' },
  { id: 'c36', name: 'Hidróxido de Magnésio Cimed', category: 'Digestão', price: 13.80, stock: 25, description: 'Laxante suave e antiácido.' },
  { id: 'c45', name: 'Dramimed 50mg (10 cpr)', category: 'Enjoo', price: 12.80, stock: 30, description: 'Para náuseas, vômitos e enjoo de viagens.' },

  // Alergia e Pele
  { id: 'c5', name: 'Loratadina Cimed 10mg', category: 'Alergia', price: 13.40, stock: 35, description: 'Antialérgico que não causa sono.' },
  { id: 'c58', name: 'Desloratadina Cimed 5mg', category: 'Alergia', price: 22.90, stock: 20, description: 'Alívio prolongado de sintomas alérgicos.' },
  { id: 'c8', name: 'Cimecort Creme 30g', category: 'Dermatológico', price: 21.50, stock: 12, description: 'Para micoses e inflamações de pele.' },
  { id: 'c37', name: 'Cetoconazol Creme 20g', category: 'Dermatológico', price: 14.90, stock: 20, description: 'Antifúngico para micoses de pele.' },
  { id: 'c52', name: 'Terbinafina Creme 20g', category: 'Dermatológico', price: 18.50, stock: 15, description: 'Tratamento de frieira e pé de atleta.' },
  { id: 'c53', name: 'Clotrimazol Creme 20g', category: 'Dermatológico', price: 11.20, stock: 25, description: 'Tratamento de micoses e candidíase externa.' },
  { id: 'c18', name: 'Neomicina + Bacitracina', category: 'Dermatológico', price: 10.80, stock: 50, description: 'Pomada antibiótica para cortes.' },

  // Vitaminas e Saúde (Lavitan)
  { id: 'c2', name: 'Lavitan A-Z 60 Drágeas', category: 'Multivitamínico', price: 32.90, stock: 22, description: 'Energia e imunidade diária.' },
  { id: 'c40', name: 'Lavitan Mulher 60 Cáps', category: 'Multivitamínico', price: 34.90, stock: 18, description: 'Vitaminas focadas na saúde feminina.' },
  { id: 'c41', name: 'Lavitan Homem 60 Cáps', category: 'Multivitamínico', price: 34.90, stock: 15, description: 'Vigor e imunidade masculina.' },
  { id: 'c46', name: 'Lavitan Sênior 50+ 60 Cáps', category: 'Multivitamínico', price: 38.90, stock: 12, description: 'Suporte nutricional para idosos.' },
  { id: 'c47', name: 'Lavitan Kids Melancia (Gummy)', category: 'Infantil', price: 29.90, stock: 20, description: 'Vitaminas em goma para crianças.' },
  { id: 'c12', name: 'Lavitan Vitamina C 1g (Eferv)', category: 'Imunidade', price: 12.90, stock: 60, description: 'Reforço rápido de vitamina C.' },
  { id: 'c17', name: 'Lavitan Melatonina (C/ 30)', category: 'Sono', price: 39.90, stock: 15, description: 'Auxilia na indução e qualidade do sono.' },
  { id: 'c42', name: 'Lavitan Bio Complex', category: 'Premium', price: 49.90, stock: 10, description: 'Minerais quelatos de alta absorção.' },

  // Saúde Íntima e Vermífugos
  { id: 'c39', name: 'Fluconazol Cimed 150mg', category: 'Saúde Feminina', price: 7.90, stock: 55, description: 'Tratamento de candidíase em dose única.' },
  { id: 'c51', name: 'Isoconazol Creme Vaginal', category: 'Saúde Feminina', price: 26.80, stock: 10, description: 'Antifúngico ginecológico com aplicadores.' },
  { id: 'c49', name: 'Dermafeme Sabonete Íntimo', category: 'Higiene', price: 16.90, stock: 24, description: 'Higiene íntima diária com pH equilibrado.' },
  { id: 'c15', name: 'Albendazol Cimed 400mg', category: 'Vermífugo', price: 7.50, stock: 80, description: 'Tratamento contra diversos tipos de vermes.' },
  { id: 'c44', name: 'Secnidazol Cimed 1000mg', category: 'Vermífugo', price: 14.20, stock: 40, description: 'Para amebíase e giardíase.' },

  // Higiene e Bem-Estar
  { id: 'c10', name: 'Xô Inseto Spray 200ml', category: 'Repelente', price: 28.90, stock: 25, description: 'Proteção contra mosquitos (Dengue).' },
  { id: 'c3', name: 'Carmed Fini Beijos', category: 'Cuidado Labial', price: 26.50, stock: 8, description: 'Hidratante labial com aroma Fini.' },
  { id: 'c48', name: 'K-Med Gel Lubrificante 50g', category: 'Bem-Estar', price: 15.40, stock: 18, description: 'Lubrificante íntimo à base de água.' },
  { id: 'c56', name: 'Curativos Cimed (C/ 10)', category: 'Primeiros Socorros', price: 3.50, stock: 50, description: 'Proteção para pequenos ferimentos.' },
  { id: 'c57', name: 'Álcool em Gel Xô Inseto', category: 'Higiene', price: 12.90, stock: 30, description: 'Higienização das mãos com proteção.' }
];

type ViewTab = 'landing' | 'consult' | 'catalog' | 'vendaPlus' | 'training' | 'incentives' | 'benefits' | 'howItWorks' | 'differentials' | 'terms' | 'privacy' | 'help';

export default function App() {
  const [viewTab, setViewTab] = useState<ViewTab>('landing');
  const [mode, setMode] = useState<AppMode>(AppMode.STANDARD);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SuggestionResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [catalog, setCatalog] = useState<Product[]>(CIMED_CATALOG);
  const [searchTerm, setSearchTerm] = useState('');
  const [showSymptomsTooltip, setShowSymptomsTooltip] = useState(false);

  const [clerk, setClerk] = useState<ClerkProfile>({
    name: 'João',
    experience: 'iniciante',
    location: 'São Paulo',
    pharmacyType: 'popular'
  });

  const [clientInput, setClientInput] = useState<ClientProfile>({
    symptoms: '',
    ageProfile: 'Adulto',
    notes: ''
  });

  const filteredCatalog = useMemo(() => {
    return catalog.filter(p => 
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
      p.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.description.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [catalog, searchTerm]);

  const handleConsult = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientInput.symptoms.trim()) return;

    setLoading(true);
    setError(null);
    setShowSymptomsTooltip(false);
    try {
      const data = await getPharmacyAdvice(mode, clerk, clientInput, catalog);
      setResult(data);
      setViewTab('consult');
    } catch (err) {
      setError("Erro na conexão com a IA. Tente novamente.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const renderDifferentialsPage = () => (
    <div className="animate-in fade-in duration-500 space-y-12 pb-24 text-left">
      <div className="text-center space-y-4 pt-8">
        <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-[#FFD100]">Diferenciais de Mercado</h2>
        <p className="text-4xl md:text-5xl font-black text-slate-800 tracking-tighter leading-none">Por que o <span className="text-[#003399]">PharmaPro</span> é único?</p>
        <p className="text-slate-500 font-medium max-w-2xl mx-auto text-center">Nossa tecnologia não é apenas um chat, é uma arma estratégica de faturamento.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
         <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm hover:shadow-2xl transition-all group">
            <div className="w-14 h-14 bg-[#003399] rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:rotate-12 transition-transform">💎</div>
            <h3 className="text-xl font-black text-[#003399] mb-4">Motor Gemini 3 Pro Elite</h3>
            <p className="text-slate-500 font-medium leading-relaxed">
               Utilizamos a versão mais avançada da IA do Google, otimizada especificamente com a linguagem técnica do varejo farmacêutico brasileiro. Respostas em milissegundos com precisão clínica.
            </p>
         </div>
         <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm hover:shadow-2xl transition-all group">
            <div className="w-14 h-14 bg-[#FFD100] rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:rotate-12 transition-transform">💊</div>
            <h3 className="text-xl font-black text-[#003399] mb-4">DNA Cimed Integrado</h3>
            <p className="text-slate-500 font-medium leading-relaxed">
               Diferente de IAs genéricas, o PharmaPro "pensa" como a Cimed. Ele conhece cada gramatura do Lavitan, cada aroma do Carmed e sabe exatamente quando sugerir o Cimegripe ideal.
            </p>
         </div>
         <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm hover:shadow-2xl transition-all group">
            <div className="w-14 h-14 bg-indigo-600 rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:rotate-12 transition-transform">🧠</div>
            <h3 className="text-xl font-black text-[#003399] mb-4">Neuro-Scripts Persuasivos</h3>
            <p className="text-slate-500 font-medium leading-relaxed">
               Não entregamos apenas nomes de remédios. Entregamos o argumento psicológico que remove a barreira do preço e foca no benefício imediato da saúde e prevenção.
            </p>
         </div>
         <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm hover:shadow-2xl transition-all group">
            <div className="w-14 h-14 bg-emerald-600 rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:rotate-12 transition-transform">🚀</div>
            <h3 className="text-xl font-black text-[#003399] mb-4">Aceleração de Carreira</h3>
            <p className="text-slate-500 font-medium leading-relaxed">
               Um balconista com PharmaPro performa como um profissional com 10 anos de experiência. É a ferramenta definitiva para quem quer ser o destaque na sua unidade.
            </p>
         </div>
      </div>

      <div className="bg-[#003399] p-12 md:p-20 rounded-[4rem] text-white overflow-hidden relative">
         <div className="absolute top-0 right-0 w-1/2 h-full bg-[#FFD100] opacity-5 -skew-x-12 translate-x-20"></div>
         <div className="relative z-10 grid md:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
               <h3 className="text-4xl font-black tracking-tight leading-tight">O Fim das Oportunidades Perdidas.</h3>
               <p className="text-blue-100 text-lg opacity-80">Quantas vezes você deixou de vender uma vitamina porque não sabia como abordar? O PharmaPro elimina a dúvida e te dá segurança total.</p>
               <div className="flex gap-4">
                  <div className="flex-1 bg-white/10 p-6 rounded-3xl border border-white/10">
                     <span className="block text-3xl font-black text-[#FFD100] mb-1">0%</span>
                     <span className="text-[10px] font-black uppercase tracking-widest text-blue-200">Custo para o Usuário</span>
                  </div>
                  <div className="flex-1 bg-white/10 p-6 rounded-3xl border border-white/10">
                     <span className="block text-3xl font-black text-[#FFD100] mb-1">100%</span>
                     <span className="text-[10px] font-black uppercase tracking-widest text-blue-200">Focado em Performance</span>
                  </div>
               </div>
            </div>
            <div className="bg-white p-8 rounded-[3rem] text-slate-900 shadow-3xl transform rotate-2">
               <p className="text-[#003399] font-black text-xs uppercase tracking-widest mb-6">Case de Sucesso • Rede Popular</p>
               <div className="space-y-6">
                  <div className="flex items-center gap-4">
                     <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center text-xl">🛒</div>
                     <div>
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tight">Antes do PharmaPro</p>
                        <p className="font-bold text-slate-800">Ticket Médio: R$ 22,40</p>
                     </div>
                  </div>
                  <div className="h-px bg-slate-100 w-full"></div>
                  <div className="flex items-center gap-4">
                     <div className="w-12 h-12 bg-[#FFD100]/20 rounded-full flex items-center justify-center text-xl">🔥</div>
                     <div>
                        <p className="text-[10px] text-[#003399] font-bold uppercase tracking-tight">Com PharmaPro Elite</p>
                        <p className="font-black text-indigo-600">Ticket Médio: R$ 58,90</p>
                     </div>
                  </div>
               </div>
               <div className="mt-8 pt-6 border-t border-slate-50 flex items-center justify-center">
                  <span className="text-emerald-500 font-black text-xl">+162% de Eficiência</span>
               </div>
            </div>
         </div>
      </div>
    </div>
  );

  const renderHowItWorksPage = () => (
    <div className="animate-in fade-in duration-500 space-y-12 pb-24 text-left">
      <div className="bg-white p-8 md:p-12 rounded-[3rem] border border-slate-200 shadow-sm overflow-hidden relative">
        <div className="absolute top-0 right-0 p-8 opacity-5 text-9xl font-black italic select-none">IA</div>
        <div className="max-w-3xl relative z-10">
          <h2 className="text-4xl md:text-5xl font-black text-[#003399] tracking-tighter mb-6">Como o PharmaPro funciona?</h2>
          <p className="text-lg text-slate-500 font-medium leading-relaxed">
            Nossa plataforma utiliza o motor de inteligência artificial <span className="text-indigo-600 font-bold">Gemini 3 Pro</span> integrado ao catálogo estratégico da Cimed para transformar o atendimento de balcão em uma experiência de alta performance.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { 
            step: "01", 
            title: "Input de Sintomas", 
            desc: "Você digita exatamente o que o cliente relatou no balcão, sem filtros.", 
            icon: "✍️",
            color: "border-blue-200 bg-blue-50"
          },
          { 
            step: "02", 
            title: "Análise Neural", 
            desc: "A IA processa o relato e cruza com farmacologia básica e o estoque Cimed.", 
            icon: "🧬",
            color: "border-indigo-200 bg-indigo-50"
          },
          { 
            step: "03", 
            title: "Sugestão de Combo", 
            desc: "O sistema gera o tratamento ideal e uma vitamina/complemento para cross-selling.", 
            icon: "📦",
            color: "border-emerald-200 bg-emerald-50"
          },
          { 
            step: "04", 
            title: "Script de Venda", 
            desc: "Você recebe o pitch pronto para falar com o cliente e fechar a venda de elite.", 
            icon: "🗣️",
            color: "border-yellow-200 bg-yellow-50"
          }
        ].map((item, i) => (
          <div key={i} className={`p-8 rounded-[2.5rem] border ${item.color} flex flex-col items-start gap-4 hover:scale-105 transition-transform duration-300 shadow-sm`}>
            <span className="text-4xl">{item.icon}</span>
            <div className="text-xs font-black uppercase tracking-widest text-slate-400">{item.step}</div>
            <h3 className="text-lg font-black text-slate-800">{item.title}</h3>
            <p className="text-xs text-slate-500 font-medium leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>

      <div className="bg-slate-900 rounded-[3rem] p-10 md:p-16 text-white grid md:grid-cols-2 gap-12 items-center">
         <div className="space-y-6">
            <h3 className="text-3xl font-black tracking-tight">O "Cérebro" por trás das vendas</h3>
            <p className="text-slate-400 font-medium leading-relaxed">
              Diferente de sistemas comuns, o PharmaPro não apenas lista produtos. Ele entende a dor do cliente. Se ele tem gripe, a IA sabe que a imunidade vai cair, por isso sugere Lavitan. Se ele tem azia, sugere Simeticona para o estufamento. É <span className="text-white font-bold">Lógica de Venda Aplicada</span>.
            </p>
            <ul className="space-y-4">
               {["Análise de 50+ itens Cimed em milissegundos", "Geração de scripts persuasivos personalizados", "Prevenção de erros de indicação básica", "Foco total em aumento de Ticket Médio"].map((feat, i) => (
                  <li key={i} className="flex gap-3 items-center text-sm font-bold">
                    <span className="text-emerald-500">✔</span> {feat}
                  </li>
               ))}
            </ul>
         </div>
         <div className="relative">
            <div className="bg-indigo-600/20 rounded-[2.5rem] border border-indigo-500/30 p-8 backdrop-blur-sm">
               <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-indigo-500 rounded-2xl flex items-center justify-center text-2xl">🧠</div>
                  <div className="h-2 flex-1 bg-white/10 rounded-full overflow-hidden">
                     <div className="h-full bg-indigo-400 w-3/4 animate-pulse"></div>
                  </div>
               </div>
               <div className="space-y-3">
                  <div className="h-4 bg-white/5 rounded-lg w-full"></div>
                  <div className="h-4 bg-white/5 rounded-lg w-5/6"></div>
                  <div className="h-4 bg-white/5 rounded-lg w-4/6"></div>
               </div>
               <div className="mt-8 flex justify-center">
                  <span className="bg-emerald-500 text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest">Processamento Otimizado</span>
               </div>
            </div>
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-[#FFD100] rounded-3xl -z-10 rotate-12 shadow-2xl"></div>
         </div>
      </div>
    </div>
  );

  const renderIncentivesPage = () => (
    <div className="animate-in fade-in duration-500 space-y-8 pb-12 text-left">
      <div className="bg-gradient-to-br from-emerald-600 to-emerald-900 p-8 rounded-3xl text-white shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-10 opacity-10 text-9xl font-black italic">WIN</div>
        <div className="relative z-10">
          <h2 className="text-3xl font-black mb-2 uppercase tracking-tighter">Programa de Incentivos Cimed</h2>
          <p className="text-emerald-100 font-medium max-w-xl">Suas vendas valem prêmios. Acumule pontos vendendo produtos estratégicos e suba no ranking nacional.</p>
        </div>
        <div className="mt-8 flex gap-4">
           <div className="bg-white/10 backdrop-blur-md px-6 py-3 rounded-2xl border border-white/20">
              <p className="text-[10px] font-black uppercase text-emerald-200">Seus Pontos Atuais</p>
              <p className="text-3xl font-black">4.850 <span className="text-sm font-normal text-emerald-300">pts</span></p>
           </div>
           <div className="bg-white/10 backdrop-blur-md px-6 py-3 rounded-2xl border border-white/20">
              <p className="text-[10px] font-black uppercase text-emerald-200">Posição no Ranking</p>
              <p className="text-3xl font-black">12º <span className="text-sm font-normal text-emerald-300">lugar</span></p>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <h3 className="text-xl font-black text-slate-800 uppercase tracking-tight flex items-center gap-2">
            <span className="text-2xl">🎯</span> Metas do Mês
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { title: "Mestre Lavitan", goal: "50 unidades", current: 38, icon: "⚡", color: "bg-yellow-500", points: "+1000 pts" },
              { title: "Especialista Carmed", goal: "30 unidades", current: 12, icon: "💄", color: "bg-pink-500", points: "+500 pts" },
              { title: "Gripe Zero", goal: "100 Cimegripes", current: 85, icon: "🤒", color: "bg-blue-500", points: "+800 pts" },
              { title: "Combo Perfeito", goal: "20 vendas casadas", current: 15, icon: "📦", color: "bg-emerald-500", points: "+1500 pts" }
            ].map((meta, i) => (
              <div key={i} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center gap-4 mb-4">
                  <div className={`w-12 h-12 ${meta.color} rounded-2xl flex items-center justify-center text-2xl shadow-lg`}>{meta.icon}</div>
                  <div>
                    <h4 className="font-black text-slate-800">{meta.title}</h4>
                    <p className="text-[10px] font-bold text-slate-400 uppercase">Meta: {meta.goal}</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-[10px] font-black uppercase">
                    <span className="text-slate-400">Progresso</span>
                    <span className="text-indigo-600">{Math.round((meta.current / parseInt(meta.goal)) * 100)}%</span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className={`h-full ${meta.color} transition-all duration-1000`} style={{ width: `${(meta.current / parseInt(meta.goal)) * 100}%` }}></div>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-slate-50 flex justify-between items-center">
                  <span className="text-[10px] font-black text-emerald-600 uppercase tracking-widest">{meta.points}</span>
                  <span className="text-[10px] font-bold text-slate-400">{meta.current} / {parseInt(meta.goal)} un</span>
                </div>
              </div>
            ))}
          </div>

          <h3 className="text-xl font-black text-slate-800 uppercase tracking-tight flex items-center gap-2 pt-4">
            <span className="text-2xl">🎁</span> Prêmios Disponíveis
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { title: "Vale Compras R$ 200", cost: "5.000 pts", icon: "💳", image: "https://picsum.photos/seed/gift/400/200" },
              { title: "Kit Exclusivo Cimed", cost: "3.500 pts", icon: "🎒", image: "https://picsum.photos/seed/kit/400/200" },
              { title: "Ingresso Cinema (Par)", cost: "1.200 pts", icon: "🎬", image: "https://picsum.photos/seed/movie/400/200" },
              { title: "Folga Extra no Mês", cost: "10.000 pts", icon: "🏖️", image: "https://picsum.photos/seed/beach/400/200" }
            ].map((prize, i) => (
              <div key={i} className="bg-white rounded-3xl border border-slate-100 overflow-hidden group hover:shadow-xl transition-all">
                <div className="h-32 overflow-hidden relative">
                  <img src={prize.image} alt={prize.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors"></div>
                  <span className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-black text-indigo-600 shadow-lg">{prize.cost}</span>
                </div>
                <div className="p-5 flex justify-between items-center">
                  <div>
                    <h4 className="font-black text-slate-800">{prize.title}</h4>
                    <p className="text-[10px] font-bold text-slate-400 uppercase">Resgate imediato</p>
                  </div>
                  <button className="bg-slate-100 text-slate-400 px-4 py-2 rounded-xl text-[10px] font-black uppercase cursor-not-allowed">Resgatar</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="text-xl font-black text-slate-800 uppercase tracking-tight flex items-center gap-2">
            <span className="text-2xl">🏆</span> Ranking Regional
          </h3>
          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="bg-slate-50 p-4 border-b border-slate-100 flex justify-between items-center">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Colocação</span>
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Pontos</span>
            </div>
            <div className="divide-y divide-slate-50">
              {[
                { pos: 1, name: "Maria Silva", points: "12.450", avatar: "👩‍⚕️", me: false },
                { pos: 2, name: "Ricardo Alves", points: "10.120", avatar: "👨‍⚕️", me: false },
                { pos: 3, name: "Ana Paula", points: "9.800", avatar: "👩‍⚕️", me: false },
                { pos: 11, name: "Lucas Gomes", points: "5.100", avatar: "👨‍⚕️", me: false },
                { pos: 12, name: "João (Você)", points: "4.850", avatar: "👨‍⚕️", me: true },
                { pos: 13, name: "Carla Souza", points: "4.600", avatar: "👩‍⚕️", me: false }
              ].map((user, i) => (
                <div key={i} className={`p-4 flex items-center justify-between ${user.me ? 'bg-indigo-50 border-l-4 border-indigo-600' : ''}`}>
                  <div className="flex items-center gap-3">
                    <span className={`w-6 text-center font-black ${user.pos <= 3 ? 'text-yellow-500' : 'text-slate-300'}`}>{user.pos}º</span>
                    <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center text-sm shadow-inner">{user.avatar}</div>
                    <span className={`text-sm font-bold ${user.me ? 'text-indigo-900' : 'text-slate-700'}`}>{user.name}</span>
                  </div>
                  <span className="text-sm font-black text-slate-800">{user.points}</span>
                </div>
              ))}
            </div>
            <div className="p-4 bg-slate-50 text-center">
              <button className="text-[10px] font-black text-indigo-600 uppercase tracking-widest hover:underline">Ver Ranking Completo</button>
            </div>
          </div>

          <div className="bg-indigo-900 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden">
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-white/10 rounded-full blur-2xl"></div>
            <h4 className="text-lg font-black mb-4 leading-tight">Dica de Ouro: Multiplicador de Pontos</h4>
            <p className="text-blue-100 text-xs font-medium leading-relaxed mb-6">Nesta semana, todas as vendas de <span className="text-yellow-400 font-bold">Lavitan Kids</span> valem <span className="text-yellow-400 font-bold">2x mais pontos!</span> Aproveite para bater sua meta mais rápido.</p>
            <button 
              onClick={() => setViewTab('vendaPlus')}
              className="w-full bg-white text-indigo-900 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-yellow-400 transition-colors"
            >
              Ver Scripts de Venda
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderTrainingPage = () => (
    <div className="animate-in fade-in duration-500 space-y-8 pb-12 text-left">
      <div className="bg-gradient-to-br from-indigo-700 to-indigo-900 p-8 rounded-3xl text-white shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-10 opacity-10 text-9xl font-black italic">LEARN</div>
        <div className="relative z-10">
          <h2 className="text-3xl font-black mb-2 uppercase tracking-tighter">Academia PharmaPro</h2>
          <p className="text-blue-100 font-medium max-w-xl">Domine as técnicas de atendimento e o portfólio Cimed para se tornar um balconista de elite.</p>
        </div>
        <div className="mt-8 flex gap-4">
           <div className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-xl border border-white/20">
              <p className="text-[10px] font-black uppercase text-blue-200">Seu Progresso</p>
              <p className="text-xl font-black">68%</p>
           </div>
           <div className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-xl border border-white/20">
              <p className="text-[10px] font-black uppercase text-blue-200">Pontos Cimed</p>
              <p className="text-xl font-black">1.250</p>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[
          { title: "Farmacologia de Balcão", modules: 12, time: "4h", icon: "💊", color: "bg-blue-500", desc: "Aprenda a função de cada ativo do catálogo Cimed." },
          { title: "Neurovendas e Persuasão", modules: 8, time: "3h", icon: "🧠", color: "bg-indigo-500", desc: "Técnicas psicológicas para fechar combos sem pressão." },
          { title: "A Grande Família Lavitan", modules: 15, time: "5h", icon: "⚡", color: "bg-yellow-500", desc: "Guia completo de suplementação e imunidade." },
          { title: "Primeiros Socorros no Balcão", modules: 6, time: "2h", icon: "🩹", color: "bg-red-500", desc: "Como agir em situações de emergência básica." },
          { title: "Ética e Legislação", modules: 5, time: "1h", icon: "⚖️", color: "bg-slate-500", desc: "O que você pode e não pode fazer no atendimento." },
          { title: "Cuidado Materno-Infantil", modules: 10, time: "3h", icon: "👶", color: "bg-pink-500", desc: "Atendimento especializado para mães e bebês." }
        ].map((course, i) => (
          <div key={i} className="bg-white group rounded-[2rem] border border-slate-100 overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col">
             <div className={`${course.color} h-3 flex items-center`}></div>
             <div className="p-8 flex flex-col flex-1">
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">{course.icon}</div>
                <h3 className="text-lg font-black text-slate-800 mb-2 leading-tight">{course.title}</h3>
                <p className="text-xs text-slate-500 font-medium mb-6 line-clamp-2">{course.desc}</p>
                <div className="mt-auto flex items-center justify-between">
                   <div className="flex gap-3">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter flex items-center gap-1">📁 {course.modules} Mod</span>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter flex items-center gap-1">⏱️ {course.time}</span>
                   </div>
                   <button className="bg-slate-100 text-slate-800 px-4 py-2 rounded-full text-[10px] font-black uppercase hover:bg-indigo-600 hover:text-white transition-colors">Iniciar</button>
                </div>
             </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderBenefitsPage = () => (
    <div className="animate-in fade-in duration-500 space-y-12 pb-24 text-left">
      <div className="text-center space-y-4 pt-8">
        <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-indigo-600">Performance Elevada</h2>
        <p className="text-4xl md:text-5xl font-black text-slate-800 tracking-tighter leading-none">Vantagens do <span className="text-[#003399]">PharmaPro</span></p>
        <p className="text-slate-500 font-medium max-w-2xl mx-auto text-center">Muito mais que uma calculadora de sintomas, uma plataforma completa para o seu sucesso profissional.</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { title: "Zero Erros", desc: "IA treinada para evitar contraindicações e sugerir o melhor tratamento.", icon: "✅", stat: "99.8%", label: "Precisão" },
          { title: "Ticket Médio", desc: "Estratégias de cross-selling que aumentam o valor de cada venda.", icon: "💰", stat: "+42%", label: "Crescimento" },
          { title: "Confiança", desc: "Scripts baseados em ciência que geram autoridade imediata no balcão.", icon: "🤝", stat: "85%", label: "Fidelização" },
          { title: "Agilidade", desc: "Respostas instantâneas para casos complexos, reduzindo filas.", icon: "⚡", stat: "-60%", label: "Tempo de Atendimento" }
        ].map((benefit, i) => (
          <div key={i} className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all flex flex-col">
            <div className="text-4xl mb-6">{benefit.icon}</div>
            <h3 className="text-lg font-black text-slate-800 mb-2">{benefit.title}</h3>
            <p className="text-sm text-slate-500 font-medium mb-8 leading-relaxed">{benefit.desc}</p>
            <div className="mt-auto pt-6 border-t border-slate-50 text-center">
              <span className="block text-3xl font-black text-indigo-600 tracking-tighter">{benefit.stat}</span>
              <span className="text-[9px] font-black uppercase text-slate-400 tracking-widest">{benefit.label}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-slate-900 rounded-[3rem] p-12 text-white flex flex-col md:flex-row items-center gap-12 overflow-hidden relative">
         <div className="absolute top-0 right-0 p-12 opacity-5 text-[20rem] font-black italic select-none pointer-events-none">ROI</div>
         <div className="flex-1 space-y-6 relative z-10">
            <h3 className="text-3xl font-black tracking-tight">O Balconista do Futuro</h3>
            <p className="text-slate-400 font-medium leading-relaxed">Não perca mais tempo tentando lembrar de cada detalhe técnico. Deixe a IA cuidar da base e foque no que importa: <span className="text-white font-bold">o relacionamento com o seu cliente.</span></p>
            <button 
              onClick={() => setViewTab('consult')}
              className="bg-[#FFD100] text-[#003399] px-8 py-4 rounded-2xl font-black uppercase text-xs tracking-widest hover:scale-105 transition-transform"
            >
              Começar Atendimento
            </button>
         </div>
         <div className="flex-1 grid grid-cols-2 gap-4 relative z-10">
            <div className="bg-white/10 p-6 rounded-3xl border border-white/10 backdrop-blur-sm text-center">
               <span className="block text-2xl font-black text-[#FFD100]">2x</span>
               <span className="text-[9px] font-black uppercase text-blue-200">Mais Vendas</span>
            </div>
            <div className="bg-white/10 p-6 rounded-3xl border border-white/10 backdrop-blur-sm text-center">
               <span className="block text-2xl font-black text-[#FFD100]">15m</span>
               <span className="text-[9px] font-black uppercase text-blue-200">Treino Diário</span>
            </div>
            <div className="bg-white/10 p-6 rounded-3xl border border-white/10 backdrop-blur-sm text-center">
               <span className="block text-2xl font-black text-[#FFD100]">Gratis</span>
               <span className="text-[9px] font-black uppercase text-blue-200">Custo Zero</span>
            </div>
            <div className="bg-white/10 p-6 rounded-3xl border border-white/10 backdrop-blur-sm text-center">
               <span className="block text-2xl font-black text-[#FFD100]">24/7</span>
               <span className="text-[9px] font-black uppercase text-blue-200">Suporte IA</span>
            </div>
         </div>
      </div>
    </div>
  );

  const renderVendaPlus = () => (
    <div className="animate-in fade-in duration-500 space-y-6 text-left">
      <div className="bg-gradient-to-r from-orange-500 to-red-600 p-8 rounded-3xl text-white shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-10 opacity-10 text-9xl font-black italic">$$$</div>
        <div className="relative z-10">
          <h2 className="text-3xl font-black mb-2 uppercase tracking-tighter">Venda + Cimed</h2>
          <p className="text-orange-100 font-medium max-w-xl">Estratégias avançadas de cross-selling para aumentar o ticket médio da sua farmácia com o portfólio Lavitan e Carmed.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[
          {
            title: "Combo Imunidade",
            main: "Cimegripe",
            cross: "Lavitan Vitamina C 1g",
            script: "Como você está gripado, sua imunidade cai bastante. Levando a Vitamina C agora, você acelera sua recuperação e evita ficar doente de novo semana que vem.",
            icon: "🛡️"
          },
          {
            title: "Combo Energia",
            main: "Qualquer medicamento",
            cross: "Lavitan A-Z",
            script: "Aproveita que você está cuidando da saúde e leva o Lavitan A-Z. Ele completa as vitaminas que faltam na sua dieta e te dá muito mais disposição no dia a dia.",
            icon: "⚡"
          },
          {
            title: "Combo Bem-Estar",
            main: "Higiene / Beleza",
            cross: "Carmed Fini",
            script: "Já conhece o novo Carmed Fini? Ele está super em alta, hidrata demais os lábios e tem um cheirinho incrível. É o queridinho do momento!",
            icon: "💄"
          },
          {
            title: "Combo Digestivo",
            main: "Gastrogel / Omeprazol",
            cross: "Simeticona",
            script: "Além de tratar a azia, a Simeticona vai ajudar a eliminar os gases e aquele estufamento que incomoda depois de comer. É o par perfeito pro seu tratamento.",
            icon: "🍃"
          },
          {
            title: "Combo Saúde Feminina",
            main: "Fluconazol",
            cross: "Dermafeme Sabonete Íntimo",
            script: "Para garantir que o tratamento seja 100% eficaz e evitar que o problema volte, o uso do sabonete íntimo com pH equilibrado é fundamental no dia a dia.",
            icon: "🌸"
          }
        ].map((combo, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-3xl">{combo.icon}</span>
              <h3 className="font-black text-slate-800 uppercase tracking-tight">{combo.title}</h3>
            </div>
            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-[10px] font-bold uppercase text-slate-400">
                <span>Produto Base</span>
                <span>Venda Cruzada</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="flex-1 bg-slate-100 p-2 rounded-lg text-[10px] font-bold text-center">{combo.main}</span>
                <span className="text-indigo-600 font-bold">+</span>
                <span className="flex-1 bg-orange-50 p-2 rounded-lg text-[10px] font-bold text-orange-700 text-center border border-orange-100">{combo.cross}</span>
              </div>
            </div>
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 italic text-[11px] text-slate-600 relative">
              <span className="absolute -top-2 left-4 bg-white px-2 text-[8px] font-black text-indigo-500 uppercase">Script Sugerido</span>
              "{combo.script}"
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderLandingPage = () => (
    <div className="min-h-screen bg-white font-sans text-slate-900 overflow-x-hidden selection:bg-yellow-200 animate-in fade-in duration-700">
      {/* Navbar */}
      <header className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-md z-[100] border-b border-slate-100 px-4 md:px-6 py-3 md:py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2 group cursor-pointer" onClick={() => {setViewTab('landing'); window.scrollTo(0,0)}}>
            <span className="text-2xl md:text-3xl group-hover:rotate-12 transition-transform">💊</span>
            <span className="text-xl md:text-2xl font-black text-[#003399] tracking-tight">PharmaPro <span className="text-[#FFD100]">Cimed</span></span>
          </div>
          <nav className="hidden lg:flex gap-8 text-[10px] font-black uppercase tracking-widest text-slate-500">
            <button onClick={() => setViewTab('benefits')} className="hover:text-[#003399] transition-colors">Benefícios</button>
            <button onClick={() => setViewTab('howItWorks')} className="hover:text-[#003399] transition-colors">Como Funciona</button>
            <button onClick={() => setViewTab('differentials')} className="hover:text-[#003399] transition-colors">Diferenciais</button>
          </nav>
          <button 
            onClick={() => setViewTab('consult')}
            className="bg-[#003399] text-white px-4 md:px-6 py-2 md:py-2.5 rounded-full font-black text-[9px] md:text-[10px] uppercase tracking-widest hover:bg-[#FFD100] hover:text-[#003399] transition-all shadow-lg hover:shadow-[#FFD100]/30"
          >
            Acessar Plataforma
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 md:pt-40 pb-12 md:pb-20 px-4 md:px-6 relative">
        <div className="absolute top-20 -right-20 w-[20rem] md:w-[40rem] h-[20rem] md:h-[40rem] bg-[#FFD100]/10 rounded-full blur-[80px] md:blur-[120px] -z-10"></div>
        <div className="absolute bottom-0 -left-20 w-[15rem] md:w-[30rem] h-[15rem] md:h-[30rem] bg-[#003399]/5 rounded-full blur-[80px] md:blur-[120px] -z-10"></div>
        
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 md:gap-16 items-center">
          <div className="space-y-6 md:space-y-8 animate-in slide-in-from-left duration-1000">
            <div className="inline-flex items-center gap-2 bg-[#FFD100]/20 text-[#003399] px-3 md:px-4 py-1 md:py-1.5 rounded-full text-[9px] md:text-[10px] font-black uppercase tracking-widest border border-[#FFD100]/30">
              <span className="flex h-1.5 md:h-2 w-1.5 md:w-2 rounded-full bg-[#FFD100] animate-pulse"></span>
              Líder em inovação no balcão
            </div>
            <h1 className="text-4xl sm:text-6xl md:text-8xl font-black text-[#003399] leading-[1.1] md:leading-[1] tracking-tighter text-left">
              Atendimento de <span className="text-[#FFD100] drop-shadow-sm">Elite</span> para Balconistas.
            </h1>
            <p className="text-base md:text-lg text-slate-500 font-medium max-w-xl leading-relaxed text-left">
              Transforme cada atendimento em uma venda estratégica. O PharmaPro Cimed utiliza inteligência artificial avançada para sugerir o tratamento completo, aumentando seu ticket médio e a confiança do cliente.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-2 md:pt-4">
              <button 
                onClick={() => setViewTab('consult')}
                className="bg-[#FFD100] text-[#003399] px-8 md:px-10 py-4 md:py-5 rounded-2xl md:rounded-[2rem] font-black text-xs md:text-sm uppercase tracking-widest hover:bg-[#003399] hover:text-white transition-all shadow-2xl hover:scale-105 active:scale-95"
              >
                Ativar Assistente Agora
              </button>
              <div className="flex items-center gap-3 md:gap-4 px-4 md:px-6 py-2.5 md:py-3 border border-slate-100 rounded-xl md:rounded-2xl bg-white/50 backdrop-blur-sm self-start sm:self-auto">
                 <div className="flex -space-x-2 md:-space-x-3">
                    {[1,2,3].map(i => <div key={i} className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-slate-200 border-2 md:border-4 border-white flex items-center justify-center text-xs md:text-sm shadow-sm">👨‍⚕️</div>)}
                 </div>
                 <div className="text-left">
                    <span className="block text-[9px] md:text-[10px] font-black text-slate-800 uppercase leading-none">+5.000 Farmácias</span>
                    <span className="text-[8px] md:text-[9px] font-bold text-slate-400 uppercase">Utilizando a plataforma</span>
                 </div>
              </div>
            </div>
          </div>

          <div className="relative animate-in zoom-in duration-1000 delay-300 mt-8 lg:mt-0">
             <div className="bg-gradient-to-br from-[#003399] to-[#001f5c] p-1 rounded-3xl md:rounded-[3.5rem] shadow-[0_30px_60px_-15px_rgba(0,51,153,0.3)] md:shadow-[0_50px_100px_-20px_rgba(0,51,153,0.4)] border-4 md:border-[12px] border-white relative overflow-hidden group">
                <div className="bg-white/5 backdrop-blur-md p-6 md:p-10 rounded-[1.5rem] md:rounded-[2.8rem] border border-white/10 space-y-6 md:space-y-8">
                   <div className="flex items-center gap-3 md:gap-5">
                      <div className="w-12 h-12 md:w-16 md:h-16 bg-[#FFD100] rounded-xl md:rounded-[1.5rem] flex items-center justify-center text-2xl md:text-3xl shadow-lg shadow-[#FFD100]/20 group-hover:rotate-12 transition-transform">🤖</div>
                      <div className="text-left">
                        <p className="text-[#FFD100] font-black text-[10px] md:text-xs uppercase tracking-widest">IA PharmaPro Online</p>
                        <p className="text-blue-100 text-xs md:text-sm font-medium">Analisando Sintomas...</p>
                      </div>
                   </div>
                   <div className="p-4 md:p-5 bg-white/10 rounded-2xl md:rounded-3xl border border-white/10 text-left">
                      <p className="text-white/90 text-xs md:text-sm italic font-medium">"Cliente com tosse seca persistente e cansaço físico há 3 dias..."</p>
                   </div>
                   <div className="grid grid-cols-1 gap-3 md:gap-4 text-left">
                      <div className="p-3 md:p-4 bg-emerald-500/20 rounded-xl md:rounded-2xl border border-emerald-500/30 flex items-center justify-between">
                         <div>
                            <p className="text-[9px] md:text-[10px] text-emerald-300 font-bold uppercase tracking-widest mb-0.5 md:mb-1">Indicado (Tratamento)</p>
                            <p className="text-white font-black text-sm md:text-base">Cimegripe + Carbocisteína</p>
                         </div>
                         <span className="text-xl md:text-2xl">✅</span>
                      </div>
                      <div className="p-3 md:p-4 bg-[#FFD100]/20 rounded-xl md:rounded-2xl border border-[#FFD100]/30 flex items-center justify-between">
                         <div>
                            <p className="text-[9px] md:text-[10px] text-[#FFD100] font-bold uppercase tracking-widest mb-0.5 md:mb-1">Venda+ (Recuperação)</p>
                            <p className="text-white font-black text-sm md:text-base">Lavitan Vitamina C 1g</p>
                         </div>
                         <span className="text-xl md:text-2xl">⚡</span>
                      </div>
                   </div>
                   <div className="pt-4 border-t border-white/10 flex justify-between items-center text-left">
                      <div className="flex-1 mr-4 md:mr-6">
                        <div className="h-1.5 md:h-2 bg-white/10 rounded-full overflow-hidden">
                          <div className="h-full bg-[#FFD100] w-[94%] shadow-[0_0_10px_rgba(255,209,0,0.6)] md:shadow-[0_0_15px_rgba(255,209,0,0.6)]"></div>
                        </div>
                        <p className="text-[8px] md:text-[9px] text-white/40 mt-1.5 md:mt-2 font-black uppercase tracking-widest">Chance de Fechamento: 94%</p>
                      </div>
                      <div className="text-right">
                        <p className="text-[8px] md:text-[9px] text-white/40 font-black uppercase tracking-widest">Valor do Ticket</p>
                        <p className="text-[#FFD100] font-black text-base md:text-lg">R$ 84,90</p>
                      </div>
                   </div>
                </div>
             </div>
             {/* Floating Elements */}
             <div className="absolute -bottom-6 md:-bottom-10 -right-4 md:-right-6 w-24 h-24 md:w-36 md:h-36 bg-[#FFD100] rounded-2xl md:rounded-[2rem] -z-10 rotate-12 shadow-xl md:shadow-2xl flex flex-col items-center justify-center text-[#003399]">
                <span className="text-2xl md:text-4xl font-black">74%</span>
                <span className="text-[8px] md:text-[9px] font-black uppercase text-center mt-0.5 md:mt-1">+ Ticket<br/>Médio</span>
             </div>
             <div className="absolute -top-6 md:-top-10 -left-6 md:-left-10 w-20 h-20 md:w-28 md:h-28 bg-[#003399] rounded-full -z-10 animate-bounce shadow-xl md:shadow-2xl flex items-center justify-center text-2xl md:text-3xl">✨</div>
          </div>
        </div>
      </section>

      {/* Benefits Section Preview */}
      <section id="beneficios" className="py-16 md:py-24 bg-slate-50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="text-center mb-12 md:mb-20 space-y-3 md:space-y-4">
            <h2 className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.3em] text-[#003399]">Por que PharmaPro?</h2>
            <p className="text-3xl md:text-5xl font-black text-slate-800 tracking-tight">O Poder da <span className="text-[#003399]">Cimed</span> no seu bolso.</p>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
            {[
              { title: 'IA Especialista', desc: 'Base de dados alimentada com todo o portfólio estratégico Cimed para recomendações precisas.', icon: '🧠', color: 'bg-blue-50' },
              { title: 'Venda Consultiva', desc: 'Aprenda a oferecer o produto certo para o sintoma certo, sem empurrar, mas sim tratando.', icon: '🤝', color: 'bg-yellow-50' },
              { title: 'Mais Comissões', desc: 'Foco total em cross-selling (venda casada) que aumenta o ticket médio e seus ganhos.', icon: '📈', color: 'bg-emerald-50' }
            ].map((b, i) => (
              <div key={i} className={`p-8 md:p-10 rounded-3xl md:rounded-[2.5rem] ${b.color} border border-slate-100 hover:shadow-xl transition-all duration-500 hover:-translate-y-2 group text-left`}>
                <div className="text-4xl md:text-5xl mb-4 md:mb-6 group-hover:scale-110 transition-transform">{b.icon}</div>
                <h3 className="text-lg md:text-xl font-black text-slate-800 mb-3 md:mb-4">{b.title}</h3>
                <p className="text-sm md:text-base text-slate-500 font-medium leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section id="proposta" className="py-16 md:py-24 bg-[#003399] text-white overflow-hidden relative">
         <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
            <div className="grid grid-cols-6 h-full">
               {[...Array(24)].map((_, i) => <div key={i} className="border border-white"></div>)}
            </div>
         </div>
         <div className="max-w-5xl mx-auto px-4 md:px-6 relative z-10">
            <div className="text-center mb-12 md:mb-16 space-y-3 md:space-y-4">
               <h2 className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.3em] text-[#FFD100]">A Diferença é Brutal</h2>
               <p className="text-3xl md:text-4xl font-black">O Balconista Comum vs <span className="text-[#FFD100]">PharmaPro</span></p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 md:gap-4">
               <div className="bg-white/5 backdrop-blur-sm p-8 md:p-10 rounded-3xl md:rounded-[2.5rem] border border-white/10 opacity-60 text-left">
                  <h3 className="text-lg md:text-xl font-black mb-6 md:mb-8 text-white/50">Balconista Padrão</h3>
                  <ul className="space-y-4 md:space-y-6">
                     <li className="flex gap-3 md:gap-4 items-start text-xs md:text-sm">
                        <span className="text-red-400">❌</span>
                        <p>Vende apenas o que o cliente pede.</p>
                     </li>
                     <li className="flex gap-3 md:gap-4 items-start text-xs md:text-sm">
                        <span className="text-red-400">❌</span>
                        <p>Esquece de alertar sobre contraindicações básicas.</p>
                     </li>
                     <li className="flex gap-3 md:gap-4 items-start text-xs md:text-sm">
                        <span className="text-red-400">❌</span>
                        <p>Ticket médio baixo (apenas 1 item).</p>
                     </li>
                     <li className="flex gap-3 md:gap-4 items-start text-xs md:text-sm">
                        <span className="text-red-400">❌</span>
                        <p>Dificuldade em explicar benefícios técnicos.</p>
                     </li>
                  </ul>
               </div>
               <div className="bg-white p-8 md:p-10 rounded-3xl md:rounded-[2.5rem] shadow-2xl md:scale-105 border-4 border-[#FFD100] text-left">
                  <h3 className="text-lg md:text-xl font-black mb-6 md:mb-8 text-[#003399]">PharmaPro Cimed</h3>
                  <ul className="space-y-4 md:space-y-6">
                     <li className="flex gap-3 md:gap-4 items-start text-xs md:text-sm text-slate-700">
                        <span className="text-emerald-500 font-bold">✓</span>
                        <p className="font-bold">Oferece o tratamento completo (Combo).</p>
                     </li>
                     <li className="flex gap-3 md:gap-4 items-start text-xs md:text-sm text-slate-700">
                        <span className="text-emerald-500 font-bold">✓</span>
                        <p className="font-bold">Aumenta a confiança do cliente com embasamento.</p>
                     </li>
                     <li className="flex gap-3 md:gap-4 items-start text-xs md:text-sm text-slate-700">
                        <span className="text-emerald-500 font-bold">✓</span>
                        <p className="font-bold">Ticket médio 2x a 3x maior por atendimento.</p>
                     </li>
                     <li className="flex gap-3 md:gap-4 items-start text-xs md:text-sm text-slate-700">
                        <span className="text-emerald-500 font-bold">✓</span>
                        <p className="font-bold">Treinamento contínuo em farmacologia aplicada.</p>
                     </li>
                  </ul>
               </div>
            </div>
         </div>
      </section>

      {/* Footer / CTA Final */}
      <footer className="py-20 md:py-32 px-4 md:px-6 text-center bg-white">
         <div className="max-w-3xl mx-auto space-y-8 md:space-y-12">
            <div className="text-5xl md:text-6xl mb-6 md:mb-8 animate-bounce">🚀</div>
            <h2 className="text-3xl md:text-5xl font-black text-[#003399] tracking-tighter">Pronto para subir de nível?</h2>
            <p className="text-base md:text-lg text-slate-500 font-medium">Junte-se a milhares de balconistas que já estão dominando o balcão com a tecnologia Cimed.</p>
            <div className="flex flex-col items-center gap-4 md:gap-6">
               <button 
                onClick={() => {setViewTab('consult'); window.scrollTo(0,0)}}
                className="w-full sm:w-auto bg-[#003399] text-white px-10 md:px-16 py-4 md:py-6 rounded-2xl md:rounded-[2.5rem] font-black text-base md:text-lg uppercase tracking-widest hover:bg-[#FFD100] hover:text-[#003399] transition-all shadow-2xl hover:scale-110 active:scale-95"
               >
                  Começar Agora Grátis
               </button>
               <p className="text-[9px] md:text-[10px] font-bold text-slate-400 uppercase tracking-widest">Uso exclusivo para profissionais de farmácia</p>
            </div>
         </div>
         <div className="mt-24 md:mt-40 pt-10 border-t border-slate-100 max-w-7xl mx-auto flex flex-col lg:flex-row justify-between items-center gap-8 text-slate-400 font-medium text-xs">
            <div className="flex flex-col items-center lg:items-start gap-1 text-center lg:text-left">
               <p>© 2024 PharmaPro Cimed. Todos os direitos reservados.</p>
               <p className="text-[10px] opacity-70">Desenvolvedor da Plataforma PharmaPro: <span className="font-bold text-slate-500">Sydney Caiaffa</span></p>
            </div>
            <div className="flex flex-wrap justify-center gap-x-6 md:gap-x-10 gap-y-4">
               <button onClick={() => {setViewTab('benefits'); window.scrollTo(0,0)}} className="hover:text-[#003399] transition-colors">Benefícios</button>
               <button onClick={() => {setViewTab('howItWorks'); window.scrollTo(0,0)}} className="hover:text-[#003399] transition-colors">Como Funciona</button>
               <button onClick={() => {setViewTab('differentials'); window.scrollTo(0,0)}} className="hover:text-[#003399] transition-colors">Diferenciais</button>
               <button onClick={() => {setViewTab('terms'); window.scrollTo(0,0)}} className="hover:text-[#003399] transition-colors">Termos de Uso</button>
               <button onClick={() => {setViewTab('privacy'); window.scrollTo(0,0)}} className="hover:text-[#003399] transition-colors">Privacidade</button>
               <button onClick={() => {setViewTab('help'); window.scrollTo(0,0)}} className="hover:text-[#003399] transition-colors">Ajuda</button>
            </div>
         </div>
      </footer>
    </div>
  );

  const renderTermsOfUse = () => (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 animate-in fade-in duration-700 pb-20">
      <header className="bg-white border-b border-slate-100 px-6 py-4 flex justify-between items-center sticky top-0 z-[100]">
         <div className="flex items-center gap-2 cursor-pointer" onClick={() => setViewTab('landing')}>
            <span className="text-2xl">💊</span>
            <span className="font-black text-[#003399]">PharmaPro <span className="text-[#FFD100]">Cimed</span></span>
         </div>
         <button onClick={() => setViewTab('landing')} className="text-xs font-black uppercase text-[#003399] hover:text-[#FFD100] transition-colors">Sair</button>
      </header>
      <div className="max-w-3xl mx-auto px-6 pt-16 space-y-12 text-left">
         <div className="space-y-4">
            <h1 className="text-4xl md:text-5xl font-black text-[#003399] tracking-tight">Termos de Uso</h1>
            <p className="text-slate-400 text-sm font-medium">Última atualização: Maio de 2024</p>
         </div>
         <div className="space-y-8 text-slate-600 leading-relaxed font-medium">
            <section className="space-y-4">
               <h2 className="text-xl font-black text-slate-800">1. Aceitação dos Termos</h2>
               <p>Ao acessar e utilizar a plataforma PharmaPro Cimed, você concorda integralmente com estes termos. Este sistema é destinado exclusivamente a profissionais que atuam no balcão de farmácias e drogarias no território brasileiro.</p>
            </section>
            <section className="space-y-4">
               <h2 className="text-xl font-black text-slate-800">2. Isenção de Responsabilidade Médica</h2>
               <div className="bg-amber-50 border-l-4 border-[#FFD100] p-6 rounded-r-2xl">
                  <p className="text-amber-900 font-bold">IMPORTANTE: A inteligência artificial integrada nesta plataforma é uma ferramenta de suporte à decisão e sugestão de vendas consultivas. Ela NÃO substitui o julgamento clínico do farmacêutico responsável, nem o diagnóstico de um médico qualificado.</p>
               </div>
               <p>As sugestões geradas baseiam-se em algoritmos de processamento de linguagem natural e no catálogo de produtos Cimed. O usuário assume total responsabilidade pela conferência técnica antes da entrega de qualquer produto ao cliente final.</p>
            </section>
            <section className="space-y-4">
               <h2 className="text-xl font-black text-slate-800">3. Propriedade Intelectual</h2>
               <p>Todo o conteúdo, marcas (Cimed, Lavitan, Carmed, etc.), algoritmos e design da interface são de propriedade exclusiva da Cimed Farmacêutica ou de seus licenciadores. É proibida a reprodução, engenharia reversa ou uso comercial indevido dos dados aqui contidos.</p>
            </section>
            <section className="space-y-4">
               <h2 className="text-xl font-black text-slate-800">4. Modificações no Serviço</h2>
               <p>A Cimed reserva-se o direito de atualizar, modificar ou descontinuar qualquer funcionalidade da plataforma a qualquer momento, visando a melhoria contínua e a segurança dos dados.</p>
            </section>
         </div>
         <div className="pt-10 border-t border-slate-200 flex flex-col gap-4">
            <button onClick={() => setViewTab('landing')} className="bg-[#003399] text-white px-8 py-3 rounded-full font-black text-xs uppercase tracking-widest hover:bg-[#FFD100] hover:text-[#003399] transition-all self-start">Voltar ao Início</button>
            <p className="text-[10px] text-slate-400 font-medium italic">Plataforma desenvolvida por Sydney Caiaffa.</p>
         </div>
      </div>
    </div>
  );

  const renderPrivacyPolicy = () => (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 animate-in fade-in duration-700 pb-20">
      <header className="bg-white border-b border-slate-100 px-6 py-4 flex justify-between items-center sticky top-0 z-[100]">
         <div className="flex items-center gap-2 cursor-pointer" onClick={() => setViewTab('landing')}>
            <span className="text-2xl">💊</span>
            <span className="font-black text-[#003399]">PharmaPro <span className="text-[#FFD100]">Cimed</span></span>
         </div>
         <button onClick={() => setViewTab('landing')} className="text-xs font-black uppercase text-[#003399] hover:text-[#FFD100] transition-colors">Sair</button>
      </header>
      <div className="max-w-3xl mx-auto px-6 pt-16 space-y-12 text-left">
         <div className="space-y-4">
            <h1 className="text-4xl md:text-5xl font-black text-[#003399] tracking-tight">Política de Privacidade</h1>
            <p className="text-slate-400 text-sm font-medium">Conformidade com a LGPD • Atualizado em Maio de 2024</p>
         </div>
         <div className="space-y-8 text-slate-600 leading-relaxed font-medium">
            <section className="space-y-4">
               <h2 className="text-xl font-black text-slate-800">1. Coleta de Dados</h2>
               <p>Para o funcionamento da IA, processamos apenas os relatos de sintomas e perfis genéricos inseridos pelo balconista. Não solicitamos nem armazenamos nomes, CPFs, endereços ou qualquer dado que possa identificar o cliente final da farmácia.</p>
            </section>
            <section className="space-y-4">
               <h2 className="text-xl font-black text-slate-800">2. Uso das Informações</h2>
               <p>Os dados de consulta são utilizados exclusivamente para:</p>
               <ul className="list-disc pl-6 space-y-2">
                  <li>Geração de recomendações de produtos Cimed em tempo real.</li>
                  <li>Melhoria da precisão dos modelos de linguagem.</li>
                  <li>Análise estatística agregada (não identificável) de tendências de balcão.</li>
               </ul>
            </section>
            <section className="space-y-4">
               <h2 className="text-xl font-black text-slate-800">3. Compartilhamento com Terceiros</h2>
               <p>Seus dados não são vendidos para terceiros. O processamento de IA é realizado via Google Cloud e Gemini API sob rígidos protocolos de segurança e confidencialidade empresarial.</p>
            </section>
            <section className="space-y-4">
               <h2 className="text-xl font-black text-slate-800">4. Seus Direitos</h2>
               <p>De acordo com a LGPD, você tem o direito de solicitar a exclusão de seus dados de perfil de balconista ou obter informações sobre como seus dados estão sendo tratados enviando um e-mail para dpo@cimed.com.br.</p>
            </section>
         </div>
         <div className="pt-10 border-t border-slate-200 flex flex-col gap-4">
            <button onClick={() => setViewTab('landing')} className="bg-[#003399] text-white px-8 py-3 rounded-full font-black text-xs uppercase tracking-widest hover:bg-[#FFD100] hover:text-[#003399] transition-all self-start">Aceitar e Voltar</button>
            <p className="text-[10px] text-slate-400 font-medium italic">Plataforma desenvolvida por Sydney Caiaffa.</p>
         </div>
      </div>
    </div>
  );

  const renderHelpPage = () => (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 animate-in fade-in duration-700 pb-20">
      <header className="bg-white border-b border-slate-100 px-6 py-4 flex justify-between items-center sticky top-0 z-[100]">
         <div className="flex items-center gap-2 cursor-pointer" onClick={() => setViewTab('landing')}>
            <span className="text-2xl">💊</span>
            <span className="font-black text-[#003399]">PharmaPro <span className="text-[#FFD100]">Cimed</span></span>
         </div>
         <button onClick={() => setViewTab('landing')} className="text-xs font-black uppercase text-[#003399] hover:text-[#FFD100] transition-colors">Sair</button>
      </header>
      
      <div className="max-w-4xl mx-auto px-6 pt-16 space-y-16 text-left">
         <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-black text-[#003399] tracking-tight">Central de Ajuda</h1>
            <p className="text-slate-500 font-medium max-w-lg mx-auto text-center">Precisa de apoio? Estamos aqui para garantir que você tenha a melhor experiência dominando o balcão.</p>
         </div>

         <div className="space-y-8">
            <h2 className="text-xl font-black text-[#003399] uppercase tracking-widest flex items-center gap-3">
               <span className="bg-[#FFD100] text-[#003399] w-8 h-8 rounded-lg flex items-center justify-center text-sm">?</span>
               Perguntas Frequentes
            </h2>
            <div className="grid gap-4">
               {[
                  { q: "A IA substitui o farmacêutico?", a: "Absolutamente não. A IA PharmaPro é uma ferramenta de consulta para agilizar o atendimento e sugerir combos de venda. A palavra final e a responsabilidade técnica são sempre do profissional presente no balcão." },
                  { q: "O catálogo é atualizado automaticamente?", a: "Sim, o catálogo reflete os produtos estratégicos da Cimed e suas disponibilidades genéricas para o mercado brasileiro." },
                  { q: "Como a IA sugere o ticket médio alto?", a: "Ela utiliza algoritmos de cross-selling que relacionam sintomas agudos (ex: gripe) com necessidades de recuperação (ex: vitaminas), criando combos lógicos e benéficos para o cliente." },
                  { q: "A plataforma funciona offline?", a: "Atualmente, a plataforma requer conexão constante com a internet para processar as consultas via IA de forma rápida e precisa." }
               ].map((faq, i) => (
                  <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                     <h3 className="font-black text-slate-800 mb-2">{faq.q}</h3>
                     <p className="text-sm text-slate-500 font-medium leading-relaxed">{faq.a}</p>
                  </div>
               ))}
            </div>
         </div>

         <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-[#003399] text-white p-10 rounded-3xl shadow-2xl relative overflow-hidden group">
               <div className="absolute top-0 right-0 p-8 opacity-10 text-6xl group-hover:rotate-12 transition-transform">📧</div>
               <h3 className="text-xl font-black mb-4">Suporte Técnico</h3>
               <p className="text-blue-100 text-sm mb-8 leading-relaxed">Teve algum problema com a plataforma ou tem sugestão de novos produtos? Nossa equipe técnica está pronta para ajudar.</p>
               <a href="mailto:suporte@pharmapro.com.br" className="inline-block bg-[#FFD100] text-[#003399] px-6 py-3 rounded-xl font-black text-xs uppercase tracking-widest hover:scale-105 transition-transform">Enviar E-mail</a>
            </div>
            <div className="bg-white border-2 border-slate-100 p-10 rounded-3xl shadow-sm group text-left">
               <h3 className="text-xl font-black text-[#003399] mb-4">Treinamento Cimed</h3>
               <p className="text-slate-500 text-sm mb-8 leading-relaxed">Quer se aprofundar ainda mais nos produtos Cimed e técnicas de venda? Acesse nossa academia de cursos online.</p>
               <a href="https://cimed.com.br" target="_blank" className="inline-block bg-slate-900 text-white px-6 py-3 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-indigo-600 transition-colors">Acessar Cimed Pro</a>
            </div>
         </div>

         <div className="pt-10 border-t border-slate-200 text-center flex flex-col items-center gap-6">
            <button onClick={() => setViewTab('landing')} className="bg-[#003399] text-white px-8 py-3 rounded-full font-black text-xs uppercase tracking-widest hover:bg-[#FFD100] hover:text-[#003399] transition-all">Voltar ao Início</button>
            <div className="space-y-1">
               <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">Desenvolvedor da Plataforma PharmaPro</p>
               <p className="text-sm font-black text-[#003399]">Sydney Caiaffa</p>
            </div>
         </div>
      </div>
    </div>
  );

  const renderProductCardItem = (item: any) => {
    const p = item.catalogMatch;
    return (
      <div key={item.name} className="p-3 bg-white border border-slate-100 rounded-xl shadow-sm mb-2 hover:border-indigo-200 transition-colors text-left">
        <div className="flex justify-between items-start">
          <div className="font-bold text-slate-800 text-sm">{p ? p.name : item.name}</div>
          {p && <div className="text-emerald-600 font-bold text-sm whitespace-nowrap ml-2">R$ {p.price.toFixed(2)}</div>}
        </div>
        {item.reason && <p className="text-[11px] text-slate-500 mt-1 leading-tight">{item.reason}</p>}
        {p && (
          <div className="flex items-center gap-2 mt-2">
            <span className={`text-[9px] px-2 py-0.5 rounded-full font-bold uppercase ${p.stock > 10 ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
              Estoque: {p.stock}
            </span>
            <span className="text-[9px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full uppercase">
              {p.category}
            </span>
          </div>
        )}
      </div>
    );
  };

  if (viewTab === 'landing') {
    return renderLandingPage();
  }

  if (viewTab === 'terms') {
    return renderTermsOfUse();
  }

  if (viewTab === 'privacy') {
    return renderPrivacyPolicy();
  }

  if (viewTab === 'help') {
    return renderHelpPage();
  }

  if (viewTab === 'benefits') {
    return (
      <Layout>
        <button onClick={() => setViewTab('landing')} className="mb-4 text-[10px] font-black uppercase text-indigo-600 flex items-center gap-2">← Voltar</button>
        {renderBenefitsPage()}
      </Layout>
    );
  }

  if (viewTab === 'howItWorks') {
    return (
      <Layout>
        <button onClick={() => setViewTab('landing')} className="mb-4 text-[10px] font-black uppercase text-indigo-600 flex items-center gap-2">← Voltar</button>
        {renderHowItWorksPage()}
      </Layout>
    );
  }

  if (viewTab === 'differentials') {
    return (
      <Layout>
        <button onClick={() => setViewTab('landing')} className="mb-4 text-[10px] font-black uppercase text-indigo-600 flex items-center gap-2">← Voltar</button>
        {renderDifferentialsPage()}
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-6xl mx-auto space-y-4 md:space-y-6">
        <div className="flex flex-col md:flex-row gap-3 md:gap-4 items-center justify-between">
            <div className="bg-white p-1 rounded-xl md:rounded-2xl shadow-sm border border-slate-200 flex w-full md:w-auto overflow-x-auto scrollbar-hide no-scrollbar">
                <button
                    onClick={() => setViewTab('consult')}
                    className={`flex-1 min-w-[100px] md:min-w-[120px] py-2.5 md:py-3 px-4 md:px-6 rounded-lg md:rounded-xl font-bold text-[10px] md:text-xs transition-all flex items-center justify-center gap-1.5 md:gap-2 whitespace-nowrap ${
                        viewTab === 'consult' 
                        ? 'bg-indigo-600 text-white shadow-lg' 
                        : 'text-slate-500 hover:bg-slate-50'
                    }`}
                >
                    <span className="text-sm md:text-lg">🤖</span> Assistente
                </button>
                <button
                    onClick={() => setViewTab('vendaPlus')}
                    className={`flex-1 min-w-[100px] md:min-w-[120px] py-2.5 md:py-3 px-4 md:px-6 rounded-lg md:rounded-xl font-bold text-[10px] md:text-xs transition-all flex items-center justify-center gap-1.5 md:gap-2 whitespace-nowrap ${
                        viewTab === 'vendaPlus' 
                        ? 'bg-orange-500 text-white shadow-lg' 
                        : 'text-slate-500 hover:bg-slate-50'
                    }`}
                >
                    <span className="text-sm md:text-lg">💰</span> Venda +
                </button>
                <button
                    onClick={() => setViewTab('training')}
                    className={`flex-1 min-w-[100px] md:min-w-[120px] py-2.5 md:py-3 px-4 md:px-6 rounded-lg md:rounded-xl font-bold text-[10px] md:text-xs transition-all flex items-center justify-center gap-1.5 md:gap-2 whitespace-nowrap ${
                        viewTab === 'training' 
                        ? 'bg-indigo-900 text-white shadow-lg' 
                        : 'text-slate-500 hover:bg-slate-50'
                    }`}
                >
                    <span className="text-sm md:text-lg">🎓</span> Academia
                </button>
                <button
                    onClick={() => setViewTab('incentives')}
                    className={`flex-1 min-w-[100px] md:min-w-[120px] py-2.5 md:py-3 px-4 md:px-6 rounded-lg md:rounded-xl font-bold text-[10px] md:text-xs transition-all flex items-center justify-center gap-1.5 md:gap-2 whitespace-nowrap ${
                        viewTab === 'incentives' 
                        ? 'bg-emerald-600 text-white shadow-lg' 
                        : 'text-slate-500 hover:bg-slate-50'
                    }`}
                >
                    <span className="text-sm md:text-lg">🎁</span> Incentivos
                </button>
                <button
                    onClick={() => setViewTab('differentials')}
                    className={`flex-1 min-w-[100px] md:min-w-[120px] py-2.5 md:py-3 px-4 md:px-6 rounded-lg md:rounded-xl font-bold text-[10px] md:text-xs transition-all flex items-center justify-center gap-1.5 md:gap-2 whitespace-nowrap ${
                        viewTab === 'differentials' 
                        ? 'bg-slate-900 text-white shadow-lg' 
                        : 'text-slate-500 hover:bg-slate-50'
                    }`}
                >
                    <span className="text-sm md:text-lg">🏆</span> Diferenciais
                </button>
                <button
                    onClick={() => setViewTab('catalog')}
                    className={`flex-1 min-w-[100px] md:min-w-[120px] py-2.5 md:py-3 px-4 md:px-6 rounded-lg md:rounded-xl font-bold text-[10px] md:text-xs transition-all flex items-center justify-center gap-1.5 md:gap-2 whitespace-nowrap ${
                        viewTab === 'catalog' 
                        ? 'bg-yellow-400 text-indigo-900 shadow-lg' 
                        : 'text-slate-500 hover:bg-slate-50'
                    }`}
                >
                    <span className="text-sm md:text-lg">📋</span> Catálogo
                </button>
            </div>
            
            <button 
              onClick={() => {setViewTab('landing'); window.scrollTo(0,0)}}
              className="text-[9px] font-bold text-slate-400 hover:text-indigo-600 transition-colors uppercase flex items-center gap-1"
            >
              <span>←</span> Voltar para a Landing
            </button>
        </div>

        {viewTab === 'training' ? renderTrainingPage() : viewTab === 'incentives' ? renderIncentivesPage() : viewTab === 'howItWorks' ? renderHowItWorksPage() : viewTab === 'differentials' ? renderDifferentialsPage() : viewTab === 'vendaPlus' ? renderVendaPlus() : viewTab === 'consult' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-in fade-in duration-500">
            <div className="lg:col-span-4 space-y-4 md:space-y-6">
                <section className="bg-white p-5 md:p-6 rounded-2xl shadow-sm border border-slate-200">
                    <h2 className="text-sm md:text-md font-bold mb-4 flex items-center gap-2 text-left">
                        <span className="text-indigo-600 text-lg md:text-xl">👤</span> Perfil do Balconista
                    </h2>
                    <div className="grid grid-cols-1 gap-3 text-sm text-left">
                        <div className="relative">
                            <label className="text-[9px] uppercase font-bold text-slate-400 absolute left-3 top-1">Nome</label>
                            <input 
                                type="text" 
                                value={clerk.name}
                                onChange={(e) => setClerk({...clerk, name: e.target.value})}
                                className="w-full pt-4 md:pt-5 pb-1.5 md:pb-2 px-3 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 font-bold text-xs md:text-sm"
                            />
                        </div>
                        <div className="relative">
                            <label className="text-[9px] uppercase font-bold text-slate-400 absolute left-3 top-1">Experiência</label>
                            <select 
                                value={clerk.experience}
                                onChange={(e) => setClerk({...clerk, experience: e.target.value as any})}
                                className="w-full pt-4 md:pt-5 pb-1.5 md:pb-2 px-3 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 font-bold text-xs md:text-sm"
                            >
                                <option value="iniciante">Iniciante</option>
                                <option value="intermediário">Intermediário</option>
                                <option value="experiente">Experiente</option>
                            </select>
                        </div>
                    </div>
                </section>

                <section className="bg-white p-5 md:p-6 rounded-2xl shadow-sm border border-slate-200 relative">
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="text-sm md:text-md font-bold flex items-center gap-2 text-left">
                          <span className="text-indigo-600 text-lg md:text-xl">🛒</span> Ficha do Atendimento
                      </h2>
                      <div className="relative">
                        <button
                          type="button"
                          onMouseEnter={() => setShowSymptomsTooltip(true)}
                          onMouseLeave={() => setShowSymptomsTooltip(false)}
                          onClick={() => setShowSymptomsTooltip(!showSymptomsTooltip)}
                          className="w-5 h-5 rounded-full bg-slate-100 text-slate-500 text-[10px] flex items-center justify-center hover:bg-indigo-600 hover:text-white transition-all border border-slate-200"
                        >
                          ?
                        </button>
                        {showSymptomsTooltip && (
                          <div className="absolute right-0 bottom-full mb-3 w-64 p-4 bg-slate-900 text-white text-[11px] rounded-2xl shadow-2xl z-50 animate-in fade-in zoom-in duration-200 text-left">
                            <p className="font-black text-indigo-400 uppercase tracking-widest mb-2 text-[9px]">Como preencher?</p>
                            <p className="opacity-90 leading-relaxed">Descreva o que o cliente relatou. Quanto mais detalhes sobre tempo e intensidade, melhor a IA sugere o tratamento completo.</p>
                            <p className="mt-3 font-bold text-indigo-300">Exemplos:</p>
                            <ul className="mt-1 space-y-1.5 opacity-90 italic">
                              <li>• "Tosse seca e dor de garganta há 3 dias"</li>
                              <li>• "Febre de 38.5 e dor no corpo (Gripe)"</li>
                              <li>• "Azia e queimação após o almoço"</li>
                            </ul>
                            <div className="absolute top-full right-2 border-8 border-transparent border-t-slate-900"></div>
                          </div>
                        )}
                      </div>
                    </div>
                    <form onSubmit={handleConsult} className="space-y-4">
                        <div className="bg-indigo-50 p-1 rounded-lg md:rounded-xl flex gap-1 mb-2">
                            {(Object.values(AppMode) as AppMode[]).map((m) => (
                                <button
                                    key={m}
                                    type="button"
                                    onClick={() => setMode(m)}
                                    className={`flex-1 py-1.5 md:py-2 rounded-md md:rounded-lg text-[8px] md:text-[10px] font-black uppercase tracking-tight transition-all ${
                                        mode === m ? 'bg-white text-indigo-700 shadow-sm' : 'text-indigo-400 opacity-60'
                                    }`}
                                >
                                    {m}
                                </button>
                            ))}
                        </div>
                        <div className="text-left">
                            <textarea 
                                required
                                rows={4}
                                placeholder="Relato do cliente..."
                                value={clientInput.symptoms}
                                onChange={(e) => setClientInput({...clientInput, symptoms: e.target.value})}
                                className="w-full p-3 md:p-4 bg-slate-50 border border-slate-200 rounded-xl text-xs md:text-sm outline-none focus:ring-2 focus:ring-indigo-500 min-h-[120px] md:min-h-[140px] resize-none font-medium"
                            />
                        </div>
                        <div className="flex gap-2">
                            <select 
                                value={clientInput.ageProfile}
                                onChange={(e) => setClientInput({...clientInput, ageProfile: e.target.value})}
                                className="flex-1 p-2.5 md:p-3 bg-slate-50 border border-slate-200 rounded-lg text-xs md:text-sm outline-none focus:ring-2 focus:ring-indigo-500 font-bold"
                            >
                                <option>Adulto</option>
                                <option>Criança</option>
                                <option>Idoso</option>
                                <option>Gestante</option>
                            </select>
                        </div>
                        <button 
                            type="submit"
                            disabled={loading}
                            className={`w-full py-3.5 md:py-4 rounded-xl font-black text-white shadow-lg md:shadow-xl transition-all flex items-center justify-center gap-2 uppercase tracking-widest text-xs md:text-sm ${
                                loading ? 'bg-indigo-400' : 'bg-indigo-600 hover:bg-indigo-700 active:scale-[0.98]'
                            }`}
                        >
                            {loading ? (
                                <><span className="animate-spin text-lg">💊</span> Analisando...</>
                            ) : (
                                <><span>✨</span> Gerar Sugestão</>
                            )}
                        </button>
                    </form>
                </section>
            </div>

            <div className="lg:col-span-8">
                {loading && (
                  <div className="h-full min-h-[300px] flex flex-col items-center justify-center p-8 md:p-12 bg-white rounded-2xl md:rounded-3xl border border-slate-200 shadow-inner">
                    <div className="text-5xl md:text-6xl mb-6 animate-pulse">🧪</div>
                    <p className="text-indigo-600 font-black text-lg md:text-xl text-center uppercase tracking-tighter">IA Analisando Sintomas</p>
                    <p className="text-slate-400 text-[10px] md:text-sm mt-2 font-medium text-center">Consultando portfólio estratégico Cimed...</p>
                  </div>
                )}

                {!result && !loading && (
                    <div className="h-full min-h-[300px] flex flex-col items-center justify-center text-center p-8 md:p-12 bg-slate-100 border-2 border-dashed border-slate-300 rounded-2xl md:rounded-3xl opacity-70">
                        <div className="text-6xl md:text-7xl mb-6 grayscale opacity-30">💊</div>
                        <h3 className="text-lg md:text-xl font-extrabold text-slate-500 uppercase tracking-widest">Atendimento</h3>
                        <p className="text-slate-400 max-w-sm mx-auto mt-3 font-medium text-xs md:text-sm">Inicie o atendimento preenchendo os dados do cliente para receber recomendações estratégicas.</p>
                    </div>
                )}

                {result && !loading && (
                    <div className="space-y-4 animate-in fade-in slide-in-from-right duration-500 text-left">
                        <div className="bg-white p-5 md:p-6 rounded-2xl shadow-sm border-l-4 md:border-l-8 border-indigo-600">
                            <h3 className="text-[9px] md:text-[11px] uppercase font-black text-indigo-500 mb-1.5 md:mb-2 tracking-widest">Avaliação da IA</h3>
                            <p className="text-slate-700 font-extrabold text-lg md:text-xl leading-tight md:leading-snug">{result.situation}</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="bg-emerald-50 p-5 md:p-6 rounded-2xl md:rounded-3xl border border-emerald-100 shadow-sm">
                                <h3 className="text-[9px] md:text-[11px] uppercase font-black text-emerald-700 mb-3 md:mb-4 flex items-center gap-2">
                                    <span className="w-1.5 md:w-2 h-1.5 md:h-2 bg-emerald-500 rounded-full"></span>
                                    Recomendação Principal
                                </h3>
                                <div className="space-y-2">{result.mainSuggestion.map(renderProductCardItem)}</div>
                            </div>
                            <div className="bg-amber-50 p-5 md:p-6 rounded-2xl md:rounded-3xl border border-amber-100 shadow-sm">
                                <h3 className="text-[9px] md:text-[11px] uppercase font-black text-amber-700 mb-3 md:mb-4 flex items-center gap-2">
                                    <span className="w-1.5 md:w-2 h-1.5 md:h-2 bg-amber-500 rounded-full"></span>
                                    Venda Adicional (Combo)
                                </h3>
                                <div className="space-y-2">{result.additionalSales.map(renderProductCardItem)}</div>
                            </div>
                        </div>

                        <div className="bg-gradient-to-br from-indigo-700 to-indigo-900 p-6 md:p-8 rounded-2xl md:rounded-3xl shadow-xl text-white relative overflow-hidden group border-b-4 md:border-b-8 border-yellow-400">
                            <h3 className="text-[9px] md:text-[11px] uppercase font-black text-indigo-200 mb-3 md:mb-4 tracking-widest flex items-center gap-2">
                                💬 Script de Venda Sugerido
                            </h3>
                            <p className="text-lg md:text-2xl font-bold leading-tight italic">
                                "{result.pitch}"
                            </p>
                        </div>

                        {mode === AppMode.TRAINING && (
                            <div className="bg-white p-5 md:p-6 rounded-2xl md:rounded-3xl border border-slate-200 shadow-sm">
                                <h3 className="text-[10px] md:text-xs uppercase font-black text-indigo-600 mb-3 md:mb-4">📚 Conhecimento Técnico</h3>
                                <div className="p-3 md:p-4 bg-indigo-50 rounded-xl md:rounded-2xl mb-4">
                                    <p className="text-xs md:text-sm text-indigo-900 leading-relaxed font-bold italic">"{result.explanation}"</p>
                                </div>
                                {result.errorsToAvoid && result.errorsToAvoid.length > 0 && (
                                  <div className="mt-4 pt-4 border-t border-slate-100">
                                    <p className="text-[9px] md:text-[10px] uppercase font-black text-red-500 mb-2 tracking-tighter">🚨 EVITAR NESTE CASO:</p>
                                    <ul className="grid grid-cols-1 gap-1.5 md:gap-2">
                                      {result.errorsToAvoid.map((e, idx) => (
                                        <li key={idx} className="text-[11px] md:text-xs text-red-700 flex gap-2 items-center font-medium">
                                            <span className="w-1 h-1 md:w-1.5 md:h-1.5 bg-red-400 rounded-full shrink-0"></span> {e}
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                )}
                            </div>
                        )}

                        <div className="bg-slate-900 p-4 md:p-5 rounded-xl md:rounded-2xl text-slate-300 text-[10px] md:text-[11px] flex gap-4 md:gap-5 items-center border border-slate-700 shadow-xl">
                            <span className="text-2xl md:text-3xl">🛡️</span>
                            <div>
                                <p className="font-black text-slate-100 uppercase mb-0.5 md:mb-1 tracking-widest text-[10px] md:text-xs text-left">Segurança e Ética</p>
                                <p className="leading-relaxed opacity-75 font-medium text-left">{result.warnings}</p>
                            </div>
                        </div>
                    </div>
                )}
            </div>
          </div>
        ) : (
          <div className="animate-in fade-in duration-500 space-y-4 md:space-y-6 text-left">
            <div className="bg-white p-5 md:p-6 rounded-2xl md:rounded-3xl shadow-sm border border-slate-200 flex flex-col md:flex-row gap-4 items-center justify-between">
               <div className="text-center md:text-left">
                  <h2 className="text-xl md:text-2xl font-black text-indigo-900">Soluções Cimed</h2>
                  <p className="text-slate-500 text-xs md:text-sm font-medium">Portfólio estratégico para o balcão.</p>
               </div>
               <div className="relative w-full md:w-96">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">🔍</span>
                  <input 
                    type="text" 
                    placeholder="Buscar produto ou doença..." 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 md:py-3 bg-slate-50 border border-slate-200 rounded-xl md:rounded-2xl outline-none focus:ring-2 focus:ring-indigo-500 text-xs md:text-sm font-medium shadow-inner"
                  />
               </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 pb-12">
                {filteredCatalog.map((product) => (
                  <div key={product.id} className="bg-white rounded-2xl md:rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col overflow-hidden group text-left">
                    <div className="p-1">
                      <div className="h-32 md:h-44 bg-slate-50 rounded-xl md:rounded-[1.8rem] flex items-center justify-center text-4xl md:text-6xl group-hover:scale-105 transition-transform duration-500 ease-out">
                        {product.category.includes('Gripe') ? '🤒' : 
                         product.category.includes('Vitamina') || product.category.includes('Multivitamínico') ? '⚡' : 
                         product.category.includes('Labial') ? '💄' : 
                         product.category.includes('Dor') ? '🩹' : 
                         product.category.includes('Digestão') || product.category.includes('Estômago') ? '🍃' :
                         product.category.includes('Vermífugo') ? '🐛' :
                         product.category.includes('Alergia') ? '🤧' : 
                         product.category.includes('Higiene') ? '🧼' : '📦'}
                      </div>
                    </div>
                    <div className="p-4 md:p-6 flex-1 flex flex-col">
                      <div className="flex justify-between items-start mb-3">
                        <span className="text-[8px] md:text-[9px] font-black uppercase text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-full">{product.category}</span>
                        <div className="flex flex-col items-end">
                           <span className="text-base md:text-xl font-black text-emerald-600">R$ {product.price.toFixed(2)}</span>
                        </div>
                      </div>
                      <h3 className="font-black text-slate-800 text-sm md:text-base leading-tight mb-2 h-8 md:h-12 overflow-hidden line-clamp-2">{product.name}</h3>
                      <p className="text-[10px] md:text-xs text-slate-400 font-medium leading-relaxed mb-5 line-clamp-2">{product.description}</p>
                      
                      <div className="mt-auto pt-4 border-t border-slate-50 flex items-center justify-between">
                         <div className="flex flex-col">
                            <span className="text-[8px] md:text-[9px] uppercase font-bold text-slate-300">Estoque</span>
                            <span className={`text-[10px] md:text-xs font-black ${product.stock > 10 ? 'text-green-600' : 'text-amber-600'}`}>
                              {product.stock > 0 ? `${product.stock} un` : 'Esgotado'}
                            </span>
                         </div>
                         <button 
                          onClick={() => {
                            setClientInput({...clientInput, symptoms: `Interesse no produto: ${product.name}`});
                            setViewTab('consult');
                            window.scrollTo(0,0);
                          }}
                          className="bg-slate-900 text-white px-4 md:px-5 py-2 md:py-2.5 rounded-xl text-[9px] md:text-[10px] font-black uppercase hover:bg-indigo-600 hover:scale-105 transition-all shadow-md active:scale-95"
                         >
                            Consultar IA
                         </button>
                      </div>
                    </div>
                  </div>
                ))}
            </div>

            {filteredCatalog.length === 0 && (
              <div className="text-center py-16 md:py-24 bg-white rounded-[2rem] border-2 border-dashed border-slate-200">
                <div className="text-5xl md:text-7xl mb-4 opacity-20">🔎</div>
                <p className="text-slate-400 font-bold text-sm md:text-lg">Nenhum produto Cimed encontrado para "{searchTerm}".</p>
                <button onClick={() => setSearchTerm('')} className="mt-4 text-indigo-600 font-bold text-xs underline">Limpar busca</button>
              </div>
            )}
          </div>
        )}
      </div>
    </Layout>
  );
}
