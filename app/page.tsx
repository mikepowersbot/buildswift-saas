import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <Badge className="mb-6 text-sm px-4 py-1.5 bg-primary/20 text-primary border-primary/30">
          🏗️ On-Demand Construction Marketplace
        </Badge>
        <h1 className="text-5xl md:text-7xl font-bold mb-6 text-foreground">
          BuildSwift
        </h1>
        <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto">
          Matchmaking for construction services. Bid remotely on projects like dumping, cleanup, aggregate, tear out, and more.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-md mx-auto">
          <Input 
            type="email" 
            placeholder="Enter your email" 
            className="w-full bg-card border-border"
          />
          <Button size="lg" className="w-full sm:w-auto bg-primary hover:bg-primary/90">
            Get Started
          </Button>
        </div>
        <p className="text-sm text-muted-foreground mt-4">
          Join thousands of contractors and project owners
        </p>
      </section>

      {/* Services Section */}
      <section className="container mx-auto px-4 py-20">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-foreground">
          Construction Services Made Simple
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Post your project, receive bids, and hire the best contractors—all from your device.
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="bg-card border-border hover:border-primary/50 transition-colors">
            <CardHeader>
              <div className="text-4xl mb-2">🚛</div>
              <CardTitle className="text-foreground">Dumping Services</CardTitle>
              <CardDescription className="text-muted-foreground">
                Waste removal and disposal
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Get competitive bids for dirt, debris, and material hauling.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border hover:border-primary/50 transition-colors">
            <CardHeader>
              <div className="text-4xl mb-2">🧹</div>
              <CardTitle className="text-foreground">Site Cleanup</CardTitle>
              <CardDescription className="text-muted-foreground">
                Post-construction cleaning
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Professional cleanup crews ready to restore your site.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border hover:border-primary/50 transition-colors">
            <CardHeader>
              <div className="text-4xl mb-2">🪨</div>
              <CardTitle className="text-foreground">Aggregate Supply</CardTitle>
              <CardDescription className="text-muted-foreground">
                Sand, gravel, and stone
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Source quality materials from verified suppliers.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border hover:border-primary/50 transition-colors">
            <CardHeader>
              <div className="text-4xl mb-2">🔨</div>
              <CardTitle className="text-foreground">Demolition & Tear Out</CardTitle>
              <CardDescription className="text-muted-foreground">
                Controlled demolition work
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Licensed demo contractors for safe, efficient tear outs.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-card/50 py-20 border-y border-border">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-foreground">
            How BuildSwift Works
          </h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/20 flex items-center justify-center text-2xl font-bold text-primary">
                1
              </div>
              <h3 className="text-xl font-semibold mb-2 text-foreground">Post Your Project</h3>
              <p className="text-muted-foreground">
                Describe your construction needs, timeline, and location
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/20 flex items-center justify-center text-2xl font-bold text-primary">
                2
              </div>
              <h3 className="text-xl font-semibold mb-2 text-foreground">Receive Bids</h3>
              <p className="text-muted-foreground">
                Verified contractors bid on your project remotely
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/20 flex items-center justify-center text-2xl font-bold text-primary">
                3
              </div>
              <h3 className="text-xl font-semibold mb-2 text-foreground">Hire & Complete</h3>
              <p className="text-muted-foreground">
                Choose the best bid and track progress in real-time
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-20">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-foreground">
          Why Contractors Choose BuildSwift
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground">💰 Competitive Bidding</CardTitle>
              <CardDescription className="text-muted-foreground">
                Transparent pricing
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Multiple contractors compete for your business. You get the best price and service.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground">✅ Verified Professionals</CardTitle>
              <CardDescription className="text-muted-foreground">
                Licensed & insured
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Every contractor is background-checked, licensed, and carries proper insurance.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground">📱 Remote Management</CardTitle>
              <CardDescription className="text-muted-foreground">
                Work from anywhere
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Post projects, review bids, and manage work—all from your phone or desktop.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">
          Ready to Build Faster?
        </h2>
        <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          Join the construction marketplace that's transforming how projects get done.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" className="text-lg px-8 bg-primary hover:bg-primary/90">
            Post a Project
          </Button>
          <Button size="lg" variant="outline" className="text-lg px-8 border-border hover:bg-card">
            Browse Contractors
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 bg-card/30">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>© 2026 BuildSwift. All rights reserved. 🏗️</p>
        </div>
      </footer>
    </div>
  );
}
