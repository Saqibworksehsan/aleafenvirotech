import { FormEvent, useEffect, useState } from 'react';
import { BrowserRouter, Link, NavLink, Route, Routes, useLocation, useParams } from 'react-router-dom';
import { ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, Activity, Check, FlaskConical, Factory, Leaf, Mail, MapPin, Menu, Microscope, Recycle, ShieldCheck, Sprout, Wind, Wrench, X } from 'lucide-react';
import { products, research, sectors, serviceAreas } from './data';

const BASE = import.meta.env.BASE_URL;
const PHONE = '+91 80156 21121';
const EMAIL = 'aleafenvirotech@gmail.com';
const SITE = 'https://www.aleafenvirotech.com';

function usePageMeta(title: string, description: string) {
  const location = useLocation();
  useEffect(() => {
    document.title = `${title} | Aleaf EnviroTech`;
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) { meta = document.createElement('meta'); meta.setAttribute('name', 'description'); document.head.appendChild(meta); }
    meta.setAttribute('content', description);
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) { canonical = document.createElement('link'); canonical.rel = 'canonical'; document.head.appendChild(canonical); }
    const cleanPath = location.pathname.startsWith(BASE) ? `/${location.pathname.slice(BASE.length)}` : location.pathname;
    canonical.href = `${SITE}${cleanPath === '/' ? '' : cleanPath}`;
  }, [title, description, location.pathname]);
}

const nav = [
  ['About', '/about'], ['Products & Solutions', '/products'], ['Services', '/services'],
  ['Projects & R&D', '/projects-rd'], ['Leadership', '/leadership'], ['Contact', '/contact'],
] as const;

function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  useEffect(() => setOpen(false), [location.pathname]);
  return <header className="site-header">
    <div className="container header-inner">
      <Link to="/" className="brand" aria-label="Aleaf EnviroTech home"><img src={`${BASE}images/aleaf-logo.webp`} alt="Aleaf EnviroTech â€” Engineering That Preserves Nature" /></Link>
      <button className="menu-toggle" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      <nav className={`main-nav ${open ? 'is-open' : ''}`} aria-label="Main navigation">
        {nav.map(([label, href]) => <NavLink key={href} to={href} className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>{label}</NavLink>)}
        <Link className="button button-small nav-cta" to="/contact">Discuss your requirement <ArrowUpRight size={16} /></Link>
      </nav>
    </div>
  </header>;
}

function Footer() {
  return <footer className="footer">
    <div className="container footer-main">
      <div className="footer-brand"><Link to="/" aria-label="Aleaf EnviroTech home"><img src={`${BASE}images/aleaf-logo.webp`} alt="Aleaf EnviroTech" /></Link><p>Engineering That Preserves Nature!</p><span>Rooted in Tamil Nadu. Driven by Innovation.<br/>Inspired by a Greener Tomorrow.</span></div>
      <div><h3>Explore</h3><div className="footer-links">{nav.map(([label, href]) => <Link key={href} to={href}>{label}</Link>)}<Link to="/privacy">Privacy</Link><Link to="/terms">Terms</Link></div></div>
      <div><h3>Get in touch</h3><p>Tamil Nadu, India</p><a href={`tel:${PHONE.replace(/\s/g,'')}`}>{PHONE}</a><a href={`mailto:${EMAIL}`}>{EMAIL}</a><Link className="footer-contact" to="/contact">Letâ€™s build better environmental solutions <ArrowRight size={16}/></Link></div>
    </div>
    <div className="container footer-bottom"><span>Â© {new Date().getFullYear()} Aleaf EnviroTech Pvt. Ltd.</span><span>Company content and claims should be confirmed by Aleaf before launch.</span></div>
  </footer>;
}

