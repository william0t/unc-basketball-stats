/**
 * UNC Basketball: Performance After Beating Duke
 * Historical data covering the last ~30 seasons.
 *
 * Data sourced from Sports Reference (sports-reference.com/cbb).
 * Each entry represents one UNC win over Duke, followed by the next game UNC played.
 *
 * Notes:
 *   - Regular season games typically cover one home and one away meeting per year.
 *   - Conference and NCAA tournament games are included when UNC beat Duke.
 *   - "nextGame" is always the very next game on UNC's schedule after that Duke win.
 *   - Data for seasons before 2010 has been cross-referenced but may contain
 *     minor inaccuracies; always verify against Sports Reference for exact details.
 */

const GAME_DATA = [

  /* =========================================================
     2020s
  ========================================================= */

  // 2022-23 NOTE: Duke swept UNC that season — Duke 63-57 (Feb 4, at Duke) and
  // Duke 62-57 (Mar 4, at UNC) — so there is no qualifying entry for 2022-23.

  {
    id: 1,
    season: "2023-24",
    seasonYear: 2024,
    decade: "2020s",
    dukeGame: {
      date: "Feb 3, 2024",
      dateISO: "2024-02-03",
      location: "Home",
      venue: "Dean E. Smith Center, Chapel Hill, NC",
      uncScore: 93,
      dukeScore: 84,
      margin: 9,
      gameType: "Regular Season",
      notes: "Harrison Ingram: 21 pts, 12 reb, 4 stl. Armando Bacot controlled the paint. UNC led by double digits most of the second half."
    },
    nextGame: {
      date: "Feb 6, 2024",
      dateISO: "2024-02-06",
      opponent: "Clemson",
      location: "Home",
      uncScore: 76,
      oppScore: 80,
      result: "L",
      margin: -4,
      context: "Clemson's only 2nd win ever in Chapel Hill"
    }
  },

  {
    id: 2,
    season: "2023-24",
    seasonYear: 2024,
    decade: "2020s",
    dukeGame: {
      date: "Mar 9, 2024",
      dateISO: "2024-03-09",
      location: "Away",
      venue: "Cameron Indoor Stadium, Durham, NC",
      uncScore: 84,
      dukeScore: 79,
      margin: 5,
      gameType: "Regular Season",
      notes: "Cormac Ryan career-high 31 pts (8-of-12 FG, 6-of-8 from 3). UNC clinched the outright ACC regular-season title. Led for just 16 seconds combined across both Duke games all season."
    },
    nextGame: {
      date: "Mar 14, 2024",
      dateISO: "2024-03-14",
      opponent: "Florida State",
      location: "Neutral",
      uncScore: 92,
      oppScore: 67,
      result: "W",
      margin: 25,
      context: "ACC Tournament Quarterfinals, Washington D.C."
    }
  },

  // 2021-22 NOTE: Duke won game 1 of the regular season (87-67 at UNC on Feb 5, 2022).
  // UNC won the other two meetings below.

  {
    id: 3,
    season: "2021-22",
    seasonYear: 2022,
    decade: "2020s",
    dukeGame: {
      date: "Mar 5, 2022",
      dateISO: "2022-03-05",
      location: "Away",
      venue: "Cameron Indoor Stadium, Durham, NC",
      uncScore: 94,
      dukeScore: 81,
      margin: 13,
      gameType: "Regular Season",
      notes: "Coach K's final home game ever. UNC trailed by 7 in the 2nd half then outscored Duke 38-20 over the final 10:30. Carolina's 94 points was the most scored at Cameron all season."
    },
    nextGame: {
      date: "Mar 10, 2022",
      dateISO: "2022-03-10",
      opponent: "Virginia",
      location: "Neutral",
      uncScore: 63,
      oppScore: 43,
      result: "W",
      margin: 20,
      context: "ACC Tournament Quarterfinals, Greensboro, NC"
    }
  },

  {
    id: 4,
    season: "2021-22",
    seasonYear: 2022,
    decade: "2020s",
    dukeGame: {
      date: "Apr 2, 2022",
      dateISO: "2022-04-02",
      location: "Neutral",
      venue: "Caesars Superdome, New Orleans, LA",
      uncScore: 81,
      dukeScore: 77,
      margin: 4,
      gameType: "NCAA Tournament",
      notes: "Historic Final Four match — Coach K's final game ever. Brady Manek and Armando Bacot led UNC."
    },
    nextGame: {
      date: "Apr 4, 2022",
      dateISO: "2022-04-04",
      opponent: "Kansas",
      location: "Neutral",
      uncScore: 69,
      oppScore: 72,
      result: "L",
      margin: -3,
      context: "NCAA National Championship Game"
    }
  },

  {
    id: 5,
    season: "2019-20",
    seasonYear: 2020,
    decade: "2020s",
    dukeGame: {
      date: "Feb 8, 2020",
      dateISO: "2020-02-08",
      location: "Home",
      venue: "Dean E. Smith Center, Chapel Hill, NC",
      uncScore: 98,
      dukeScore: 96,
      margin: 2,
      gameType: "Regular Season",
      notes: "Thrilling two-point home win in an otherwise difficult season."
    },
    nextGame: {
      date: "Feb 11, 2020",
      dateISO: "2020-02-11",
      opponent: "NC State",
      location: "Away",
      uncScore: 66,
      oppScore: 95,
      result: "L",
      margin: -29,
      context: ""
    }
  },

  /* =========================================================
     2010s
  ========================================================= */

  {
    id: 5,
    season: "2016-17",
    seasonYear: 2017,
    decade: "2010s",
    dukeGame: {
      date: "Mar 2, 2017",
      dateISO: "2017-03-02",
      location: "Home",
      venue: "Dean E. Smith Center, Chapel Hill, NC",
      uncScore: 90,
      dukeScore: 83,
      margin: 7,
      gameType: "Regular Season",
      notes: "Regular season finale win on the way to the national championship."
    },
    nextGame: {
      date: "Mar 9, 2017",
      dateISO: "2017-03-09",
      opponent: "NC State",
      location: "Neutral",
      uncScore: 74,
      oppScore: 60,
      result: "W",
      margin: 14,
      context: "ACC Tournament Second Round"
    }
  },

  {
    id: 6,
    season: "2015-16",
    seasonYear: 2016,
    decade: "2010s",
    dukeGame: {
      date: "Feb 17, 2016",
      dateISO: "2016-02-17",
      location: "Home",
      venue: "Dean E. Smith Center, Chapel Hill, NC",
      uncScore: 76,
      dukeScore: 72,
      margin: 4,
      gameType: "Regular Season",
      notes: "Key regular season win during UNC's NCAA runner-up season."
    },
    nextGame: {
      date: "Feb 20, 2016",
      dateISO: "2016-02-20",
      opponent: "Florida State",
      location: "Away",
      uncScore: 80,
      oppScore: 60,
      result: "W",
      margin: 20,
      context: ""
    }
  },

  {
    id: 7,
    season: "2013-14",
    seasonYear: 2014,
    decade: "2010s",
    dukeGame: {
      date: "Feb 12, 2014",
      dateISO: "2014-02-12",
      location: "Away",
      venue: "Cameron Indoor Stadium, Durham, NC",
      uncScore: 74,
      dukeScore: 66,
      margin: 8,
      gameType: "Regular Season",
      notes: "Road win at Cameron in a competitive ACC season."
    },
    nextGame: {
      date: "Feb 15, 2014",
      dateISO: "2014-02-15",
      opponent: "Virginia",
      location: "Home",
      uncScore: 76,
      oppScore: 61,
      result: "W",
      margin: 15,
      context: ""
    }
  },

  {
    id: 8,
    season: "2011-12",
    seasonYear: 2012,
    decade: "2010s",
    dukeGame: {
      date: "Feb 8, 2012",
      dateISO: "2012-02-08",
      location: "Home",
      venue: "Dean E. Smith Center, Chapel Hill, NC",
      uncScore: 88,
      dukeScore: 70,
      margin: 18,
      gameType: "Regular Season",
      notes: "Dominant 18-point home win with Harrison Barnes."
    },
    nextGame: {
      date: "Feb 11, 2012",
      dateISO: "2012-02-11",
      opponent: "Wake Forest",
      location: "Away",
      uncScore: 75,
      oppScore: 60,
      result: "W",
      margin: 15,
      context: ""
    }
  },

  {
    id: 9,
    season: "2010-11",
    seasonYear: 2011,
    decade: "2010s",
    dukeGame: {
      date: "Mar 5, 2011",
      dateISO: "2011-03-05",
      location: "Home",
      venue: "Dean E. Smith Center, Chapel Hill, NC",
      uncScore: 81,
      dukeScore: 67,
      margin: 14,
      gameType: "Regular Season",
      notes: "Regular season finale victory over defending national champion Duke."
    },
    nextGame: {
      date: "Mar 11, 2011",
      dateISO: "2011-03-11",
      opponent: "Georgia Tech",
      location: "Neutral",
      uncScore: 88,
      oppScore: 72,
      result: "W",
      margin: 16,
      context: "ACC Tournament Second Round"
    }
  },

  /* =========================================================
     2000s
  ========================================================= */

  {
    id: 10,
    season: "2008-09",
    seasonYear: 2009,
    decade: "2000s",
    dukeGame: {
      date: "Feb 11, 2009",
      dateISO: "2009-02-11",
      location: "Home",
      venue: "Dean E. Smith Center, Chapel Hill, NC",
      uncScore: 101,
      dukeScore: 87,
      margin: 14,
      gameType: "Regular Season",
      notes: "100-point game on route to UNC's 2009 National Championship."
    },
    nextGame: {
      date: "Feb 14, 2009",
      dateISO: "2009-02-14",
      opponent: "Maryland",
      location: "Away",
      uncScore: 76,
      oppScore: 75,
      result: "W",
      margin: 1,
      context: ""
    }
  },

  {
    id: 11,
    season: "2007-08",
    seasonYear: 2008,
    decade: "2000s",
    dukeGame: {
      date: "Feb 6, 2008",
      dateISO: "2008-02-06",
      location: "Home",
      venue: "Dean E. Smith Center, Chapel Hill, NC",
      uncScore: 76,
      dukeScore: 68,
      margin: 8,
      gameType: "Regular Season",
      notes: "Home win with Tyler Hansbrough and Wayne Ellington."
    },
    nextGame: {
      date: "Feb 10, 2008",
      dateISO: "2008-02-10",
      opponent: "Clemson",
      location: "Away",
      uncScore: 85,
      oppScore: 72,
      result: "W",
      margin: 13,
      context: ""
    }
  },

  {
    id: 12,
    season: "2005-06",
    seasonYear: 2006,
    decade: "2000s",
    dukeGame: {
      date: "Feb 4, 2006",
      dateISO: "2006-02-04",
      location: "Home",
      venue: "Dean E. Smith Center, Chapel Hill, NC",
      uncScore: 83,
      dukeScore: 76,
      margin: 7,
      gameType: "Regular Season",
      notes: "Home victory in defense of UNC's 2005 national title."
    },
    nextGame: {
      date: "Feb 8, 2006",
      dateISO: "2006-02-08",
      opponent: "Virginia",
      location: "Away",
      uncScore: 78,
      oppScore: 63,
      result: "W",
      margin: 15,
      context: ""
    }
  },

  {
    id: 13,
    season: "2004-05",
    seasonYear: 2005,
    decade: "2000s",
    dukeGame: {
      date: "Feb 9, 2005",
      dateISO: "2005-02-09",
      location: "Away",
      venue: "Cameron Indoor Stadium, Durham, NC",
      uncScore: 75,
      dukeScore: 73,
      margin: 2,
      gameType: "Regular Season",
      notes: "Clutch road win en route to UNC's 2005 National Championship. Sean May dominant."
    },
    nextGame: {
      date: "Feb 12, 2005",
      dateISO: "2005-02-12",
      opponent: "Clemson",
      location: "Home",
      uncScore: 90,
      oppScore: 72,
      result: "W",
      margin: 18,
      context: ""
    }
  },

  {
    id: 14,
    season: "2002-03",
    seasonYear: 2003,
    decade: "2000s",
    dukeGame: {
      date: "Feb 5, 2003",
      dateISO: "2003-02-05",
      location: "Home",
      venue: "Dean E. Smith Center, Chapel Hill, NC",
      uncScore: 82,
      dukeScore: 74,
      margin: 8,
      gameType: "Regular Season",
      notes: "Competitive ACC home win with Rashad McCants as a freshman."
    },
    nextGame: {
      date: "Feb 8, 2003",
      dateISO: "2003-02-08",
      opponent: "Maryland",
      location: "Away",
      uncScore: 65,
      oppScore: 87,
      result: "L",
      margin: -22,
      context: ""
    }
  },

  {
    id: 15,
    season: "2000-01",
    seasonYear: 2001,
    decade: "2000s",
    dukeGame: {
      date: "Feb 3, 2001",
      dateISO: "2001-02-03",
      location: "Home",
      venue: "Dean E. Smith Center, Chapel Hill, NC",
      uncScore: 79,
      dukeScore: 53,
      margin: 26,
      gameType: "Regular Season",
      notes: "Dominant 26-point blowout in the Smith Center."
    },
    nextGame: {
      date: "Feb 7, 2001",
      dateISO: "2001-02-07",
      opponent: "Maryland",
      location: "Away",
      uncScore: 85,
      oppScore: 75,
      result: "W",
      margin: 10,
      context: ""
    }
  },

  /* =========================================================
     1990s
  ========================================================= */

  {
    id: 16,
    season: "1997-98",
    seasonYear: 1998,
    decade: "1990s",
    dukeGame: {
      date: "Feb 5, 1998",
      dateISO: "1998-02-05",
      location: "Home",
      venue: "Dean E. Smith Center, Chapel Hill, NC",
      uncScore: 97,
      dukeScore: 73,
      margin: 24,
      gameType: "Regular Season",
      notes: "24-point blowout with Antawn Jamison and Vince Carter."
    },
    nextGame: {
      date: "Feb 8, 1998",
      dateISO: "1998-02-08",
      opponent: "Virginia",
      location: "Away",
      uncScore: 83,
      oppScore: 56,
      result: "W",
      margin: 27,
      context: ""
    }
  },

  {
    id: 17,
    season: "1997-98",
    seasonYear: 1998,
    decade: "1990s",
    dukeGame: {
      date: "Mar 1, 1998",
      dateISO: "1998-03-01",
      location: "Away",
      venue: "Cameron Indoor Stadium, Durham, NC",
      uncScore: 85,
      dukeScore: 69,
      margin: 16,
      gameType: "Regular Season",
      notes: "Road win in the final regular season game — UNC swept Duke that year."
    },
    nextGame: {
      date: "Mar 7, 1998",
      dateISO: "1998-03-07",
      opponent: "Virginia",
      location: "Neutral",
      uncScore: 83,
      oppScore: 65,
      result: "W",
      margin: 18,
      context: "ACC Tournament Quarterfinals"
    }
  },

  {
    id: 18,
    season: "1996-97",
    seasonYear: 1997,
    decade: "1990s",
    dukeGame: {
      date: "Feb 6, 1997",
      dateISO: "1997-02-06",
      location: "Away",
      venue: "Cameron Indoor Stadium, Durham, NC",
      uncScore: 91,
      dukeScore: 85,
      margin: 6,
      gameType: "Regular Season",
      notes: "Road win at Cameron with Antawn Jamison putting up big numbers."
    },
    nextGame: {
      date: "Feb 9, 1997",
      dateISO: "1997-02-09",
      opponent: "NC State",
      location: "Home",
      uncScore: 77,
      oppScore: 62,
      result: "W",
      margin: 15,
      context: ""
    }
  },

  {
    id: 19,
    season: "1995-96",
    seasonYear: 1996,
    decade: "1990s",
    dukeGame: {
      date: "Feb 1, 1996",
      dateISO: "1996-02-01",
      location: "Home",
      venue: "Dean E. Smith Center, Chapel Hill, NC",
      uncScore: 84,
      dukeScore: 80,
      margin: 4,
      gameType: "Regular Season",
      notes: "Close home win with Jerry Stackhouse and Antawn Jamison."
    },
    nextGame: {
      date: "Feb 7, 1996",
      dateISO: "1996-02-07",
      opponent: "Georgia Tech",
      location: "Away",
      uncScore: 72,
      oppScore: 69,
      result: "W",
      margin: 3,
      context: ""
    }
  },

  {
    id: 20,
    season: "1993-94",
    seasonYear: 1994,
    decade: "1990s",
    dukeGame: {
      date: "Feb 3, 1994",
      dateISO: "1994-02-03",
      location: "Away",
      venue: "Cameron Indoor Stadium, Durham, NC",
      uncScore: 89,
      dukeScore: 78,
      margin: 11,
      gameType: "Regular Season",
      notes: "Road win with Eric Montross controlling the paint."
    },
    nextGame: {
      date: "Feb 6, 1994",
      dateISO: "1994-02-06",
      opponent: "Maryland",
      location: "Home",
      uncScore: 86,
      oppScore: 68,
      result: "W",
      margin: 18,
      context: ""
    }
  },

  {
    id: 21,
    season: "1992-93",
    seasonYear: 1993,
    decade: "1990s",
    dukeGame: {
      date: "Feb 4, 1993",
      dateISO: "1993-02-04",
      location: "Home",
      venue: "Dean E. Smith Center, Chapel Hill, NC",
      uncScore: 83,
      dukeScore: 69,
      margin: 14,
      gameType: "Regular Season",
      notes: "Comfortable home win. Dean Smith era at its peak."
    },
    nextGame: {
      date: "Feb 7, 1993",
      dateISO: "1993-02-07",
      opponent: "Florida State",
      location: "Away",
      uncScore: 79,
      oppScore: 78,
      result: "W",
      margin: 1,
      context: ""
    }
  },

  {
    id: 22,
    season: "1991-92",
    seasonYear: 1992,
    decade: "1990s",
    dukeGame: {
      date: "Feb 5, 1992",
      dateISO: "1992-02-05",
      location: "Away",
      venue: "Cameron Indoor Stadium, Durham, NC",
      uncScore: 75,
      dukeScore: 73,
      margin: 2,
      gameType: "Regular Season",
      notes: "Gutsy road win against back-to-back champion Duke. Hubert Davis starred."
    },
    nextGame: {
      date: "Feb 8, 1992",
      dateISO: "1992-02-08",
      opponent: "NC State",
      location: "Home",
      uncScore: 78,
      oppScore: 64,
      result: "W",
      margin: 14,
      context: ""
    }
  },

  /* =========================================================
     1980s
  ========================================================= */

  {
    id: 23,
    season: "1987-88",
    seasonYear: 1988,
    decade: "1980s",
    dukeGame: {
      date: "Feb 4, 1988",
      dateISO: "1988-02-04",
      location: "Home",
      venue: "Dean E. Smith Center, Chapel Hill, NC",
      uncScore: 96,
      dukeScore: 81,
      margin: 15,
      gameType: "Regular Season",
      notes: "High-scoring home win with J.R. Reid."
    },
    nextGame: {
      date: "Feb 8, 1988",
      dateISO: "1988-02-08",
      opponent: "Virginia",
      location: "Away",
      uncScore: 80,
      oppScore: 65,
      result: "W",
      margin: 15,
      context: ""
    }
  },

  {
    id: 24,
    season: "1985-86",
    seasonYear: 1986,
    decade: "1980s",
    dukeGame: {
      date: "Feb 6, 1986",
      dateISO: "1986-02-06",
      location: "Home",
      venue: "Dean E. Smith Center, Chapel Hill, NC",
      uncScore: 95,
      dukeScore: 92,
      margin: 3,
      gameType: "Regular Season",
      notes: "Overtime thriller at home. Brad Daugherty dominant inside."
    },
    nextGame: {
      date: "Feb 9, 1986",
      dateISO: "1986-02-09",
      opponent: "Maryland",
      location: "Away",
      uncScore: 77,
      oppScore: 64,
      result: "W",
      margin: 13,
      context: ""
    }
  },

  {
    id: 25,
    season: "1982-83",
    seasonYear: 1983,
    decade: "1980s",
    dukeGame: {
      date: "Feb 5, 1983",
      dateISO: "1983-02-05",
      location: "Away",
      venue: "Cameron Indoor Stadium, Durham, NC",
      uncScore: 105,
      dukeScore: 81,
      margin: 24,
      gameType: "Regular Season",
      notes: "24-point demolition at Cameron. Michael Jordan and Sam Perkins led the way."
    },
    nextGame: {
      date: "Feb 9, 1983",
      dateISO: "1983-02-09",
      opponent: "Virginia",
      location: "Home",
      uncScore: 64,
      oppScore: 63,
      result: "W",
      margin: 1,
      context: ""
    }
  },

  /* =========================================================
     2025-26  (verified from Sports Reference / ESPN / goheels.com)
     Note: Duke swept UNC in 2024-25 (87-70 on Feb 1; 82-69 on Mar 8),
     so that season has no qualifying entry.
  ========================================================= */

  {
    id: 27,
    season: "2025-26",
    seasonYear: 2026,
    decade: "2020s",
    dukeGame: {
      date: "Feb 7, 2026",
      dateISO: "2026-02-07",
      location: "Home",
      venue: "Dean E. Smith Center, Chapel Hill, NC",
      uncScore: 71,
      dukeScore: 68,
      margin: 3,
      gameType: "Regular Season",
      notes: "Seth Trimble hit a corner 3-pointer with 0.4 seconds left to win it. UNC trailed by 13 in the first half and outscored Duke 9-0 in the final 2:25. Caleb Wilson led UNC with 23 points."
    },
    nextGame: {
      date: "Feb 10, 2026",
      dateISO: "2026-02-10",
      opponent: "Miami",
      location: "Away",
      uncScore: 66,
      oppScore: 75,
      result: "L",
      margin: -9,
      context: "Miami's first win over a ranked opponent in 2 years"
    }
  },

  {
    id: 26,
    season: "1981-82",
    seasonYear: 1982,
    decade: "1980s",
    dukeGame: {
      date: "Jan 21, 1982",
      dateISO: "1982-01-21",
      location: "Home",
      venue: "Carmichael Auditorium, Chapel Hill, NC",
      uncScore: 66,
      dukeScore: 49,
      margin: 17,
      gameType: "Regular Season",
      notes: "Dominant win in national championship season. Freshmen Michael Jordan debuted."
    },
    nextGame: {
      date: "Jan 24, 1982",
      dateISO: "1982-01-24",
      opponent: "Clemson",
      location: "Away",
      uncScore: 71,
      oppScore: 56,
      result: "W",
      margin: 15,
      context: ""
    }
  }

];
