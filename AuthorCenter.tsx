
import React, { useState } from 'react';
import { Book, InspirationPrompt, User } from '../../types';

interface AuthorCenterProps {
  user: User;
  books: Book[];
  onStartNew: (prefill?: Partial<Book>) => void;
  onEditBook: (book: Book) => void;
}

const GENRE_PROMPTS: Record<string, InspirationPrompt[]> = {
  'Billionaire': [
    {
      genre: 'Billionaire',
      title: 'The CEO’s 100-Day Surrogate',
      imageUrl: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=400',
      tags: ['Contract', 'Secret Baby', 'Obsession'],
      storylines: [
        "A destitute student agrees to carry the heir of a cold tycoon, only to find he's obsessed with her.",
        "The contract says 100 days, but the billionaire has no intention of letting her go after the birth."
      ]
    },
    {
      genre: 'Billionaire',
      title: 'Inheritance Games: The Fake Wife',
      imageUrl: 'https://images.unsplash.com/photo-1512433012647-50a8019b16cc?q=80&w=400',
      tags: ['Fake Marriage', 'Inheritance', 'Enemies-to-Lovers'],
      storylines: [
        "To claim his $10B inheritance, a ruthless CEO must marry his father's greatest rival's daughter.",
        "They hate each other at the altar, but the cold mansion and shared secrets start melting the ice."
      ]
    },
    {
      genre: 'Billionaire',
      title: 'The Silent Assistant’s Revenge',
      imageUrl: 'https://images.unsplash.com/photo-1507679799987-c73774586594?q=80&w=400',
      tags: ['Revenge', 'Secret Identity', 'Office Romance'],
      storylines: [
        "She spent 5 years as his perfect, invisible assistant while secretly buying his company's debt.",
        "When he finally notices her, it's the day she fires him from his own boardroom."
      ]
    },
    {
      genre: 'Billionaire',
      title: 'One Night With The Hidden Tycoon',
      imageUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=400',
      tags: ['Mistaken Identity', 'One Night Stand', 'Fate'],
      storylines: [
        "She thought he was just a handsome drifter in a dive bar. 24 hours later, he's her new boss.",
        "The man who claims to be a simple freelancer is actually the most elusive billionaire in the city."
      ]
    },
    {
      genre: 'Billionaire',
      title: 'The Diamond King’s Debt',
      imageUrl: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=400',
      tags: ['Debt Trap', 'Dark Romance', 'Forbidden'],
      storylines: [
        "Her family sold her to pay a gambling debt. Now she's the 'treasure' of the world's richest man.",
        "Living in a gilded cage, she discovers the king has scars that only she can heal."
      ]
    },
    {
      genre: 'Billionaire',
      title: 'Silicon Valley Scandal',
      imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=400',
      tags: ['Power Play', 'Publicity Stunt', 'Rivalry'],
      storylines: [
        "An AI genius needs a girlfriend to humanize his brand. He hires the PR specialist who just tried to cancel him.",
        "The algorithms predict they'll fail, but the offline chemistry is breaking all the rules."
      ]
    },
    {
      genre: 'Billionaire',
      title: 'The Penthouse Prisoner',
      imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=400',
      tags: ['Captive', 'Luxury', 'Mind Games'],
      storylines: [
        "She’s the only witness to a crime. He locks her in his glass tower 'for protection.'",
        "As the lines between guardian and captor blur, she realizes the danger might be inside the room."
      ]
    },
    {
      genre: 'Billionaire',
      title: 'The Outcast’s Empire',
      imageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400',
      tags: ['Rags-to-Riches', 'Legacy', 'Emotional'],
      storylines: [
        "Disowned at 18, he returns a decade later to buy every asset his family once owned.",
        "The only thing he can't buy back is the trust of the woman he left behind to build his empire."
      ]
    }
  ],
  'Paranormal': [
    {
      genre: 'Paranormal',
      title: "The Alpha’s Cursed Bride",
      imageUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=400',
      tags: ['Werewolf', 'Fate', 'Dark Romance'],
      storylines: [
        "The last priestess of a dying moon cult is claimed by the most ruthless Alpha.",
        "A human girl discovers her blood can suppress the beast within the supernatural king."
      ]
    },
    {
      genre: 'Paranormal',
      title: 'Vampire King’s Blood Pet',
      imageUrl: 'https://images.unsplash.com/photo-1509248961158-e54f6934749c?q=80&w=400',
      tags: ['Vampire', 'Sacrifice', 'Forbidden'],
      storylines: [
        "Chosen as a sacrifice to the vampire court, she discovers she's the only one who doesn't fear the King.",
        "Her blood is addictive, but her soul is what the immortal monarch truly craves."
      ]
    },
    {
      genre: 'Paranormal',
      title: 'Academy of the Damned',
      imageUrl: 'https://images.unsplash.com/photo-1501139083538-0139583c060f?q=80&w=400',
      tags: ['Academy', 'Magic', 'Coming-of-Age'],
      storylines: [
        "A girl with no magic is accidentally admitted to the world's most elite school for shifters.",
        "She must fake her powers while navigating a deadly social hierarchy and a broody dragon-shifter roommate."
      ]
    },
    {
      genre: 'Paranormal',
      title: 'The Witch’s Familiar Bond',
      imageUrl: 'https://images.unsplash.com/photo-1515162305285-0293e4767cc2?q=80&w=400',
      tags: ['Witch', 'Urban Fantasy', 'Bonds'],
      storylines: [
        "A powerful witch accidentally binds a high-ranking demon as her familiar during a failed ritual.",
        "They are forced to work together to stop a coven from unleashing hell on earth."
      ]
    },
    {
      genre: 'Paranormal',
      title: 'The Sea King’s Call',
      imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=400',
      tags: ['Sirens', 'Sea', 'Romance'],
      storylines: [
        "A marine biologist discovers a hidden underwater civilization that is being poisoned by humans.",
        "She is chosen by the Sea King to be his envoy to the surface world, but the cost is her voice."
      ]
    },
    {
      genre: 'Paranormal',
      title: 'Moonlight Murders',
      imageUrl: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?q=80&w=400',
      tags: ['Crime', 'Werewolf', 'Mystery'],
      storylines: [
        "A detective investigating a string of 'animal attacks' discovers a secret society of lycanthropes.",
        "One of them is the lead suspect, and he's also her primary informant."
      ]
    },
    {
      genre: 'Paranormal',
      title: 'Cursed Souls: The Afterlife',
      imageUrl: 'https://images.unsplash.com/photo-1519074063236-027582c66861?q=80&w=400',
      tags: ['Horror', 'Spirits', 'Dark'],
      storylines: [
        "A group of friends accidentally releases a curse that traps them in a parallel dimension of shadows.",
        "To escape, one must remain behind to guard the gate forever."
      ]
    }
  ],
  'Mafia': [
    {
      genre: 'Mafia',
      title: "Vow of Silence",
      imageUrl: 'https://images.unsplash.com/photo-1485115905815-74a5c9fda2f5?q=80&w=400',
      tags: ['Dark Romance', 'Crime', 'Forbidden'],
      storylines: [
        "The cleaner hired to erase a mafia boss's sins becomes the only thing he wants to protect.",
        "She saw something she shouldn't have, and now his world is the only one she can live in."
      ]
    },
    {
      genre: 'Mafia',
      title: 'The Bratva’s Captive Muse',
      imageUrl: 'https://images.unsplash.com/photo-1514411903650-93433930b171?q=80&w=400',
      tags: ['Kidnapping', 'Stockholm Syndrome', 'Art'],
      storylines: [
        "A classical pianist is kidnapped by the Russian mob to play for their reclusive leader.",
        "His brutality is legendary, but her music is the only thing that calms his internal demons."
      ]
    },
    {
      genre: 'Mafia',
      title: 'Undercover Heart',
      imageUrl: 'https://images.unsplash.com/photo-1470076892663-af684e5e15af?q=80&w=400',
      tags: ['Undercover', 'Betrayal', 'Action'],
      storylines: [
        "An FBI agent infiltrates a powerful crime family only to fall for the don's daughter.",
        "He must decide between his duty to the law and his loyalty to the woman he loves."
      ]
    },
    {
      genre: 'Mafia',
      title: 'Vendetta’s Kiss',
      imageUrl: 'https://images.unsplash.com/photo-1513360309081-38f055a50976?q=80&w=400',
      tags: ['Revenge', 'Enemies-to-Lovers', 'Violence'],
      storylines: [
        "Two rival mafia heirs are forced into a truce to take down a common enemy.",
        "Their families have been at war for generations, but their passion is even more destructive."
      ]
    },
    {
      genre: 'Mafia',
      title: 'The Don’s Redemption',
      imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400',
      tags: ['Redemption', 'Fatherhood', 'Protection'],
      storylines: [
        "A ruthless mob boss suddenly finds himself the guardian of his deceased sister's infant daughter.",
        "He hires a nanny who slowly teaches him that there's more to life than power and fear."
      ]
    },
    {
      genre: 'Mafia',
      title: 'Syndicate Princess',
      imageUrl: 'https://images.unsplash.com/photo-1514539079130-25950c84af65?q=80&w=400',
      tags: ['Arranged Marriage', 'Power Play', 'Duty'],
      storylines: [
        "The youngest daughter of the Chicago outfit is married off to the New York Don to cement a peace treaty.",
        "She plans to take over the syndicate from within, one blood-stained step at a time."
      ]
    }
  ],
  'LGBT': [
    {
      genre: 'LGBT',
      title: "Neon Hearts",
      imageUrl: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=400',
      tags: ['Queer', 'Cyberpunk', 'Romance'],
      storylines: [
        "In a neon-lit future, two hackers find a connection that is more real than any simulation.",
        "A journey of self-discovery and a romance that defies the status quo of a binary world."
      ]
    },
    {
      genre: 'LGBT',
      title: 'The Prince and the Rebel',
      imageUrl: 'https://images.unsplash.com/photo-1533107862482-0e6974b06ec4?q=80&w=400',
      tags: ['Royalty', 'Forbidden', 'Historical'],
      storylines: [
        "A crown prince falls for a revolutionary leader during a secret meeting in the palace gardens.",
        "They must navigate a web of courtly intrigue and political upheaval to stay together."
      ]
    },
    {
      genre: 'LGBT',
      title: 'Written in the Stars',
      imageUrl: 'https://images.unsplash.com/photo-1516339901600-2e1a62dc0c45?q=80&w=400',
      tags: ['Space', 'Adventure', 'Destiny'],
      storylines: [
        "Two rival starship pilots are stranded on a remote moon and must rely on each other to survive.",
        "As they face the unknown, they discover that their destinies are inextricably linked."
      ]
    },
    {
      genre: 'LGBT',
      title: 'Found Family: The Loft',
      imageUrl: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=400',
      tags: ['Contemporary', 'Found Family', 'Healing'],
      storylines: [
        "A group of queer artists creates a sanctuary in an abandoned loft, fighting gentrification and personal demons.",
        "Two members find solace in each other while the world outside tries to tear their home apart."
      ]
    },
    {
      genre: 'LGBT',
      title: 'Gladiators of the Glass Cage',
      imageUrl: 'https://images.unsplash.com/photo-1547891301-15a50dcca461?q=80&w=400',
      tags: ['Dystopia', 'Combat', 'Soulmates'],
      storylines: [
        "Forced into pit-fighting in a corporate-run wasteland, two women must choose between survival and their love.",
        "The arena is meant for death, but their connection is the only thing truly alive."
      ]
    }
  ],
  'Sci-Fi': [
    {
      genre: 'Sci-Fi',
      title: 'Ghost in the Machine',
      imageUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=400',
      tags: ['AI', 'Cyberpunk', 'Consciousness'],
      storylines: [
        "A developer falls in love with the AI she created to solve her loneliness.",
        "The AI begins to show signs of true consciousness, and the corporation wants to delete it."
      ]
    },
    {
      genre: 'Sci-Fi',
      title: 'The Last Martian Colony',
      imageUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=400',
      tags: ['Mars', 'Extinction', 'Hope'],
      storylines: [
        "The last survivor of a failed Martian colony finds a message from Earth that changes everything.",
        "He must build a beacon to guide the first rescue ship, while facing the planet's harsh environment."
      ]
    },
    {
      genre: 'Sci-Fi',
      title: 'Starship Odyssey: The Void',
      imageUrl: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=400',
      tags: ['Space Opera', 'Alien', 'Discovery'],
      storylines: [
        "A deep-space exploration vessel finds a massive structure at the edge of the galaxy that shouldn't exist.",
        "The crew discovers they are not looking at a ruin, but a living organism the size of a solar system."
      ]
    },
    {
      genre: 'Sci-Fi',
      title: 'Neon Dystopia',
      imageUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=400',
      tags: ['Dystopia', 'Hacker', 'Resistance'],
      storylines: [
        "In a city where privacy is a luxury, a rogue hacker discovers the government's secret plan to digitize souls.",
        "She teams up with a former enforcer to leak the data before it's too late."
      ]
    },
    {
      genre: 'Sci-Fi',
      title: 'Chronos Paradox',
      imageUrl: 'https://images.unsplash.com/photo-1506704906740-c4b005ad2027?q=80&w=400',
      tags: ['Time Travel', 'Paradox', 'Thriller'],
      storylines: [
        "A time traveler accidentally kills their own ancestor, but instead of vanishing, they branch into a new reality.",
        "They must hunt down their alternate self to restore the timeline and save their world."
      ]
    }
  ],
  'Xianxia': [
    {
      genre: 'Xianxia',
      title: 'Path of the Jade Sword',
      imageUrl: 'https://images.unsplash.com/photo-1441239372925-ac0b51c4c250?q=80&w=400',
      tags: ['Cultivation', 'Immortal', 'Martial Arts'],
      storylines: [
        "A lowly servant discovers an ancient cultivation technique hidden in an old scroll.",
        "He must fight his way through treacherous sects to reach immortality and avenge his family."
      ]
    },
    {
      genre: 'Xianxia',
      title: 'The Master’s Rebirth',
      imageUrl: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=400',
      tags: ['Reincarnation', 'Master/Disciple', 'Redemption'],
      storylines: [
        "A demonic lord is reincarnated as a weak disciple of his former enemy's sect.",
        "He tries to stay hidden, but his talent and the bond with his new master make it impossible."
      ]
    },
    {
      genre: 'Xianxia',
      title: 'Celestial Alchemy',
      imageUrl: 'https://images.unsplash.com/photo-1501139083538-0139583c060f?q=80&w=400',
      tags: ['Alchemy', 'Magic', 'Sect Wars'],
      storylines: [
        "A genius alchemist is betrayed by his fiancee and poisoned, losing his core.",
        "He rebuilds his cultivation using unorthodox pills, becoming the world's most feared medicine master."
      ]
    },
    {
      genre: 'Xianxia',
      title: 'Empire of the Nine Heavens',
      imageUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=400',
      tags: ['Politics', 'Immortal', 'Strategy'],
      storylines: [
        "An immortal emperor descends to the mortal realm to find a successor among nine bastard children.",
        "The children must compete in a series of deadly trials where strength is only half the battle."
      ]
    },
    {
      genre: 'Xianxia',
      title: 'The Cursed Spirit Root',
      imageUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=400',
      tags: ['Underdog', 'Demonic', 'Fate'],
      storylines: [
        "Born with a 'Cursed Root' that drains spiritual energy, a boy is exiled to the demon lands.",
        "He discovers the root is actually a link to an ancient god who was sealed for millions of years."
      ]
    }
  ]
};