function Shell() {
  return <><a className="skip-link" href="#main-content">Skip to content</a><Header/><main id="main-content"><Routes>
    <Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/>
    <Route path="/products" element={<Products/>}/><Route path="/products/:slug" element={<ProductDetail/>}/>
    <Route path="/services" element={<Services/>}/><Route path="/projects-rd" element={<Projects/>}/>
    <Route path="/leadership" element={<Leadership/>}/><Route path="/contact" element={<Contact/>}/>
    <Route path="/privacy" element={<Policy kind="privacy"/>}/><Route path="/terms" element={<Policy kind="terms"/>}/>
    <Route path="*" element={<NotFound/>}/>
  </Routes></main><Footer/></>;
}

function App() {
  const basename = BASE.replace(/\/$/, '');
  return <BrowserRouter basename={basename || undefined}><Shell/></BrowserRouter>;
}

function Eyebrow({children, light=false}:{children:React.ReactNode; light?:boolean}) { return <div className={`eyebrow ${light?'eyebrow-light':''}`}><span/>{children}</div>; }
function PageIntro({eyebrow,title,body}:{eyebrow:string;title:string;body:string}) { return <section className="page-intro"><div className="container"><Eyebrow>{eyebrow}</Eyebrow><h1>{title}</h1><p>{body}</p></div></section>; }
function CTA({title='Letâ€™s build better environmental solutions together',text='Tell us about your requirements. Weâ€™ll connect with you to understand the challenge and discuss a suitable next step.'}:{title?:string;text?:string}) { return <section className="cta-band"><div className="container cta-inner"><div><Eyebrow light>Start a conversation</Eyebrow><h2>{title}</h2><p>{text}</p></div><Link className="button button-light" to="/contact">Talk to our team <ArrowRight size={18}/></Link></div></section>; }

