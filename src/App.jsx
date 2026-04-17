/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Deployment Trigger: Nexus Arcade Live Update
import { useState, useMemo, useEffect } from "react";
console.log("Nexus Arcade Initializing...");
import { motion, AnimatePresence } from "motion/react";
import { 
  Search, 
  Gamepad2, 
  Trophy, 
  Flame, 
  Clock, 
  X, 
  Maximize2, 
  ExternalLink,
  ChevronRight,
  LayoutGrid,
  Zap
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Badge } from "../components/ui/badge";
import { Card, CardContent } from "../components/ui/card";
import { ScrollArea } from "../components/ui/scroll-area";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "../components/ui/dialog";
import gamesData from "./games.json";

export default function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedGame, setSelectedGame] = useState(null);
  const [isGameLoading, setIsGameLoading] = useState(true);

  const categories = ["All", ...new Set(gamesData.map(g => g.category))];

  const filteredGames = useMemo(() => {
    return gamesData.filter(game => {
      const matchesSearch = game.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          game.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesCategory = selectedCategory === "All" || game.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  const featuredGame = gamesData[0];

  return (
    <div className="min-h-screen flex flex-col bg-bg text-text">
      {/* Header */}
      <header className="sticky top-0 z-40 w-full bg-bg/80 backdrop-blur-md border-b border-white/5">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between gap-8">
          <div className="flex items-center gap-3 group cursor-pointer" onClick={() => {
            setSelectedCategory("All");
            setSearchQuery("");
          }}>
            <div className="w-8 h-8 bg-pink rounded-lg shadow-lg shadow-pink/20" />
            <h1 className="text-xl font-extrabold tracking-tighter">
              ARCADE<span className="text-pink">FLOW</span>
            </h1>
          </div>

          <div className="flex-1 max-w-md relative hidden md:block">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted w-4 h-4" />
            <input 
              type="text"
              placeholder="Search for games (Slope, Run 3...)"
              className="w-full pill-search pl-12"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="flex items-center gap-6">
            <div className="hidden lg:block text-sm font-bold text-pink">
              6,248 Online Players
            </div>
            <div className="w-10 h-10 rounded-full bg-sidebar-bg flex items-center justify-center border border-white/10 hover:bg-violet transition-colors cursor-pointer">
              <Zap className="w-5 h-5" />
            </div>
          </div>
        </div>
      </header>

      <div className="flex-1 flex flex-col md:flex-row">
        {/* Sidebar */}
        <aside className="w-full md:w-64 bg-sidebar-bg border-r border-white/5 p-8 flex flex-col gap-8">
          <nav>
            <p className="text-[11px] uppercase tracking-widest text-text-muted font-bold mb-4">Menu</p>
            <ul className="space-y-2">
              {["Home", "Trending", "Most Played", "New Releases"].map(item => (
                <li 
                  key={item}
                  className={`px-4 py-3 rounded-xl cursor-pointer font-semibold text-sm transition-all ${
                    item === "Home" && selectedCategory === "All" ? "bg-violet text-white" : "text-text-muted hover:bg-white/5"
                  }`}
                  onClick={() => item === "Home" && setSelectedCategory("All")}
                >
                  {item}
                </li>
              ))}
            </ul>
          </nav>

          <nav>
            <p className="text-[11px] uppercase tracking-widest text-text-muted font-bold mb-4">Categories</p>
            <ul className="space-y-2">
              {categories.map(cat => (
                <li
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-3 rounded-xl cursor-pointer font-semibold text-sm transition-all ${
                    selectedCategory === cat 
                      ? "bg-violet text-white" 
                      : "text-text-muted hover:bg-white/5"
                  }`}
                >
                  {cat}
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8 md:p-12 overflow-y-auto">
          <div className="max-w-6xl mx-auto space-y-12">
            {/* Hero Section */}
            {selectedCategory === "All" && !searchQuery && (
              <section 
                className="hero theme-gradient rounded-[32px] p-10 md:p-16 relative overflow-hidden group cursor-pointer"
                onClick={() => setSelectedGame(featuredGame)}
              >
                <div className="relative z-10 max-w-lg space-y-6">
                  <Badge className="bg-amber text-white border-none rounded-md px-3 py-1 text-[10px] font-black uppercase">
                    Trending Now
                  </Badge>
                  <h2 className="text-4xl md:text-6xl font-black tracking-tighter leading-none uppercase">
                    {featuredGame.title}
                  </h2>
                  <p className="text-white/80 text-lg leading-relaxed">
                    {featuredGame.description}
                  </p>
                  <Button className="theme-btn">
                    PLAY NOW
                  </Button>
                </div>
                <div className="absolute right-0 top-0 bottom-0 w-1/2 hidden lg:block">
                  <img 
                    src={featuredGame.thumbnail} 
                    alt="" 
                    className="w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-violet via-transparent to-transparent" />
                </div>
              </section>
            )}

            <section className="space-y-8">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold">
                  {selectedCategory === "All" ? "Featured Unblocked Games" : `${selectedCategory} Games`}
                </h3>
                <span className="text-cyan text-sm font-bold cursor-pointer hover:underline">View All &rarr;</span>
              </div>

              {filteredGames.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {filteredGames.map((game, index) => (
                    <motion.div
                      key={game.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <Card 
                        className="theme-card group cursor-pointer h-full flex flex-col"
                        onClick={() => setSelectedGame(game)}
                      >
                        <div className="relative aspect-[16/10] overflow-hidden">
                          <img 
                            src={game.thumbnail} 
                            alt={game.title} 
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                            <div className="bg-white text-black px-6 py-2 rounded-full font-bold text-sm">
                              PLAY
                            </div>
                          </div>
                          <Badge className={`absolute top-3 left-3 theme-badge border-none ${
                            index % 3 === 0 ? 'bg-emerald' : index % 3 === 1 ? 'bg-amber' : 'bg-cyan'
                          }`}>
                            {index % 3 === 0 ? 'New' : index % 3 === 1 ? 'Hot' : 'Top'}
                          </Badge>
                        </div>
                        <CardContent className="p-5 space-y-1">
                          <h4 className="font-bold text-[15px] group-hover:text-pink transition-colors">
                            {game.title}
                          </h4>
                          <p className="text-xs text-text-muted font-medium">
                            {game.category} &bull; 4.8★
                          </p>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="py-20 text-center bg-sidebar-bg rounded-[20px] border border-dashed border-white/10">
                  <p className="text-text-muted font-bold uppercase tracking-widest">No games found</p>
                </div>
              )}
            </section>
          </div>
        </main>
      </div>

      {/* Game Modal */}
      <Dialog open={!!selectedGame} onOpenChange={(open) => {
        if (!open) {
          setSelectedGame(null);
          setIsGameLoading(true);
        }
      }}>
        <DialogContent className="max-w-[95vw] w-full h-[90vh] p-0 bg-bg border-none rounded-[24px] overflow-hidden flex flex-col">
          <DialogHeader className="p-6 bg-sidebar-bg border-b border-white/5 flex flex-row items-center justify-between space-y-0 shrink-0">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-pink rounded-xl flex items-center justify-center">
                <Gamepad2 className="text-white w-6 h-6" />
              </div>
              <div>
                <DialogTitle className="text-xl font-bold">
                  {selectedGame?.title}
                </DialogTitle>
                <p className="text-xs text-text-muted font-medium">
                  {selectedGame?.category} &bull; Full Immersion Mode
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button 
                variant="ghost" 
                className="rounded-full w-10 h-10 p-0 text-text-muted hover:text-white hover:bg-white/5"
                onClick={() => window.open(selectedGame?.iframeUrl, '_blank')}
              >
                <ExternalLink className="w-5 h-5" />
              </Button>
              <Button 
                variant="ghost" 
                className="rounded-full w-10 h-10 p-0 bg-pink/10 text-pink hover:bg-pink hover:text-white"
                onClick={() => setSelectedGame(null)}
              >
                <X className="w-5 h-5" />
              </Button>
            </div>
          </DialogHeader>
          
          <div className="flex-1 bg-black relative">
            {isGameLoading && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-bg z-10">
                <div className="w-12 h-12 border-4 border-pink/20 border-t-pink rounded-full animate-spin" />
                <p className="text-sm font-bold text-text-muted animate-pulse uppercase tracking-widest">
                  Initializing Game Engine...
                </p>
              </div>
            )}
            {selectedGame && (
              <iframe
                src={selectedGame.iframeUrl}
                className="w-full h-full border-none"
                title={selectedGame.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                onLoad={() => setIsGameLoading(false)}
              />
            )}
          </div>

          <div className="p-4 bg-sidebar-bg border-t border-white/5 flex items-center justify-between shrink-0 px-8">
            <div className="flex gap-6 items-center">
              <div className="flex items-center gap-2 text-xs font-medium text-text-muted">
                <Clock className="w-3.5 h-3.5" /> Session: 00:00:00
              </div>
              <div className="flex items-center gap-2 text-xs font-medium text-text-muted">
                <Trophy className="w-3.5 h-3.5" /> Best: 12,450
              </div>
            </div>
            <div className="flex gap-3">
              <Badge variant="outline" className="border-white/10 text-text-muted rounded-md font-bold text-[10px]">
                FPS: 60
              </Badge>
              <Badge variant="outline" className="border-white/10 text-text-muted rounded-md font-bold text-[10px]">
                PING: 12MS
              </Badge>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
