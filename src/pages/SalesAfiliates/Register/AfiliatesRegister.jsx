import { useState } from 'react';
import { DefaultPageLayout } from '../../../components/default_page_layout/DefaultPageLayout'
import { Footer } from '../../../components/Footer/Footer'
import { Header } from '../../../components/Header/Header'
import styles from './AfiliatesRegister.module.css'

export function AfiliatesRegister () {

    const [openFaq, setOpenFaq] = useState(null);
    const [termsOpen, setTermsOpen] = useState(false);
    const toggleFaq = (i) => setOpenFaq(openFaq === i ? null : i);

    const faqs = [
  {
    question: "Quem pode se tornar um afiliado?",
    answer:
      "Qualquer pessoa física ou jurídica maior de 18 anos que possua itens em bom estado de conservação pode se cadastrar como afiliado. Aceitamos vendedores individuais, brechós independentes e colecionadores.",
  },
  {
    question: "Como funciona a comissão sobre as vendas?",
    answer:
      "Você recebe entre 70% e 85% do valor de cada item vendido, dependendo do seu nível de afiliação. A plataforma retém apenas uma pequena taxa para cobrir custos operacionais e de marketing.",
  },
  {
    question: "Quais tipos de peças são aceitas?",
    answer:
      "Aceitamos roupas, acessórios, calçados, bolsas e joias vintage ou seminovas em bom estado. Itens de luxo passam por curadoria especial. Não aceitamos peças danificadas, manchadas ou com odor.",
  },
  {
    question: "Como recebo meu pagamento?",
    answer:
      "Os pagamentos são realizados quinzenalmente via PIX ou transferência bancária, após a confirmação de entrega ao comprador. O saldo mínimo para saque é de R$ 50,00.",
  },
  {
    question: "Preciso enviar o produto ou a plataforma retira?",
    answer:
      "Você pode optar por enviar o produto diretamente ao comprador após a venda, ou utilizar nosso serviço de consignação física, onde enviamos um kit de coleta até você.",
  },
  {
    question: "Posso definir o preço das minhas peças?",
    answer:
      "Sim! Você define o preço de cada peça. Nossa equipe pode oferecer orientações de precificação baseadas em pesquisa de mercado para ajudá-lo a vender mais rápido.",
  },
];
 
const benefits = [
  {
    icon: "◈",
    title: "Vitrine Exclusiva",
    desc: "Seu acervo com fotos profissionais em uma loja personalizada dentro da plataforma.",
  },
  {
    icon: "◉",
    title: "Alcance Nacional",
    desc: "Conecte-se a milhares de compradores apaixonados por moda consciente em todo o Brasil.",
  },
  {
    icon: "◐",
    title: "Gestão Simples",
    desc: "Painel intuitivo para gerenciar estoque, pedidos e pagamentos em um só lugar.",
  },
  {
    icon: "◑",
    title: "Suporte Dedicado",
    desc: "Time especializado para auxiliar em dúvidas, fotografia e estratégias de venda.",
  },
  {
    icon: "◒",
    title: "Comissões Justas",
    desc: "Receba até 85% do valor de cada venda, com pagamentos quinzenais garantidos.",
  },
  {
    icon: "◓",
    title: "Marketing Incluso",
    desc: "Suas peças aparecem em nossas campanhas nas redes sociais e e-mail marketing.",
  },
];
 
const steps = [
  { num: "01", title: "Cadastre-se", desc: "Crie sua conta gratuitamente e preencha seu perfil de afiliado." },
  { num: "02", title: "Envie seu Acervo", desc: "Fotografe suas peças e cadastre no sistema ou use nossa coleta." },
  { num: "03", title: "Venda", desc: "Sua loja entra no ar e compradores de todo o Brasil descobrem suas peças." },
  { num: "04", title: "Receba", desc: "A cada venda confirmada, o valor cai direto na sua conta." },
];

    return (
        <DefaultPageLayout
            header={ <Header /> }
            container={
                <section>
                    <div className={styles.page}>
                        {/* HERO */}
                        <section className={styles.hero}>
                            <div className={styles.heroContent}>
                                <span className={styles.eyebrow}>Programa de Afiliados</span>
                                <h1 className={styles.heroTitle}>
                                    Transforme seu <br />
                                    <em>guarda-roupa</em> em<br />
                                    fonte de renda.
                                </h1>
                                <p className={styles.heroSub}>
                                    Venda suas peças vintage e seminovas junto à nossa plataforma. Você cuida do acervo, nós cuidamos do resto.
                                </p>
                                <div className={styles.heroCtas}>
                                    <a href="#cadastro" className={styles.btnPrimary}>Quero ser afiliado</a>
                                    <a href="#como-funciona" className={styles.btnGhost}>Como funciona?</a>
                                </div>
                            </div>
                            <div className={styles.heroVisual}>
                                <div className={styles.heroCard}>
                                    <div className={styles.heroCardTag}>Afiliado Verificado</div>
                                    <div className={styles.heroCardName}>@maria.vintage</div>
                                    <div className={styles.heroCardStats}>
                                        <div><span>148</span><small>peças</small></div>
                                        <div><span>R$3.2k</span><small>este mês</small></div>
                                        <div><span>4.9★</span><small>avaliação</small></div>
                                    </div>
                                </div>
                                <div className={styles.floatTag} style={{ top: "12%", right: "8%" }}>+R$180 essa semana</div>
                                <div className={styles.floatTag} style={{ bottom: "18%", left: "4%" }}>20 peças vendidas</div>
                            </div>
                        </section>

                        {/* NUMBERS */}
                        <section className={styles.numbers}>
                            {/* <div className={styles.divider} /> */}
                            <div className={styles.numberItem}>
                                <strong>85%</strong>
                                <span>comissão máxima</span>
                            </div>
                            <div className={styles.divider} />
                            <div className={styles.numberItem}>
                                <strong>48h</strong>
                                <span>para entrar no ar</span>
                            </div>
                        </section>

                        {/* BENEFITS */}
                        <section className={styles.benefits} id="beneficios">
                            <div className={styles.sectionHeader}>
                                <span className={styles.sectionTag}>Por que ser afiliado</span>
                                <h2 className={styles.sectionTitle}>Tudo que você precisa<br />para vender mais.</h2>
                            </div>
                            <div className={styles.benefitsGrid}>
                                {benefits.map((b, i) => (
                                    <div key={i} className={styles.benefitCard}>
                                        <div className={styles.benefitIcon}>{b.icon}</div>
                                        <h3>{b.title}</h3>
                                        <p>{b.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* HOW IT WORKS */}
                        <section className={styles.howItWorks} id="como-funciona">
                            <div className={styles.sectionHeader}>
                                <span className={styles.sectionTag}>Passo a passo</span>
                                <h2 className={styles.sectionTitle}>Simples assim.</h2>
                            </div>
                            <div className={styles.steps}>
                                {steps.map((s, i) => (
                                    <div key={i} className={styles.step}>
                                        <div className={styles.stepNum}>{s.num}</div>
                                        <div className={styles.stepLine} />
                                        <h3 className={styles.stepTitle}>{s.title}</h3>
                                        <p className={styles.stepDesc}>{s.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* TESTIMONIAL */}
                        {/* <section className={styles.testimonial}>
                            <div className={styles.testimonialInner}>
                                <blockquote>
                                    "Em três meses como afiliada, consegui liberar espaço no closet <em>e</em> pagar uma viagem inteira com as vendas. A plataforma é incrível e o suporte sempre me ajuda."
                                </blockquote>
                                <cite>— Renata S., afiliada desde 2023 · São Paulo, SP</cite>
                            </div>
                        </section> */}

                        {/* FAQ */}
                        <section className={styles.faq} id="faq">
                            <div className={styles.sectionHeader}>
                                <span className={styles.sectionTag}>Dúvidas frequentes</span>
                                <h2 className={styles.sectionTitle}>Perguntas & Respostas.</h2>
                            </div>
                            <div className={styles.faqList}>
                                {faqs.map((f, i) => (
                                    <div key={i} className={`${styles.faqItem} ${openFaq === i ? styles.faqOpen : ""}`}>
                                        <button className={styles.faqQuestion} onClick={() => toggleFaq(i)}>
                                            <span>{f.question}</span>
                                            <span className={styles.faqIcon}>{openFaq === i ? "−" : "+"}</span>
                                        </button>
                                        <div className={styles.faqAnswer}>
                                            <p>{f.answer}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* TERMS */}
                        <section className={styles.termsSection} id="termos">
                            <div className={styles.termsBanner}>
                                <div className={styles.termsLeft}>
                                    <span className={styles.sectionTag}>Termos de uso</span>
                                    <h3>Transparência em primeiro lugar.</h3>
                                    <p>Nosso programa de afiliados é regido por termos claros e justos. Leia antes de se cadastrar.</p>
                                </div>
                                <button className={styles.termsBtn} onClick={() => setTermsOpen(!termsOpen)}>
                                    {termsOpen ? "Fechar termos ↑" : "Ler termos completos ↓"}
                                </button>
                            </div>

                            {termsOpen && (
                                <div className={styles.termsContent}>
                                    <div className={styles.termsBlock}>
                                        <h4>1. Elegibilidade</h4>
                                        <p>Para participar do Programa de Afiliados, o solicitante deve ser maior de 18 anos, possuir CPF ou CNPJ válido e concordar integralmente com estes termos. Reservamo-nos o direito de recusar cadastros a nosso critério.</p>
                                    </div>
                                    <div className={styles.termsBlock}>
                                        <h4>2. Responsabilidade sobre os itens</h4>
                                        <p>O afiliado é inteiramente responsável pela veracidade das informações fornecidas sobre cada peça, incluindo estado de conservação, medidas e autenticidade. Itens falsificados ou descritos de forma enganosa resultarão no encerramento imediato da conta.</p>
                                    </div>
                                    <div className={styles.termsBlock}>
                                        <h4>3. Comissões e pagamentos</h4>
                                        <p>A plataforma retém entre 15% e 30% do valor de venda como taxa de serviço. Pagamentos são realizados quinzenalmente (dias 10 e 25), após confirmação de entrega. Valores abaixo de R$ 50,00 são acumulados para o próximo ciclo.</p>
                                    </div>
                                    <div className={styles.termsBlock}>
                                        <h4>4. Qualidade e curadoria</h4>
                                        <p>A plataforma se reserva o direito de remover itens que não atendam aos padrões de qualidade, sem necessidade de justificativa prévia. Peças reprovadas em curadoria serão devolvidas ao afiliado.</p>
                                    </div>
                                    <div className={styles.termsBlock}>
                                        <h4>5. Conduta e imagem</h4>
                                        <p>O afiliado concorda em não utilizar a marca da plataforma de forma indevida, não realizar vendas paralelas que prejudiquem a operação e manter conduta ética com compradores e demais afiliados.</p>
                                    </div>
                                    <div className={styles.termsBlock}>
                                        <h4>6. Rescisão</h4>
                                        <p>Qualquer das partes pode encerrar o vínculo com aviso prévio de 15 dias. Em caso de violação grave dos termos, a plataforma pode encerrar a conta imediatamente, retendo valores pendentes para cobrir eventuais disputas.</p>
                                    </div>
                                    <div className={styles.termsBlock}>
                                        <h4>7. Privacidade</h4>
                                        <p>Os dados fornecidos pelo afiliado serão utilizados exclusivamente para operação do programa, conforme nossa Política de Privacidade. Não compartilhamos informações com terceiros sem consentimento expresso.</p>
                                    </div>
                                </div>
                            )}
                        </section>

                        {/* CTA / SIGNUP */}
                        <section className={styles.ctaSection} id="cadastro">
                            <div className={styles.ctaInner}>
                                <span className={styles.sectionTag}>Comece agora</span>
                                <h2 className={styles.ctaTitle}>Pronta para vender?</h2>
                                <p className={styles.ctaSub}>Cadastre-se gratuitamente e nossa equipe entrará em contato em até 48 horas para iniciar sua jornada como afiliada.</p>
                                <form className={styles.signupForm} onSubmit={(e) => e.preventDefault()}>
                                    <div className={styles.formRow}>
                                    <div className={styles.formGroup}>
                                        <label>Nome completo</label>
                                        <input type="text" placeholder="Seu nome" />
                                    </div>
                                    <div className={styles.formGroup}>
                                        <label>E-mail</label>
                                        <input type="email" placeholder="seu@email.com" />
                                    </div>
                                    </div>
                                    <div className={styles.formRow}>
                                    <div className={styles.formGroup}>
                                        <label>WhatsApp</label>
                                        <input type="tel" placeholder="(11) 9 0000-0000" />
                                    </div>
                                    <div className={styles.formGroup}>
                                        <label>Cidade / Estado</label>
                                        <input type="text" placeholder="São Paulo, SP" />
                                    </div>
                                    </div>
                                    <div className={styles.formGroup}>
                                    <label>Conte um pouco sobre seu acervo</label>
                                    <textarea placeholder="Que tipos de peças você vende? Quantas peças tem disponíveis?" rows={3} />
                                    </div>
                                    <div className={styles.formCheck}>
                                    <input type="checkbox" id="terms" />
                                    <label htmlFor="terms">
                                        Li e concordo com os <button type="button" onClick={() => setTermsOpen(true)} className={styles.inlineLink}>Termos de Uso</button> do Programa de Afiliados.
                                    </label>
                                    </div>
                                    <button type="submit" className={styles.btnSubmit}>Enviar cadastro →</button>
                                </form>
                            </div>
                        </section>
                    </div>
                </section>
            }
            footer={ <Footer/> }
        />
    )
}