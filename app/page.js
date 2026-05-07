import SetupChecklist from '../components/SetupChecklist';

const flowSteps = [
  'Başlangıç QR',
  '1. Anı + Bulmaca',
  '2. Noktaya yönlendirme',
  '2. QR',
  '2. Anı + Bulmaca',
  '3. Noktaya yönlendirme',
  'Final mesajı / video / hediye',
];

const tools = [
  {
    icon: '🧩',
    title: 'Bulmaca / cevap kontrol',
    description: 'Google Forms ile quiz, kısa cevap ve doğru cevap geri bildirimi.',
  },
  {
    icon: '🎨',
    title: 'Güzel anı sayfası',
    description: 'Canva veya Google Sites ile telefonda iyi görünen sayfalar.',
  },
  {
    icon: '▦',
    title: 'QR kod üretimi',
    description: 'QRCode Monkey veya Canva QR ile statik, baskıya uygun kodlar.',
  },
  {
    icon: '🎁',
    title: 'Final sürpriz',
    description: 'Drive videosu, ses kaydı, PDF mektup veya fotoğraf kolajı.',
  },
];

const stops = [
  {
    label: 'Durak 1',
    title: 'İlk ciddi muhabbet',
    description: 'Kafe, okul, sokak veya arkadaşlığın gerçekten başladığı yer.',
  },
  {
    label: 'Durak 2',
    title: 'En komik olay',
    description: 'Market, park, ev önü ya da hâlâ gülmenize sebep olan nokta.',
  },
  {
    label: 'Durak 3',
    title: 'En unutulmaz gün',
    description: 'Final QR’a yaklaştıran, duygusal geçişi hazırlayan son anı.',
  },
];

const scenarios = [
  {
    title: 'Başlangıç QR mesajı',
    description:
      'Bugün normal bir doğum günü mesajı istemedim. Yanında değilim ama bazı yerlerde hâlâ beraberiz. Bu küçük yolculukta üç anıyı tekrar bulmanı istiyorum.',
  },
  {
    title: 'Birinci QR',
    description:
      'Burası sıradan bir yer gibi durabilir ama benim aklımda arkadaşlığımızın gerçekten başladığı yerlerden biri. Bulmaca: O gün en çok ne hakkında konuşmuştuk?',
  },
  {
    title: 'İkinci QR',
    description:
      'Bu anıyı düşününce hâlâ gülüyorum. Bazı şeyler fotoğraftan daha net kalıyor insanın aklında. Bulmaca: O gün hangimiz daha çok rezil olmuştu?',
  },
  {
    title: 'Üçüncü QR',
    description:
      'Uzak kalmak bazı arkadaşlıkları bitirmiyor; sadece sessizleştiriyor. Bulmaca: 5 yıl içinde bence hiç değişmeyen şey ne?',
  },
];

const criticalChecks = [
  'Google Forms’ta e-posta toplama, tek yanıt sınırı ve oturum açma zorunluluğu kapalı olsun.',
  'Statik QR kullanıyorsan link sonradan değişmez; basmadan önce mutlaka test et.',
  'İnternet zayıfsa ağır videoyu doğrudan açtırmak yerine Drive linki veya hafif sayfa kullan.',
  'Bulmacaları sınav gibi değil, duygu ve anı odaklı hazırla.',
];

export default function HomePage() {
  return (
    <>
      <header className="hero">
        <nav className="nav" aria-label="Ana menü">
          <a className="logo" href="#top" aria-label="Sayfa başına dön">
            QR Anı Rotası
          </a>
          <div className="nav-links">
            <a href="#plan">Plan</a>
            <a href="#duraklar">Duraklar</a>
            <a href="#kontrol">Kontrol</a>
          </div>
        </nav>

        <section id="top" className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">En hızlı ücretsiz çözüm</p>
            <h1>Google Forms + Google Drive + QR kodla kişisel anı/bulmaca rotası</h1>
            <p className="lead">
              Arkadaşın QR okutur, anı sayfasını açar, bilmeceyi çözer ve bir sonraki noktaya gider.
              Uygulama yazmadan, aynı gün içinde kurulabilecek sade bir akış.
            </p>
            <div className="cta-row">
              <a className="button primary" href="#kurulum">
                Kuruluma başla
              </a>
              <a className="button secondary" href="#senaryo">
                Hazır metinleri gör
              </a>
            </div>
          </div>
          <div className="phone-card" aria-label="Örnek telefon ekranı">
            <div className="phone-notch" />
            <div className="memory-card">
              <span className="step-pill">1. Anı</span>
              <h2>Burada başladı</h2>
              <p>Bu noktaya gelince aklıma direkt o gün geliyor. Belki sen unutmuşsundur ama ben unutmadım.</p>
              <label htmlFor="sample-answer">Bulmaca</label>
              <input id="sample-answer" value="O gün en çok ne konuşmuştuk?" readOnly />
              <button type="button">Sonraki ipucunu aç</button>
            </div>
          </div>
        </section>
      </header>

      <main>
        <section id="plan" className="section">
          <div className="section-heading">
            <p className="eyebrow">Akış</p>
            <h2>En mantıklı sistem</h2>
            <p>Her durak tek bir anıya odaklanır; doğru cevap bir sonraki fiziksel noktayı tarif eder.</p>
          </div>
          <ol className="flow" aria-label="QR rotası akışı">
            {flowSteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </section>

        <section className="section tools-section">
          <div className="section-heading compact">
            <p className="eyebrow">Araçlar</p>
            <h2>Ücretsiz araç seti</h2>
          </div>
          <div className="tool-grid">
            {tools.map((tool) => (
              <article className="tool-card" key={tool.title}>
                <span>{tool.icon}</span>
                <h3>{tool.title}</h3>
                <p>{tool.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="duraklar" className="section split">
          <div>
            <p className="eyebrow">Pratik plan</p>
            <h2>3 duraklık anı rotası</h2>
            <p>
              Yerler fiziksel olarak yakınsa rota daha akıcı olur. Her durakta 5–7 satırlık kısa bir metin ve
              sadece ikinizin anlayacağı kolay bir soru yeterli.
            </p>
          </div>
          <div className="stop-list">
            {stops.map((stop) => (
              <article key={stop.label}>
                <strong>{stop.label}</strong>
                <h3>{stop.title}</h3>
                <p>{stop.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="kurulum" className="section setup">
          <div className="section-heading compact">
            <p className="eyebrow">1–2 saatlik kurulum</p>
            <h2>Bugün gece yapılacak sade versiyon</h2>
          </div>
          <SetupChecklist />
        </section>

        <section id="senaryo" className="section scenario">
          <div className="section-heading compact">
            <p className="eyebrow">Hazır senaryo</p>
            <h2>Kopyalanabilir metinler</h2>
          </div>
          <div className="scenario-grid">
            {scenarios.map((scenario) => (
              <article key={scenario.title}>
                <h3>{scenario.title}</h3>
                <p>{scenario.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="kontrol" className="section warning-card">
          <p className="eyebrow">Kritik kontroller</p>
          <h2>QR basmadan önce unutma</h2>
          <ul>
            {criticalChecks.map((check) => (
              <li key={check}>{check}</li>
            ))}
          </ul>
        </section>
      </main>

      <footer>
        <p>Net öneri: Google Forms + QRCode Monkey + Google Drive ses/video.</p>
      </footer>
    </>
  );
}
