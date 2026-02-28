export const mockNews = [
  {
    id: "1",
    title: "Grande Conférence de la Jeunesse 2026",
    summary: "Rejoignez-nous pour trois jours de louange, enseignement et communion fraternelle.",
    date: "2026-03-15",
    image: "",
  },
  {
    id: "2",
    title: "Campagne d'évangélisation nationale",
    summary: "Notre prochaine campagne débutera le mois prochain dans 12 villes.",
    date: "2026-03-01",
  },
  {
    id: "3",
    title: "Formation des leaders locaux",
    summary: "Un programme intensif de 6 semaines pour former la prochaine génération de leaders.",
    date: "2026-02-20",
  },
];

export const mockFinances = {
  totalCollected: 2_450_000,
  totalSpent: 1_870_000,
  balance: 580_000,
  currency: "Ar",
  recentTransactions: [
    { label: "Dîme mensuelle", amount: 350_000, type: "income" as const },
    { label: "Location salle conférence", amount: -120_000, type: "expense" as const },
    { label: "Don spécial", amount: 500_000, type: "income" as const },
    { label: "Matériel sonorisation", amount: -250_000, type: "expense" as const },
  ],
};

export const mockEntities = [
  { id: "1", name: "Entité Douala", city: "Douala", contact: "+237 6XX XXX XXX", members: 45, leader: "Frère Jean" },
  { id: "2", name: "Entité Yaoundé", city: "Yaoundé", contact: "+237 6XX XXX XXX", members: 62, leader: "Sœur Marie" },
  { id: "3", name: "Entité Bafoussam", city: "Bafoussam", contact: "+237 6XX XXX XXX", members: 30, leader: "Frère Paul" },
  { id: "4", name: "Entité Kribi", city: "Kribi", contact: "+237 6XX XXX XXX", members: 18, leader: "Sœur Ruth" },
  { id: "5", name: "Entité Garoua", city: "Garoua", contact: "+237 6XX XXX XXX", members: 25, leader: "Frère David" },
];

export const mockPosts = [
  {
    id: "1",
    author: { name: "Jean Kamga", avatar: "", entity: "Douala" },
    content: "Quelle belle journée de louange aujourd'hui ! Le Seigneur est bon 🙏",
    likes: 24,
    comments: 5,
    createdAt: "2026-02-28T10:30:00",
  },
  {
    id: "2",
    author: { name: "Marie Nguemo", avatar: "", entity: "Yaoundé" },
    content: "Prière de groupe ce samedi à 15h. Tous les jeunes sont invités ! 🔥",
    likes: 38,
    comments: 12,
    createdAt: "2026-02-27T14:00:00",
  },
  {
    id: "3",
    author: { name: "Paul Tchoupo", avatar: "", entity: "Bafoussam" },
    content: "« Car je connais les projets que j'ai formés sur vous, dit l'Éternel, projets de paix et non de malheur. » — Jérémie 29:11",
    likes: 56,
    comments: 8,
    createdAt: "2026-02-26T09:15:00",
  },
];

export const mockChatMessages = [
  { id: "1", author: "Jean", message: "Shalom à tous ! 🙏", time: "10:30" },
  { id: "2", author: "Marie", message: "Shalom ! Qui vient à la réunion de samedi ?", time: "10:32" },
  { id: "3", author: "Paul", message: "Moi je serai là !", time: "10:35" },
  { id: "4", author: "Ruth", message: "Pareil, avec 3 nouveaux membres 😊", time: "10:38" },
];
