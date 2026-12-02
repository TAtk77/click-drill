// Click drill screens. Build mode writes this file for you:
// use Download setup, then replace this file and push.
const SCREENS = [
 {
  "img": "images/screen2.png",
  "w": 1878,
  "h": 878,
  "prompts": [
   {
    "t": "Open the PVC tab.",
    "a": [
     [
      1456,
      118,
      106,
      46
     ]
    ]
   },
   {
    "t": "Click the PSVC tab.",
    "a": [
     [
      1338,
      118,
      112,
      46
     ]
    ]
   },
   {
    "t": "Click the morphology group with the most beats.",
    "a": [
     [
      1162,
      182,
      698,
      150
     ]
    ]
   },
   {
    "t": "Click the beat labeled V on the ECG strip.",
    "a": [
     [
      538,
      604,
      62,
      106
     ]
    ]
   },
   {
    "t": "Show the next example in Morphology 1.",
    "a": [
     [
      1612,
      184,
      26,
      26
     ]
    ]
   },
   {
    "t": "Click the ruler.",
    "a": [
     [
      1075,
      826,
      30,
      32
     ]
    ]
   },
   {
    "t": "Click the analysis view selector (now Morphology Analysis).",
    "a": [
     [
      1162,
      55,
      568,
      50
     ]
    ]
   },
   {
    "t": "Click the clock showing the cursor time.",
    "a": [
     [
      480,
      446,
      170,
      40
     ]
    ]
   }
  ]
 },
 {
  "type": "regions",
  "img": "images/strip1.png",
  "w": 1585,
  "h": 549,
  "prompts": [
   {
    "t": "Click every area of artifact on this strip.",
    "a": [
     [
      133,
      59,
      69,
      82
     ],
     [
      479,
      56,
      92,
      107
     ],
     [
      1152,
      49,
      88,
      76
     ],
     [
      1390,
      71,
      78,
      104
     ],
     [
      95,
      254,
      91,
      97
     ],
     [
      323,
      290,
      112,
      99
     ],
     [
      1015,
      426,
      118,
      70
     ]
    ]
   }
  ]
 },
 {
  "img": "images/50-120-1.png",
  "w": 1010,
  "h": 287,
  "prompts": [
   {
    "t": "Click the VE at 4 pm",
    "a": [
     [
      82,
      88,
      89,
      110
     ]
    ]
   },
   {
    "t": "Click 900 pm ",
    "a": [
     [
      273,
      240,
      72,
      27
     ]
    ]
   },
   {
    "t": "Click 0900 am",
    "a": [
     [
      742,
      239,
      91,
      32
     ]
    ]
   }
  ]
 },
 {
  "img": "images/CLC-38-251-g003.jpg",
  "w": 630,
  "h": 327,
  "prompts": [
   {
    "t": "Click the PVCs",
    "a": [
     [
      71,
      84,
      30,
      45
     ],
     [
      62,
      169,
      35,
      55
     ],
     [
      71,
      244,
      38,
      65
     ],
     [
      215,
      250,
      30,
      54
     ],
     [
      368,
      234,
      53,
      71
     ],
     [
      509,
      236,
      57,
      78
     ],
     [
      518,
      154,
      42,
      80
     ],
     [
      522,
      71,
      37,
      68
     ],
     [
      371,
      105,
      35,
      37
     ],
     [
      367,
      16,
      58,
      63
     ],
     [
      203,
      23,
      69,
      48
     ]
    ]
   }
  ],
  "type": "regions"
 },
 {
  "img": "images/images.jpg",
  "w": 634,
  "h": 315,
  "prompts": [
   {
    "t": "Click the VT on V1",
    "a": [
     [
      315,
      16,
      158,
      60
     ]
    ]
   },
   {
    "t": "Click the avL label",
    "a": [
     [
      163,
      122,
      24,
      15
     ]
    ]
   },
   {
    "t": "Click the V6 label",
    "a": [
     [
      468,
      202,
      18,
      16
     ]
    ]
   },
   {
    "t": "Click on Lead II at the bottom of the page",
    "a": [
     [
      12,
      257,
      618,
      45
     ]
    ]
   }
  ]
 },
 {
  "img": "images/50-115.png",
  "w": 1010,
  "h": 287,
  "prompts": [
   {
    "t": "Click every area of artifact on this strip.",
    "a": []
   }
  ],
  "type": "regions"
 },
 {
  "img": "images/istockphoto-2159996817-612x612.jpg",
  "w": 612,
  "h": 556,
  "prompts": [
   {
    "t": "Click every area of artifact on this strip.",
    "a": []
   }
  ],
  "type": "regions"
 },
 {
  "img": "images/istockphoto-2159996817-612x612.jpg",
  "w": 612,
  "h": 556,
  "prompts": [
   {
    "t": "Click the aorta",
    "a": [
     [
      387,
      100,
      50,
      19
     ]
    ]
   },
   {
    "t": "Click the left lung",
    "a": [
     [
      421,
      138,
      59,
      29
     ]
    ]
   },
   {
    "t": "Click the right lung",
    "a": [
     [
      23,
      218,
      147,
      113
     ]
    ]
   }
  ]
 }
];
