import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Mail, MapPin, Phone, Lightbulb, Cpu, Users, Target } from "lucide-react";

const Index = () => {
  const [activeSection, setActiveSection] = useState("home");

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const showRenewableEnergyDetails = () => {
    setActiveSection("our-work");
    setTimeout(() => {
      const element = document.getElementById("our-work");
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }, 100);
  };

  const showConsultingDetails = () => {
    setActiveSection("our-work");
    setTimeout(() => {
      const element = document.getElementById("our-work");
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }, 100);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-background/90 backdrop-blur-md neon-border border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <img 
                src="/lovable-uploads/37d5354f-7668-4153-bd73-87b009e58010.png" 
                alt="ALTINNOVA Logo" 
                className="h-12 w-12 logo-glow animate-float"
              />
              <span className="text-2xl font-bold gradient-text glow-text">ALTINNOVA</span>
            </div>
            <div className="hidden md:flex space-x-6">
              <Button variant="ghost" onClick={() => scrollToSection("home")} className="hover-glow">Home</Button>
              <Button variant="ghost" onClick={() => scrollToSection("who-we-are")} className="hover-glow">Who We Are</Button>
              <Button variant="ghost" onClick={() => scrollToSection("our-approach")} className="hover-glow">Our Approach</Button>
              <Button variant="ghost" onClick={() => scrollToSection("our-work")} className="hover-glow">Our Work</Button>
              <Button variant="ghost" onClick={() => scrollToSection("contact")} className="hover-glow">Contact</Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section 
        id="home" 
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: `url(/lovable-uploads/d020a0d6-e1eb-4d30-a153-313e1b9f5ed6.png)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          backgroundAttachment: 'fixed'
        }}
      >
        {/* Dramatic dark overlay with neon accents */}
        <div className="absolute inset-0 hero-gradient"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-accent/10 animate-pulse-glow"></div>
        
        {/* Floating neon particles */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-3 h-3 bg-primary rounded-full animate-float glow-border"></div>
          <div className="absolute top-3/4 right-1/4 w-2 h-2 bg-secondary rounded-full animate-float glow-border" style={{animationDelay: '2s'}}></div>
          <div className="absolute top-1/2 left-3/4 w-4 h-4 bg-accent rounded-full animate-float glow-border" style={{animationDelay: '4s'}}></div>
          <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-primary rounded-full animate-float glow-border" style={{animationDelay: '1s'}}></div>
        </div>
        
        <div className="relative z-10 text-center max-w-4xl mx-auto px-4 animate-slide-up">
          <img 
            src="/lovable-uploads/37d5354f-7668-4153-bd73-87b009e58010.png" 
            alt="ALTINNOVA Logo" 
            className="h-32 w-32 mx-auto mb-8 logo-glow animate-float"
          />
          <h1 className="text-6xl md:text-8xl font-bold mb-6">
            <span className="gradient-text glow-text">Turning Innovation</span>
            <br />
            <span className="text-foreground glow-text">into Impact</span>
          </h1>
          <p className="text-xl md:text-2xl text-foreground/90 mb-8 max-w-2xl mx-auto animate-fade-in-delay">
            ALTINNOVA focuses on innovative technologies in renewable energy and digital transformation consulting
          </p>
          <Button 
            size="lg" 
            className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 neon-border animate-pulse-glow hover-glow"
            onClick={() => scrollToSection("who-we-are")}
          >
            Discover Our Innovation <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>

      {/* Who We Are Section */}
      <section id="who-we-are" className="py-20 bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-slide-up">
            <Badge variant="secondary" className="mb-4 neon-border">Who We Are</Badge>
            <h2 className="text-4xl md:text-6xl font-bold gradient-text glow-text mb-6">
              Innovation at the Core
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              ALTINNOVA focuses on two principal areas that drive sustainable development and technological advancement
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            <Card className="neon-border hover-glow transition-all duration-300 cursor-pointer bg-card/80 backdrop-blur-sm animate-fade-in-delay" onClick={showRenewableEnergyDetails}>
              <CardHeader>
                <div className="flex items-center space-x-3 mb-4">
                  <Lightbulb className="h-8 w-8 text-primary" />
                  <CardTitle className="text-2xl gradient-text">Innovative Technologies in Renewable Energy</CardTitle>
                </div>
                <CardDescription className="text-lg">
                  Grassroots productive use of renewable energy solutions
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  A social entrepreneurship grassroots organization that champions disruptive socio-technological innovation ecosystems and nurtures innovative solutions in climate, health, energy and food security that can scale up commercially and remain sustainably viable.
                </p>
                <p className="text-muted-foreground">
                  Employing a combination of innovation, technology and business model to build a customer-centric, sustainable & equitable enterprises that address challenges in climate, health, energy and food security.
                </p>
                <p className="text-muted-foreground">
                  Invests in the development, rigorous testing, proofing concepts and scaling up of new products, services or business process, that are more cost-effective than current practice and targeted at improving the lives of the world's poorest people.
                </p>
                <p className="text-muted-foreground">
                  Open to innovative ideas. Because the best ideas for solving some of the world's most critical development problems can come from anyone, anywhere, we provide an open window to receive innovative ideas.
                </p>
                <Button variant="outline" className="w-full glow-border">
                  Learn More <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>

            <Card className="glow-border hover:animate-pulse-glow transition-all duration-300 cursor-pointer" onClick={showConsultingDetails}>
              <CardHeader>
                <div className="flex items-center space-x-3 mb-4">
                  <Cpu className="h-8 w-8 text-secondary" />
                  <CardTitle className="text-2xl gradient-text">Digital Transformation Consulting</CardTitle>
                </div>
                <CardDescription className="text-lg">
                  Innovations and digital transformation consulting services
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  Provide innovations and digitalization program evaluation services to international development and humanitarian agencies.
                </p>
                <p className="text-muted-foreground">
                  Provides innovations and digitalization strategy development services to international development and humanitarian agencies.
                </p>
                <Button variant="outline" className="w-full glow-border">
                  Learn More <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Our Approach Section */}
      <section id="our-approach" className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">Our Approach</Badge>
            <h2 className="text-4xl md:text-6xl font-bold gradient-text mb-6">
              Strategic Innovation
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto items-center">
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <Target className="h-8 w-8 text-primary mt-1" />
                <div>
                  <h3 className="text-xl font-semibold mb-2 text-primary">Customer-Centric Solutions</h3>
                  <p className="text-muted-foreground">
                    We employ a combination of innovation, technology and business model to build a customer-centric innovative solutions in climate, health, energy and food security that can scale up commercially and remain sustainably viable.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <Users className="h-8 w-8 text-secondary mt-1" />
                <div>
                  <h3 className="text-xl font-semibold mb-2 text-secondary">Women's Economic Empowerment</h3>
                  <p className="text-muted-foreground">
                    We have intentional commitment to advancing women's economic empowerment. Gender equality is both an investment theme and a strategic goal. We recognize that women and girls are disproportionately affected by prevailing issues in the developing world, such as climate change, global health crises, food insecurity and forced migration.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Work Section */}
      <section id="our-work" className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">Our Work</Badge>
            <h2 className="text-4xl md:text-6xl font-bold gradient-text mb-6">
              Innovation in Action
            </h2>
          </div>

          <Tabs defaultValue="renewable" className="max-w-6xl mx-auto">
            <TabsList className="grid w-full grid-cols-2 mb-8">
              <TabsTrigger value="renewable" className="text-lg py-3">Renewable Energy Innovation</TabsTrigger>
              <TabsTrigger value="consulting" className="text-lg py-3">Digital Transformation Consulting</TabsTrigger>
            </TabsList>

            <TabsContent value="renewable" className="space-y-8">
              <div className="grid md:grid-cols-3 gap-6">
                <Card className="glow-border">
                  <CardHeader>
                    <CardTitle className="text-primary">Proof of Concepts & Evidence Generation</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="font-semibold">Design and conduct POCs on:</p>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li>• Small scale community run mini hydro's providing power for irrigation water pumping</li>
                      <li>• Portable renewable energy-based irrigation water pumping packs</li>
                      <li>• Irrigation water pumping as service for small scale farmers</li>
                      <li>• CapEx-as-a-Service (CaaS) for irrigation water pumping for small scale farmers</li>
                      <li>• Scaling of Decentralized Renewable Energy (DRE) innovations in rural communities</li>
                      <li>• Develop business models of scaling proven viable innovative options</li>
                    </ul>
                  </CardContent>
                </Card>

                <Card className="glow-border">
                  <CardHeader>
                    <CardTitle className="text-secondary">Evidence Contribution</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="font-semibold">Contribute to evidence on:</p>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li>• The viability and effectiveness of various innovative business solutions across agricultural value chains</li>
                      <li>• The social-economic benefits of adopting innovative technologies including improvements in income, productivity, and quality of life</li>
                      <li>• The benefits of capacity-building and matchmaking support in facilitating the integration of innovative technologies in agricultural value chains</li>
                    </ul>
                  </CardContent>
                </Card>

                <Card className="glow-border">
                  <CardHeader>
                    <CardTitle className="text-accent">Innovation in Small Scale Irrigation</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="font-semibold">Productive Use of Renewable (PURE) Technologies:</p>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li>• Mobilize resources to support scaling of innovative business models that incorporate PURE technologies</li>
                      <li>• Scale innovative business models including CapEx-as-a-Service (CaaS), Irrigation as a service (IaaS) and lease to own models</li>
                      <li>• Enhance capacity and foster strategic linkages</li>
                      <li>• Encourage collaborations with other stakeholders</li>
                    </ul>
                  </CardContent>
                </Card>
              </div>

              <Card className="glow-border">
                <CardHeader>
                  <CardTitle className="text-primary text-xl">Decentralized Renewable Energy (DRE) Innovations</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="space-y-3 text-muted-foreground">
                    <li>• Development of mini hydro-based power generation plants (&lt;1MW) as off grid sources for portable power (power on wheels) to health facilities, schools, community lighting and irrigation</li>
                    <li>• Development youth and women operated cost effective power on wheels solutions for health facilities, schools, community lighting and irrigation</li>
                    <li>• Initiate partnerships to train local youths to undertake low skill electrical work to support power on wheels solutions in the rural areas</li>
                  </ul>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="consulting" className="space-y-8">
              <Card className="glow-border">
                <CardHeader>
                  <CardTitle className="text-primary text-xl">Innovations and Digital Transformation Evaluations</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="space-y-3 text-muted-foreground">
                    <li>• Country Programs Evaluation (CPEs) and Thematic Evaluations (TEs) for the UN, Governments and international agencies on Innovations and digital transformations</li>
                    <li>• Strategic and technical advisory on innovations and digital transformation</li>
                    <li>• Strategic and technical advisory services at pre-planning, planning and execution phase of innovations and digital transformation</li>
                    <li>• Development of innovations and digital transformation operational plans</li>
                    <li>• Development of innovations and digital transformation operational plans that align to the organization's strategic perspectives, resource capacity and changes in the market</li>
                  </ul>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">Contact</Badge>
            <h2 className="text-4xl md:text-6xl font-bold gradient-text mb-6">
              Get in Touch
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Ready to turn innovation into impact? Contact us to discuss how we can collaborate
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <Card className="glow-border">
              <CardContent className="p-8">
                <div className="grid md:grid-cols-3 gap-8">
                  <div className="flex items-start space-x-4">
                    <MapPin className="h-6 w-6 text-primary mt-1" />
                    <div>
                      <h3 className="font-semibold text-primary mb-2">Address</h3>
                      <p className="text-muted-foreground">
                        Ongata Mall, Ongata Rongai<br />
                        P.O Box 266 - 00511<br />
                        Ongata Rongai, Kenya
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <Phone className="h-6 w-6 text-secondary mt-1" />
                    <div>
                      <h3 className="font-semibold text-secondary mb-2">Phone</h3>
                      <p className="text-muted-foreground">+254727717835</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <Mail className="h-6 w-6 text-accent mt-1" />
                    <div>
                      <h3 className="font-semibold text-accent mb-2">Email</h3>
                      <p className="text-muted-foreground">info@altinnova.ke</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-card border-t border-border">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <img 
              src="/lovable-uploads/37d5354f-7668-4153-bd73-87b009e58010.png" 
              alt="ALTINNOVA Logo" 
              className="h-8 w-8"
            />
            <span className="text-xl font-bold gradient-text">ALTINNOVA</span>
          </div>
          <p className="text-muted-foreground">
            © 2024 ALTINNOVA. Turning Innovation into Impact.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;