function Home() {
  usePageMeta('Environmental technology and biological solutions','Aleaf EnviroTech is an emerging Tamil Nadu environmental technology company exploring biological products, consultancy and research-led innovation.');
  const highlights = [['Research-led thinking','Scientific exploration guided by real-world needs',Microscope],['Biological solutions','Specialised products for homes and industrial systems',Sprout],['Environmental expertise','Assessment and technical guidance for site-specific needs',Activity],['Responsible innovation','Research status and claims communicated transparently',ShieldCheck]] as const;
  const steps = ['Understand the site and challenge','Review available process data','Assess biological and operational conditions','Recommend a suitable approach or further study','Support application and review as agreed'];
  return <>
    <section className="hero"><div className="hero-image" role="img" aria-label="Conceptual wastewater treatment facility illustration" style={{backgroundImage:`url(${BASE}images/wastewater-concept.webp)`}}/><div className="hero-shade"/><div className="container hero-content"><div className="hero-copy"><Eyebrow light>Rooted in Tamil Nadu. Driven by Innovation.</Eyebrow><h1>Engineering a <em>Greener</em> Tomorrow</h1><p>Aleaf EnviroTech Pvt. Ltd. is an emerging innovation-driven company exploring environmental solutions through biological products, technical expertise and research.</p><div className="hero-actions"><Link className="button button-green" to="/products">Explore products & solutions <ArrowRight size={18}/></Link><Link className="button button-outline" to="/about">Learn about Aleaf <ArrowDownRight size={18}/></Link></div><span className="concept-note">Hero image is conceptual; replace with approved Aleaf site photography.</span></div></div><div className="hero-orbit"><Leaf size={29}/><span>Engineering<br/>That Preserves Nature</span></div></section>
    <section className="position-strip"><div className="container position-grid">{highlights.map(([title,desc,Icon])=><div className="position-item" key={title}><Icon/><div><strong>{title}</strong><span>{desc}</span></div></div>)}</div></section>
    <section className="section about-snapshot"><div className="container split"><div><Eyebrow>About Aleaf EnviroTech</Eyebrow><h2>Reimagining progress.<br/>Advancing environmental innovation.</h2><p>Aleaf EnviroTech Pvt. Ltd. is an emerging company from Tamil Nadu, India, established in September 2025. We explore the intersection of science, technology and environmental progress.</p><p>Our work is guided by research-led thinking, collaboration and a long-term commitment to responsible innovation.</p><Link className="text-link" to="/about">Our story and philosophy <ArrowRight size={17}/></Link></div><div className="values-panel">{['Research-led innovation','Sustainable solutions','Collaborative growth','A healthier planet'].map((v,i)=><div key={v}><span className="value-number">0{i+1}</span><strong>{v}</strong></div>)}</div></div></section>
    <section className="section section-soft"><div className="container"><div className="section-heading centered"><Eyebrow>Products & solutions</Eyebrow><h2>Science-led solutions for a cleaner, more sustainable tomorrow</h2><p>From household care to industrial wastewater treatment, our portfolio supports environmental management. Suitability depends on product data and site-specific conditions.</p></div><div className="solution-cards"><Link to="/products?category=household" className="solution-card"><div className="solution-symbol"><Leaf/></div><div><span>01 / Household</span><h3>Everyday care. Healthier homes.</h3><p>Biological solutions for septic systems, drains and organic waste management.</p><b>Explore household range <ArrowRight size={16}/></b></div></Link><Link to="/products?category=industrial" className="solution-card"><div className="solution-symbol"><Factory/></div><div><span>02 / Industrial</span><h3>Support for biological treatment</h3><p>Products designed to support treatment systems and environmental operations.</p><b>Explore industrial range <ArrowRight size={16}/></b></div></Link><Link to="/services" className="solution-card"><div className="solution-symbol"><Activity/></div><div><span>03 / Consultancy</span><h3>Expertise for better decisions</h3><p>Assessment, planning and technical guidance shaped around client requirements.</p><b>Explore services <ArrowRight size={16}/></b></div></Link></div></div></section>
    <section className="section featured-section"><div className="container"><div className="section-heading"><Eyebrow>Featured products</Eyebrow><h2>Purpose-built biological care</h2><p>Explore selected household and industrial products from the Aleaf portfolio.</p></div><div className="featured-products">{[products[0],products[2],products[4],products[5]].map((p,i)=><Link className="featured-product" key={p.slug} to={`/products/${p.slug}`}><span className="product-index">0{i+1} / {p.category==='Household biological care'?'HOME':'INDUSTRY'}</span><div className="featured-product-icon"><Sprout/></div><h3>{p.name}</h3><p>{p.subtitle}</p><span className="text-link">Product details <ArrowRight size={15}/></span></Link>)}</div></div></section>
    <section className="section process-section"><div className="container"><div className="process-heading"><Eyebrow>How we work</Eyebrow><h2>Start with the challenge.<br/>Build a suitable next step.</h2><p>Every environment has different operating conditions. The actual assessment and treatment approach depends on site-specific conditions.</p></div><ol className="process-list">{steps.map((s,i)=><li key={s}><span>{String(i+1).padStart(2,'0')}</span><p>{s}</p></li>)}</ol><div className="process-note"><ShieldCheck size={20}/> Recommendations are made after understanding the site, available information and scope agreed with the client.</div></div></section>
    <section className="section section-soft"><div className="container"><div className="section-heading"><Eyebrow>Where we engage</Eyebrow><h2>Different environments.<br/>Distinct requirements.</h2></div><div className="sector-grid">{sectors.map(([title,desc],i)=><article className="sector-card" key={title}><span>0{i+1}</span><h3>{title}</h3><p>{desc}</p></article>)}</div><Link className="text-link" to="/services">Explore service areas <ArrowRight size={17}/></Link></div></section>
    <section className="section research-preview"><div className="container research-preview-grid"><div><Eyebrow>Research & innovation</Eyebrow><h2>Exploring new possibilities for a sustainable future.</h2><p>Aleafâ€™s research portfolio includes emerging concepts in hygiene technology, plastic and microplastic biodegradation, and water conditioning. Each initiative is labelled by its current development stage.</p><Link className="text-link" to="/projects-rd">Explore research and field engagements <ArrowRight size={17}/></Link></div><div className="research-mini-list">{research.map(r=><article key={r.title}><span className="status-pill">{r.status}</span><h3>{r.title}</h3><p>{r.text}</p></article>)}</div></div></section>
    <CTA/>
  </>;
}

