import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { Gamepad2, Trophy, Users, Zap, Play, ArrowRight, Star, Crown, Check, Shield, Code } from "lucide-react";
import heroBg from "@assets/generated_images/cyberpunk_gaming_hero_background.png";
import logoIcon from "@assets/generated_images/jgames_logo_icon.png";
import cardGameImg from "@assets/generated_images/cyberpunk_card_game_art.png";
import creatorAvatar from "@assets/generated_images/thecreator_avatar.png";

// Mock data for games
const games = [
  {
    id: 1,
    title: "Cyber Odyssey",
    genre: "RPG",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800",
    tags: ["Cyberpunk", "Open World"]
  },
  {
    id: 2,
    title: "Neon Racer X",
    genre: "Racing",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=800",
    tags: ["Multiplayer", "Fast"]
  },
  {
    id: 3,
    title: "Void Walkers",
    genre: "Strategy",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&q=80&w=800",
    tags: ["Space", "Tactical"]
  },
  {
    id: 4,
    title: "Pixel Legends",
    genre: "Action",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=800",
    tags: ["Retro", "Platformer"]
  },
  {
    id: 5,
    title: "Quantum Cards",
    genre: "Card Game",
    rating: 4.9,
    image: cardGameImg,
    tags: ["Strategy", "PVP"]
  }
];

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden font-sans">
      {/* Navigation */}
      <nav className="border-b border-border/40 backdrop-blur-md fixed w-full z-50 bg-background/80">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={logoIcon} alt="JGames Logo" className="w-10 h-10 rounded-md" />
            <span className="font-display font-bold text-xl tracking-wider text-white">JGAMES</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
            <a href="#" className="hover:text-primary transition-colors">Games</a>
            <a href="#" className="hover:text-primary transition-colors">Community</a>
            <a href="#" className="hover:text-primary transition-colors">Tournaments</a>
            <a href="#" className="hover:text-primary transition-colors">Premium</a>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" className="hidden sm:flex hover:text-primary hover:bg-primary/10">Log In</Button>
            <Button size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold shadow-[0_0_15px_rgba(124,58,237,0.5)]">
              Sign Up <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden min-h-[90vh] flex items-center">
        {/* Background Elements */}
        <div className="absolute top-0 left-0 w-full h-full z-0 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/60 to-background z-10" />
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1538481199705-c710c4e965fc?q=80&w=2000')] bg-cover bg-center opacity-20 mix-blend-overlay" />
          <div 
            className="absolute inset-0 bg-cover bg-center opacity-40 mix-blend-screen z-0"
            style={{ backgroundImage: `url(${heroBg})` }}
          />
        </div>

        <div className="container mx-auto px-4 relative z-20">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="inline-block"
              >
                <Badge variant="outline" className="mb-8 border-primary/50 text-primary px-4 py-1.5 text-sm uppercase tracking-[0.2em] backdrop-blur-md bg-black/20">
                  Next Gen Gaming Platform
                </Badge>
              </motion.div>
              
              <h1 className="text-6xl md:text-8xl font-black font-display mb-8 leading-none tracking-tight drop-shadow-[0_0_25px_rgba(124,58,237,0.3)]">
                PLAY BEYOND <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-purple-400 to-secondary animate-gradient-x">
                  REALITY
                </span>
              </h1>
              
              <p className="text-xl md:text-2xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed font-light">
                Join the ultimate competitive arena. Stream AAA titles instantly, compete in global tournaments, and forge your legacy.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                <Button size="lg" className="w-full sm:w-auto text-lg h-14 px-10 bg-primary hover:bg-primary/90 shadow-[0_0_20px_rgba(124,58,237,0.6)] border-0 rounded-none skew-x-[-10deg]">
                  <span className="skew-x-[10deg] flex items-center gap-2 font-bold font-display tracking-wide">
                    <Play className="h-5 w-5 fill-current" /> START PLAYING
                  </span>
                </Button>
                <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg h-14 px-10 border-white/20 hover:bg-white/10 hover:border-white/40 backdrop-blur-sm rounded-none skew-x-[-10deg]">
                   <span className="skew-x-[10deg] font-bold font-display tracking-wide">EXPLORE GAMES</span>
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats/Social Proof */}
      <section className="py-10 border-y border-white/5 bg-black/20 backdrop-blur-sm relative z-20 -mt-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center md:justify-between gap-8 text-center md:text-left">
             <div className="flex flex-col items-center md:items-start">
               <span className="text-4xl font-display font-bold text-white">2M+</span>
               <span className="text-sm text-muted-foreground uppercase tracking-widest">Active Players</span>
             </div>
             <div className="flex flex-col items-center md:items-start">
               <span className="text-4xl font-display font-bold text-secondary">500+</span>
               <span className="text-sm text-muted-foreground uppercase tracking-widest">Games Available</span>
             </div>
             <div className="flex flex-col items-center md:items-start">
               <span className="text-4xl font-display font-bold text-primary">24/7</span>
               <span className="text-sm text-muted-foreground uppercase tracking-widest">Live Matches</span>
             </div>
             <div className="flex flex-col items-center md:items-start">
               <span className="text-4xl font-display font-bold text-white">0ms</span>
               <span className="text-sm text-muted-foreground uppercase tracking-widest">Input Latency</span>
             </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-32 bg-background relative">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-background to-background pointer-events-none" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
             <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">WHY JGAMES?</h2>
             <div className="h-1 w-20 bg-primary mx-auto rounded-full" />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Trophy className="h-10 w-10 text-secondary" />}
              title="Competitive Leagues"
              description="Join daily tournaments and climb the global leaderboards for exclusive gear and status."
            />
            <FeatureCard 
              icon={<Users className="h-10 w-10 text-primary" />}
              title="Global Community"
              description="Connect with millions of gamers. Create squads, chat in real-time, and make new friends across the globe."
            />
            <FeatureCard 
              icon={<Zap className="h-10 w-10 text-yellow-400" />}
              title="Instant Cloud Play"
              description="No downloads required. Stream high-quality AAA games directly to your browser with zero latency technology."
            />
          </div>
        </div>
      </section>

      {/* Featured Games */}
      <section className="py-24 bg-gradient-to-b from-background to-black">
        <div className="container mx-auto px-4">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-2 text-white">Trending Now</h2>
              <p className="text-muted-foreground text-lg">Top rated games this week selected by our editors</p>
            </div>
            <Button variant="ghost" className="hidden md:flex text-primary hover:text-primary/80 hover:bg-primary/10 font-bold tracking-wide">
              VIEW ALL GAMES <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {games.map((game, index) => (
              <GameCard key={game.id} game={game} index={index} />
            ))}
          </div>
          
          <div className="mt-12 flex justify-center md:hidden">
             <Button variant="outline" className="w-full border-primary/30 text-primary">View All Games</Button>
          </div>
        </div>
      </section>

      {/* Premium Subscription Section */}
      <section className="py-24 relative overflow-hidden border-y border-white/5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,_var(--tw-gradient-stops))] from-primary/5 via-background to-background pointer-events-none" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
             <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">JGAMES PREMIUM</h2>
             <p className="text-muted-foreground text-lg max-w-2xl mx-auto">Unlock the full potential of the platform with exclusive perks and features.</p>
          </div>

          <div className="flex flex-col md:flex-row justify-center gap-8 max-w-5xl mx-auto">
            {/* Monthly Plan */}
            <Card className="flex-1 bg-card/30 border-white/10 hover:border-white/20 transition-all">
              <CardHeader>
                <CardTitle className="font-display text-2xl">Monthly Pass</CardTitle>
                <CardDescription>Flexible gaming freedom</CardDescription>
                <div className="mt-4">
                  <span className="text-4xl font-bold text-white">$3.21</span>
                  <span className="text-muted-foreground"> / month</span>
                  <div className="text-xs text-muted-foreground mt-1">Tax included</div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-3">
                  <li className="flex items-center gap-2 text-sm"><Check className="h-4 w-4 text-primary" /> Zero ads</li>
                  <li className="flex items-center gap-2 text-sm"><Check className="h-4 w-4 text-primary" /> Priority queue</li>
                  <li className="flex items-center gap-2 text-sm"><Check className="h-4 w-4 text-primary" /> Exclusive skins</li>
                  <li className="flex items-center gap-2 text-sm"><Check className="h-4 w-4 text-primary" /> 4K streaming</li>
                </ul>
              </CardContent>
              <CardFooter>
                <Button className="w-full bg-white/5 hover:bg-white/10 text-white">Choose Monthly</Button>
              </CardFooter>
            </Card>

            {/* Yearly Plan - Highlighted */}
            <Card className="flex-1 bg-gradient-to-b from-primary/10 to-card/50 border-primary/50 relative overflow-hidden transform md:-translate-y-4">
              <div className="absolute top-0 right-0 bg-primary text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
                BEST VALUE
              </div>
              <CardHeader>
                <div className="flex items-center gap-2 mb-2">
                  <Crown className="h-6 w-6 text-yellow-400 fill-current" />
                  <CardTitle className="font-display text-2xl text-primary">Annual Elite</CardTitle>
                </div>
                <CardDescription>Maximum power, minimum cost</CardDescription>
                <div className="mt-4">
                  <span className="text-5xl font-bold text-white">$35.31</span>
                  <span className="text-muted-foreground"> / year</span>
                  <div className="text-xs text-muted-foreground mt-1">Tax included</div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-3">
                  <li className="flex items-center gap-2 text-sm font-medium"><Check className="h-4 w-4 text-secondary" /> All Monthly perks</li>
                  <li className="flex items-center gap-2 text-sm font-medium"><Check className="h-4 w-4 text-secondary" /> Early access to betas</li>
                  <li className="flex items-center gap-2 text-sm font-medium"><Check className="h-4 w-4 text-secondary" /> Elite tournament entry</li>
                  <li className="flex items-center gap-2 text-sm font-medium"><Check className="h-4 w-4 text-secondary" /> Founder badge</li>
                  <li className="flex items-center gap-2 text-sm font-medium"><Check className="h-4 w-4 text-secondary" /> 2 months free</li>
                </ul>
              </CardContent>
              <CardFooter>
                <Button className="w-full bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20">Subscribe Now</Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      </section>

      {/* Creator Spotlight */}
      <section className="py-20 bg-black relative">
         <div className="container mx-auto px-4">
           <div className="max-w-4xl mx-auto bg-gradient-to-r from-gray-900 to-black border border-white/10 rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-8 md:gap-12">
              <div className="relative">
                <div className="w-32 h-32 md:w-48 md:h-48 rounded-full overflow-hidden border-4 border-primary/50 shadow-[0_0_30px_rgba(124,58,237,0.4)]">
                  <img src={creatorAvatar} alt="TheCreator" className="w-full h-full object-cover" />
                </div>
                <div className="absolute -bottom-3 -right-3 bg-secondary text-black font-bold px-3 py-1 rounded-full text-xs border-2 border-black flex items-center gap-1">
                  <Code className="h-3 w-3" /> OWNER
                </div>
              </div>
              
              <div className="text-center md:text-left flex-1">
                <h3 className="text-2xl md:text-3xl font-display font-bold text-white mb-2">TheCreator</h3>
                <p className="text-primary font-medium mb-4">Lead Developer & Visionary</p>
                <p className="text-gray-400 mb-6 leading-relaxed">
                  "I built JGames with a single mission: to create a gaming ecosystem where skill is the only currency that matters. Welcome to the future."
                </p>
                <div className="flex items-center justify-center md:justify-start gap-4">
                  <Button variant="outline" size="sm" className="border-white/20 hover:bg-white/10">View Profile</Button>
                  <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-white">Contact</Button>
                </div>
              </div>
           </div>
         </div>
      </section>

      {/* Footer */}
      <footer className="py-16 border-t border-white/5 bg-black">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-1">
               <div className="flex items-center gap-3 mb-6">
                <img src={logoIcon} alt="JGames Logo" className="w-8 h-8 rounded-md grayscale hover:grayscale-0 transition-all" />
                <span className="font-display font-bold text-xl tracking-wider text-white">JGAMES</span>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed">
                The world's fastest growing competitive gaming platform. Built for gamers, by gamers.
              </p>
            </div>
            
            <div>
              <h4 className="font-display font-bold text-white mb-6">Platform</h4>
              <ul className="space-y-4 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">Browse Games</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Tournaments</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Premium</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Download App</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-display font-bold text-white mb-6">Company</h4>
              <ul className="space-y-4 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Press</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Contact</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-display font-bold text-white mb-6">Connect</h4>
              <ul className="space-y-4 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">Twitter / X</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Discord</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Instagram</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">YouTube</a></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
            <div>© 2024 JGames Inc. All rights reserved.</div>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Cookie Settings</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <Card className="bg-card/40 border-white/5 hover:border-primary/50 hover:bg-card/60 transition-all duration-300 group h-full">
      <CardContent className="p-8 flex flex-col h-full">
        <div className="mb-6 p-4 bg-white/5 rounded-xl w-fit group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300 border border-white/5 group-hover:border-primary/30">
          {icon}
        </div>
        <h3 className="text-xl font-bold mb-3 font-display text-white group-hover:text-primary transition-colors">{title}</h3>
        <p className="text-muted-foreground leading-relaxed flex-grow">
          {description}
        </p>
      </CardContent>
    </Card>
  );
}