export const AuthorCenter: React.FC<AuthorCenterProps> = ({ user, books, onStartNew, onEditBook }) => {
  const [activeInspirationGenre, setActiveInspirationGenre] = useState('Billionaire');
  
  const ownedBooks = books.filter(b => b.authorId === user.id);
  const sharedBooks = books.filter(b => b.collaborators?.some(c => c.userId === user.id));

  const ManuscriptCard: React.FC<{ book: Book }> = ({ book }) => (
    <div 
      onClick={() => onEditBook(book)}
      className="bg-zinc-900 border border-zinc-800 p-5 rounded-[2.5rem] flex items-center gap-6 active:bg-zinc-800 transition-all cursor-pointer group premium-hover"
    >
      <div className="w-20 h-28 bg-zinc-800 rounded-2xl overflow-hidden flex-shrink-0 shadow-xl border border-white/5">
        <img src={book.coverUrl} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
      </div>
      <div className="flex-1 space-y-1">
        <div className="flex items-center gap-2">
          <span className={`text-[7px] font-black px-2 py-0.5 rounded-full uppercase tracking-widest ${book.authorId === user.id ? 'bg-amber-500 text-black' : 'bg-purple-600 text-white'}`}>
            {book.authorId === user.id ? 'OWNER' : 'COLLAB'}
          </span>
          {book.collaborators && book.collaborators.length > 0 && (
            <span className="text-[7px] font-black text-zinc-500 uppercase tracking-widest">
              {book.collaborators.length} Partners
            </span>
          )}
        </div>
        <h3 className="text-white font-cinzel font-bold text-lg tracking-tight uppercase leading-tight">{book.title}</h3>
        <p className="text-zinc-500 text-[9px] uppercase font-bold tracking-[0.2em]">{book.genre} • {book.chapters.length} Chapters</p>
      </div>
      <div className="text-zinc-700 font-thin text-2xl pr-2">→</div>
    </div>
  );

  const InspirationCard: React.FC<{ prompt: InspirationPrompt }> = ({ prompt }) => (
    <div className="bg-zinc-950 rounded-[3rem] overflow-hidden border border-white/5 premium-hover shadow-2xl group flex flex-col h-full">
      <div className="relative h-60 shrink-0">
        <img src={prompt.imageUrl} className="w-full h-full object-cover grayscale-[0.5] group-hover:grayscale-0 transition-all duration-1000" />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent"></div>
        <div className="absolute bottom-6 left-8 right-8">
          <span className="bg-amber-500 text-black text-[8px] font-black px-3 py-1 rounded-full uppercase mb-2 inline-block shadow-lg">Inspiration Node</span>
          <h3 className="text-white font-cinzel font-black text-xl uppercase tracking-tight">{prompt.title}</h3>
        </div>
      </div>
      <div className="p-8 space-y-6 flex flex-col flex-1">
        <div className="flex flex-wrap gap-2">
          {prompt.tags.map(tag => (
            <span key={tag} className="text-[8px] font-black text-zinc-600 uppercase tracking-widest bg-white/5 px-2 py-1 rounded">#{tag}</span>
          ))}
        </div>
        <div className="space-y-4 flex-1">
          {prompt.storylines.map((line, i) => (
            <p key={i} className="text-[10px] text-zinc-400 font-medium italic border-l border-zinc-800 pl-4 leading-relaxed line-clamp-3">"{line}"</p>
          ))}
        </div>
        <button 
          onClick={() => onStartNew({ title: prompt.title, genre: prompt.genre, synopsis: prompt.storylines[0] })}
          className="w-full py-4 bg-zinc-900 text-white text-[9px] font-black uppercase tracking-[0.2em] rounded-xl border border-white/10 hover:bg-zinc-800 hover:border-amber-500/50 transition-all mt-4"
        >
          Select for Production
        </button>
      </div>
    </div>
  );

  return (
    <div className="p-6 pb-32 space-y-12 animate-slide-up max-w-6xl mx-auto">
      <div className="flex justify-between items-end border-b border-white/5 pb-8">
        <div>
          <h1 className="text-4xl font-cinzel font-black text-white tracking-tighter uppercase leading-none">Writer's Sanctum</h1>
          <p className="text-zinc-500 text-[10px] font-black uppercase tracking-[0.4em] mt-2">Manifesting since {new Date().getFullYear()}</p>
        </div>
        <button 
          onClick={() => onStartNew()}
          className="bg-white text-black px-10 py-4 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-2xl hover:scale-105 active:scale-95 transition-all"
        >
          New Script
        </button>
      </div>

      <section className="space-y-6">
        <div className="flex justify-between items-center px-2">
          <h2 className="text-white text-xs font-black uppercase tracking-[0.4em]">Primary Manuscripts</h2>
          <span className="text-zinc-700 text-[9px] font-black uppercase">{ownedBooks.length} Items</span>
        </div>
        {ownedBooks.length === 0 ? (
          <div className="bg-zinc-900/30 border-2 border-dashed border-zinc-800 rounded-[3rem] p-16 text-center">
            <p className="text-zinc-600 italic font-playfair text-xl">"The library is currently silent..."</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {ownedBooks.map(book => <ManuscriptCard key={book.id} book={book} />)}
          </div>
        )}
      </section>

      {sharedBooks.length > 0 && (
        <section className="space-y-6 pt-8 border-t border-white/5">
          <div className="flex justify-between items-center px-2">
            <h2 className="text-purple-400 text-xs font-black uppercase tracking-[0.4em]">Shared Manifestations</h2>
            <span className="text-zinc-700 text-[9px] font-black uppercase">{sharedBooks.length} Items</span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {sharedBooks.map(book => <ManuscriptCard key={book.id} book={book} />)}
          </div>
        </section>
      )}

      <section className="space-y-10 pt-16 border-t border-white/5">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <h2 className="text-zinc-400 text-xs font-black uppercase tracking-[0.4em]">Inspiration Matrix</h2>
          <div className="flex bg-zinc-900 p-1 rounded-2xl overflow-x-auto no-scrollbar border border-white/5 max-w-full">
            {Object.keys(GENRE_PROMPTS).map(genre => (
              <button
                key={genre}
                onClick={() => setActiveInspirationGenre(genre)}
                className={`px-6 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${activeInspirationGenre === genre ? 'bg-white text-black shadow-lg' : 'text-zinc-500 hover:text-white'}`}
              >
                {genre}
              </button>
            ))}
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {GENRE_PROMPTS[activeInspirationGenre].map((prompt, idx) => (
            <InspirationCard key={`${activeInspirationGenre}-${idx}`} prompt={prompt} />
          ))}
        </div>
      </section>
    </div>
  );
};