function About() {
  usePageMeta('About Aleaf EnviroTech','Aleaf EnviroTech is an emerging innovation-driven company from Tamil Nadu, founded in September 2025. Learn about its vision, philosophy and approach.');
  return <><PageIntro eyebrow="About Aleaf" title="Reimagining progress. Advancing environmental innovation." body="Aleaf EnviroTech Pvt. Ltd. is an emerging innovation-driven company from Tamil Nadu, India, founded to explore the intersection of industrial growth, technology and environmental sustainability."/><section className="section"><div className="container narrow prose"><Eyebrow>The vision behind our beginning</Eyebrow><h2>Progress shaped by environmental intelligence</h2><p>As climate uncertainty, resource constraints and industrialisation create complex environmental challenges, a new generation of thinking is neededâ€”one grounded in scientific understanding, technological innovation and long-term responsibility.</p><p>Aleaf emerged from the foundersâ€™ conviction that industrial and economic progress can be built around environmental intelligence. The company was envisioned to identify emerging needs, understand real-world problem statements and explore possibilities at the intersection of science, technology and sustainability. Its outlook is informed by climate resilience, decarbonisation, net-zero transition, circular economy, water stewardship, regenerative practices, resource optimisation and nature-positive development.</p><p>Environmental challenges can also create opportunities to rethink existing systems and build more responsible, resilient development pathways. Aleafâ€™s work begins by understanding those challenges and exploring where scientific and technical approaches may contribute.</p><h2>Our philosophy</h2><p>We believe the future belongs to organisations that connect innovation with impact. The transition towards circular ecosystems, resource efficiency and proactive sustainability will shape tomorrowâ€™s industries.</p><p>At Aleaf, we value research-led thinking, technology-driven progress, scientific exploration, cross-sector collaboration and responsible innovation.</p><h2>Our vision for tomorrow</h2><p>As an emerging organisation, Aleaf is at the beginning of an ambitious journey. We aspire to build through strategic collaborations, knowledge partnerships and continuous innovation. Our long-term ambition is to contribute to a future where industrial advancement and ecological responsibility support one another.</p><div className="quote-panel">Aleaf EnviroTech â€” Engineering New Perspectives. Enabling Responsible Progress. Shaping Tomorrow.</div><p className="fact-note">Established September 2025 Â· Tamil Nadu, India</p></div></section><CTA title="Where scientific curiosity meets environmental innovation" text="We welcome conversations with industries, research institutions, technology developers and organisations working towards a more sustainable future."/></>;
}

function Products() {
  usePageMeta('Products & Solutions','Explore Aleaf household biological care and industrial biological treatment products. Product suitability and claims should be confirmed with Aleaf.');
  const [category,setCategory]=useState(new URLSearchParams(location.search).get('category') || 'all');
  const filtered=products.filter(p=>category==='all'||(category==='household'?p.category==='Household biological care':p.category==='Industrial biological treatment'));
  return <><PageIntro eyebrow="Products & solutions" title="Science-led solutions for a cleaner, more sustainable tomorrow." body="Aleafâ€™s portfolio brings together specialised biological formulations and microbial technologies for households, industries and infrastructure. Product suitability depends on site-specific conditions."/><section className="section"><div className="container"><div className="catalogue-intro"><div><h2>Product catalogue</h2><p>Descriptions reflect the supplied company brief. Confirm formulations, labels, safety guidance, compatibility and performance claims with the product owner before use.</p></div><div className="filter-row" role="group" aria-label="Filter products">{[['all','All products'],['household','Household'],['industrial','Industrial']].map(([value,label])=><button key={value} className={category===value?'filter active':'filter'} onClick={()=>setCategory(value)}>{label}</button>)}</div></div><div className="product-grid">{filtered.map((p,i)=><ProductCard product={p} key={p.slug} index={i}/>)}</div></div></section><section className="notice-band"><div className="container"><ShieldCheck/><p><strong>Technical and safety information:</strong> No dosage, guaranteed outcome, regulatory approval or performance figure is stated here. Request current product documentation before application.</p></div></section><CTA title="Need help choosing a product?" text="Share the application or site context and the team can discuss the information needed to assess suitability."/></>;
}