function GameCard({ game, index }: { game: any, index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
    >
      <Card className="overflow-hidden border-0 bg-transparent group cursor-pointer h-full relative rounded-xl">
        <div className="relative aspect-[3/4] rounded-xl overflow-hidden mb-4 shadow-lg shadow-black/50">
          <img 
            src={game.image} 
            alt={game.title} 
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />
          
          <div className="absolute inset-0 flex flex-col justify-end p-5 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
            <div className="mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
               <Button className="w-full bg-primary hover:bg-primary/90 font-bold shadow-lg shadow-primary/20 border-0">
                 <Play className="w-4 h-4 mr-2 fill-current" /> Play Now
               </Button>
            </div>
          </div>
          
          <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md px-2 py-1 rounded-md flex items-center gap-1 text-xs font-bold border border-white/10 shadow-lg">
            <Star className="w-3 h-3 text-yellow-400 fill-current" />
            <span className="text-white">{game.rating}</span>
          </div>
        </div>
        
        <div className="px-1">
          <h3 className="font-bold font-display text-lg text-white group-hover:text-primary transition-colors truncate">{game.title}</h3>
          <div className="flex items-center justify-between text-sm text-muted-foreground mt-2">
            <span className="text-gray-400">{game.genre}</span>
            <div className="flex gap-2">
              {game.tags.slice(0, 1).map((tag: string) => (
                <span key={tag} className="text-[10px] uppercase tracking-wider bg-white/5 px-2 py-1 rounded border border-white/5 text-gray-400">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
