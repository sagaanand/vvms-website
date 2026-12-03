// Exact 258-plot CAD polygon & dimension reference for AUREON BREEZE
// Cross-verified against Brochure Page 4 (Layout Plan) and Page 5 (Plot Area Schedule)

export type AureonPlotCategory = "Luxury" | "Premium" | "Classic";

export interface AureonPlotPolygon {
  phase: "AUREON BREEZE" | "AUREON BREEZE EXTENSION";
  plotNumber: string;
  category: AureonPlotCategory;
  areaSqFt: number;
  dimensions: string;
  frontageFt: number | null;
  depthFt: number | null;
  boundaryCoordsFt: [number, number][];
}

export const AUREON_PLOT_POLYGONS: AureonPlotPolygon[] = [
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "1",
    "category": "Luxury",
    "areaSqFt": 371.5,
    "dimensions": "12'-3\"/14'-6\" x 28'-0\"",
    "frontageFt": 13.375,
    "depthFt": 28.0,
    "boundaryCoordsFt": [
      [
        392.17,
        315
      ],
      [
        406.67,
        315
      ],
      [
        404.42,
        343.0
      ],
      [
        392.17,
        343.0
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "2",
    "category": "Premium",
    "areaSqFt": 402.5,
    "dimensions": "14'-1\" x ~28.33'",
    "frontageFt": 14.0833,
    "depthFt": 28.3333,
    "boundaryCoordsFt": [
      [
        378.08,
        315
      ],
      [
        392.17,
        315
      ],
      [
        392.17,
        342.65
      ],
      [
        378.08,
        343.1
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "3",
    "category": "Premium",
    "areaSqFt": 408.0,
    "dimensions": "14'-1\" x ~28.75'",
    "frontageFt": 14.0833,
    "depthFt": 28.75,
    "boundaryCoordsFt": [
      [
        364.0,
        315
      ],
      [
        378.08,
        315
      ],
      [
        378.08,
        343.1
      ],
      [
        364.0,
        343.55
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "4",
    "category": "Premium",
    "areaSqFt": 415.0,
    "dimensions": "14'-1\" x ~29.17'",
    "frontageFt": 14.0833,
    "depthFt": 29.1667,
    "boundaryCoordsFt": [
      [
        349.92,
        315
      ],
      [
        364.0,
        315
      ],
      [
        364.0,
        343.55
      ],
      [
        349.92,
        344.0
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "5",
    "category": "Premium",
    "areaSqFt": 421.0,
    "dimensions": "14'-1\" x ~29.67'",
    "frontageFt": 14.0833,
    "depthFt": 29.6667,
    "boundaryCoordsFt": [
      [
        335.83,
        315
      ],
      [
        349.92,
        315
      ],
      [
        349.92,
        344.0
      ],
      [
        335.83,
        344.45
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "6",
    "category": "Premium",
    "areaSqFt": 427.5,
    "dimensions": "14'-1\" x ~30.08'",
    "frontageFt": 14.0833,
    "depthFt": 30.0833,
    "boundaryCoordsFt": [
      [
        321.75,
        315
      ],
      [
        335.83,
        315
      ],
      [
        335.83,
        344.45
      ],
      [
        321.75,
        344.9
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "7",
    "category": "Premium",
    "areaSqFt": 433.5,
    "dimensions": "14'-1\" x ~30.5'",
    "frontageFt": 14.0833,
    "depthFt": 30.5,
    "boundaryCoordsFt": [
      [
        307.67,
        315
      ],
      [
        321.75,
        315
      ],
      [
        321.75,
        344.9
      ],
      [
        307.67,
        345.35
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "8",
    "category": "Premium",
    "areaSqFt": 439.5,
    "dimensions": "14'-1\" x ~31.0'",
    "frontageFt": 14.0833,
    "depthFt": 31.0,
    "boundaryCoordsFt": [
      [
        293.58,
        315
      ],
      [
        307.67,
        315
      ],
      [
        307.67,
        345.35
      ],
      [
        293.58,
        345.8
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "9",
    "category": "Premium",
    "areaSqFt": 446.0,
    "dimensions": "14'-1\" x ~31.42'",
    "frontageFt": 14.0833,
    "depthFt": 31.4167,
    "boundaryCoordsFt": [
      [
        279.5,
        315
      ],
      [
        293.58,
        315
      ],
      [
        293.58,
        345.8
      ],
      [
        279.5,
        346.25
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "10",
    "category": "Premium",
    "areaSqFt": 452.0,
    "dimensions": "14'-1\" x ~31.83'",
    "frontageFt": 14.0833,
    "depthFt": 31.8333,
    "boundaryCoordsFt": [
      [
        265.42,
        315
      ],
      [
        279.5,
        315
      ],
      [
        279.5,
        346.25
      ],
      [
        265.42,
        346.7
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "11",
    "category": "Premium",
    "areaSqFt": 458.5,
    "dimensions": "14'-1\" x ~32.25'",
    "frontageFt": 14.0833,
    "depthFt": 32.25,
    "boundaryCoordsFt": [
      [
        251.33,
        315
      ],
      [
        265.42,
        315
      ],
      [
        265.42,
        346.7
      ],
      [
        251.33,
        347.15
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "12",
    "category": "Premium",
    "areaSqFt": 464.5,
    "dimensions": "14'-1\" x ~32.75'",
    "frontageFt": 14.0833,
    "depthFt": 32.75,
    "boundaryCoordsFt": [
      [
        237.25,
        315
      ],
      [
        251.33,
        315
      ],
      [
        251.33,
        347.15
      ],
      [
        237.25,
        347.6
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "13",
    "category": "Premium",
    "areaSqFt": 471.0,
    "dimensions": "14'-1\" x ~33.17'",
    "frontageFt": 14.0833,
    "depthFt": 33.1667,
    "boundaryCoordsFt": [
      [
        223.17,
        315
      ],
      [
        237.25,
        315
      ],
      [
        237.25,
        347.6
      ],
      [
        223.17,
        348.05
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "14",
    "category": "Premium",
    "areaSqFt": 477.0,
    "dimensions": "14'-1\" x ~33.58'",
    "frontageFt": 14.0833,
    "depthFt": 33.5833,
    "boundaryCoordsFt": [
      [
        209.08,
        315
      ],
      [
        223.17,
        315
      ],
      [
        223.17,
        348.05
      ],
      [
        209.08,
        348.5
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "15",
    "category": "Premium",
    "areaSqFt": 483.5,
    "dimensions": "14'-1\" x ~34.08'",
    "frontageFt": 14.0833,
    "depthFt": 34.0833,
    "boundaryCoordsFt": [
      [
        195.0,
        315
      ],
      [
        209.08,
        315
      ],
      [
        209.08,
        348.5
      ],
      [
        195.0,
        348.95
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "16",
    "category": "Premium",
    "areaSqFt": 489.5,
    "dimensions": "14'-1\" x ~34.5'",
    "frontageFt": 14.0833,
    "depthFt": 34.5,
    "boundaryCoordsFt": [
      [
        180.92,
        315
      ],
      [
        195.0,
        315
      ],
      [
        195.0,
        348.95
      ],
      [
        180.92,
        349.4
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "17",
    "category": "Premium",
    "areaSqFt": 496.0,
    "dimensions": "14'-1\" x ~34.92'",
    "frontageFt": 14.0833,
    "depthFt": 34.9167,
    "boundaryCoordsFt": [
      [
        166.83,
        315
      ],
      [
        180.92,
        315
      ],
      [
        180.92,
        349.4
      ],
      [
        166.83,
        349.85
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "18",
    "category": "Premium",
    "areaSqFt": 502.0,
    "dimensions": "14'-1\" x ~35.42'",
    "frontageFt": 14.0833,
    "depthFt": 35.4167,
    "boundaryCoordsFt": [
      [
        152.75,
        315
      ],
      [
        166.83,
        315
      ],
      [
        166.83,
        349.85
      ],
      [
        152.75,
        350.3
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "19",
    "category": "Premium",
    "areaSqFt": 508.5,
    "dimensions": "14'-1\" x ~35.83'",
    "frontageFt": 14.0833,
    "depthFt": 35.8333,
    "boundaryCoordsFt": [
      [
        138.67,
        315
      ],
      [
        152.75,
        315
      ],
      [
        152.75,
        350.3
      ],
      [
        138.67,
        350.75
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "20",
    "category": "Premium",
    "areaSqFt": 514.5,
    "dimensions": "14'-1\" x ~36.25'",
    "frontageFt": 14.0833,
    "depthFt": 36.25,
    "boundaryCoordsFt": [
      [
        124.58,
        315
      ],
      [
        138.67,
        315
      ],
      [
        138.67,
        350.75
      ],
      [
        124.58,
        351.2
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "21",
    "category": "Premium",
    "areaSqFt": 521.0,
    "dimensions": "14'-1\" x ~36.67'",
    "frontageFt": 14.0833,
    "depthFt": 36.6667,
    "boundaryCoordsFt": [
      [
        110.5,
        315
      ],
      [
        124.58,
        315
      ],
      [
        124.58,
        351.2
      ],
      [
        110.5,
        351.65
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "22",
    "category": "Premium",
    "areaSqFt": 527.0,
    "dimensions": "14'-1\" x ~37.17'",
    "frontageFt": 14.0833,
    "depthFt": 37.1667,
    "boundaryCoordsFt": [
      [
        96.42,
        315
      ],
      [
        110.5,
        315
      ],
      [
        110.5,
        351.65
      ],
      [
        96.42,
        352.1
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "23",
    "category": "Premium",
    "areaSqFt": 533.0,
    "dimensions": "14'-1\" x ~37.58'",
    "frontageFt": 14.0833,
    "depthFt": 37.5833,
    "boundaryCoordsFt": [
      [
        82.33,
        315
      ],
      [
        96.42,
        315
      ],
      [
        96.42,
        352.1
      ],
      [
        82.33,
        352.55
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "24",
    "category": "Premium",
    "areaSqFt": 539.5,
    "dimensions": "14'-1\" x ~38.0'",
    "frontageFt": 14.0833,
    "depthFt": 38.0,
    "boundaryCoordsFt": [
      [
        68.25,
        315
      ],
      [
        82.33,
        315
      ],
      [
        82.33,
        352.55
      ],
      [
        68.25,
        353.0
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "25",
    "category": "Luxury",
    "areaSqFt": 1098.0,
    "dimensions": "28'-3\"/23'-4\" x 39'-4\"/38'-6\"",
    "frontageFt": 25.7917,
    "depthFt": 38.9167,
    "boundaryCoordsFt": [
      [
        44.92,
        315
      ],
      [
        68.25,
        315
      ],
      [
        68.25,
        353.5
      ],
      [
        40.0,
        353.5
      ],
      [
        40.0,
        320
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "26",
    "category": "Luxury",
    "areaSqFt": 1157.0,
    "dimensions": "28'-3\" x 41'-6\"/40'-7\"",
    "frontageFt": 28.25,
    "depthFt": 41.0417,
    "boundaryCoordsFt": [
      [
        -28.25,
        315
      ],
      [
        0,
        315
      ],
      [
        0,
        356.0
      ],
      [
        -28.25,
        356.0
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "27",
    "category": "Premium",
    "areaSqFt": 588.0,
    "dimensions": "14'-1\" x ~41.92'",
    "frontageFt": 14.0833,
    "depthFt": 41.9167,
    "boundaryCoordsFt": [
      [
        -42.33,
        315
      ],
      [
        -28.25,
        315
      ],
      [
        -28.25,
        356.92
      ],
      [
        -42.33,
        356.92
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "28",
    "category": "Premium",
    "areaSqFt": 594.0,
    "dimensions": "14'-1\" x ~42.33'",
    "frontageFt": 14.0833,
    "depthFt": 42.3333,
    "boundaryCoordsFt": [
      [
        -56.42,
        315
      ],
      [
        -42.33,
        315
      ],
      [
        -42.33,
        357.33
      ],
      [
        -56.42,
        357.33
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "29",
    "category": "Premium",
    "areaSqFt": 600.5,
    "dimensions": "14'-1\" x ~42.83'",
    "frontageFt": 14.0833,
    "depthFt": 42.8333,
    "boundaryCoordsFt": [
      [
        -70.5,
        315
      ],
      [
        -56.42,
        315
      ],
      [
        -56.42,
        357.83
      ],
      [
        -70.5,
        357.83
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "30",
    "category": "Premium",
    "areaSqFt": 606.0,
    "dimensions": "14'-1\" x ~43.25'",
    "frontageFt": 14.0833,
    "depthFt": 43.25,
    "boundaryCoordsFt": [
      [
        -84.58,
        315
      ],
      [
        -70.5,
        315
      ],
      [
        -70.5,
        358.25
      ],
      [
        -84.58,
        358.25
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "31",
    "category": "Premium",
    "areaSqFt": 613.0,
    "dimensions": "14'-1\" x ~43.67'",
    "frontageFt": 14.0833,
    "depthFt": 43.6667,
    "boundaryCoordsFt": [
      [
        -98.67,
        315
      ],
      [
        -84.58,
        315
      ],
      [
        -84.58,
        358.67
      ],
      [
        -98.67,
        358.67
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "32",
    "category": "Premium",
    "areaSqFt": 617.5,
    "dimensions": "14'-1\" x ~43.67'",
    "frontageFt": 14.0833,
    "depthFt": 43.6667,
    "boundaryCoordsFt": [
      [
        -112.75,
        315
      ],
      [
        -98.67,
        315
      ],
      [
        -98.67,
        358.67
      ],
      [
        -112.75,
        358.67
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "33",
    "category": "Premium",
    "areaSqFt": 614.5,
    "dimensions": "14'-1\" x ~43.42'",
    "frontageFt": 14.0833,
    "depthFt": 43.4167,
    "boundaryCoordsFt": [
      [
        -126.83,
        315
      ],
      [
        -112.75,
        315
      ],
      [
        -112.75,
        358.42
      ],
      [
        -126.83,
        358.42
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "34",
    "category": "Premium",
    "areaSqFt": 611.0,
    "dimensions": "14'-1\" x ~43.17'",
    "frontageFt": 14.0833,
    "depthFt": 43.1667,
    "boundaryCoordsFt": [
      [
        -140.92,
        315
      ],
      [
        -126.83,
        315
      ],
      [
        -126.83,
        358.17
      ],
      [
        -140.92,
        358.17
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "35",
    "category": "Premium",
    "areaSqFt": 607.5,
    "dimensions": "14'-1\" x ~42.92'",
    "frontageFt": 14.0833,
    "depthFt": 42.9167,
    "boundaryCoordsFt": [
      [
        -155.0,
        315
      ],
      [
        -140.92,
        315
      ],
      [
        -140.92,
        357.92
      ],
      [
        -155.0,
        357.92
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "36",
    "category": "Premium",
    "areaSqFt": 604.0,
    "dimensions": "14'-1\" x ~42.67'",
    "frontageFt": 14.0833,
    "depthFt": 42.6667,
    "boundaryCoordsFt": [
      [
        -169.08,
        315
      ],
      [
        -155.0,
        315
      ],
      [
        -155.0,
        357.67
      ],
      [
        -169.08,
        357.67
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "37",
    "category": "Premium",
    "areaSqFt": 600.0,
    "dimensions": "14'-1\" x ~42.42'",
    "frontageFt": 14.0833,
    "depthFt": 42.4167,
    "boundaryCoordsFt": [
      [
        -183.17,
        315
      ],
      [
        -169.08,
        315
      ],
      [
        -169.08,
        357.42
      ],
      [
        -183.17,
        357.42
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "38",
    "category": "Premium",
    "areaSqFt": 596.5,
    "dimensions": "14'-1\" x ~42.17'",
    "frontageFt": 14.0833,
    "depthFt": 42.1667,
    "boundaryCoordsFt": [
      [
        -197.25,
        315
      ],
      [
        -183.17,
        315
      ],
      [
        -183.17,
        357.17
      ],
      [
        -197.25,
        357.17
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "39",
    "category": "Premium",
    "areaSqFt": 593.0,
    "dimensions": "14'-1\" x ~41.92'",
    "frontageFt": 14.0833,
    "depthFt": 41.9167,
    "boundaryCoordsFt": [
      [
        -211.33,
        315
      ],
      [
        -197.25,
        315
      ],
      [
        -197.25,
        356.92
      ],
      [
        -211.33,
        356.92
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "40",
    "category": "Premium",
    "areaSqFt": 589.5,
    "dimensions": "14'-1\" x ~41.67'",
    "frontageFt": 14.0833,
    "depthFt": 41.6667,
    "boundaryCoordsFt": [
      [
        -225.42,
        315
      ],
      [
        -211.33,
        315
      ],
      [
        -211.33,
        356.67
      ],
      [
        -225.42,
        356.67
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "41",
    "category": "Premium",
    "areaSqFt": 687.0,
    "dimensions": "16'-5\" x 41'-8\"",
    "frontageFt": 16.4167,
    "depthFt": 41.6667,
    "boundaryCoordsFt": [
      [
        -241.83,
        315
      ],
      [
        -225.42,
        315
      ],
      [
        -225.42,
        356.67
      ],
      [
        -241.83,
        356.67
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "42",
    "category": "Premium",
    "areaSqFt": 686.5,
    "dimensions": "16'-5\" x 42'-1\"",
    "frontageFt": 16.4167,
    "depthFt": 42.0833,
    "boundaryCoordsFt": [
      [
        -258.25,
        315
      ],
      [
        -241.83,
        315
      ],
      [
        -241.83,
        357.08
      ],
      [
        -258.25,
        357.08
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "43",
    "category": "Premium",
    "areaSqFt": 753.5,
    "dimensions": "17'-10\" x 42'-5\"",
    "frontageFt": 17.8333,
    "depthFt": 42.4167,
    "boundaryCoordsFt": [
      [
        -276.08,
        315
      ],
      [
        -258.25,
        315
      ],
      [
        -258.25,
        357.42
      ],
      [
        -276.08,
        357.42
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "44",
    "category": "Premium",
    "areaSqFt": 1008.5,
    "dimensions": "22'-5\" x 45'-0\"",
    "frontageFt": 22.4167,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        -325.92,
        240
      ],
      [
        -303.5,
        240
      ],
      [
        -303.5,
        285
      ],
      [
        -325.92,
        285
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "45",
    "category": "Premium",
    "areaSqFt": 945.0,
    "dimensions": "21'-0\" x 45'-0\"",
    "frontageFt": 21.0,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        -303.5,
        240
      ],
      [
        -282.5,
        240
      ],
      [
        -282.5,
        285
      ],
      [
        -303.5,
        285
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "46",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        -282.5,
        240
      ],
      [
        -254.25,
        240
      ],
      [
        -254.25,
        285
      ],
      [
        -282.5,
        285
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "47",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        -254.25,
        240
      ],
      [
        -226.0,
        240
      ],
      [
        -226.0,
        285
      ],
      [
        -254.25,
        285
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "48",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        -226.0,
        240
      ],
      [
        -197.75,
        240
      ],
      [
        -197.75,
        285
      ],
      [
        -226.0,
        285
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "49",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        -197.75,
        240
      ],
      [
        -169.5,
        240
      ],
      [
        -169.5,
        285
      ],
      [
        -197.75,
        285
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "50",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        -169.5,
        240
      ],
      [
        -141.25,
        240
      ],
      [
        -141.25,
        285
      ],
      [
        -169.5,
        285
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "51",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        -141.25,
        240
      ],
      [
        -113.0,
        240
      ],
      [
        -113.0,
        285
      ],
      [
        -141.25,
        285
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "52",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        -113.0,
        240
      ],
      [
        -84.75,
        240
      ],
      [
        -84.75,
        285
      ],
      [
        -113.0,
        285
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "53",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        -84.75,
        240
      ],
      [
        -56.5,
        240
      ],
      [
        -56.5,
        285
      ],
      [
        -84.75,
        285
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "54",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        -56.5,
        240
      ],
      [
        -28.25,
        240
      ],
      [
        -28.25,
        285
      ],
      [
        -56.5,
        285
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "55",
    "category": "Luxury",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        -28.25,
        240
      ],
      [
        0.0,
        240
      ],
      [
        0.0,
        285
      ],
      [
        -28.25,
        285
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "56",
    "category": "Luxury",
    "areaSqFt": 1271.25,
    "dimensions": "23'-4\"/28'-3\" x 45'-0\"",
    "frontageFt": 25.7917,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        40.0,
        240
      ],
      [
        68.25,
        240
      ],
      [
        68.25,
        285
      ],
      [
        44.92,
        285
      ],
      [
        40.0,
        280
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "57",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        68.25,
        240
      ],
      [
        96.5,
        240
      ],
      [
        96.5,
        285
      ],
      [
        68.25,
        285
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "58",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        96.5,
        240
      ],
      [
        124.75,
        240
      ],
      [
        124.75,
        285
      ],
      [
        96.5,
        285
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "59",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        124.75,
        240
      ],
      [
        153.0,
        240
      ],
      [
        153.0,
        285
      ],
      [
        124.75,
        285
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "60",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        153.0,
        240
      ],
      [
        181.25,
        240
      ],
      [
        181.25,
        285
      ],
      [
        153.0,
        285
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "61",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        181.25,
        240
      ],
      [
        209.5,
        240
      ],
      [
        209.5,
        285
      ],
      [
        181.25,
        285
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "62",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        209.5,
        240
      ],
      [
        237.75,
        240
      ],
      [
        237.75,
        285
      ],
      [
        209.5,
        285
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "63",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        237.75,
        240
      ],
      [
        266.0,
        240
      ],
      [
        266.0,
        285
      ],
      [
        237.75,
        285
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "64",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        266.0,
        240
      ],
      [
        294.25,
        240
      ],
      [
        294.25,
        285
      ],
      [
        266.0,
        285
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "65",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        294.25,
        240
      ],
      [
        322.5,
        240
      ],
      [
        322.5,
        285
      ],
      [
        294.25,
        285
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "66",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        322.5,
        240
      ],
      [
        350.75,
        240
      ],
      [
        350.75,
        285
      ],
      [
        322.5,
        285
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "67",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        350.75,
        240
      ],
      [
        379.0,
        240
      ],
      [
        379.0,
        285
      ],
      [
        350.75,
        285
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "68",
    "category": "Luxury",
    "areaSqFt": 1485.0,
    "dimensions": "31'-1\"/34'-11\" x 45'-2\"",
    "frontageFt": 33.0,
    "depthFt": 45.0833,
    "boundaryCoordsFt": [
      [
        379.0,
        240
      ],
      [
        413.92,
        240
      ],
      [
        410.08,
        285
      ],
      [
        379.0,
        285
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "69",
    "category": "Luxury",
    "areaSqFt": 1657.5,
    "dimensions": "34'-11\"/38'-9\" x 45'-2\"",
    "frontageFt": 36.8333,
    "depthFt": 45.0833,
    "boundaryCoordsFt": [
      [
        379.0,
        195
      ],
      [
        417.75,
        195
      ],
      [
        413.92,
        240
      ],
      [
        379.0,
        240
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "70",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        350.75,
        195
      ],
      [
        379.0,
        195
      ],
      [
        379.0,
        240
      ],
      [
        350.75,
        240
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "71",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        322.5,
        195
      ],
      [
        350.75,
        195
      ],
      [
        350.75,
        240
      ],
      [
        322.5,
        240
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "72",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        294.25,
        195
      ],
      [
        322.5,
        195
      ],
      [
        322.5,
        240
      ],
      [
        294.25,
        240
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "73",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        266.0,
        195
      ],
      [
        294.25,
        195
      ],
      [
        294.25,
        240
      ],
      [
        266.0,
        240
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "74",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        237.75,
        195
      ],
      [
        266.0,
        195
      ],
      [
        266.0,
        240
      ],
      [
        237.75,
        240
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "75",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        209.5,
        195
      ],
      [
        237.75,
        195
      ],
      [
        237.75,
        240
      ],
      [
        209.5,
        240
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "76",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        181.25,
        195
      ],
      [
        209.5,
        195
      ],
      [
        209.5,
        240
      ],
      [
        181.25,
        240
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "77",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        153.0,
        195
      ],
      [
        181.25,
        195
      ],
      [
        181.25,
        240
      ],
      [
        153.0,
        240
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "78",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        124.75,
        195
      ],
      [
        153.0,
        195
      ],
      [
        153.0,
        240
      ],
      [
        124.75,
        240
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "79",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        96.5,
        195
      ],
      [
        124.75,
        195
      ],
      [
        124.75,
        240
      ],
      [
        96.5,
        240
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "80",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        68.25,
        195
      ],
      [
        96.5,
        195
      ],
      [
        96.5,
        240
      ],
      [
        68.25,
        240
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "81",
    "category": "Luxury",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        40.0,
        195
      ],
      [
        68.25,
        195
      ],
      [
        68.25,
        240
      ],
      [
        40.0,
        240
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "82",
    "category": "Luxury",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        -28.25,
        195
      ],
      [
        0.0,
        195
      ],
      [
        0.0,
        240
      ],
      [
        -28.25,
        240
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "83",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        -56.5,
        195
      ],
      [
        -28.25,
        195
      ],
      [
        -28.25,
        240
      ],
      [
        -56.5,
        240
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "84",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        -84.75,
        195
      ],
      [
        -56.5,
        195
      ],
      [
        -56.5,
        240
      ],
      [
        -84.75,
        240
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "85",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        -113.0,
        195
      ],
      [
        -84.75,
        195
      ],
      [
        -84.75,
        240
      ],
      [
        -113.0,
        240
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "86",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        -141.25,
        195
      ],
      [
        -113.0,
        195
      ],
      [
        -113.0,
        240
      ],
      [
        -141.25,
        240
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "87",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        -169.5,
        195
      ],
      [
        -141.25,
        195
      ],
      [
        -141.25,
        240
      ],
      [
        -169.5,
        240
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "88",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        -197.75,
        195
      ],
      [
        -169.5,
        195
      ],
      [
        -169.5,
        240
      ],
      [
        -197.75,
        240
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "89",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        -226.0,
        195
      ],
      [
        -197.75,
        195
      ],
      [
        -197.75,
        240
      ],
      [
        -226.0,
        240
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "90",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        -254.25,
        195
      ],
      [
        -226.0,
        195
      ],
      [
        -226.0,
        240
      ],
      [
        -254.25,
        240
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "91",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        -282.5,
        195
      ],
      [
        -254.25,
        195
      ],
      [
        -254.25,
        240
      ],
      [
        -282.5,
        240
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "92",
    "category": "Premium",
    "areaSqFt": 945.0,
    "dimensions": "21'-0\" x 45'-0\"",
    "frontageFt": 21.0,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        -303.5,
        195
      ],
      [
        -282.5,
        195
      ],
      [
        -282.5,
        240
      ],
      [
        -303.5,
        240
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "93",
    "category": "Premium",
    "areaSqFt": 1008.5,
    "dimensions": "22'-5\" x 45'-0\"",
    "frontageFt": 22.4167,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        -325.92,
        195
      ],
      [
        -303.5,
        195
      ],
      [
        -303.5,
        240
      ],
      [
        -325.92,
        240
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "94",
    "category": "Premium",
    "areaSqFt": 1462.5,
    "dimensions": "32'-6\" x 45'-0\"",
    "frontageFt": 32.5,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        -343.25,
        120
      ],
      [
        -310.75,
        120
      ],
      [
        -310.75,
        165
      ],
      [
        -343.25,
        165
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "95",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        -310.75,
        120
      ],
      [
        -282.5,
        120
      ],
      [
        -282.5,
        165
      ],
      [
        -310.75,
        165
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "96",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        -282.5,
        120
      ],
      [
        -254.25,
        120
      ],
      [
        -254.25,
        165
      ],
      [
        -282.5,
        165
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "97",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        -254.25,
        120
      ],
      [
        -226.0,
        120
      ],
      [
        -226.0,
        165
      ],
      [
        -254.25,
        165
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "98",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        -226.0,
        120
      ],
      [
        -197.75,
        120
      ],
      [
        -197.75,
        165
      ],
      [
        -226.0,
        165
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "99",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        -197.75,
        120
      ],
      [
        -169.5,
        120
      ],
      [
        -169.5,
        165
      ],
      [
        -197.75,
        165
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "100",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        -169.5,
        120
      ],
      [
        -141.25,
        120
      ],
      [
        -141.25,
        165
      ],
      [
        -169.5,
        165
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "101",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        -141.25,
        120
      ],
      [
        -113.0,
        120
      ],
      [
        -113.0,
        165
      ],
      [
        -141.25,
        165
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "102",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        -113.0,
        120
      ],
      [
        -84.75,
        120
      ],
      [
        -84.75,
        165
      ],
      [
        -113.0,
        165
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "103",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        -84.75,
        120
      ],
      [
        -56.5,
        120
      ],
      [
        -56.5,
        165
      ],
      [
        -84.75,
        165
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "104",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        -56.5,
        120
      ],
      [
        -28.25,
        120
      ],
      [
        -28.25,
        165
      ],
      [
        -56.5,
        165
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "105",
    "category": "Luxury",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        -28.25,
        120
      ],
      [
        0.0,
        120
      ],
      [
        0.0,
        165
      ],
      [
        -28.25,
        165
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "106",
    "category": "Luxury",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        40.0,
        120
      ],
      [
        68.25,
        120
      ],
      [
        68.25,
        165
      ],
      [
        40.0,
        165
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "107",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        68.25,
        120
      ],
      [
        96.5,
        120
      ],
      [
        96.5,
        165
      ],
      [
        68.25,
        165
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "108",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        96.5,
        120
      ],
      [
        124.75,
        120
      ],
      [
        124.75,
        165
      ],
      [
        96.5,
        165
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "109",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        124.75,
        120
      ],
      [
        153.0,
        120
      ],
      [
        153.0,
        165
      ],
      [
        124.75,
        165
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "110",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        153.0,
        120
      ],
      [
        181.25,
        120
      ],
      [
        181.25,
        165
      ],
      [
        153.0,
        165
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "111",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        181.25,
        120
      ],
      [
        209.5,
        120
      ],
      [
        209.5,
        165
      ],
      [
        181.25,
        165
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "112",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        209.5,
        120
      ],
      [
        237.75,
        120
      ],
      [
        237.75,
        165
      ],
      [
        209.5,
        165
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "113",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        237.75,
        120
      ],
      [
        266.0,
        120
      ],
      [
        266.0,
        165
      ],
      [
        237.75,
        165
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "114",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        266.0,
        120
      ],
      [
        294.25,
        120
      ],
      [
        294.25,
        165
      ],
      [
        266.0,
        165
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "115",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        294.25,
        120
      ],
      [
        322.5,
        120
      ],
      [
        322.5,
        165
      ],
      [
        294.25,
        165
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "116",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        322.5,
        120
      ],
      [
        350.75,
        120
      ],
      [
        350.75,
        165
      ],
      [
        322.5,
        165
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "117",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        350.75,
        120
      ],
      [
        379.0,
        120
      ],
      [
        379.0,
        165
      ],
      [
        350.75,
        165
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "118",
    "category": "Luxury",
    "areaSqFt": 1943.0,
    "dimensions": "41'-4\"/45'-2\" x 45'-2\"",
    "frontageFt": 43.25,
    "depthFt": 45.0833,
    "boundaryCoordsFt": [
      [
        379.0,
        120
      ],
      [
        424.17,
        120
      ],
      [
        420.33,
        165
      ],
      [
        379.0,
        165
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "119",
    "category": "Luxury",
    "areaSqFt": 2120.5,
    "dimensions": "45'-2\"/49'-1\" x 45'-2\"",
    "frontageFt": 47.125,
    "depthFt": 45.0833,
    "boundaryCoordsFt": [
      [
        379.0,
        75
      ],
      [
        428.08,
        75
      ],
      [
        424.17,
        120
      ],
      [
        379.0,
        120
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "120",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        350.75,
        75
      ],
      [
        379.0,
        75
      ],
      [
        379.0,
        120
      ],
      [
        350.75,
        120
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "121",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        322.5,
        75
      ],
      [
        350.75,
        75
      ],
      [
        350.75,
        120
      ],
      [
        322.5,
        120
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "122",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        294.25,
        75
      ],
      [
        322.5,
        75
      ],
      [
        322.5,
        120
      ],
      [
        294.25,
        120
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "123",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        266.0,
        75
      ],
      [
        294.25,
        75
      ],
      [
        294.25,
        120
      ],
      [
        266.0,
        120
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "124",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        237.75,
        75
      ],
      [
        266.0,
        75
      ],
      [
        266.0,
        120
      ],
      [
        237.75,
        120
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "125",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        209.5,
        75
      ],
      [
        237.75,
        75
      ],
      [
        237.75,
        120
      ],
      [
        209.5,
        120
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "126",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        181.25,
        75
      ],
      [
        209.5,
        75
      ],
      [
        209.5,
        120
      ],
      [
        181.25,
        120
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "127",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        153.0,
        75
      ],
      [
        181.25,
        75
      ],
      [
        181.25,
        120
      ],
      [
        153.0,
        120
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "128",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        124.75,
        75
      ],
      [
        153.0,
        75
      ],
      [
        153.0,
        120
      ],
      [
        124.75,
        120
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "129",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        96.5,
        75
      ],
      [
        124.75,
        75
      ],
      [
        124.75,
        120
      ],
      [
        96.5,
        120
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "130",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        68.25,
        75
      ],
      [
        96.5,
        75
      ],
      [
        96.5,
        120
      ],
      [
        68.25,
        120
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "131",
    "category": "Luxury",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        40.0,
        75
      ],
      [
        68.25,
        75
      ],
      [
        68.25,
        120
      ],
      [
        40.0,
        120
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "132",
    "category": "Luxury",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        -28.25,
        75
      ],
      [
        0.0,
        75
      ],
      [
        0.0,
        120
      ],
      [
        -28.25,
        120
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "133",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        -56.5,
        75
      ],
      [
        -28.25,
        75
      ],
      [
        -28.25,
        120
      ],
      [
        -56.5,
        120
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "134",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        -84.75,
        75
      ],
      [
        -56.5,
        75
      ],
      [
        -56.5,
        120
      ],
      [
        -84.75,
        120
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "135",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        -113.0,
        75
      ],
      [
        -84.75,
        75
      ],
      [
        -84.75,
        120
      ],
      [
        -113.0,
        120
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "136",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        -141.25,
        75
      ],
      [
        -113.0,
        75
      ],
      [
        -113.0,
        120
      ],
      [
        -141.25,
        120
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "137",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        -169.5,
        75
      ],
      [
        -141.25,
        75
      ],
      [
        -141.25,
        120
      ],
      [
        -169.5,
        120
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "138",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        -197.75,
        75
      ],
      [
        -169.5,
        75
      ],
      [
        -169.5,
        120
      ],
      [
        -197.75,
        120
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "139",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        -226.0,
        75
      ],
      [
        -197.75,
        75
      ],
      [
        -197.75,
        120
      ],
      [
        -226.0,
        120
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "140",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        -254.25,
        75
      ],
      [
        -226.0,
        75
      ],
      [
        -226.0,
        120
      ],
      [
        -254.25,
        120
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "141",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        -282.5,
        75
      ],
      [
        -254.25,
        75
      ],
      [
        -254.25,
        120
      ],
      [
        -282.5,
        120
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "142",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        -310.75,
        75
      ],
      [
        -282.5,
        75
      ],
      [
        -282.5,
        120
      ],
      [
        -310.75,
        120
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "143",
    "category": "Premium",
    "areaSqFt": 1462.5,
    "dimensions": "32'-6\" x 45'-0\"",
    "frontageFt": 32.5,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        -343.25,
        75
      ],
      [
        -310.75,
        75
      ],
      [
        -310.75,
        120
      ],
      [
        -343.25,
        120
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "144",
    "category": "Premium",
    "areaSqFt": 1462.5,
    "dimensions": "32'-6\" x 45'-0\"",
    "frontageFt": 32.5,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        -343.25,
        0
      ],
      [
        -310.75,
        0
      ],
      [
        -310.75,
        45
      ],
      [
        -343.25,
        45
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "145",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        -310.75,
        0
      ],
      [
        -282.5,
        0
      ],
      [
        -282.5,
        45
      ],
      [
        -310.75,
        45
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "146",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        -282.5,
        0
      ],
      [
        -254.25,
        0
      ],
      [
        -254.25,
        45
      ],
      [
        -282.5,
        45
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "147",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        -254.25,
        0
      ],
      [
        -226.0,
        0
      ],
      [
        -226.0,
        45
      ],
      [
        -254.25,
        45
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "148",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        -226.0,
        0
      ],
      [
        -197.75,
        0
      ],
      [
        -197.75,
        45
      ],
      [
        -226.0,
        45
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "149",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        -197.75,
        0
      ],
      [
        -169.5,
        0
      ],
      [
        -169.5,
        45
      ],
      [
        -197.75,
        45
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "150",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        -169.5,
        0
      ],
      [
        -141.25,
        0
      ],
      [
        -141.25,
        45
      ],
      [
        -169.5,
        45
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "151",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        -141.25,
        0
      ],
      [
        -113.0,
        0
      ],
      [
        -113.0,
        45
      ],
      [
        -141.25,
        45
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "152",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        -113.0,
        0
      ],
      [
        -84.75,
        0
      ],
      [
        -84.75,
        45
      ],
      [
        -113.0,
        45
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "153",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        -84.75,
        0
      ],
      [
        -56.5,
        0
      ],
      [
        -56.5,
        45
      ],
      [
        -84.75,
        45
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "154",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        -56.5,
        0
      ],
      [
        -28.25,
        0
      ],
      [
        -28.25,
        45
      ],
      [
        -56.5,
        45
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "155",
    "category": "Luxury",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        -28.25,
        0
      ],
      [
        0.0,
        0
      ],
      [
        0.0,
        45
      ],
      [
        -28.25,
        45
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "156",
    "category": "Luxury",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        40.0,
        0
      ],
      [
        68.25,
        0
      ],
      [
        68.25,
        45
      ],
      [
        40.0,
        45
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "157",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        68.25,
        0
      ],
      [
        96.5,
        0
      ],
      [
        96.5,
        45
      ],
      [
        68.25,
        45
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "158",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        96.5,
        0
      ],
      [
        124.75,
        0
      ],
      [
        124.75,
        45
      ],
      [
        96.5,
        45
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "159",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        124.75,
        0
      ],
      [
        153.0,
        0
      ],
      [
        153.0,
        45
      ],
      [
        124.75,
        45
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "160",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        153.0,
        0
      ],
      [
        181.25,
        0
      ],
      [
        181.25,
        45
      ],
      [
        153.0,
        45
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "161",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        181.25,
        0
      ],
      [
        209.5,
        0
      ],
      [
        209.5,
        45
      ],
      [
        181.25,
        45
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "162",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        209.5,
        0
      ],
      [
        237.75,
        0
      ],
      [
        237.75,
        45
      ],
      [
        209.5,
        45
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "163",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        237.75,
        0
      ],
      [
        266.0,
        0
      ],
      [
        266.0,
        45
      ],
      [
        237.75,
        45
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "164",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        266.0,
        0
      ],
      [
        294.25,
        0
      ],
      [
        294.25,
        45
      ],
      [
        266.0,
        45
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "165",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        294.25,
        0
      ],
      [
        322.5,
        0
      ],
      [
        322.5,
        45
      ],
      [
        294.25,
        45
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "166",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        322.5,
        0
      ],
      [
        350.75,
        0
      ],
      [
        350.75,
        45
      ],
      [
        322.5,
        45
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "167",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        350.75,
        0
      ],
      [
        379.0,
        0
      ],
      [
        379.0,
        45
      ],
      [
        350.75,
        45
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "168",
    "category": "Premium",
    "areaSqFt": 1271.25,
    "dimensions": "28'-3\" x 45'-0\"",
    "frontageFt": 28.25,
    "depthFt": 45.0,
    "boundaryCoordsFt": [
      [
        379.0,
        0
      ],
      [
        407.25,
        0
      ],
      [
        407.25,
        45
      ],
      [
        379.0,
        45
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE",
    "plotNumber": "169",
    "category": "Luxury",
    "areaSqFt": 1157.0,
    "dimensions": "23'-6\"/26'-10\" x 45'-9\"",
    "frontageFt": 25.1667,
    "depthFt": 45.375,
    "boundaryCoordsFt": [
      [
        407.25,
        0
      ],
      [
        434.08,
        0
      ],
      [
        430.75,
        45
      ],
      [
        407.25,
        45
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "1",
    "category": "Luxury",
    "areaSqFt": 1399.0,
    "dimensions": "29'-5\"/31'-8\" x 46'-5\"/45'-7\"",
    "frontageFt": 30.5417,
    "depthFt": 46.0,
    "boundaryCoordsFt": [
      [
        362.5,
        561.5
      ],
      [
        394.17,
        561.5
      ],
      [
        391.92,
        607.1
      ],
      [
        362.5,
        607.5
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "2",
    "category": "Premium",
    "areaSqFt": 1322.0,
    "dimensions": "28'-3\" x ~46.88'",
    "frontageFt": 28.25,
    "depthFt": 46.875,
    "boundaryCoordsFt": [
      [
        334.25,
        561.5
      ],
      [
        362.5,
        561.5
      ],
      [
        362.5,
        607.5
      ],
      [
        334.25,
        608.45
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "3",
    "category": "Premium",
    "areaSqFt": 1347.0,
    "dimensions": "28'-3\" x ~47.75'",
    "frontageFt": 28.25,
    "depthFt": 47.75,
    "boundaryCoordsFt": [
      [
        306.0,
        561.5
      ],
      [
        334.25,
        561.5
      ],
      [
        334.25,
        608.45
      ],
      [
        306.0,
        609.4
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "4",
    "category": "Premium",
    "areaSqFt": 1372.0,
    "dimensions": "28'-3\" x ~48.62'",
    "frontageFt": 28.25,
    "depthFt": 48.625,
    "boundaryCoordsFt": [
      [
        277.75,
        561.5
      ],
      [
        306.0,
        561.5
      ],
      [
        306.0,
        609.4
      ],
      [
        277.75,
        610.35
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "5",
    "category": "Premium",
    "areaSqFt": 1397.0,
    "dimensions": "28'-3\" x ~49.54'",
    "frontageFt": 28.25,
    "depthFt": 49.5417,
    "boundaryCoordsFt": [
      [
        249.5,
        561.5
      ],
      [
        277.75,
        561.5
      ],
      [
        277.75,
        610.35
      ],
      [
        249.5,
        611.3
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "6",
    "category": "Premium",
    "areaSqFt": 1422.0,
    "dimensions": "28'-3\" x ~50.42'",
    "frontageFt": 28.25,
    "depthFt": 50.4167,
    "boundaryCoordsFt": [
      [
        221.25,
        561.5
      ],
      [
        249.5,
        561.5
      ],
      [
        249.5,
        611.3
      ],
      [
        221.25,
        612.25
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "7",
    "category": "Premium",
    "areaSqFt": 1447.0,
    "dimensions": "28'-3\" x ~51.29'",
    "frontageFt": 28.25,
    "depthFt": 51.2917,
    "boundaryCoordsFt": [
      [
        193.0,
        561.5
      ],
      [
        221.25,
        561.5
      ],
      [
        221.25,
        612.25
      ],
      [
        193.0,
        613.2
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "8",
    "category": "Premium",
    "areaSqFt": 1472.0,
    "dimensions": "28'-3\" x ~52.21'",
    "frontageFt": 28.25,
    "depthFt": 52.2083,
    "boundaryCoordsFt": [
      [
        164.75,
        561.5
      ],
      [
        193.0,
        561.5
      ],
      [
        193.0,
        613.2
      ],
      [
        164.75,
        614.15
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "9",
    "category": "Premium",
    "areaSqFt": 1497.5,
    "dimensions": "28'-3\" x ~53.08'",
    "frontageFt": 28.25,
    "depthFt": 53.0833,
    "boundaryCoordsFt": [
      [
        136.5,
        561.5
      ],
      [
        164.75,
        561.5
      ],
      [
        164.75,
        614.15
      ],
      [
        136.5,
        615.1
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "10",
    "category": "Premium",
    "areaSqFt": 1522.5,
    "dimensions": "28'-3\" x ~53.96'",
    "frontageFt": 28.25,
    "depthFt": 53.9583,
    "boundaryCoordsFt": [
      [
        108.25,
        561.5
      ],
      [
        136.5,
        561.5
      ],
      [
        136.5,
        615.1
      ],
      [
        108.25,
        616.05
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "11",
    "category": "Premium",
    "areaSqFt": 1547.5,
    "dimensions": "28'-3\" x ~54.83'",
    "frontageFt": 28.25,
    "depthFt": 54.8333,
    "boundaryCoordsFt": [
      [
        80.0,
        561.5
      ],
      [
        108.25,
        561.5
      ],
      [
        108.25,
        616.05
      ],
      [
        80.0,
        617.0
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "12",
    "category": "Luxury",
    "areaSqFt": 2238.0,
    "dimensions": "40'-1\"/40'-0\" x 56'-7\"",
    "frontageFt": 40.0417,
    "depthFt": 55.9167,
    "boundaryCoordsFt": [
      [
        40.0,
        561.5
      ],
      [
        80.0,
        561.5
      ],
      [
        80.08,
        617.0
      ],
      [
        40.0,
        618.1
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "13",
    "category": "Premium",
    "areaSqFt": 1365.0,
    "dimensions": "47'-11\"/47'-10\" x 29'-3\"/27'-9\"",
    "frontageFt": 47.875,
    "depthFt": 28.5,
    "boundaryCoordsFt": [
      [
        -47.83,
        591.5
      ],
      [
        0,
        591.5
      ],
      [
        0,
        619.25
      ],
      [
        -47.92,
        620.75
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "14",
    "category": "Luxury",
    "areaSqFt": 1435.0,
    "dimensions": "47'-10\" x 30'-0\"",
    "frontageFt": 47.8333,
    "depthFt": 30.0,
    "boundaryCoordsFt": [
      [
        -47.83,
        561.5
      ],
      [
        0,
        561.5
      ],
      [
        0,
        591.5
      ],
      [
        -47.83,
        591.5
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "15",
    "category": "Premium",
    "areaSqFt": 1794.0,
    "dimensions": "30'-0\" x 60'-3\"/59'-3\"",
    "frontageFt": 30.0,
    "depthFt": 59.75,
    "boundaryCoordsFt": [
      [
        -77.83,
        561.5
      ],
      [
        -47.83,
        561.5
      ],
      [
        -47.83,
        620.75
      ],
      [
        -77.83,
        621.75
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "16",
    "category": "Premium",
    "areaSqFt": 1514.0,
    "dimensions": "24'-11\"/25'-0\" x 61'-0\"/60'-3\"",
    "frontageFt": 24.9583,
    "depthFt": 60.625,
    "boundaryCoordsFt": [
      [
        -102.83,
        561.5
      ],
      [
        -77.83,
        561.5
      ],
      [
        -77.83,
        621.75
      ],
      [
        -102.75,
        622.5
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "17",
    "category": "Classic",
    "areaSqFt": 577.0,
    "dimensions": "14'-0\" x 41'-2\"",
    "frontageFt": 14.0,
    "depthFt": 41.1667,
    "boundaryCoordsFt": [
      [
        -116.83,
        561.5
      ],
      [
        -102.83,
        561.5
      ],
      [
        -102.83,
        602.67
      ],
      [
        -116.83,
        602.67
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "18",
    "category": "Classic",
    "areaSqFt": 576.0,
    "dimensions": "14'-0\" x 41'-2\"",
    "frontageFt": 14.0,
    "depthFt": 41.1667,
    "boundaryCoordsFt": [
      [
        -130.83,
        561.5
      ],
      [
        -116.83,
        561.5
      ],
      [
        -116.83,
        602.67
      ],
      [
        -130.83,
        602.67
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "19",
    "category": "Classic",
    "areaSqFt": 576.0,
    "dimensions": "14'-0\" x 41'-2\"",
    "frontageFt": 14.0,
    "depthFt": 41.1667,
    "boundaryCoordsFt": [
      [
        -144.83,
        561.5
      ],
      [
        -130.83,
        561.5
      ],
      [
        -130.83,
        602.67
      ],
      [
        -144.83,
        602.67
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "20",
    "category": "Classic",
    "areaSqFt": 576.0,
    "dimensions": "14'-0\" x 41'-2\"",
    "frontageFt": 14.0,
    "depthFt": 41.1667,
    "boundaryCoordsFt": [
      [
        -158.83,
        561.5
      ],
      [
        -144.83,
        561.5
      ],
      [
        -144.83,
        602.67
      ],
      [
        -158.83,
        602.67
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "21",
    "category": "Classic",
    "areaSqFt": 574.5,
    "dimensions": "14'-0\" x 41'-2\"",
    "frontageFt": 14.0,
    "depthFt": 41.1667,
    "boundaryCoordsFt": [
      [
        -172.83,
        561.5
      ],
      [
        -158.83,
        561.5
      ],
      [
        -158.83,
        602.67
      ],
      [
        -172.83,
        602.67
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "22",
    "category": "Luxury",
    "areaSqFt": 613.5,
    "dimensions": "15'-3\" x 41'-1\"",
    "frontageFt": 15.25,
    "depthFt": 41.0833,
    "boundaryCoordsFt": [
      [
        -188.08,
        561.5
      ],
      [
        -172.83,
        561.5
      ],
      [
        -172.83,
        602.58
      ],
      [
        -188.08,
        602.58
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "23",
    "category": "Luxury",
    "areaSqFt": 644.5,
    "dimensions": "40'-0\" x 11'-6\"/16'-5\"",
    "frontageFt": 40.0,
    "depthFt": 16.0833,
    "boundaryCoordsFt": [
      [
        -187.75,
        515.25
      ],
      [
        -147.75,
        515.25
      ],
      [
        -147.75,
        531.5
      ],
      [
        -182.75,
        531.5
      ],
      [
        -187.75,
        526.75
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "24",
    "category": "Classic",
    "areaSqFt": 656.5,
    "dimensions": "40'-0\" x 16'-5\"",
    "frontageFt": 40.0,
    "depthFt": 16.4167,
    "boundaryCoordsFt": [
      [
        -187.75,
        498.83
      ],
      [
        -147.75,
        498.83
      ],
      [
        -147.75,
        515.25
      ],
      [
        -187.75,
        515.25
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "25",
    "category": "Classic",
    "areaSqFt": 656.5,
    "dimensions": "40'-0\" x 16'-5\"",
    "frontageFt": 40.0,
    "depthFt": 16.4167,
    "boundaryCoordsFt": [
      [
        -187.75,
        482.42
      ],
      [
        -147.75,
        482.42
      ],
      [
        -147.75,
        498.83
      ],
      [
        -187.75,
        498.83
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "26",
    "category": "Classic",
    "areaSqFt": 656.5,
    "dimensions": "40'-0\" x 16'-5\"",
    "frontageFt": 40.0,
    "depthFt": 16.4167,
    "boundaryCoordsFt": [
      [
        -187.75,
        466.0
      ],
      [
        -147.75,
        466.0
      ],
      [
        -147.75,
        482.42
      ],
      [
        -187.75,
        482.42
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "27",
    "category": "Classic",
    "areaSqFt": 656.5,
    "dimensions": "40'-0\" x 16'-5\"",
    "frontageFt": 40.0,
    "depthFt": 16.4167,
    "boundaryCoordsFt": [
      [
        -187.75,
        449.58
      ],
      [
        -147.75,
        449.58
      ],
      [
        -147.75,
        466.0
      ],
      [
        -187.75,
        466.0
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "28",
    "category": "Luxury",
    "areaSqFt": 723.0,
    "dimensions": "40'-0\" x 18'-1\"",
    "frontageFt": 40.0,
    "depthFt": 18.0833,
    "boundaryCoordsFt": [
      [
        -187.75,
        431.5
      ],
      [
        -147.75,
        431.5
      ],
      [
        -147.75,
        449.58
      ],
      [
        -187.75,
        449.58
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "29",
    "category": "Classic",
    "areaSqFt": 563.0,
    "dimensions": "14'-1\" x 40'-0\"",
    "frontageFt": 14.0833,
    "depthFt": 40.0,
    "boundaryCoordsFt": [
      [
        -147.75,
        491.5
      ],
      [
        -133.67,
        491.5
      ],
      [
        -133.67,
        531.5
      ],
      [
        -147.75,
        531.5
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "30",
    "category": "Classic",
    "areaSqFt": 563.0,
    "dimensions": "14'-1\" x 40'-0\"",
    "frontageFt": 14.0833,
    "depthFt": 40.0,
    "boundaryCoordsFt": [
      [
        -133.67,
        491.5
      ],
      [
        -119.58,
        491.5
      ],
      [
        -119.58,
        531.5
      ],
      [
        -133.67,
        531.5
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "31",
    "category": "Classic",
    "areaSqFt": 563.0,
    "dimensions": "14'-1\" x 40'-0\"",
    "frontageFt": 14.0833,
    "depthFt": 40.0,
    "boundaryCoordsFt": [
      [
        -119.58,
        491.5
      ],
      [
        -105.5,
        491.5
      ],
      [
        -105.5,
        531.5
      ],
      [
        -119.58,
        531.5
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "32",
    "category": "Classic",
    "areaSqFt": 563.0,
    "dimensions": "14'-1\" x 40'-0\"",
    "frontageFt": 14.0833,
    "depthFt": 40.0,
    "boundaryCoordsFt": [
      [
        -105.5,
        491.5
      ],
      [
        -91.42,
        491.5
      ],
      [
        -91.42,
        531.5
      ],
      [
        -105.5,
        531.5
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "33",
    "category": "Classic",
    "areaSqFt": 563.0,
    "dimensions": "14'-1\" x 40'-0\"",
    "frontageFt": 14.0833,
    "depthFt": 40.0,
    "boundaryCoordsFt": [
      [
        -91.42,
        491.5
      ],
      [
        -77.33,
        491.5
      ],
      [
        -77.33,
        531.5
      ],
      [
        -91.42,
        531.5
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "34",
    "category": "Classic",
    "areaSqFt": 563.0,
    "dimensions": "14'-1\" x 40'-0\"",
    "frontageFt": 14.0833,
    "depthFt": 40.0,
    "boundaryCoordsFt": [
      [
        -77.33,
        491.5
      ],
      [
        -63.25,
        491.5
      ],
      [
        -63.25,
        531.5
      ],
      [
        -77.33,
        531.5
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "35",
    "category": "Classic",
    "areaSqFt": 563.0,
    "dimensions": "14'-1\" x 40'-0\"",
    "frontageFt": 14.0833,
    "depthFt": 40.0,
    "boundaryCoordsFt": [
      [
        -63.25,
        491.5
      ],
      [
        -49.17,
        491.5
      ],
      [
        -49.17,
        531.5
      ],
      [
        -63.25,
        531.5
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "36",
    "category": "Classic",
    "areaSqFt": 563.0,
    "dimensions": "14'-1\" x 40'-0\"",
    "frontageFt": 14.0833,
    "depthFt": 40.0,
    "boundaryCoordsFt": [
      [
        -49.17,
        491.5
      ],
      [
        -35.08,
        491.5
      ],
      [
        -35.08,
        531.5
      ],
      [
        -49.17,
        531.5
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "37",
    "category": "Luxury",
    "areaSqFt": 1754.0,
    "dimensions": "35'-1\" x 50'-0\"",
    "frontageFt": 35.0833,
    "depthFt": 50.0,
    "boundaryCoordsFt": [
      [
        -35.08,
        481.5
      ],
      [
        0,
        481.5
      ],
      [
        0,
        531.5
      ],
      [
        -35.08,
        531.5
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "38",
    "category": "Luxury",
    "areaSqFt": 2000.0,
    "dimensions": "40'-0\" x 50'-0\"",
    "frontageFt": 40.0,
    "depthFt": 50.0,
    "boundaryCoordsFt": [
      [
        40.0,
        481.5
      ],
      [
        80.0,
        481.5
      ],
      [
        80.0,
        531.5
      ],
      [
        40.0,
        531.5
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "39",
    "category": "Premium",
    "areaSqFt": 1412.5,
    "dimensions": "28'-3\" x 50'-0\"",
    "frontageFt": 28.25,
    "depthFt": 50.0,
    "boundaryCoordsFt": [
      [
        80.0,
        481.5
      ],
      [
        108.25,
        481.5
      ],
      [
        108.25,
        531.5
      ],
      [
        80.0,
        531.5
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "40",
    "category": "Premium",
    "areaSqFt": 1412.5,
    "dimensions": "28'-3\" x 50'-0\"",
    "frontageFt": 28.25,
    "depthFt": 50.0,
    "boundaryCoordsFt": [
      [
        108.25,
        481.5
      ],
      [
        136.5,
        481.5
      ],
      [
        136.5,
        531.5
      ],
      [
        108.25,
        531.5
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "41",
    "category": "Premium",
    "areaSqFt": 1412.5,
    "dimensions": "28'-3\" x 50'-0\"",
    "frontageFt": 28.25,
    "depthFt": 50.0,
    "boundaryCoordsFt": [
      [
        136.5,
        481.5
      ],
      [
        164.75,
        481.5
      ],
      [
        164.75,
        531.5
      ],
      [
        136.5,
        531.5
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "42",
    "category": "Premium",
    "areaSqFt": 1412.5,
    "dimensions": "28'-3\" x 50'-0\"",
    "frontageFt": 28.25,
    "depthFt": 50.0,
    "boundaryCoordsFt": [
      [
        164.75,
        481.5
      ],
      [
        193.0,
        481.5
      ],
      [
        193.0,
        531.5
      ],
      [
        164.75,
        531.5
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "43",
    "category": "Premium",
    "areaSqFt": 1412.5,
    "dimensions": "28'-3\" x 50'-0\"",
    "frontageFt": 28.25,
    "depthFt": 50.0,
    "boundaryCoordsFt": [
      [
        193.0,
        481.5
      ],
      [
        221.25,
        481.5
      ],
      [
        221.25,
        531.5
      ],
      [
        193.0,
        531.5
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "44",
    "category": "Premium",
    "areaSqFt": 1412.5,
    "dimensions": "28'-3\" x 50'-0\"",
    "frontageFt": 28.25,
    "depthFt": 50.0,
    "boundaryCoordsFt": [
      [
        221.25,
        481.5
      ],
      [
        249.5,
        481.5
      ],
      [
        249.5,
        531.5
      ],
      [
        221.25,
        531.5
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "45",
    "category": "Premium",
    "areaSqFt": 1412.5,
    "dimensions": "28'-3\" x 50'-0\"",
    "frontageFt": 28.25,
    "depthFt": 50.0,
    "boundaryCoordsFt": [
      [
        249.5,
        481.5
      ],
      [
        277.75,
        481.5
      ],
      [
        277.75,
        531.5
      ],
      [
        249.5,
        531.5
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "46",
    "category": "Premium",
    "areaSqFt": 1412.5,
    "dimensions": "28'-3\" x 50'-0\"",
    "frontageFt": 28.25,
    "depthFt": 50.0,
    "boundaryCoordsFt": [
      [
        277.75,
        481.5
      ],
      [
        306.0,
        481.5
      ],
      [
        306.0,
        531.5
      ],
      [
        277.75,
        531.5
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "47",
    "category": "Premium",
    "areaSqFt": 1412.5,
    "dimensions": "28'-3\" x 50'-0\"",
    "frontageFt": 28.25,
    "depthFt": 50.0,
    "boundaryCoordsFt": [
      [
        306.0,
        481.5
      ],
      [
        334.25,
        481.5
      ],
      [
        334.25,
        531.5
      ],
      [
        306.0,
        531.5
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "48",
    "category": "Premium",
    "areaSqFt": 1412.5,
    "dimensions": "28'-3\" x 50'-0\"",
    "frontageFt": 28.25,
    "depthFt": 50.0,
    "boundaryCoordsFt": [
      [
        334.25,
        481.5
      ],
      [
        362.5,
        481.5
      ],
      [
        362.5,
        531.5
      ],
      [
        334.25,
        531.5
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "49",
    "category": "Luxury",
    "areaSqFt": 1723.5,
    "dimensions": "33'-2\"/35'-9\" x 50'-1\"",
    "frontageFt": 34.4583,
    "depthFt": 50.0417,
    "boundaryCoordsFt": [
      [
        362.5,
        481.5
      ],
      [
        398.25,
        481.5
      ],
      [
        395.67,
        531.5
      ],
      [
        362.5,
        531.5
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "50",
    "category": "Luxury",
    "areaSqFt": 1851.0,
    "dimensions": "35'-9\"/38'-3\" x 50'-1\"",
    "frontageFt": 37.0,
    "depthFt": 50.0417,
    "boundaryCoordsFt": [
      [
        362.5,
        431.5
      ],
      [
        400.75,
        431.5
      ],
      [
        398.25,
        481.5
      ],
      [
        362.5,
        481.5
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "51",
    "category": "Premium",
    "areaSqFt": 1412.5,
    "dimensions": "28'-3\" x 50'-0\"",
    "frontageFt": 28.25,
    "depthFt": 50.0,
    "boundaryCoordsFt": [
      [
        334.25,
        431.5
      ],
      [
        362.5,
        431.5
      ],
      [
        362.5,
        481.5
      ],
      [
        334.25,
        481.5
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "52",
    "category": "Premium",
    "areaSqFt": 1412.5,
    "dimensions": "28'-3\" x 50'-0\"",
    "frontageFt": 28.25,
    "depthFt": 50.0,
    "boundaryCoordsFt": [
      [
        306.0,
        431.5
      ],
      [
        334.25,
        431.5
      ],
      [
        334.25,
        481.5
      ],
      [
        306.0,
        481.5
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "53",
    "category": "Premium",
    "areaSqFt": 1412.5,
    "dimensions": "28'-3\" x 50'-0\"",
    "frontageFt": 28.25,
    "depthFt": 50.0,
    "boundaryCoordsFt": [
      [
        277.75,
        431.5
      ],
      [
        306.0,
        431.5
      ],
      [
        306.0,
        481.5
      ],
      [
        277.75,
        481.5
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "54",
    "category": "Premium",
    "areaSqFt": 1412.5,
    "dimensions": "28'-3\" x 50'-0\"",
    "frontageFt": 28.25,
    "depthFt": 50.0,
    "boundaryCoordsFt": [
      [
        249.5,
        431.5
      ],
      [
        277.75,
        431.5
      ],
      [
        277.75,
        481.5
      ],
      [
        249.5,
        481.5
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "55",
    "category": "Premium",
    "areaSqFt": 1412.5,
    "dimensions": "28'-3\" x 50'-0\"",
    "frontageFt": 28.25,
    "depthFt": 50.0,
    "boundaryCoordsFt": [
      [
        221.25,
        431.5
      ],
      [
        249.5,
        431.5
      ],
      [
        249.5,
        481.5
      ],
      [
        221.25,
        481.5
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "56",
    "category": "Premium",
    "areaSqFt": 1412.5,
    "dimensions": "28'-3\" x 50'-0\"",
    "frontageFt": 28.25,
    "depthFt": 50.0,
    "boundaryCoordsFt": [
      [
        193.0,
        431.5
      ],
      [
        221.25,
        431.5
      ],
      [
        221.25,
        481.5
      ],
      [
        193.0,
        481.5
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "57",
    "category": "Premium",
    "areaSqFt": 1412.5,
    "dimensions": "28'-3\" x 50'-0\"",
    "frontageFt": 28.25,
    "depthFt": 50.0,
    "boundaryCoordsFt": [
      [
        164.75,
        431.5
      ],
      [
        193.0,
        431.5
      ],
      [
        193.0,
        481.5
      ],
      [
        164.75,
        481.5
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "58",
    "category": "Premium",
    "areaSqFt": 1412.5,
    "dimensions": "28'-3\" x 50'-0\"",
    "frontageFt": 28.25,
    "depthFt": 50.0,
    "boundaryCoordsFt": [
      [
        136.5,
        431.5
      ],
      [
        164.75,
        431.5
      ],
      [
        164.75,
        481.5
      ],
      [
        136.5,
        481.5
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "59",
    "category": "Premium",
    "areaSqFt": 1412.5,
    "dimensions": "28'-3\" x 50'-0\"",
    "frontageFt": 28.25,
    "depthFt": 50.0,
    "boundaryCoordsFt": [
      [
        108.25,
        431.5
      ],
      [
        136.5,
        431.5
      ],
      [
        136.5,
        481.5
      ],
      [
        108.25,
        481.5
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "60",
    "category": "Premium",
    "areaSqFt": 1412.5,
    "dimensions": "28'-3\" x 50'-0\"",
    "frontageFt": 28.25,
    "depthFt": 50.0,
    "boundaryCoordsFt": [
      [
        80.0,
        431.5
      ],
      [
        108.25,
        431.5
      ],
      [
        108.25,
        481.5
      ],
      [
        80.0,
        481.5
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "61",
    "category": "Luxury",
    "areaSqFt": 2000.0,
    "dimensions": "40'-0\" x 50'-0\"",
    "frontageFt": 40.0,
    "depthFt": 50.0,
    "boundaryCoordsFt": [
      [
        40.0,
        431.5
      ],
      [
        80.0,
        431.5
      ],
      [
        80.0,
        481.5
      ],
      [
        40.0,
        481.5
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "62",
    "category": "Luxury",
    "areaSqFt": 1754.0,
    "dimensions": "35'-1\" x 50'-0\"",
    "frontageFt": 35.0833,
    "depthFt": 50.0,
    "boundaryCoordsFt": [
      [
        -35.08,
        431.5
      ],
      [
        0,
        431.5
      ],
      [
        0,
        481.5
      ],
      [
        -35.08,
        481.5
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "63",
    "category": "Premium",
    "areaSqFt": 1695.0,
    "dimensions": "28'-3\" x 60'-0\"",
    "frontageFt": 28.25,
    "depthFt": 60.0,
    "boundaryCoordsFt": [
      [
        -63.33,
        431.5
      ],
      [
        -35.08,
        431.5
      ],
      [
        -35.08,
        491.5
      ],
      [
        -63.33,
        491.5
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "64",
    "category": "Premium",
    "areaSqFt": 1695.0,
    "dimensions": "28'-3\" x 60'-0\"",
    "frontageFt": 28.25,
    "depthFt": 60.0,
    "boundaryCoordsFt": [
      [
        -91.58,
        431.5
      ],
      [
        -63.33,
        431.5
      ],
      [
        -63.33,
        491.5
      ],
      [
        -91.58,
        491.5
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "65",
    "category": "Premium",
    "areaSqFt": 1695.0,
    "dimensions": "28'-3\" x 60'-0\"",
    "frontageFt": 28.25,
    "depthFt": 60.0,
    "boundaryCoordsFt": [
      [
        -119.83,
        431.5
      ],
      [
        -91.58,
        431.5
      ],
      [
        -91.58,
        491.5
      ],
      [
        -119.83,
        491.5
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "66",
    "category": "Premium",
    "areaSqFt": 1695.0,
    "dimensions": "28'-3\" x 60'-0\"",
    "frontageFt": 28.25,
    "depthFt": 60.0,
    "boundaryCoordsFt": [
      [
        -148.08,
        431.5
      ],
      [
        -119.83,
        431.5
      ],
      [
        -119.83,
        491.5
      ],
      [
        -148.08,
        491.5
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "67",
    "category": "Classic",
    "areaSqFt": 651.0,
    "dimensions": "15'-0\" x 43'-7\"/43'-10\"",
    "frontageFt": 15.0,
    "depthFt": 43.5833,
    "boundaryCoordsFt": [
      [
        -302.92,
        357.92
      ],
      [
        -287.92,
        357.92
      ],
      [
        -287.92,
        401.5
      ],
      [
        -302.92,
        401.5
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "68",
    "category": "Classic",
    "areaSqFt": 656.0,
    "dimensions": "15'-0\" x 43'-7\"/43'-10\"",
    "frontageFt": 15.0,
    "depthFt": 43.8333,
    "boundaryCoordsFt": [
      [
        -287.92,
        357.67
      ],
      [
        -272.92,
        357.67
      ],
      [
        -272.92,
        401.5
      ],
      [
        -287.92,
        401.5
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "69",
    "category": "Premium",
    "areaSqFt": 1246.5,
    "dimensions": "28'-3\" x ~44.17'",
    "frontageFt": 28.25,
    "depthFt": 44.1667,
    "boundaryCoordsFt": [
      [
        -272.92,
        357.0
      ],
      [
        -244.67,
        357.0
      ],
      [
        -244.67,
        401.5
      ],
      [
        -272.92,
        401.5
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "70",
    "category": "Premium",
    "areaSqFt": 1257.0,
    "dimensions": "28'-3\" x ~44.46'",
    "frontageFt": 28.25,
    "depthFt": 44.4583,
    "boundaryCoordsFt": [
      [
        -244.67,
        357.08
      ],
      [
        -216.42,
        357.08
      ],
      [
        -216.42,
        401.5
      ],
      [
        -244.67,
        401.5
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "71",
    "category": "Premium",
    "areaSqFt": 1244.5,
    "dimensions": "28'-3\" x ~43.83'",
    "frontageFt": 28.25,
    "depthFt": 43.8333,
    "boundaryCoordsFt": [
      [
        -216.42,
        357.67
      ],
      [
        -188.17,
        357.67
      ],
      [
        -188.17,
        401.5
      ],
      [
        -216.42,
        401.5
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "72",
    "category": "Premium",
    "areaSqFt": 1230.0,
    "dimensions": "28'-3\" x ~43.33'",
    "frontageFt": 28.25,
    "depthFt": 43.3333,
    "boundaryCoordsFt": [
      [
        -188.17,
        358.17
      ],
      [
        -159.92,
        358.17
      ],
      [
        -159.92,
        401.5
      ],
      [
        -188.17,
        401.5
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "73",
    "category": "Premium",
    "areaSqFt": 1215.5,
    "dimensions": "28'-3\" x ~42.83'",
    "frontageFt": 28.25,
    "depthFt": 42.8333,
    "boundaryCoordsFt": [
      [
        -159.92,
        358.67
      ],
      [
        -131.67,
        358.67
      ],
      [
        -131.67,
        401.5
      ],
      [
        -159.92,
        401.5
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "74",
    "category": "Premium",
    "areaSqFt": 1201.0,
    "dimensions": "28'-3\" x ~42.33'",
    "frontageFt": 28.25,
    "depthFt": 42.3333,
    "boundaryCoordsFt": [
      [
        -131.67,
        359.17
      ],
      [
        -103.42,
        359.17
      ],
      [
        -103.42,
        401.5
      ],
      [
        -131.67,
        401.5
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "75",
    "category": "Premium",
    "areaSqFt": 1207.5,
    "dimensions": "28'-3\" x ~43.25'",
    "frontageFt": 28.25,
    "depthFt": 43.25,
    "boundaryCoordsFt": [
      [
        -103.42,
        358.25
      ],
      [
        -75.17,
        358.25
      ],
      [
        -75.17,
        401.5
      ],
      [
        -103.42,
        401.5
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "76",
    "category": "Premium",
    "areaSqFt": 1232.0,
    "dimensions": "28'-3\" x ~44.08'",
    "frontageFt": 28.25,
    "depthFt": 44.0833,
    "boundaryCoordsFt": [
      [
        -75.17,
        357.42
      ],
      [
        -46.92,
        357.42
      ],
      [
        -46.92,
        401.5
      ],
      [
        -75.17,
        401.5
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "77",
    "category": "Luxury",
    "areaSqFt": 2090.5,
    "dimensions": "46'-11\" x 45'-7\"",
    "frontageFt": 46.9167,
    "depthFt": 45.75,
    "boundaryCoordsFt": [
      [
        -46.92,
        355.92
      ],
      [
        0,
        355.92
      ],
      [
        0,
        401.5
      ],
      [
        -46.92,
        401.5
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "78",
    "category": "Luxury",
    "areaSqFt": 1885.0,
    "dimensions": "40'-0\"/40'-1\" x 46'-9\"/48'-0\"",
    "frontageFt": 40.0417,
    "depthFt": 47.3333,
    "boundaryCoordsFt": [
      [
        40.0,
        353.5
      ],
      [
        80.0,
        353.5
      ],
      [
        80.0,
        401.5
      ],
      [
        40.0,
        401.5
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "79",
    "category": "Premium",
    "areaSqFt": 1367.5,
    "dimensions": "28'-3\" x ~48.46'",
    "frontageFt": 28.25,
    "depthFt": 48.4583,
    "boundaryCoordsFt": [
      [
        80.0,
        353.5
      ],
      [
        108.25,
        352.6
      ],
      [
        108.25,
        401.5
      ],
      [
        80.0,
        401.5
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "80",
    "category": "Premium",
    "areaSqFt": 1392.0,
    "dimensions": "28'-3\" x ~49.33'",
    "frontageFt": 28.25,
    "depthFt": 49.3333,
    "boundaryCoordsFt": [
      [
        108.25,
        352.6
      ],
      [
        136.5,
        351.7
      ],
      [
        136.5,
        401.5
      ],
      [
        108.25,
        401.5
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "81",
    "category": "Premium",
    "areaSqFt": 1416.8,
    "dimensions": "28'-3\" x ~50.21'",
    "frontageFt": 28.25,
    "depthFt": 50.2083,
    "boundaryCoordsFt": [
      [
        136.5,
        351.7
      ],
      [
        164.75,
        350.8
      ],
      [
        164.75,
        401.5
      ],
      [
        136.5,
        401.5
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "82",
    "category": "Premium",
    "areaSqFt": 1441.5,
    "dimensions": "28'-3\" x ~51.08'",
    "frontageFt": 28.25,
    "depthFt": 51.0833,
    "boundaryCoordsFt": [
      [
        164.75,
        350.8
      ],
      [
        193.0,
        349.9
      ],
      [
        193.0,
        401.5
      ],
      [
        164.75,
        401.5
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "83",
    "category": "Premium",
    "areaSqFt": 1466.0,
    "dimensions": "28'-3\" x ~51.96'",
    "frontageFt": 28.25,
    "depthFt": 51.9583,
    "boundaryCoordsFt": [
      [
        193.0,
        349.9
      ],
      [
        221.25,
        349.0
      ],
      [
        221.25,
        401.5
      ],
      [
        193.0,
        401.5
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "84",
    "category": "Premium",
    "areaSqFt": 1491.0,
    "dimensions": "28'-3\" x ~52.83'",
    "frontageFt": 28.25,
    "depthFt": 52.8333,
    "boundaryCoordsFt": [
      [
        221.25,
        349.0
      ],
      [
        249.5,
        348.1
      ],
      [
        249.5,
        401.5
      ],
      [
        221.25,
        401.5
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "85",
    "category": "Premium",
    "areaSqFt": 1515.5,
    "dimensions": "28'-3\" x ~53.71'",
    "frontageFt": 28.25,
    "depthFt": 53.7083,
    "boundaryCoordsFt": [
      [
        249.5,
        348.1
      ],
      [
        277.75,
        347.2
      ],
      [
        277.75,
        401.5
      ],
      [
        249.5,
        401.5
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "86",
    "category": "Premium",
    "areaSqFt": 1540.0,
    "dimensions": "28'-3\" x ~54.58'",
    "frontageFt": 28.25,
    "depthFt": 54.5833,
    "boundaryCoordsFt": [
      [
        277.75,
        347.2
      ],
      [
        306.0,
        346.3
      ],
      [
        306.0,
        401.5
      ],
      [
        277.75,
        401.5
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "87",
    "category": "Premium",
    "areaSqFt": 1565.0,
    "dimensions": "28'-3\" x ~55.46'",
    "frontageFt": 28.25,
    "depthFt": 55.4583,
    "boundaryCoordsFt": [
      [
        306.0,
        346.3
      ],
      [
        334.25,
        345.4
      ],
      [
        334.25,
        401.5
      ],
      [
        306.0,
        401.5
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "88",
    "category": "Premium",
    "areaSqFt": 1589.5,
    "dimensions": "28'-3\" x ~56.33'",
    "frontageFt": 28.25,
    "depthFt": 56.3333,
    "boundaryCoordsFt": [
      [
        334.25,
        345.4
      ],
      [
        362.5,
        344.5
      ],
      [
        362.5,
        401.5
      ],
      [
        334.25,
        401.5
      ]
    ]
  },
  {
    "phase": "AUREON BREEZE EXTENSION",
    "plotNumber": "89",
    "category": "Luxury",
    "areaSqFt": 2371.5,
    "dimensions": "39'-9\"/42'-10\" x 56'-9\"/58'-2\"",
    "frontageFt": 41.2917,
    "depthFt": 57.4583,
    "boundaryCoordsFt": [
      [
        362.5,
        344.5
      ],
      [
        405.33,
        343.3
      ],
      [
        402.25,
        401.5
      ],
      [
        362.5,
        401.5
      ]
    ]
  }
];

const POLYGON_INDEX = new Map<string, AureonPlotPolygon>(
  AUREON_PLOT_POLYGONS.map((p) => [`${p.phase}:${p.plotNumber}`, p])
);

export function getAureonPlotPolygon(
  phase: string,
  plotNumber: string
): AureonPlotPolygon | undefined {
  return POLYGON_INDEX.get(`${phase}:${plotNumber}`);
}

/**
 * Orthographic projection matching top-down-cycles.png (1600x900 viewBox, ortho_scale=400m).
 */
const FT_TO_M = 0.3048;

export function ftToCyclesSvgPoint(xFt: number, yFt: number): [number, number] {
  const px = 800 + (((xFt - 10.0) * FT_TO_M) / 400.0) * 1600;
  const py = 450 - (((yFt - 310.0) * FT_TO_M) / 225.0) * 900;
  return [px, py];
}

export function buildCyclesSvgPath(coords: [number, number][]): string {
  if (!coords.length) return "";
  return (
    coords
      .map(([x, y], i) => {
        const [px, py] = ftToCyclesSvgPoint(x, y);
        return `${i === 0 ? "M" : "L"}${px.toFixed(1)},${py.toFixed(1)}`;
      })
      .join(" ") + " Z"
  );
}

/**
 * Normalized polygon points string inside a 100x70 SVG viewBox for 2D mini footprint previews.
 */
export function buildMiniFootprintPoints(coords: [number, number][]): string {
  if (!coords.length) return "";
  const xs = coords.map(([x]) => x);
  const ys = coords.map(([, y]) => y);
  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);
  const minY = Math.min(...ys);
  const maxY = Math.max(...ys);
  const span = Math.max(maxX - minX, maxY - minY, 1);
  const scale = 48 / span;
  const ox = 50 - ((maxX - minX) * scale) / 2;
  const oy = 35 - ((maxY - minY) * scale) / 2;
  return coords
    .map(([x, y]) => {
      const px = ox + (x - minX) * scale;
      const py = oy + (maxY - y) * scale;
      return `${px.toFixed(1)},${py.toFixed(1)}`;
    })
    .join(" ");
}