function ProductCard({product,index}:{product:typeof products[number];index:number}) { return <article className="product-card"><div className="product-card-top"><span className="product-index">{String(index+1).padStart(2,'0')}</span><span className="category-tag">{product.category}</span></div><div className="product-icon"><Sprout/></div><h3>{product.name}</h3><h4>{product.subtitle}</h4><p>{product.description}</p><Link className="text-link" to={`/products/${product.slug}`}>View product details <ArrowRight size={16}/></Link></article>; }

function ProductDetail() {
  const {slug=''}=useParams(); const product=products.find(p=>p.slug===slug);
  usePageMeta(product?.name || 'Product not found', product ? `${product.subtitle}. ${product.description}` : 'The requested product could not be found.');
  if(!product) return <NotFound/>;
  return <><section className="detail-hero"><div className="container"><Link className="back-link" to="/products"><ArrowLeft size={16}/> All products</Link><Eyebrow>{product.category}</Eyebrow><h1>{product.name}</h1><p className="detail-subtitle">{product.subtitle}</p><p className="detail-desc">{product.description}</p><Link className="button button-green" to={`/contact?type=product&product=${encodeURIComponent(product.name)}`}>Enquire about this product <ArrowRight size={17}/></Link></div></section><section className="section"><div className="container detail-grid"><div><Eyebrow>Intended support</Eyebrow><h2>Product overview</h2><ul className="check-list">{product.features.map(x=><li key={x}><Check size={18}/>{x}</li>)}</ul></div><aside className="detail-aside">{product.forms&&<div><span>Available form</span><strong>{product.forms}</strong></div>}{product.application&&<div><span>Application described in brief</span><strong>{product.application}</strong></div>}<div><span>Applications</span><ul>{product.applications.map(x=><li key={x}>{x}</li>)}</ul></div><p>Confirm current product label, safety information, compatibility and application guidance directly with Aleaf before use. No dosage or guaranteed result is provided on this page.</p><Link className="text-link" to={`/contact?type=product&product=${encodeURIComponent(product.name)}`}>Request product information <ArrowRight size={16}/></Link></aside></div></section><CTA title={`Discuss ${product.name}`} text="Share your application and site conditions so the team can understand what information or assessment may be appropriate."/></>;
}

function Services() {
  usePageMeta('Environmental Consultancy & Technical Services','Aleaf EnviroTech service areas include treatment plant assessment, wastewater characterisation, biological treatment guidance and environmental resource efficiency.');
  const iconMap:Record<string,typeof Activity>={Activity,FlaskConical,Sprout,Factory,Wind,Recycle,Wrench};
  return <><PageIntro eyebrow="Environmental consultancy" title="Beyond products. Expertise for better environmental decisions." body="Every facility has different operational conditions and environmental priorities. Aleaf aims to support organisations through technical consultancy, environmental assessments and process-oriented guidance."/><section className="section"><div className="container service-grid">{serviceAreas.map((s,i)=>{const Icon=iconMap[s.icon];return <article className="service-card" key={s.title}><div className="service-card-head"><span>0{i+1}</span><Icon/></div><h2>{s.title}</h2><ul>{s.points.map(p=><li key={p}>{p}</li>)}</ul></article>})}</div></section><section className="notice-band"><div className="container"><ShieldCheck/><p>Our objective is to understand client requirements, evaluate existing challenges and recommend practical, technically appropriate approaches. Scope and recommendations depend on available information and site-specific conditions.</p></div></section><CTA title="Start with an assessment conversation" text="Tell us about the facility, system type and challenge. The team can discuss what information is needed for a suitable technical review."/></>;
}

