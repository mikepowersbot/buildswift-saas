import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-primary/5 to-background" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(249,115,22,0.15),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(249,115,22,0.1),transparent_50%)]" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <Badge className="text-sm px-4 py-1.5 bg-primary/20 text-primary border-primary/30">
              🏗️ The Future of Construction Bidding
            </Badge>
            
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight">
              <span className="text-foreground">Build</span><span className="text-primary">Swift</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Connect with verified contractors instantly. Post projects, receive competitive bids, and get work done faster than ever.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-xl mx-auto pt-4">
              <Input 
                type="email" 
                placeholder="Enter your email" 
                className="w-full h-12 bg-card border-border text-lg"
              />
              <Button size="lg" className="w-full sm:w-auto h-12 px-8 bg-primary hover:bg-primary/90 text-base font-semibold">
                Get Started Free
              </Button>
            </div>
            
            <p className="text-sm text-muted-foreground">
              ✓ No credit card required  •  ✓ 2,500+ active contractors  •  ✓ $50M+ in projects
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section id="services" className="py-20 bg-card/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">Services</Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Every Construction Service You Need
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From small cleanup jobs to major demolition projects, find the right contractor for any construction service.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: "🚛",
                title: "Material Dumping",
                desc: "Dirt, debris, and waste removal with certified haulers",
                projects: "2,400+"
              },
              {
                icon: "🧹",
                title: "Site Cleanup",
                desc: "Professional post-construction cleaning services",
                projects: "1,800+"
              },
              {
                icon: "🪨",
                title: "Aggregate Supply",
                desc: "Sand, gravel, stone from verified suppliers",
                projects: "3,200+"
              },
              {
                icon: "🔨",
                title: "Demolition",
                desc: "Licensed demo contractors for safe tear outs",
                projects: "1,500+"
              },
            ].map((service, i) => (
              <Card 
                key={i}
                className="bg-card border-border hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/5 group"
              >
                <CardHeader>
                  <div className="text-5xl mb-3 group-hover:scale-110 transition-transform">{service.icon}</div>
                  <CardTitle className="text-foreground text-xl">{service.title}</CardTitle>
                  <CardDescription className="text-muted-foreground">
                    {service.desc}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-primary">{service.projects} projects</span>
                    <span className="text-sm text-muted-foreground">→</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">Process</Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Get Started in Minutes
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our streamlined platform makes it simple to connect with contractors and get your project moving.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                step: "1",
                title: "Post Your Project",
                desc: "Describe the work, upload photos, set your budget and timeline. Takes less than 5 minutes.",
              },
              {
                step: "2",
                title: "Review Bids",
                desc: "Verified contractors compete for your business with detailed proposals and competitive pricing.",
              },
              {
                step: "3",
                title: "Hire & Track",
                desc: "Choose the best fit, manage payments securely, and track progress in real-time.",
              },
            ].map((item, i) => (
              <div key={i} className="relative">
                <div className="text-center space-y-4">
                  <div className="relative inline-flex">
                    <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center text-3xl font-bold text-primary border-2 border-primary/20">
                      {item.step}
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-foreground">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
                {i < 2 && (
                  <div className="hidden md:block absolute top-10 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-primary/50 to-transparent" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-card/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {[
              { value: "2,500+", label: "Active Contractors" },
              { value: "$50M+", label: "Projects Completed" },
              { value: "4.9/5", label: "Average Rating" },
              { value: "24hrs", label: "Avg Response Time" },
            ].map((stat, i) => (
              <div key={i} className="text-center space-y-2">
                <div className="text-4xl md:text-5xl font-bold text-primary">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">Features</Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Why BuildSwift Wins
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: "💰",
                title: "Competitive Bidding",
                desc: "Multiple contractors compete for your project, ensuring fair pricing and quality service.",
              },
              {
                icon: "✅",
                title: "Verified Professionals",
                desc: "Every contractor is licensed, insured, and background-checked for your peace of mind.",
              },
              {
                icon: "📱",
                title: "Remote Management",
                desc: "Post, bid, hire, and track—all from your phone or desktop. Work from anywhere.",
              },
              {
                icon: "⚡",
                title: "Fast Turnaround",
                desc: "Get bids within hours, not days. Most projects receive proposals in under 24 hours.",
              },
              {
                icon: "🔒",
                title: "Secure Payments",
                desc: "Built-in escrow protects both parties. Release payment only when work is complete.",
              },
              {
                icon: "💬",
                title: "Direct Communication",
                desc: "Message contractors directly, share files, and get updates in real-time.",
              },
            ].map((feature, i) => (
              <Card key={i} className="bg-card border-border hover:border-primary/30 transition-all">
                <CardHeader>
                  <div className="text-4xl mb-3">{feature.icon}</div>
                  <CardTitle className="text-foreground text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-primary/5 to-background" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(249,115,22,0.15),transparent_70%)]" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              Ready to Build Faster?
            </h2>
            <p className="text-xl text-muted-foreground">
              Join thousands of contractors and project owners who trust BuildSwift to get the job done right.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button size="lg" className="text-lg px-10 h-14 bg-primary hover:bg-primary/90 font-semibold">
                Post Your First Project
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-10 h-14 border-border hover:bg-card font-semibold">
                Browse Contractors
              </Button>
            </div>
            <p className="text-sm text-muted-foreground">
              Get started in under 5 minutes. No credit card required.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
