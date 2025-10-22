import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ShoppingCart, Heart, Check, Star, ChevronDown, Gift } from 'lucide-react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Progress } from '@/components/ui/progress';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function HomePage() {
  const [selectedOption, setSelectedOption] = useState('1');
  const [cartOpen, setCartOpen] = useState(false);
  const [rating, setRating] = useState(0);
  const [showBefore, setShowBefore] = useState(true);
  const [mainImage, setMainImage] = useState('/produto_amoras.png');
  const [reviewComment, setReviewComment] = useState('');
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  const handleReviewSubmit = () => {
    if (rating > 0 && reviewComment.trim()) {
      // Simular envio da avaliação
      setReviewSubmitted(true);
      setTimeout(() => {
        setReviewSubmitted(false);
        setRating(0);
        setReviewComment('');
      }, 3000);
    }
  };

  const scaleIn = {
    initial: { opacity: 0, scale: 0.9 },
    whileInView: { opacity: 1, scale: 1 },
    viewport: { once: true },
    transition: { duration: 0.5 }
  };

  return (
    <div className="min-h-screen bg-[#F5F5DC]">
      {/* Fixed Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#800080] shadow-md">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center">
            <img src="/logon.png" alt="Zerestrias Oficial" className="h-16 w-auto" />
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <a href="#produtos" className="text-white hover:text-[#C8A2C8] transition-colors font-medium">Produtos</a>
            <a href="#outros" className="text-white hover:text-[#C8A2C8] transition-colors font-medium">Outros</a>
            <a href="#contato" className="text-white hover:text-[#C8A2C8] transition-colors font-medium">Contato</a>
            <a href="#loja" className="text-white hover:text-[#C8A2C8] transition-colors font-medium">Loja</a>
          </nav>
          <Sheet open={cartOpen} onOpenChange={setCartOpen}>
            <SheetTrigger asChild>
              <button className="flex items-center gap-2 bg-[#C8A2C8] text-white px-4 py-2 rounded-full hover:bg-[#C8A2C8] transition-colors">
                <ShoppingCart className="w-5 h-5" />
                <span className="hidden sm:inline">Carrinho</span>
              </button>
            </SheetTrigger>
            <SheetContent>
              <SheetHeader>
                <SheetTitle className="text-[#800080]">Seu Carrinho</SheetTitle>
              </SheetHeader>
              <div className="flex flex-col items-center justify-center h-full py-8">
                <div className="text-center space-y-4">
                  <ShoppingCart className="w-16 h-16 text-gray-300 mx-auto" />
                  <h3 className="text-lg font-semibold text-gray-700">Carrinho vazio!</h3>
                  <p className="text-sm text-gray-600">Parece que você ainda não adicionou nenhum item ao seu carrinho</p>
                  <div className="bg-[#800080]/10 p-4 rounded-lg mt-6">
                    <p className="text-sm font-medium text-[#800080] flex items-center gap-2 justify-center">
                      <Gift className="w-5 h-5" />
                      Adicione R$ 99,00 para ativar o FRETE BR GRÁTIS
                    </p>
                  </div>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-[#F5F5DC] relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-400/20 to-purple-600/20"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid md:grid-cols-2 gap-8 lg:gap-16 items-center">
            {/* Product Images Column */}
            <motion.div {...fadeIn} className="space-y-6">
              <div className="bg-[#383838] rounded-3xl shadow-2xl" style={{ borderRadius: '25px' }}>
                <img
                  src={mainImage}
                  alt="Zerestrias 300g"
                  className="w-full h-full object-contain" 
                  style={{ borderRadius: '25px' }}/>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <motion.div
                  {...scaleIn}
                  transition={{ delay: 0.2 }}
                  className="bg-[#383838] rounded-xl p-2 shadow-lg cursor-pointer hover:ring-2 hover:ring-purple-500 transition-all"
                  onClick={() => setMainImage('/mProduto.png')}>
                  <img
                    src="/mProduto.png"
                    alt="Main"
                    className="w-full aspect-square object-cover rounded-lg" />
                </motion.div>

                <motion.div
                  {...scaleIn}
                  transition={{ delay: 0.3 }}
                  className="bg-[#383838] rounded-xl p-2 shadow-lg cursor-pointer hover:ring-2 hover:ring-purple-500 transition-all"
                  onClick={() => setMainImage('/produtoDeramando.png')}>
                  <img
                    src="/produtoDeramando.png"
                    alt="Textura"
                    className="w-full aspect-square object-cover rounded-lg" />
                </motion.div>

                <motion.div
                  {...scaleIn}
                  transition={{ delay: 0.4 }}
                  className="bg-[#383838] rounded-xl p-2 shadow-lg cursor-pointer hover:ring-2 hover:ring-purple-500 transition-all"
                  onClick={() => setMainImage('/mulher_pas.png')}>
                  <img
                    src="/mulher_pas.png"
                    alt="Aplicação"
                    className="w-full aspect-square object-cover rounded-lg" />
                </motion.div>
              </div>
            </motion.div>

            {/* Product Details Column */}
            <motion.div {...fadeIn} transition={{ delay: 0.2 }} className="space-y-6">
              <div className="space-y-4">
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#383838] drop-shadow-lg">
                  Creme Zerestrias Multifuncional 200g
                </h1>
                
                <div className="flex items-center gap-2">
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) =>
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    )}
                  </div>
                  <span className="text-[#383838]/90 text-sm">(4.9) 2,847 avaliações</span>
                </div>

                <p className="text-lg text-[#383838]/90 leading-relaxed">
                  Fórmula exclusiva para combater estrias, celulite, flacidez e gordura localizada
                </p>
              </div>
              
              <div className="bg-white rounded-3xl p-6 lg:p-8 shadow-2xl space-y-6">
                <div className="space-y-4">
                  {/* Free Shipping Badge */}
                  <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-3 py-1.5 rounded-full text-sm font-semibold">
                    <Check className="w-4 h-4" />
                    Frete grátis
                  </div>

                  {/* Star Rating */}
                  <div className="flex items-center gap-2">
                    <div className="flex">
                      {[...Array(5)].map((_, i) =>
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                      )}
                    </div>
                    <span className="text-sm font-medium text-gray-600">(35)</span>
                  </div>

                  {/* Product Title */}
                  <h2 className="text-2xl font-bold text-gray-900">
                    Creme Adeus Multifuncional 300g
                  </h2>

                  {/* Product Description */}
                  <p className="text-gray-600 leading-relaxed">
                    Descubra o poder da ADEUS, o tratamento intensivo que não só trata estrias, mas também nutre e revitaliza sua pele
                  </p>

                  {/* Purchase Options */}
                  <div className="space-y-3">
                    {/* Option 1 */}
                    <label className={`block cursor-pointer transition-all ${selectedOption === '1' ? 'ring-2 ring-gray-300' : ''}`} style={{ borderRadius: '11px' }}>
                      <div className="flex items-center gap-3 p-4 border-2 rounded-xl hover:border-gray-300">
                        <input
                          type="checkbox"
                          checked={selectedOption === '1'}
                          onChange={() => setSelectedOption('1')}
                          className="w-5 h-5 rounded-md border-gray-300 text-purple-600 focus:ring-purple-500" />

                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-semibold text-gray-900">Leve 1 pote</p>
                              <p className="text-sm text-purple-600 font-medium">Experimente!</p>
                            </div>
                            <div className="text-right">
                              <p className="text-sm text-gray-400 line-through">R$ 249,90</p>
                              <p className="text-2xl font-bold text-purple-600">R$ 167,00</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </label>

                    {/* Option 2 - Most Popular */}
                    <label className={`block cursor-pointer transition-all ${selectedOption === '2' ? 'ring-2 ring-purple-500' : ''}`} style={{ borderRadius: '11px' }}>
                      <div className="relative flex items-center gap-3 p-4 border-2 border-purple-500 bg-purple-50 rounded-xl">
                        <div className="absolute -top-3 right-4 bg-purple-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                          ❤️ Mais vendido
                        </div>
                        <input
                          type="checkbox"
                          checked={selectedOption === '2'}
                          onChange={() => setSelectedOption('2')}
                          className="w-5 h-5 rounded-md border-gray-300 text-purple-600 focus:ring-purple-500" />

                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-semibold text-gray-900">Leve 2 potes</p>
                              <p className="text-sm text-gray-600">R$124,50 cada</p>
                            </div>
                            <div className="text-right">
                              <p className="text-sm text-gray-400 line-through">R$ 349,90</p>
                              <p className="text-2xl font-bold text-purple-600">R$ 249,00</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </label>

                    {/* Option 3 */}
                    <label className={`block cursor-pointer transition-all ${selectedOption === '3' ? 'ring-2 ring-gray-300' : ''}`} style={{ borderRadius: '11px' }}>
                      <div className="flex items-center gap-3 p-4 border-2 rounded-xl hover:border-gray-300">
                        <input
                          type="checkbox"
                          checked={selectedOption === '3'}
                          onChange={() => setSelectedOption('3')}
                          className="w-5 h-5 rounded-md border-gray-300 text-purple-600 focus:ring-purple-500" />

                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-semibold text-gray-900">Leve 3 potes</p>
                              <p className="text-sm text-gray-600">R$112,33 cada</p>
                            </div>
                            <div className="text-right">
                              <p className="text-sm text-gray-400 line-through">R$ 459,90</p>
                              <p className="text-2xl font-bold text-purple-600">R$ 337,00</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </label>
                  </div>
                </div>

                <Button
                  className="w-full bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white py-6 text-lg font-bold rounded-2xl transition-all transform hover:scale-105 shadow-xl">
                  <ShoppingCart className="w-6 h-6 mr-2" />
                  ADICIONAR AO CARRINHO
                </Button>

                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-green-600">
                    <Check className="w-5 h-5" />
                    <span className="text-sm font-semibold">Frete Grátis para Todo Brasil</span>
                  </div>
                  <div className="flex items-center gap-3 text-green-600">
                    <Check className="w-5 h-5" />
                    <span className="text-sm font-semibold">Entrega Rápida e Segura</span>
                  </div>
                  <div className="flex items-center gap-3 text-green-600">
                    <Check className="w-5 h-5" />
                    <span className="text-sm font-semibold">Garantia de 30 Dias</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-200">
                  <button className="flex items-center gap-2 text-purple-600 hover:text-purple-700 font-medium transition-colors">
                    <Heart className="w-5 h-5" />
                    <span>Adicionar aos favoritos</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Promotional Banner - Outubro Rosa */}
      <section className="bg-gradient-to-r from-[#800080] to-[#663399] relative overflow-hidden">
        <img 
          src="/banner_outubro.png" 
          alt="Banner Outubro Rosa" 
          className="w-full h-auto"
        />
      </section>

      {/* Efficiency Section */}
      <section className="py-20 bg-[#F5F5DC]">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div {...fadeIn} transition={{ delay: 0.2 }}>
              <img
                src="/emMulher.png"
                alt="Aplicação do creme"
                className="w-full rounded-2xl shadow-2xl" />

            </motion.div>

            <motion.div {...fadeIn} transition={{ delay: 0.3 }} className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-[#9B00BA] mb-4">
                Eficácia comprovada.<br />A solução perfeita para a sua pele.
              </h2>
              
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="bg-[#800080] rounded-full p-2 mt-1">
                    <Check className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-[#800080]">Colágeno & Elastina</h3>
                    <p className="text-gray-700">Restaura a elasticidade natural da pele e previne o aparecimento de novas estrias</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="bg-[#800080] rounded-full p-2 mt-1">
                    <Check className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-[#800080]">Óleo de Amêndoas</h3>
                    <p className="text-gray-700">Hidratação profunda que nutre e suaviza a textura da pele</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="bg-[#800080] rounded-full p-2 mt-1">
                    <Check className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-[#800080]">Vitamina E</h3>
                    <p className="text-gray-700">Poderoso antioxidante que protege e regenera as células da pele</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-lg flex items-center gap-3">
                <Heart className="w-8 h-8 text-[#800080] fill-[#800080]" />
                <p className="text-lg font-medium text-[#800080]">
                  Que utiliza está amando ❤️
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Goodbye Imperfections - Before/After */}
      <section className="py-20 bg-[#C8A2C8]">
        <div className="container mx-auto px-4">
          <motion.div {...fadeIn} className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#800080] mb-4">
              Dê adeus às estrias e flacidez<br />de uma vez por todas
            </h2>
            <p className="text-lg text-[#4B0082] max-w-2xl mx-auto">
              Resultados reais de clientes que transformaram sua pele
            </p>
          </motion.div>

          <motion.div {...scaleIn} className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Imagem Antes */}
              <div className="relative bg-white rounded-3xl shadow-2xl overflow-hidden">
                <img
                  src="/antes.webp"
                  alt="Antes"
                  className="w-full h-64 md:h-80 object-cover" />
                <div className="absolute top-4 left-4 bg-red-500 text-white px-4 py-2 rounded-full font-bold">
                  ANTES
                </div>
              </div>
              
              {/* Imagem Depois */}
              <div className="relative bg-white rounded-3xl shadow-2xl overflow-hidden">
                <img
                  src="/depois.webp"
                  alt="Depois"
                  className="w-full h-64 md:h-80 object-cover" />
                <div className="absolute top-4 right-4 bg-[#800080] text-white px-4 py-2 rounded-full font-bold">
                  DEPOIS
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div {...fadeIn} transition={{ delay: 0.3 }} className="text-center mt-8">
            <Button className="bg-[#800080] hover:bg-[#800080] text-white px-12 py-6 text-xl rounded-full shadow-xl transform hover:scale-105 transition-all">
              Quero Transformar Minha Pele
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Quick Transformation */}
      <section className="py-20 bg-[#D3D3D3]">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div {...fadeIn}>
              <img
                src="/produto_amoras.png"
                alt="Produto Zerestrias"
                className="w-full rounded-2xl shadow-2xl" />

            </motion.div>

            <motion.div {...fadeIn} transition={{ delay: 0.2 }} className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-[#4B0082]">
                Zerestrias as estrias<br />
                <span className="text-[#800080]">Mais que um creme,<br />uma transformação</span>
              </h2>

              <div className="bg-[#F5F5DC] rounded-2xl p-8 shadow-xl">
                <div className="text-center">
                  <div className="text-6xl font-bold text-[#800080] mb-2">45</div>
                  <div className="text-2xl font-bold text-[#800080]">DIAS</div>
                  <p className="text-[#4B0082] mt-4 text-lg">
                    Para resultados visíveis e duradouros
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="bg-[#800080] rounded-full p-1">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                  <p className="text-gray-700 font-medium">Primeiros resultados em 20 dias</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="bg-[#800080] rounded-full p-1">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                  <p className="text-gray-700 font-medium">Redução visível de estrias em 45 dias</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="bg-[#800080] rounded-full p-1">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                  <p className="text-gray-700 font-medium">Pele mais firme e hidratada</p>
                </div>
              </div>

              <Button className="w-full bg-[#800080] hover:bg-[#800080] text-white py-6 text-lg rounded-full shadow-xl transform hover:scale-105 transition-all">
                Começar Minha Transformação
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section 7 - Benefits Section */}
      <section className="py-20 bg-[#C8A2C8]">
        <div className="container mx-auto px-4">
          <motion.div {...fadeIn} className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#800080] mb-4">
              Com apenas um pote, entramos 5 soluções incríveis
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-start">
            <motion.div {...fadeIn} transition={{ delay: 0.2 }} className="space-y-4">
              {[
              {
                title: 'Reduz a celulite',
                desc: 'Atua nas estrias recentes e antigas'
              },
              {
                title: 'Suaviza estrias',
                desc: 'Óleos naturais e manteiga de karité hidratam profundamente'
              },
              {
                title: 'Mobiliza a gordura localizada',
                desc: 'Reforça elasticidade'
              },
              {
                title: 'Uniformiza o tom da pele',
                desc: 'Colágeno e elastina reforçam estrutura'
              },
              {
                title: 'Ameniza estrias brancas',
                desc: 'Vitamina E protege contra radicais livres'
              }].
              map((benefit, index) =>
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all">

                  <div className="flex items-start gap-4">
                    <div className="bg-[#800080] rounded-full p-3 mt-1">
                      <Check className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-xl text-[#800080] mb-2">{benefit.title}</h3>
                      <p className="text-gray-700">{benefit.desc}</p>
                    </div>
                  </div>
                </motion.div>
              )}
            </motion.div>

            <motion.div {...scaleIn} transition={{ delay: 0.3 }} className="sticky top-24">
              <div className="relative bg-gradient-to-br from-[#800080] to-[#663399] rounded-3xl overflow-hidden shadow-2xl">
                <div className="absolute top-4 right-4 bg-[#FF1B8D] text-white px-4 py-2 rounded-full font-bold text-sm animate-pulse z-10">
                  Viralizou no TikTok
                </div>
                <img
                  src="/tiktok.png"
                  alt="TikTok Video"
                  className="w-full h-full object-cover" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section 8 - Never Easier Section */}
      <section className="py-20 bg-[#F5F5DC]">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div {...fadeIn} className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-[#800080]">
                Nunca foi tão fácil cuidar do seu corpo
              </h2>
              <p className="text-lg text-gray-700">
                Com Zerestrias, você tem uma fórmula completa que cuida de todas as necessidades da sua pele em um único produto. 
                Praticidade e resultados reais ao seu alcance.
              </p>
              <div className="space-y-3">
                {[
                'Aplicação simples e rápida',
                'Textura cremosa e agradável',
                'Absorção imediata',
                'Resultados visíveis'].
                map((item, index) =>
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-3">

                    <div className="bg-[#800080] rounded-full p-1">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    <p className="text-gray-700 font-medium">{item}</p>
                  </motion.div>
                )}
              </div>
              <Button className="bg-[#800080] hover:bg-[#800080] text-white px-10 py-6 text-lg rounded-full shadow-xl transform hover:scale-105 transition-all">
                Experimentar Agora
              </Button>
            </motion.div>

            <motion.div {...scaleIn} transition={{ delay: 0.2 }}>
              <img
                src="https://cdn.ezsite.ai/AutoDev/62792/2b85531c-8405-45a5-a9cf-5c6f6d27386d.webp"
                alt="Zerestrias Product"
                className="w-full max-w-md mx-auto rounded-2xl shadow-2xl transform hover:scale-105 transition-transform duration-300" />

            </motion.div>
          </div>
        </div>
      </section>

      {/* Section 9 - How to Use */}
      <section className="py-20 bg-[#800080]">
        <div className="container mx-auto px-4">
          <motion.div {...fadeIn} className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#4B0082] mb-4">
              Como você usa?
            </h2>
            <p className="text-lg text-[#800080] max-w-2xl mx-auto">
              Siga estes passos simples para obter os melhores resultados
            </p>
          </motion.div>

          <div className="space-y-6 max-w-4xl mx-auto">
            {[
            {
              step: '1',
              title: 'Limpe a pele',
              desc: 'Clean and dry skin before applying',
              detail: 'Certifique-se de que a pele está limpa e completamente seca antes da aplicação',
              img: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=300&h=300&fit=crop'
            },
            {
              step: '2',
              title: 'Aplique o creme multifuncional',
              desc: 'Apply twice daily, use gloves or spatula',
              detail: 'Use luvas ou espátula para aplicar o creme nas áreas desejadas. Massageie com movimentos circulares',
              img: 'https://cdn.ezsite.ai/AutoDev/62792/5184cd6b-9a2a-4596-ae7e-3fb905620fcc.webp'
            },
            {
              step: '3',
              title: 'Aplique 2x ao dia',
              desc: 'Morning and night, massage until absorbed',
              detail: 'Para melhores resultados, aplique pela manhã e à noite, massageando até completa absorção',
              img: 'https://images.unsplash.com/photo-1645445197786-8e2e9f4d58d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3MTg3MTl8MHwxfHNlYXJjaHwxfHxBJTIwY3JvcHBlZCUyMGltYWdlJTIwb2YlMjBhJTIwc3ViamVjdCUyQyUyMHBvc3NpYmx5JTIwYSUyMHBlcnNvbiUyMG9yJTIwb2JqZWN0JTJDJTIwd2l0aCUyMGElMjBmb2N1cyUyMG9uJTIwYSUyMHNwZWNpZmljJTIwZGV0YWlsJTIwb3IlMjBmZWF0dXJlLnxlbnwwfHx8fDE3NjEwOTI4NjZ8MA&ixlib=rb-4.1.0&q=80&w=200$w=300'
            }].
            map((step, index) =>
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              className="bg-white rounded-2xl p-6 md:p-8 shadow-xl hover:shadow-2xl transition-all">

                <div className="grid md:grid-cols-[auto_1fr_auto] gap-6 items-center">
                  <div className="flex items-center justify-center">
                    <div className="bg-[#800080] text-white rounded-full w-16 h-16 flex items-center justify-center text-2xl font-bold">
                      {step.step}
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold text-[#800080]">{step.title}</h3>
                    <p className="text-sm text-[#4B0082] font-medium">{step.desc}</p>
                    <p className="text-gray-700">{step.detail}</p>
                  </div>

                  <div className="flex justify-center">
                    <img
                    src={step.img}
                    alt={step.title}
                    className="w-32 h-32 object-cover rounded-xl shadow-lg" />

                  </div>
                </div>
              </motion.div>
            )}
          </div>

          <motion.div {...fadeIn} transition={{ delay: 0.5 }} className="text-center mt-12">
            <Button className="bg-[#9966CC] hover:bg-[#8A5FBF] text-white px-12 py-6 text-xl rounded-full shadow-xl transform hover:scale-105 transition-all">
              Começar Agora
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Section 10 - Unique Composition */}
      <section className="py-20 bg-[#C8A2C8]">
        <div className="container mx-auto px-4">
          <motion.div {...fadeIn} className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#800080] mb-4">
              Composição realmente única no mercado
            </h2>
            <p className="text-lg text-[#4B0082]">
              Ingredientes naturais cuidadosamente selecionados para resultados extraordinários
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            {[
            {
              name: 'Gengibre',
              benefit: 'Ativa o metabolismo',
              img: 'https://images.unsplash.com/photo-1599940859674-a7fef05b94ae?w=300&h=300&fit=crop'
            },
            {
              name: 'Arnica',
              benefit: 'Anti-inflamatório',
              img: 'https://images.unsplash.com/photo-1727248605069-01789cf424f8?w=300&h=300&fit=crop'
            },
            {
              name: 'Cafeína',
              benefit: 'Reduz celulite',
              img: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=300&h=300&fit=crop'
            },
            {
              name: 'Centella Asiática',
              benefit: 'Regenera a pele',
              img: 'https://images.unsplash.com/photo-1683248891862-189ebc3947f1?w=300&h=300&fit=crop'
            },
            {
              name: 'Chá Verde',
              benefit: 'Antioxidante',
              img: 'https://images.unsplash.com/photo-1622480916113-9000ac49b79d?w=300&h=300&fit=crop'
            },
            {
              name: 'Nicotinato de Metila',
              benefit: 'Estimula circulação',
              img: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=300&h=300&fit=crop'
            },
            {
              name: 'Dimeticona',
              benefit: 'Hidratação intensa',
              img: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=300&h=300&fit=crop'
            },
            {
              name: 'Extrato de Algas Marinhas',
              benefit: 'Firmeza e elasticidade',
              img: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=300&h=300&fit=crop'
            }].
            map((ingredient, index) =>
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.5 }}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all transform hover:scale-105">

                <div className="relative aspect-square">
                  <img
                  src={ingredient.img}
                  alt={ingredient.name}
                  className="w-full h-full object-cover" />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#800080]/80 to-transparent flex items-end p-4">
                    <div className="text-white">
                      <h3 className="font-bold text-lg">{ingredient.name}</h3>
                    </div>
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-sm text-gray-700 font-medium">{ingredient.benefit}</p>
                </div>
              </motion.div>
            )}
          </div>

          <motion.div {...fadeIn} transition={{ delay: 0.4 }} className="text-center">
            <div className="bg-white rounded-2xl p-8 shadow-xl inline-block">
              <h3 className="text-2xl md:text-3xl font-bold text-[#800080] mb-4">
                Zerestrias realmente único no mercado
              </h3>
              <p className="text-lg text-gray-700 mb-6">
                Combinação exclusiva de ingredientes para resultados comprovados
              </p>
              <Button className="bg-[#800080] hover:bg-[#800080] text-white px-12 py-6 text-xl rounded-full shadow-xl transform hover:scale-105 transition-all">
                <ShoppingCart className="w-6 h-6 mr-2" />
                Comprar Agora
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Section 11 - Results Section */}
      <section className="py-20 bg-[#F5F5DC]">
        <div className="container mx-auto px-4">
          <motion.div {...fadeIn} className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#4B0082] mb-4">
              Resultados incríveis em pouco tempo de uso
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
            { label: 'Gostaram do produto para Estrias', value: 98 },
            { label: 'Acharam eficaz para celulite', value: 92 },
            { label: 'Sentem a pele mais firme', value: 95 },
            { label: 'Viram melhoria na pele', value: 97 }].
            map((stat, index) =>
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="bg-white rounded-xl p-6 shadow-lg">

                <div className="flex items-center justify-between mb-3">
                  <p className="font-medium text-gray-700">{stat.label}</p>
                  <span className="text-2xl font-bold text-[#800080]">{stat.value}%</span>
                </div>
                <Progress value={stat.value} className="h-3" />
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* Section 12 - Reviews Section */}
      <section className="py-20 bg-[#D3D3D3]">
        <div className="container mx-auto px-4">
          <motion.div {...fadeIn} className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#800080] mb-8">
              Avaliações
            </h2>
            
            <div className="flex justify-center gap-12 mb-12 flex-wrap">
              {[
              { label: 'Resultados', value: 100 },
              { label: 'Preço', value: 99 },
              { label: 'Prazo de entrega', value: 98 }].
              map((avg, idx) =>
              <div key={idx} className="text-center">
                  <div className="flex items-center gap-1 justify-center mb-2">
                    {[...Array(5)].map((_, i) =>
                  <Star key={i} className="w-6 h-6 fill-[#800080] text-[#800080]" />
                  )}
                  </div>
                  <p className="text-sm font-medium text-[#4B0082]">{avg.label}</p>
                  <p className="text-2xl font-bold text-[#800080]">{avg.value}%</p>
                </div>
              )}
            </div>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 mb-12 max-w-6xl mx-auto">
            {[
            { name: 'Maria Silva', text: 'Produto maravilhoso! Em apenas 30 dias já notei uma redução significativa nas minhas estrias. Super recomendo!' },
            { name: 'Ana Costa', text: 'Melhor creme que já usei! A textura é ótima e os resultados são realmente visíveis. Minha pele está muito mais firme.' },
            { name: 'Julia Santos', text: 'Estou impressionada com a eficácia do Zerestrias. Minhas estrias clararam bastante e a pele ficou hidratada.' },
            { name: 'Carla Oliveira', text: 'Excelente relação custo-benefício. O produto chegou rápido e já estou usando há 2 meses com ótimos resultados!' }].
            map((review, index) =>
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}>

                <Card className="h-full">
                  <CardHeader>
                    <div className="flex items-center gap-3 mb-3">
                      <Avatar className="border-2 border-[#800080]">
                        <AvatarImage src={`/antes.webp`} />
                        <AvatarFallback className="bg-[#800080] text-white">{review.name.split(' ').map((n) => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                      <div>
                        <CardTitle className="text-lg text-[#800080]">{review.name}</CardTitle>
                        <div className="flex gap-1">
                          {[...Array(5)].map((_, i) =>
                        <Star key={i} className="w-4 h-4 fill-[#800080] text-[#800080]" />
                        )}
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex gap-3 mb-3">
                      <img 
                        src="/antes_pequena.webp" 
                        alt="Antes" 
                        className="w-16 h-16 rounded-lg object-cover border border-gray-200"
                      />
                      <img 
                        src="/depois_pequena.webp" 
                        alt="Depois" 
                        className="w-16 h-16 rounded-lg object-cover border border-gray-200"
                      />
                    </div>
                    <p className="text-gray-700 text-sm">{review.text}</p>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </div>

          <motion.div {...fadeIn} className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-8">
            <h3 className="text-2xl font-bold text-[#800080] mb-6 text-center">Deixe sua avaliação</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Sua avaliação</label>
                <div className="flex gap-2 justify-center mb-4">
                  {[...Array(5)].map((_, i) =>
                  <Star
                    key={i}
                    className={`w-8 h-8 cursor-pointer transition-colors ${
                    i < rating ? 'fill-[#800080] text-[#800080]' : 'text-gray-300'}`
                    }
                    onClick={() => setRating(i + 1)} />

                  )}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Seu comentário</label>
                <Textarea 
                  placeholder="Conte sua experiência com Zerestrias..." 
                  rows={4}
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                />
              </div>
              {reviewSubmitted ? (
                <div className="text-center py-4">
                  <div className="bg-green-100 text-green-800 px-4 py-2 rounded-lg">
                    ✓ Avaliação enviada com sucesso! Obrigado pelo seu feedback.
                  </div>
                </div>
              ) : (
                <Button 
                  className="w-full bg-[#800080] hover:bg-[#800080] text-white"
                  onClick={handleReviewSubmit}
                  disabled={rating === 0 || !reviewComment.trim()}
                >
                  Enviar Avaliação
                </Button>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Section 13 - FAQs Section */}
      <section className="py-20 bg-[#C8A2C8]">
        <div className="container mx-auto px-4">
          <motion.div {...fadeIn} className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#800080] mb-4">
              Sobre o produto
            </h2>
          </motion.div>

          <motion.div {...fadeIn} transition={{ delay: 0.2 }} className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="space-y-4">
              <AccordionItem value="item-1" className="bg-white rounded-xl px-6 border-none shadow-lg">
                <AccordionTrigger className="text-[#800080] font-semibold hover:no-underline">
                  <div className="flex items-center gap-3">
                    <div className="bg-[#800080] rounded-full p-2">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    Número Anvisa do Zerestrias
                  </div>
                </AccordionTrigger>
                <AccordionContent className="text-gray-700 pt-4">
                  Zerestrias é registrado na Anvisa sob o número 25351.294756/2023-44, garantindo sua segurança e eficácia comprovada.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-2" className="bg-white rounded-xl px-6 border-none shadow-lg">
                <AccordionTrigger className="text-[#800080] font-semibold hover:no-underline">
                  <div className="flex items-center gap-3">
                    <div className="bg-[#800080] rounded-full p-2">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    Composição detalhada
                  </div>
                </AccordionTrigger>
                <AccordionContent className="text-gray-700 pt-4">
                  Ingredientes ativos: Colágeno hidrolisado, Elastina, Óleo de Amêndoas Doces, Vitamina E, Manteiga de Karité, 
                  Extrato de Centella Asiática, Cafeína, Gengibre, Arnica Montana, Chá Verde, Nicotinato de Metila, 
                  Dimeticona e Extrato de Algas Marinhas. Fórmula dermatologicamente testada.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-3" className="bg-white rounded-xl px-6 border-none shadow-lg">
                <AccordionTrigger className="text-[#800080] font-semibold hover:no-underline">
                  <div className="flex items-center gap-3">
                    <div className="bg-[#800080] rounded-full p-2">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    Modo de uso completo
                  </div>
                </AccordionTrigger>
                <AccordionContent className="text-gray-700 pt-4">
                  Aplique o creme 2 vezes ao dia (manhã e noite) sobre a pele limpa e seca. Massageie com movimentos 
                  circulares até completa absorção. Para melhores resultados, use continuamente por pelo menos 45 dias. 
                  Recomendamos usar luvas ou espátula para aplicação.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-4" className="bg-white rounded-xl px-6 border-none shadow-lg">
                <AccordionTrigger className="text-[#800080] font-semibold hover:no-underline">
                  <div className="flex items-center gap-3">
                    <div className="bg-[#800080] rounded-full p-2">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    Contraindicações
                  </div>
                </AccordionTrigger>
                <AccordionContent className="text-gray-700 pt-4">
                  Não use em caso de alergia a qualquer componente da fórmula. Gestantes e lactantes devem consultar 
                  um médico antes do uso. Evite contato com os olhos. Uso externo apenas. Mantenha fora do alcance de crianças.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-5" className="bg-white rounded-xl px-6 border-none shadow-lg">
                <AccordionTrigger className="text-[#800080] font-semibold hover:no-underline">
                  <div className="flex items-center gap-3">
                    <div className="bg-[#800080] rounded-full p-2">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    Prazo de entrega
                  </div>
                </AccordionTrigger>
                <AccordionContent className="text-gray-700 pt-4">
                  O prazo de entrega varia de acordo com sua região: Sudeste (5-7 dias úteis), Sul (7-10 dias úteis), 
                  Nordeste (8-12 dias úteis), Norte e Centro-Oeste (10-15 dias úteis). Frete grátis para todo Brasil!
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-6" className="bg-white rounded-xl px-6 border-none shadow-lg">
                <AccordionTrigger className="text-[#800080] font-semibold hover:no-underline">
                  <div className="flex items-center gap-3">
                    <div className="bg-[#800080] rounded-full p-2">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    Garantia e política de devolução
                  </div>
                </AccordionTrigger>
                <AccordionContent className="text-gray-700 pt-4">
                  Oferecemos garantia de 30 dias. Se não estiver satisfeito, devolvemos seu dinheiro sem complicação. 
                  Para solicitar devolução, entre em contato através do WhatsApp (11) 98765-4321 ou email contato@zerestrias.com.br.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </motion.div>
        </div>
      </section>

      {/* Section 14 - Kits Section */}
      <section className="py-20 bg-[#800080] hidden">
        <div className="container mx-auto px-4">
          <motion.div {...fadeIn} className="text-center mb-12">
            <div className="inline-block bg-[#800080] px-8 py-4 rounded-2xl mb-6">
              <h2 className="text-3xl md:text-4xl font-bold text-white">
                Os kits perfeitos para você
              </h2>
            </div>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
            {
              name: 'Kit Iniciante',
              potes: 1,
              price: 149.90,
              discount: 0,
              popular: false
            },
            {
              name: 'Kit Transformação',
              potes: 3,
              price: 299.90,
              discount: 24,
              popular: true
            },
            {
              name: 'Kit Completo',
              potes: 5,
              price: 449.90,
              discount: 40,
              popular: false
            }].
            map((kit, index) =>
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.5 }}
              className={`relative bg-white rounded-3xl p-8 shadow-2xl transform hover:scale-105 transition-all ${
              kit.popular ? 'ring-4 ring-[#800080]' : ''}`
              }>

                {kit.popular &&
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-[#800080] text-white px-6 py-2 rounded-full font-bold text-sm">
                      MAIS VENDIDO
                    </span>
                  </div>
              }
                
                <div className="text-center space-y-4">
                  <h3 className="text-2xl font-bold text-[#800080]">{kit.name}</h3>
                  <div className="flex justify-center gap-2">
                    {[...Array(kit.potes)].map((_, i) =>
                  <img
                    key={i}
                    src="https://cdn.ezsite.ai/AutoDev/62792/2b85531c-8405-45a5-a9cf-5c6f6d27386d.webp"
                    alt="Produto"
                    className="w-16 h-16 object-contain" />

                  )}
                  </div>
                  <p className="text-gray-600">{kit.potes} {kit.potes === 1 ? 'Pote' : 'Potes'} de 300g</p>
                  
                  {kit.discount > 0 &&
                <div className="bg-[#800080] px-4 py-2 rounded-full inline-block">
                      <p className="font-bold text-[#800080]">-{kit.discount}% DE DESCONTO</p>
                    </div>
                }
                  
                  <div className="py-4">
                    <p className="text-4xl font-bold text-[#800080]">
                      R$ {kit.price.toFixed(2)}
                    </p>
                    <p className="text-sm text-gray-600">ou 12x de R$ {(kit.price / 12).toFixed(2)}</p>
                  </div>

                  <Button className="w-full bg-[#800080] hover:bg-[#800080] text-white py-6 text-lg rounded-full shadow-xl">
                    <ShoppingCart className="w-5 h-5 mr-2" />
                    Adicionar
                  </Button>

                  <div className="flex items-center justify-center gap-2 text-sm text-[#800080] font-medium">
                    <Check className="w-4 h-4" />
                    <span>Frete Grátis</span>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* Section 15 - Individual Products */}
      <section className="py-20 bg-[#F5F5DC] hidden">
        <div className="container mx-auto px-4">
          <motion.div {...fadeIn} className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#4B0082] mb-4">
              Produtos Zerestrias individuais!
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
            {
              name: 'Esfoliante Corporal Zerestrias',
              price: 89.90,
              img: 'https://cdn.ezsite.ai/AutoDev/62792/5184cd6b-9a2a-4596-ae7e-3fb905620fcc.webp',
              desc: 'Remove células mortas e prepara a pele'
            },
            {
              name: 'Creme Zerestrias 300g',
              price: 149.90,
              img: 'https://cdn.ezsite.ai/AutoDev/62792/2b85531c-8405-45a5-a9cf-5c6f6d27386d.webp',
              desc: 'Fórmula anti-estrias e firmadora'
            },
            {
              name: 'Clareador Zerestrias',
              price: 119.90,
              img: 'https://cdn.ezsite.ai/AutoDev/62792/37932a5d-b720-432f-bf9d-81525ebf4a2d.webp',
              desc: 'Uniformiza o tom e clareia estrias'
            }].
            map((product, index) =>
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}>

                <Card className="overflow-hidden hover:shadow-2xl transition-all transform hover:scale-105">
                  <div className="aspect-square bg-white p-6">
                    <img
                    src={product.img}
                    alt={product.name}
                    className="w-full h-full object-contain" />

                  </div>
                  <CardHeader>
                    <CardTitle className="text-xl text-[#800080]">{product.name}</CardTitle>
                    <CardDescription className="text-gray-600">{product.desc}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="text-center">
                      <p className="text-3xl font-bold text-[#800080]">R$ {product.price.toFixed(2)}</p>
                      <p className="text-sm text-gray-600">ou 12x de R$ {(product.price / 12).toFixed(2)}</p>
                    </div>
                    <Button className="w-full bg-[#800080] hover:bg-[#800080] text-white py-4 rounded-full">
                      <ShoppingCart className="w-5 h-5 mr-2" />
                      Adicionar
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#800080] text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 text-center md:text-left mb-8">
            <div>
              <h3 className="text-2xl font-bold text-[#800080] mb-4">Zerestrias Oficial</h3>
              <p className="text-white/80">Transformando vidas através da beleza e autoestima</p>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-4">Links</h4>
              <div className="space-y-2">
                <a href="#produtos" className="block hover:text-[#800080] transition-colors">Produtos</a>
              <a href="#sobre" className="block hover:text-[#800080] transition-colors">Sobre Nós</a>
              <a href="#avaliacoes" className="block hover:text-[#800080] transition-colors">Avaliações</a>
              </div>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-4">Legal</h4>
              <div className="space-y-2">
                <a href="#privacidade" className="block hover:text-[#800080] transition-colors">Política de Privacidade</a>
              <a href="#termos" className="block hover:text-[#800080] transition-colors">Termos de Uso</a>
              <a href="#devolucao" className="block hover:text-[#800080] transition-colors">Política de Devolução</a>
              </div>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-4">Contato</h4>
              <p className="text-white/80">contato@zerestrias.com.br</p>
              <p className="text-white/80">WhatsApp: (11) 98765-4321</p>
              <div className="mt-4">
                <p className="text-sm text-white/60">Horário de atendimento:</p>
                <p className="text-sm text-white/80">Seg-Sex: 9h às 18h</p>
              </div>
            </div>
          </div>
          
          <div className="border-t border-white/20 pt-8">
            <div className="text-center space-y-2">
              <p className="text-white/80">© 2025 Zerestrias Oficial. Todos os direitos reservados.</p>
              <p className="text-sm text-white/60">Anvisa: 25351.294756/2023-44</p>
              <div className="mt-4">
                {/* Google Tag Manager Placeholder */}
                <noscript>
                  <iframe
                    src="https://www.googletagmanager.com/ns.html?id=GTM-XXXXXXX"
                    height="0"
                    width="0"
                    style={{ display: 'none', visibility: 'hidden' }} />

                </noscript>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>);

}