function Projects() {
  usePageMeta('Projects & Research','Read about Aleaf EnviroTech field engagement categories and research initiatives, with clear status labels and no unverified outcome claims.');
  const engagements=[['Industrial & manufacturing engagements','Interactions with industrial establishments, including paper and pulp, sugar manufacturing and other process-driven sectors, focus on understanding wastewater management, biological treatment, sludge management and opportunities for process optimisation.'],['Residential & apartment communities','Field engagements with apartment complexes and residential communities involve examining wastewater management, sanitation, drainage-related concerns and opportunities to strengthen responsible environmental practices.'],['Resorts & hospitality environments','Engagements with selected resorts and hospitality establishments focus on understanding wastewater management, sanitation, odour-related and water-management requirements.']];
  return <><PageIntro eyebrow="Projects & R&D" title="Exploring challenges. Advancing innovation." body="Aleaf engages with real-world environmental challenges through field assessments, industry interactions, technical evaluations and ongoing research initiatives."/><section className="section"><div className="container"><div className="section-heading"><Eyebrow>Field engagements</Eyebrow><h2>Learning from real operating environments</h2><p>These are engagement categories, not published performance case studies. Client names, outcomes and images are omitted unless approved and documented.</p></div><div className="engagement-grid">{engagements.map(([title,text],i)=><article key={title} className="engagement-card"><span>FIELD ENGAGEMENT / 0{i+1}</span><h3>{title}</h3><p>{text}</p></article>)}</div></div></section><section className="section section-soft"><div className="container"><div className="section-heading"><Eyebrow>Research portfolio</Eyebrow><h2>Emerging ideas, clearly labelled</h2><p>Research concepts are distinct from validated products and proven technologies.</p></div><div className="research-grid">{research.map((r,i)=><article key={r.title} className="research-card"><div className="research-card-head"><Microscope/><span>0{i+1}</span></div><span className="status-pill">{r.status}</span><h3>{r.title}</h3><p>{r.text}</p></article>)}</div><div className="research-caution"><ShieldCheck/><p>No claim of proven biodegradation, hygiene performance, water-hardness removal or commercial validation is made. Publish further technical detail only after company review and validation.</p></div></div></section><CTA title="Explore a research collaboration" text="Aleaf welcomes knowledge exchange with research institutions, technology developers and organisations exploring environmental innovation."/></>;
}

function Leadership() {
  usePageMeta('Leadership','Meet Aleaf EnviroTech founder and CEO Dr. Muhammad Arqam V K. Team placeholders are omitted pending approved names, details and photographs.');
  return <><PageIntro eyebrow="Leadership" title="The people behind Aleaf EnviroTech." body="A shared ambition to translate scientific knowledge, technical expertise and entrepreneurial thinking into meaningful environmental innovation."/><section className="section"><div className="container leader-layout"><div className="leader-mark"><img src="/images/founder.jpeg" alt="Dr. Muhammad Arqam V K, Founder and CEO of Aleaf EnviroTech" className="leader-photo"loading="lazy"
            /><div></div></div><article className="leader-copy"><Eyebrow>Founder & Chief Executive Officer</Eyebrow><h2>Dr. Muhammad Arqam V K</h2><p className="leader-role">Founder & CEO Â· Aleaf EnviroTech Pvt. Ltd.</p><p>Dr. Muhammad Arqam V K is the Founder and Chief Executive Officer of Aleaf EnviroTech, bringing a vision for advancing environmental innovation through science, technology and sustainable business practices.</p><p>He holds a Ph.D. in Leather Waste Management and brings over 10 years of industry experience. His interdisciplinary perspective connects industrial waste management, environmental sustainability and environmental economics.</p><p>His leadership focuses on company strategy, innovation and collaboration across environmental technology and biotechnology. He works to bridge scientific research with practical industry requirements while guiding the technology roadmap and business development.</p><p>At Aleaf EnviroTech, he is focused on building a research-driven innovation ecosystem integrating scientific exploration, environmental engineering and entrepreneurial execution.</p></article></div></section><section className="section section-soft"><div className="container narrow"><Eyebrow>Core team & domain expertise</Eyebrow><h2>Collective expertise grows through collaboration</h2><p className="body-large">Aleafâ€™s brief describes capabilities spanning industrial microbiology and biotechnology, environmental science and sustainability, intellectual property and technology strategy, and additional professional domains.</p><p>Individual team profiles and photographs are not published here because approved names, designations, biographies and images were not provided. Add profiles after the company confirms the details and permissions.</p></div></section><CTA title="Build capabilities through collaboration" text="Connect with Aleaf to discuss professional, research and technology collaboration opportunities."/></>;
}

