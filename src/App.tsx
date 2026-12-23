import {useCallback, useState} from 'react';
import {CapabilitiesSection} from './components/CapabilitiesSection';
import {ContactSection} from './components/ContactSection';
import {DetailDrawer, type DrawerSelection} from './components/DetailDrawer';
import {Footer} from './components/Footer';
import {HeroSection} from './components/HeroSection';
import {Navbar} from './components/Navbar';
import {ProductsSection} from './components/ProductsSection';
import {SectorsAndProcess} from './components/SectorsAndProcess';

export default function App() {
  const [drawerSelection, setDrawerSelection] = useState<DrawerSelection>(null);
  const [inquiryTopic, setInquiryTopic] = useState<string>(
    'Elektronik Ar-Ge ve PCB Tasarımı'
  );

  const scrollToContact = useCallback((topic?: string) => {
    if (topic) {
      setInquiryTopic(topic);
    }
    const target = document.getElementById('iletisim');
    if (target) {
      target.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#F6F8FB] text-[#0F172A]">
      <Navbar onRequestQuote={() => scrollToContact()} />

      <main>
        <HeroSection onStartProject={() => scrollToContact()} />

        <CapabilitiesSection
          onSelectCapability={(item) => setDrawerSelection({kind: 'capability', item})}
        />

        <ProductsSection
          onSelectProduct={(item) => setDrawerSelection({kind: 'product', item})}
        />

        <SectorsAndProcess onInquireTopic={(topic) => scrollToContact(topic)} />

        <ContactSection selectedTopic={inquiryTopic} />
      </main>

      <Footer />

      <DetailDrawer
        selection={drawerSelection}
        onClose={() => setDrawerSelection(null)}
        onRequestQuote={(topic) => scrollToContact(topic)}
      />
    </div>
  );
}
