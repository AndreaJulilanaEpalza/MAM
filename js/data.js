/* ==========================================================================
   MultiMAM — GTA IV / VI Mock Dataset, Test Profiles & Localization
   ========================================================================== */

window.MAM_DATA = {
  testUsers: [
    {
      role: 'master',
      label: 'Master Profile',
      login: '437309',
      password: 'Master@2026',
      accountType: 'Master',
      platform: 'MT5',
      name: 'Mam Master Test',
      terminalTitle: 'MAM MASTER TERMINAL MT5',
      avatar: 'assets/gta-master-avatar.jpg',
      balance: 297263.46,
      credit: 0,
      equity: 297257.48,
      margin: 5.45,
      freeMargin: 297252.03,
      pnl: -5.98,
      leverage: 1000,
      currency: 'USD',
      clientGroup: 'demo\\demoILC- 5R',
      totalUsers: 3,
      allocationType: 'Cash Equity',
      totalBalance: 297263.46,
      missions: [
        { title: 'Recon: Copy Status', sub: '3 linked sub accounts', status: 'COMPLETE', pct: 100, reward: 'REWARD $350' },
        { title: 'Escort: Open Orders', sub: '7 positions monitored', status: 'IN PROGRESS', pct: 74, reward: 'REWARD $600' },
        { title: 'Heist: Equity Target', sub: '297,257.48 equity secured', status: 'IN PROGRESS', pct: 86, reward: 'REWARD $1,100' }
      ]
    },
    {
      role: 'sub',
      label: 'Sub Account Profile',
      login: '437310',
      password: 'Sub@2026',
      accountType: 'Sub Account',
      platform: 'MT5',
      name: 'SubMAM-1',
      terminalTitle: 'SUB ACCOUNT TERMINAL MT5',
      avatar: 'assets/gta-sub-avatar.jpg',
      balance: 99485.75,
      credit: 0,
      equity: 99484.20,
      margin: 25.55,
      freeMargin: 99458.65,
      pnl: -1.55,
      leverage: 100,
      currency: 'USD',
      clientGroup: 'demo\\demoILC- 5R',
      allocationType: 'Cash Equity',
      missions: [
        { title: 'Recon: Copy Status', sub: 'Linked to master 437309', status: 'COMPLETE', pct: 100, reward: 'REWARD $350' },
        { title: 'Escort: Open Orders', sub: '7 positions monitored', status: 'IN PROGRESS', pct: 67, reward: 'REWARD $600' },
        { title: 'Heist: Equity Target', sub: '99,484.20 equity secured', status: 'IN PROGRESS', pct: 64, reward: 'REWARD $1,100' }
      ]
    }
  ],

  masterOrders: [
    {
      login: '437309',
      ticket: '33588567',
      openTime: '2025.03.19 22:16:21',
      type: 'Buy',
      volume: 0.01,
      symbol: 'EURUSD',
      openPrice: 1.08996,
      sl: 0,
      tp: 0,
      price: 1.08913,
      commission: 0,
      swap: 0,
      profit: -0.83
    },
    {
      login: '437309',
      ticket: '33588568',
      openTime: '2025.03.19 22:16:24',
      type: 'Sell',
      volume: 0.01,
      symbol: 'EURUSD',
      openPrice: 1.08989,
      sl: 0,
      tp: 0,
      price: 1.08915,
      commission: 0,
      swap: 0,
      profit: 0.74
    },
    {
      login: '437309',
      ticket: '33588569',
      openTime: '2025.03.19 22:16:27',
      type: 'Buy',
      volume: 0.01,
      symbol: 'EURUSD',
      openPrice: 1.08984,
      sl: 0,
      tp: 0,
      price: 1.08913,
      commission: 0,
      swap: 0,
      profit: -0.71
    },
    {
      login: '437309',
      ticket: '33588570',
      openTime: '2025.03.19 22:16:28',
      type: 'Buy',
      volume: 0.01,
      symbol: 'EURUSD',
      openPrice: 1.08985,
      sl: 0,
      tp: 0,
      price: 1.08913,
      commission: 0,
      swap: 0,
      profit: -0.72
    },
    {
      login: '437309',
      ticket: '33588571',
      openTime: '2025.03.19 22:16:29',
      type: 'Buy',
      volume: 0.01,
      symbol: 'EURUSD',
      openPrice: 1.08981,
      sl: 0,
      tp: 0,
      price: 1.08913,
      commission: 0,
      swap: 0,
      profit: -0.68
    },
    {
      login: '437309',
      ticket: '33588572',
      openTime: '2025.03.19 22:16:32',
      type: 'Buy',
      volume: 0.01,
      symbol: 'EURUSD',
      openPrice: 1.08974,
      sl: 0,
      tp: 0,
      price: 1.08913,
      commission: 0,
      swap: 0,
      profit: -0.61
    },
    {
      login: '437309',
      ticket: '33588573',
      openTime: '2025.03.19 22:16:34',
      type: 'Buy',
      volume: 0.01,
      symbol: 'EURUSD',
      openPrice: 1.08975,
      sl: 0,
      tp: 0,
      price: 1.08913,
      commission: 0,
      swap: 0,
      profit: -0.62
    }
  ],

  subAccounts: [
    {
      login: '437310',
      name: 'SubMAM-1',
      balance: 99485.75,
      credit: 0,
      equity: 99484.20,
      pnl: -1.55,
      agent: 0,
      leverage: 100,
      margin: 25.55,
      freeMargin: 99458.65,
      password: 'Sub@2026',
      currency: 'USD',
      clientGroup: 'demo\\demoILC- 5R',
      allocationType: 'Cash Equity'
    },
    {
      login: '437311',
      name: 'SubMAM-2',
      balance: 99386.27,
      credit: 0,
      equity: 99384.71,
      pnl: -1.56,
      agent: 0,
      leverage: 100,
      margin: 25.48,
      freeMargin: 99359.23,
      password: 'Sub@2026',
      currency: 'USD',
      clientGroup: 'demo\\demoILC- 5R',
      allocationType: 'Cash Equity'
    },
    {
      login: '437312',
      name: 'SubMAM-3',
      balance: 98391.44,
      credit: 0,
      equity: 98389.89,
      pnl: -1.55,
      agent: 0,
      leverage: 100,
      margin: 25.27,
      freeMargin: 98364.62,
      password: 'Sub@2026',
      currency: 'USD',
      clientGroup: 'demo\\demoILC- 5R',
      allocationType: 'Cash Equity'
    }
  ],

  // All sub-account orders across 437310, 437311, 437312 linked to masterOrders
  getSubOrdersByTicket: function (ticketId) {
    const masterOrder = this.masterOrders.find((o) => o.ticket === ticketId);
    if (!masterOrder) return [];
    const perAccountProfit = (p, idx) => {
      if (p > 0) return Number((p / 3).toFixed(2));
      const base = Number((p / 3).toFixed(2));
      return idx === 2 ? Number((base + 0.01).toFixed(2)) : base;
    };
    return this.subAccounts.map((acc, idx) => ({
      login: acc.login,
      ticket: masterOrder.ticket,
      linkedTicket: masterOrder.ticket,
      openTime: masterOrder.openTime,
      type: masterOrder.type,
      volume: 0.0033,
      symbol: masterOrder.symbol,
      openPrice: masterOrder.openPrice,
      sl: masterOrder.sl,
      tp: masterOrder.tp,
      price: masterOrder.type === 'Sell' ? 1.08917 : 1.08889,
      commission: 0,
      swap: 0,
      profit: perAccountProfit(masterOrder.profit, idx)
    }));
  },

  getSubOrdersByAccount: function (accountLogin) {
    const factor = accountLogin === '437310' ? 1 : accountLogin === '437311' ? 0.98 : 0.94;
    return this.masterOrders.map((o) => {
      const rawProfit =
        o.ticket === '33588568'
          ? accountLogin === '437310'
            ? 0.33
            : 0.31
          : Number(((o.profit * 0.43) * factor).toFixed(2));
      return {
        login: accountLogin,
        ticket: o.ticket,
        linkedTicket: o.ticket,
        openTime: o.openTime,
        type: o.type,
        volume: 0.0033,
        symbol: o.symbol,
        openPrice: o.openPrice,
        sl: o.sl,
        tp: o.tp,
        price: o.type === 'Sell' ? (accountLogin === '437310' ? 1.0889 : 1.08895) : 1.08894,
        commission: 0,
        swap: 0,
        profit: rawProfit
      };
    });
  },

  i18n: {
    English: {
      mamViewer: 'MAM VIEWER',
      enterCreds: 'Enter your Metatrader credentials',
      login: 'Login',
      password: 'Password',
      accountType: 'Account Type',
      selectAccountType: 'Select an account type',
      platform: 'Platform',
      selectPlatform: 'Select a platform',
      loginBtn: 'Login',
      operations: 'Operations',
      masterInfo: "Master's Information",
      accountInfo: "Account's Information",
      subAccounts: 'Sub Accounts',
      signOut: 'Sign Out',
      mastersOrders: "Master's Orders",
      subOrders: "Sub Account's Orders",
      allocationDetails: 'Allocation Details',
      searchPlaceholder: 'Search...',
      noRecords: 'There are no records to display',
      exportBtn: 'Export',
      subTickets: 'Sub Tickets',
      rowsPerPage: 'Rows per Page'
    },
    Español: {
      mamViewer: 'VISOR MAM',
      enterCreds: 'Ingresa tus credenciales de Metatrader',
      login: 'Usuario / Login',
      password: 'Contraseña',
      accountType: 'Tipo de Cuenta',
      selectAccountType: 'Selecciona tipo de cuenta',
      platform: 'Plataforma',
      selectPlatform: 'Selecciona una plataforma',
      loginBtn: 'Iniciar Sesión',
      operations: 'Operaciones',
      masterInfo: 'Información Master',
      accountInfo: 'Información de Cuenta',
      subAccounts: 'Sub Cuentas',
      signOut: 'Cerrar Sesión',
      mastersOrders: 'Órdenes Master',
      subOrders: 'Órdenes Sub Cuenta',
      allocationDetails: 'Detalles de Asignación',
      searchPlaceholder: 'Buscar...',
      noRecords: 'No hay registros para mostrar',
      exportBtn: 'Exportar',
      subTickets: 'Sub Tickets',
      rowsPerPage: 'Filas por página'
    }
  },

  overviewSummary:
    'MAM Viewer provides transparency and oversight of trading activity across multiple accounts, without the need to execute trades directly from the platform itself.',

  homepageInfo: {
    heroSlides: [
      {
        line1: 'Enter your',
        line2: 'Metatrader',
        line3: 'credentials',
        desc: 'MultiMAM Viewer unifies Master and Sub-Account monitoring into one high-clarity portal—giving managers and investors instant visibility into live tickets, equity, and proportional Cash Equity allocations.'
      },
      {
        line1: 'Real-Time',
        line2: 'Multi-Account',
        line3: 'transparency',
        desc: 'Inspect every Master execution alongside its linked Sub-Account micro-lots (down to 0.0033), margin usage, and floating P&L—without risking accidental trade execution.'
      },
      {
        line1: 'Built for',
        line2: 'Money Managers',
        line3: '& investors',
        desc: 'Switch seamlessly between Master Terminal (#437309) and Sub Account (#437310) views, export structured account reports, and track verified badges & rankings.'
      }
    ],
    howItWorksSteps: [
      {
        step: '01',
        title: 'Master Executes on MT4 / MT5',
        desc: 'The Money Manager trades normally on their Master Metatrader terminal. MultiMAM listens in real time with zero manual intervention required.'
      },
      {
        step: '02',
        title: 'Proportional Cash Equity Allocation',
        desc: 'Each Master order is automatically mirrored across connected Sub Accounts (e.g. SubMAM-1, SubMAM-2, SubMAM-3) in exact proportion to each investor’s Cash Equity.'
      },
      {
        step: '03',
        title: 'Unified Read-Only Oversight',
        desc: 'Managers monitor all linked Sub Tickets in one dashboard while Sub-Account holders verify their own open trades, margin, and P&L transparently.'
      }
    ],
    features: [
      {
        tag: 'TRANSPARENCY',
        title: 'Linked Sub-Ticket Drilldown',
        desc: 'Click any Master ticket or Sub Account row to immediately trace linked child orders, exact lot splits, open prices, and live profit.'
      },
      {
        tag: 'ALLOCATION',
        title: 'Cash Equity Precision',
        desc: 'Automated proportional sizing ensures fair participation across small and large investor balances without manual lot calculation.'
      },
      {
        tag: 'DUAL PROFILES',
        title: 'Master & Sub Account Modes',
        desc: 'Dedicated terminal views tailored for Money Managers overseeing all accounts and individual investors auditing their own portfolio.'
      },
      {
        tag: 'SECURITY',
        title: 'Zero-Execution Read-Only Portal',
        desc: 'Because trades are never placed directly inside MultiMAM Viewer, oversight stays fast, audit-safe, and free of accidental order clicks.'
      },
      {
        tag: 'REPORTING',
        title: 'Live Search & CSV Export',
        desc: 'Filter orders by ticket, symbol, or account login in milliseconds and export clean Sub-Account telemetry directly to CSV.'
      },
      {
        tag: 'GAMIFICATION',
        title: 'Verified Badges & Leaderboards',
        desc: 'Track risk-adjusted milestones, seasonal challenges, and public manager rankings inside the integrated Profile Dossier.'
      }
    ]
  },

  gtaHub: {
    badgeLevels: ['Bronze', 'Silver', 'Gold', 'Platinum', 'Legendary'],
    badges: [
      {
        id: 'top-money-manager',
        icon: 'trophy',
        level: 'Legendary',
        stars: 5,
        title: 'Top Money Manager',
        desc: 'Top-performing Money Managers verified on real AUM returns.',
        metric: 'Rank #1 • +18.4% ROI',
        unlocked: true
      },
      {
        id: 'top-signal-provider',
        icon: 'star',
        level: 'Platinum',
        stars: 5,
        title: 'Top Signal Provider',
        desc: 'Top-performing Signal Providers in Communitraders.',
        metric: '94.2% Signal Sync',
        unlocked: true
      },
      {
        id: 'best-risk-manager',
        icon: 'medal',
        level: 'Legendary',
        stars: 5,
        title: 'Best Risk Manager',
        desc: 'Best Profit-to-Drawdown Ratio without excessive risk.',
        metric: '4.8x Profit/DD Ratio',
        unlocked: true
      },
      {
        id: 'tp-hunter',
        icon: 'trophy',
        level: 'Gold',
        stars: 4,
        title: 'TP Hunter',
        desc: '100 Take Profits achieved across verified live cycles.',
        metric: '104 / 100 TPs Hit',
        unlocked: true
      },
      {
        id: 'capital-king',
        icon: 'trophy',
        level: 'Platinum',
        stars: 5,
        title: 'Capital King',
        desc: 'Largest capital under management (AUM).',
        metric: '$297,263 AUM',
        unlocked: true
      },
      {
        id: 'crowd-favorite',
        icon: 'star',
        level: 'Gold',
        stars: 4,
        title: 'Crowd Favorite',
        desc: 'Most followed strategy across investor portfolios.',
        metric: '312 Followers',
        unlocked: true
      },
      {
        id: 'consistency-master',
        icon: 'medal',
        level: 'Platinum',
        stars: 4,
        title: 'Consistency Master',
        desc: 'Consistent monthly performance across market regimes.',
        metric: '11/12 Green Months',
        unlocked: true
      },
      {
        id: 'rising-star',
        icon: 'star',
        level: 'Silver',
        stars: 3,
        title: 'Rising Star',
        desc: 'Best emerging Money Manager or Signal Provider.',
        metric: '+42% Investor Growth',
        unlocked: true
      },
      {
        id: 'drawdown-defender',
        icon: 'medal',
        level: 'Gold',
        stars: 5,
        title: 'Drawdown Defender',
        desc: 'Maintaining controlled drawdown over time (< 5% max DD).',
        metric: '2.1% Max Drawdown',
        unlocked: true
      },
      {
        id: 'veteran-manager',
        icon: 'trophy',
        level: 'Bronze',
        stars: 3,
        title: 'Veteran Manager',
        desc: 'Long-term verified trading history on Tradeview MT4/MT5.',
        metric: '18 Months Verified',
        unlocked: false
      }
    ],

    leaderboardTabs: [
      { id: 'top-mm', label: 'Top Money Managers' },
      { id: 'top-sp', label: 'Top Signal Providers' },
      { id: 'best-risk', label: 'Best Risk Managers' },
      { id: 'capital', label: 'Capital Leaders' },
      { id: 'followed', label: 'Most Followed Strategies' },
      { id: 'fastest', label: 'Fastest-Growing Strategies' },
      { id: 'consistent', label: 'Most Consistent Managers' },
      { id: 'rising', label: 'Rising Stars' }
    ],

    timeframes: ['Weekly', 'Monthly', 'Quarterly', 'Annual', 'All-Time'],

    leaderboardRows: [
      {
        rank: 1,
        medal: 'gold',
        name: 'Mam Master Test',
        strategy: 'Liberty FX Cash Equity',
        login: '437309',
        stars: 5,
        roi: { Weekly: '+3.2%', Monthly: '+18.4%', Quarterly: '+41.6%', Annual: '+96.2%', 'All-Time': '+184.5%' },
        aum: '$297,263',
        maxDD: '2.1%',
        followers: 312,
        growth: '+28%',
        consistency: '94%',
        badgeTier: 'Legendary',
        topBadges: ['Top Money Manager', 'Best Risk Manager', 'Capital King'],
        categoryFocus: ['top-mm', 'best-risk', 'capital', 'consistent']
      },
      {
        rank: 2,
        medal: 'silver',
        name: 'Algonquin Capital',
        strategy: 'Communitraders Prime Alpha',
        login: '438104',
        stars: 5,
        roi: { Weekly: '+2.9%', Monthly: '+15.9%', Quarterly: '+37.4%', Annual: '+82.1%', 'All-Time': '+148.0%' },
        aum: '$248,900',
        maxDD: '2.8%',
        followers: 428,
        growth: '+36%',
        consistency: '91%',
        badgeTier: 'Platinum',
        topBadges: ['Top Signal Provider', 'Crowd Favorite', 'TP Hunter'],
        categoryFocus: ['top-sp', 'followed', 'fastest']
      },
      {
        rank: 3,
        medal: 'bronze',
        name: 'Broker Desk Prime',
        strategy: 'Zero-Spike Liquidity Desk',
        login: '436912',
        stars: 4,
        roi: { Weekly: '+2.4%', Monthly: '+12.7%', Quarterly: '+29.8%', Annual: '+68.4%', 'All-Time': '+121.3%' },
        aum: '$194,500',
        maxDD: '1.9%',
        followers: 265,
        growth: '+22%',
        consistency: '96%',
        badgeTier: 'Platinum',
        topBadges: ['Drawdown Defender', 'Consistency Master', 'Veteran Manager'],
        categoryFocus: ['best-risk', 'consistent', 'capital']
      },
      {
        rank: 4,
        medal: 'none',
        name: 'Vance Quant Desk',
        strategy: 'Vice Momentum Intraday',
        login: '439220',
        stars: 4,
        roi: { Weekly: '+4.1%', Monthly: '+14.8%', Quarterly: '+33.5%', Annual: '+71.0%', 'All-Time': '+92.6%' },
        aum: '$142,800',
        maxDD: '3.4%',
        followers: 389,
        growth: '+54%',
        consistency: '87%',
        badgeTier: 'Gold',
        topBadges: ['Rising Star', 'TP Hunter', 'Crowd Favorite'],
        categoryFocus: ['rising', 'fastest', 'followed', 'top-sp']
      },
      {
        rank: 5,
        medal: 'none',
        name: 'SubMAM-1 (Verified)',
        strategy: 'Cash Equity Mirrored',
        login: '437310',
        stars: 4,
        roi: { Weekly: '+1.8%', Monthly: '+11.2%', Quarterly: '+24.1%', Annual: '+58.0%', 'All-Time': '+84.2%' },
        aum: '$99,485',
        maxDD: '2.0%',
        followers: 118,
        growth: '+19%',
        consistency: '92%',
        badgeTier: 'Gold',
        topBadges: ['Drawdown Defender', 'Rising Star'],
        categoryFocus: ['top-mm', 'rising']
      }
    ],

    challenges: [
      {
        id: '30-day',
        title: '30-Day Challenge',
        category: 'CONSISTENCY',
        eligibility: 'Verified Master or Sub Account • Min. 10 closed trades',
        dates: 'Nov 01, 2026 – Nov 30, 2026',
        objectives: 'Achieve positive weekly net returns for 4 consecutive weeks with < 5% max drawdown.',
        progress: 88,
        milestoneLabel: '26 / 30 Days Qualified',
        reward: 'Consistency Master (Gold) + Featured Strategy Spot',
        rankingStatus: 'Rank #3 • Active Qualification'
      },
      {
        id: 'demo-to-live',
        title: 'Demo to Live Challenge',
        category: 'DEMO COMPETITION',
        eligibility: 'Open to new & demo traders • Tradeview MT4/MT5 Demo',
        dates: 'Nov 10, 2026 – Dec 20, 2026',
        objectives: 'Demonstrate edge (+8% target, <= 4% DD, 15+ trading days). Live account & Signal Provider status subject to qualification & approval.',
        progress: 72,
        milestoneLabel: '11 / 15 Active Days Logged',
        reward: 'Eligible for Live Account Sponsorship & Signal Provider Onboarding*',
        rankingStatus: 'Rank #7 / 412 Entrants • In Review Track'
      },
      {
        id: 'risk-master',
        title: 'Risk Master Challenge',
        category: 'RISK CONTROL',
        eligibility: 'Active MultiMAM Managers • Real equity verification',
        dates: 'Nov 01, 2026 – Dec 15, 2026',
        objectives: 'Highest Profit-to-Drawdown ratio while strictly staying below 3.0% intraday drawdown.',
        progress: 94,
        milestoneLabel: '4.8x Ratio • 2.1% Current Max DD',
        reward: 'Best Risk Manager (Legendary) + Risk Master Emblem',
        rankingStatus: 'Rank #1 • Leader'
      },
      {
        id: 'build-fund',
        title: 'Build Your Fund',
        category: 'AUM GROWTH',
        eligibility: 'Verified Money Managers • Min. $50,000 starting AUM',
        dates: 'Oct 01, 2026 – Dec 31, 2026',
        objectives: 'Grow capital under management sustainably (+25% net AUM inflow & retention >= 90%).',
        progress: 81,
        milestoneLabel: '$297,263 / $350,000 Target AUM',
        reward: 'Capital King (Platinum) + Institutional Spotlight',
        rankingStatus: 'Rank #2 • On Track'
      },
      {
        id: 'strategy-builder',
        title: 'Strategy Builder',
        category: 'VERIFICATION',
        eligibility: 'MT5 Managers & Communitraders Signal Providers',
        dates: 'Ongoing Season IV',
        objectives: 'Publish verified strategy telemetry, risk disclosure, and Cash Equity allocation rules.',
        progress: 100,
        milestoneLabel: '3 / 3 Verification Gates Passed',
        reward: 'Verified Strategist Badge + Public Profile Unlock',
        rankingStatus: 'Completed • Verified'
      },
      {
        id: 'manager-month',
        title: 'Manager of the Month',
        category: 'PRESTIGE',
        eligibility: 'Top 20 Global Leaderboard Managers',
        dates: 'Nov 01, 2026 – Nov 30, 2026',
        objectives: 'Top composite score across ROI, Drawdown Defense, and Client Retention.',
        progress: 92,
        milestoneLabel: '94.6 / 100 Composite Score',
        reward: 'Manager of the Month Trophy + Homepage Feature',
        rankingStatus: 'Rank #1 Contender'
      },
      {
        id: 'manager-league',
        title: 'Manager League (Q4)',
        category: 'COMPETITION',
        eligibility: 'All Qualified Master Profiles • Monthly/Quarterly/Annual tiers',
        dates: 'Oct 01, 2026 – Dec 31, 2026',
        objectives: 'Climb from Bronze Division to Legendary Division via verified risk-adjusted points.',
        progress: 85,
        milestoneLabel: '2,480 / 2,900 League Points (Platinum Div.)',
        reward: 'Legendary League Cup + Communitraders Priority',
        rankingStatus: 'Rank #2 • Platinum Division'
      }
    ],

    retentionStats: [
      { label: 'Active Sub Accounts', value: '3 / 3', delta: '100% Online' },
      { label: 'Client Retention Rate', value: '96.4%', delta: '+4.2% MoM' },
      { label: 'Referral Conversion', value: '38.5%', delta: '14 New Signups' },
      { label: 'Audit Transparency', value: 'Read-Only', delta: 'Zero Execution Risk' }
    ],

    referral: {
      link: 'https://multimam.tradeview.com/join?ref=MAM437309',
      strategyLink: 'https://www.tradeviewforex.com/open-account?strategy=437309',
      demoCompLink: 'https://www.tradeviewforex.com/demo-competition?season=4'
    },

    managerTim: {
      avatar: 'assets/tim-robot.jpg',
      name: 'TIM-BOT',
      role: 'AI Trading & Gamification Copilot',
      greeting:
        'Hey Chief! I am TIM-BOT, your MultiMAM AI copilot. Ask me about live Risk/Margin health, Season IV challenges, Badges, or click an action below!',
      notifications: [
        {
          type: 'BADGE UNLOCKED',
          text: 'Congratulations! You have unlocked the Risk Master badge (4.8x Profit-to-Drawdown Ratio).'
        },
        {
          type: 'RANKING ALERT',
          text: 'You are now among the Top 10 Money Managers this month — currently #1 in Best Risk Managers!'
        },
        {
          type: 'NEW SEASON',
          text: 'A new season is starting! Check out the 30-Day Challenge and Demo to Live Challenge.'
        },
        {
          type: 'RISK INSIGHT',
          text: 'Oversight Insight: Margin utilization is 0.002% on Master #437309 with 3/3 Sub Accounts cleanly synced.'
        }
      ],
      prompts: [
        {
          id: 'overview',
          label: 'How does MAM Viewer work?',
          reply:
            'MAM Viewer provides transparency and oversight of trading activity across multiple accounts, without the need to execute trades directly from the platform itself.'
        },
        {
          id: 'badge',
          label: 'Check Badges & Progress',
          reply:
            'You have unlocked 9 of 10 badges (including Top Money Manager Legendary & Risk Master) and sit at 94% in the Risk Master Challenge!'
        },
        {
          id: 'rankings',
          label: 'My Global Ranking',
          reply:
            'You are currently #1 in Top Money Managers and Best Risk Managers this month (+18.4% ROI, 2.1% Max DD). Share your ranking card to attract investors!'
        },
        {
          id: 'growth',
          label: 'Client Referral Link',
          reply:
            'Your personalized referral link (MAM437309) has a 38.5% conversion rate and 96.4% client retention. Share badges or invite demo competitors directly from the Acquisition tab.'
        }
      ]
    }
  }
};