function Contact() {
  usePageMeta('Contact Aleaf EnviroTech','Contact Aleaf EnviroTech in Tamil Nadu for product, consultancy, general or research collaboration enquiries.');
  const params=new URLSearchParams(location.search); const initialType=params.get('type')||'general';
  const [type,setType]=useState(initialType); const [requestedProduct,setRequestedProduct]=useState(params.get('product')||''); const [status,setStatus]=useState<'idle'|'sending'|'success'|'error'|'unconfigured'>('idle');
  
 function submit(e: FormEvent<HTMLFormElement>) {
  e.preventDefault();

  const form = e.currentTarget;
  const data = new FormData(form);

  if (String(data.get('_gotcha') || '').trim()) return;

  const details = Array.from(data.entries())
    .filter(([key, value]) =>
      key !== '_gotcha' && key !== 'consent' && String(value).trim()
    )
    .map(([key, value]) =>
      `${key.replace(/_/g, ' ').toUpperCase()}: ${value}`
    )
    .join('\n');

  const message = `*Aleaf EnviroTech Enquiry*\n\n${details}`;
  const whatsappUrl =
    `https://wa.me/918015621121?text=${encodeURIComponent(message)}`;

  setStatus('success');
  window.location.href = whatsappUrl;
}
  return <><PageIntro eyebrow="Contact" title="Letâ€™s build better environmental solutions together." body="Whether you represent a household, manufacturing facility, municipality, healthcare institution or corporate campus, Aleaf welcomes the opportunity to understand your requirements and explore suitable approaches."/><section className="section contact-section"><div className="container contact-layout"><aside className="contact-aside"><h2>Letâ€™s identify the challenge, understand the science and work towards a more sustainable solution.</h2><div className="contact-detail"><Mail/><div><span>Email</span><a href={`mailto:${EMAIL}`}>{EMAIL}</a></div></div><div className="contact-detail"><Activity/><div><span>Phone</span><a href={`tel:${PHONE.replace(/\s/g,'')}`}>{PHONE}</a></div></div><div className="contact-detail"><MapPin/><div><span>Location</span><strong>Tamil Nadu, India</strong></div></div><div className="contact-note">Please avoid sending confidential or sensitive technical data through this form. Contact the team to agree on a secure way to share detailed information.</div></aside><div className="form-card"><h2>Send an enquiry</h2><p>Select the topic so the team can understand what you need.</p><form onSubmit={submit}>
      <label>Enquiry type<select value={type} onChange={e=>{setType(e.target.value);setStatus('idle')}} name="enquiry_type"><option value="general">General enquiry</option><option value="product">Product enquiry</option><option value="technical">Technical consultancy</option><option value="research">Research / partnership</option></select></label>
      <div className="form-row"><label>Name<input required name="name" autoComplete="name"/></label><label>Email<input required name="email" type="email" autoComplete="email"/></label></div>
      <div className="form-row"><label>Organisation <small>(optional)</small><input name="organisation" autoComplete="organization"/></label><label>Phone <small>(optional)</small><input name="phone" type="tel" autoComplete="tel"/></label></div>
      {type==='product'&&<><label>Product of interest<select name="product" value={requestedProduct} onChange={e=>setRequestedProduct(e.target.value)}><option value="">Choose a product</option>{products.map(p=><option key={p.slug}>{p.name}</option>)}</select></label><label>Application or site type<input name="application"/></label></>}
      {type==='technical'&&<><div className="form-row"><label>Industry<input name="industry"/></label><label>City / region<input name="region"/></label></div><label>Plant type<select name="plant_type"><option value="">Choose if applicable</option><option>ETP</option><option>STP</option><option>WTP</option><option>Other</option></select></label><label>Challenge summary<textarea name="challenge" rows={4}/></label></>}
      {type==='research'&&<><div className="form-row"><label>Role <small>(optional)</small><input name="role"/></label><label>Area of interest<input name="interest"/></label></div><label>Collaboration note<textarea name="collaboration_note" rows={4}/></label></>}
      {type==='general'&&<label>Message<textarea required name="message" rows={5}/></label>}
      <label className="consent-check"><input type="checkbox" required name="consent" value="yes"/><span>I agree that Aleaf EnviroTech may use these details to respond to my enquiry. <Link to="/privacy">Privacy information</Link></span></label>
      <div className="honeypot" aria-hidden="true"><label>Leave this field empty<input name="_gotcha" tabIndex={-1} autoComplete="off"/></label></div>
      <button
  className="button button-green form-submit"
  type="submit"
>
  Continue to WhatsApp
</button>

{status === 'success' && (
  <p className="success-msg">
    WhatsApp opened with your enquiry. Tap Send to complete it.
  </p>
)}
      <div className="form-status" aria-live="polite">{status==='success'&&<p className="success-msg">Thank you. Your enquiry has been submitted.</p>}{status==='error'&&<p className="error-msg">We could not submit the form. Please try again or email <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p>}{status==='unconfigured'&&<p className="error-msg">Online form delivery is not configured for this deployment. Please email <a href={`mailto:${EMAIL}`}>{EMAIL}</a> directly. The form provider must be set up before launch.</p>}</div>
    </form></div></div></section></>;
}

