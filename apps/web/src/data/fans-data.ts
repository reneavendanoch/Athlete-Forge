export const MOCK_ATHLETES = [
    { name: "Neymar Jr", handle: "@neymarjr", avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200", hasStory: true },
    { name: "LeBron James", handle: "@kingjames", avatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?q=80&w=200", hasStory: true },
    { name: "Serena W.", handle: "@serenawilliams", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200", hasStory: true },
    { name: "Lionel Messi", handle: "@leomessi", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200", hasStory: false },
    { name: "Kylian Mbappé", handle: "@k.mbappe", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200", hasStory: true },
    { name: "Lewis Hamilton", handle: "@lewishamilton", avatar: "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?q=80&w=200", hasStory: true },
    { name: "Alex Morgan", handle: "@alexmorgan13", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200", hasStory: true },
    { name: "Stephen Curry", handle: "@stephencurry30", avatar: "https://images.unsplash.com/photo-1504257432389-52343af06ae3?q=80&w=200", hasStory: true },
    { name: "Simone Biles", handle: "@simonebiles", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200", hasStory: false },
    { name: "Tom Brady", handle: "@tombrady", avatar: "https://images.unsplash.com/photo-1500917293891-ef795e70e1f6?q=80&w=200", hasStory: true },
    { name: "Cristiano Ronaldo", handle: "@cristiano", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200", hasStory: true },
    { name: "Naomi Osaka", handle: "@naomiosaka", avatar: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?q=80&w=200", hasStory: true },
    { name: "Patrick Mahomes", handle: "@patrickmahomes", avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200", hasStory: false },
    { name: "Giannis Antetokounmpo", handle: "@giannis_an34", avatar: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?q=80&w=200", hasStory: true },
    { name: "Megan Rapinoe", handle: "@mrapinoe", avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200", hasStory: true },
    { name: "Kevin Durant", handle: "@easymoneysniper", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200", hasStory: false },
    { name: "Shohei Ohtani", handle: "@shoheiohtani", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200", hasStory: true },
    { name: "Coco Gauff", handle: "@cocogauff", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200", hasStory: true },
    { name: "Max Verstappen", handle: "@maxverstappen1", avatar: "https://images.unsplash.com/photo-1500917293891-ef795e70e1f6?q=80&w=200", hasStory: true },
    { name: "Chloe Kim", handle: "@chloekim", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200", hasStory: false },
    { name: "Novak Djokovic", handle: "@djokernole", avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200", hasStory: true }
];

export const MOCK_POSTS = [
    {
        id: "1",
        user: { name: "Tyreek Hill", handle: "@cheetah", avatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?q=80&w=200" },
        content: "Just touched down in Miami. Big week ahead. 🐬🌴 #PhinsUp #Speed",
        media: { type: "image", url: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=2000" },
        stats: { likes: "45.2K", comments: "1.2K", shares: "5.4K" },
        time: "2h ago",
        badge: "Viral"
    },
    {
        id: "2",
        user: { name: "Nike Football", handle: "@nikefootball", avatar: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=200", isBrand: true },
        content: "Precision meets power. Introducing the new Phantom GX. ⚡️",
        media: { type: "video", url: "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=2000" },
        stats: { likes: "128K", comments: "3.4K", shares: "12K" },
        time: "Sponsored"
    },
    {
        id: "3",
        user: { name: "Lamine Yamal", handle: "@lamine", avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200" },
        content: "Training camp vibes. ⚽️ working on the weak foot today.",
        media: { type: "image", url: "https://images.unsplash.com/photo-1579952363873-27f3bde9be2b?q=80&w=2000" },
        stats: { likes: "892K", comments: "12K", shares: "45K" },
        time: "5h ago",
        badge: "Trending"
    },
    {
        id: "4",
        user: { name: "Jude Bellingham", handle: "@judebellingham", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200" },
        content: "Hala Madrid! 🏳️ What a night at the Bernabéu.",
        media: { type: "image", url: "https://images.unsplash.com/photo-1504454138366-487bf2417b72?q=80&w=2000" },
        stats: { likes: "1.5M", comments: "22K", shares: "105K" },
        time: "8h ago"
    },
    {
        id: "5",
        user: { name: "Red Bull", handle: "@redbull", avatar: "https://images.unsplash.com/photo-1552053831-71594a27632d?q=80&w=200", isBrand: true },
        content: "Max is unstoppable. 🏎️💨 Another pole position.",
        media: { type: "video", url: "https://images.unsplash.com/photo-1535132015013-1b91334c919d?q=80&w=2000" },
        stats: { likes: "340K", comments: "5K", shares: "18K" },
        time: "Sponsored"
    },
    {
        id: "6",
        user: { name: "LeBron James", handle: "@kingjames", avatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?q=80&w=200" },
        content: "Year 22 loading... 👑⏳ The work never stops. #StriveForGreatness",
        media: { type: "image", url: "https://images.unsplash.com/photo-1519766304800-c9519d009cf9?q=80&w=2000" },
        stats: { likes: "2.1M", comments: "35K", shares: "90K" },
        time: "10h ago",
        badge: "Hype"
    },
    {
        id: "7",
        user: { name: "Serena W.", handle: "@serenawilliams", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200" },
        content: "Investment mode 💼✨ Empowering the next generation.",
        media: { type: "image", url: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2000" },
        stats: { likes: "560K", comments: "8K", shares: "15K" },
        time: "12h ago"
    },
    {
        id: "8",
        user: { name: "Adidas", handle: "@adidas", avatar: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=200", isBrand: true },
        content: "Impossible is nothing. 🏃‍♀️💨 Introducing the Adizero Pro.",
        media: { type: "video", url: "https://images.unsplash.com/photo-1556906781-9a412961e619?q=80&w=2000" },
        stats: { likes: "89K", comments: "1.5K", shares: "8K" },
        time: "Sponsored"
    },
    {
        id: "9",
        user: { name: "Kylian Mbappé", handle: "@k.mbappe", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200" },
        content: "New chapter. Same ambition. Let's go! 🐢🇫🇷",
        media: { type: "image", url: "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?q=80&w=2000" },
        stats: { likes: "3.2M", comments: "55K", shares: "210K" },
        time: "1d ago",
        badge: "Viral"
    },
    {
        id: "10",
        user: { name: "Lewis Hamilton", handle: "@lewishamilton", avatar: "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?q=80&w=200" },
        content: "Still we rise. 💜 Track walk complete. ready for the weekend.",
        media: { type: "image", url: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=2000" },
        stats: { likes: "720K", comments: "14K", shares: "22K" },
        time: "1d ago"
    }
];