function Policy({kind}:{kind:'privacy'|'terms'}) {
  const privacy=kind==='privacy'; usePageMeta(privacy?'Privacy information':'Terms and conditions',privacy?'Privacy information for the Aleaf EnviroTech website. Company review is required before publication.':'Terms for use of the Aleaf EnviroTech website. Company and legal review is required before publication.');
  return <><PageIntro eyebrow="Website information" title={privacy?'Privacy information':'Terms & conditions'} body="This page requires review and approval by Aleaf EnviroTech before the website goes live."/><section className="section"><div className="container narrow prose"><h2>{privacy?'Draft privacy notice':'Draft website terms'}</h2>{privacy?<><p>This website may collect information that you choose to submit through an enquiry form, such as your name, email address, organisation and message. If the online form is enabled, submissions are sent through the form delivery provider configured by Aleaf EnviroTech.</p><p>The company must confirm the provider, access controls, retention period, contact for privacy requests, cookie and analytics practices, and applicable legal requirements before this notice is published.</p></>:<><p>Website content is provided for general information. Product descriptions do not replace current labels, safety information, technical documentation or site-specific professional assessment.</p><p>Aleaf EnviroTech must review this draft with appropriate legal guidance and define the applicable terms, limitations, intellectual property and jurisdiction before publication.</p></>}<div className="fact-note">Do not treat this draft as a final legal policy. Replace it with company-approved wording before launch.</div></div></section></>;
}

function NotFound() { usePageMeta('Page not found','The requested Aleaf EnviroTech page could not be found.'); return <section className="not-found"><div className="container"><Eyebrow>404 / Page not found</Eyebrow><h1>This page isnâ€™t here.</h1><p>Try the product catalogue or return to the homepage.</p><Link className="button button-green" to="/">Go to homepage <ArrowRight size={17}/></Link></div></section>; }

export default App;

