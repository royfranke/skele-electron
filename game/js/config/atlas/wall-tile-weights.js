// Our custom tile mapping with:
// - Single index for putTileAt
// - Array of weights for weightedRandomize
// - Array or 2D array for putTilesAt
const TILE_WEIGHTS = {
  BLANK: 0,
  WALLPAPER: {
    FILL_: {
                            },
    BLUE_STRIPED_: {
          TOP_:
          [{
            index: [1, 2, 3],
            weight: 1
          }],
              MID_:
          [{
            index: [4, 5, 6],
            weight: 1
          }],
              LOWER_:
          [{
            index: [7, 8, 9],
            weight: 1
          }],
        },
    STRIPED_GRAY_CREAM_: {
          TOP_:
          [{
            index: [10, 11, 12],
            weight: 1
          }],
              MID_:
          [{
            index: [13, 14, 15],
            weight: 1
          }],
              LOWER_:
          [{
            index: [16, 17, 18],
            weight: 1
          }],
        },
},
  PAINT: {
    GREEN_PURPLE_: {
          TOP_:
          [{
            index: [19, 20, 21],
            weight: 1
          }],
              MID_:
          [{
            index: [22, 23, 24],
            weight: 1
          }],
              LOWER_:
          [{
            index: [25, 26, 27],
            weight: 1
          }],
        },
    GRAY_WORN_: {
          TOP_:
          [{
            index: [28, 29, 30],
            weight: 1
          }],
              MID_:
          [{
            index: [31, 32, 33],
            weight: 1
          }],
              LOWER_:
          [{
            index: [34, 35, 36],
            weight: 1
          }],
        },
    WHITE_WORN_: {
          TOP_:
          [{
            index: [37, 38, 39],
            weight: 1
          }],
              MID_:
          [{
            index: [40, 41, 42],
            weight: 1
          }],
              LOWER_:
          [{
            index: [43, 44, 45],
            weight: 1
          }],
        },
    PURPLE_WORN_LIGHT_: {
          TOP_:
          [{
            index: [46, 47, 48],
            weight: 1
          }],
              MID_:
          [{
            index: [49, 50, 51],
            weight: 1
          }],
              LOWER_:
          [{
            index: [52, 53, 54],
            weight: 1
          }],
        },
    BLUE_WORN_LIGHT_: {
          TOP_:
          [{
            index: [55, 56, 57],
            weight: 1
          }],
              MID_:
          [{
            index: [58, 59, 60],
            weight: 1
          }],
              LOWER_:
          [{
            index: [61, 62, 63],
            weight: 1
          }],
        },
    YELLOW_DINGY_LIGHT_: {
          TOP_:
          [{
            index: [64, 65, 66],
            weight: 1
          }],
              MID_:
          [{
            index: [67, 68, 69],
            weight: 1
          }],
              LOWER_:
          [{
            index: [70, 71, 72],
            weight: 1
          }],
        },
    DARK_GREEN_WORN_: {
          TOP_:
          [{
            index: [73, 74, 75],
            weight: 1
          }],
              MID_:
          [{
            index: [76, 77, 78],
            weight: 1
          }],
              LOWER_:
          [{
            index: [79, 80, 81],
            weight: 1
          }],
        },
    PINK_WORN_: {
          TOP_:
          [{
            index: [82, 83, 84],
            weight: 1
          }],
              MID_:
          [{
            index: [85, 86, 87],
            weight: 1
          }],
              LOWER_:
          [{
            index: [88, 89, 90],
            weight: 1
          }],
        },
},
  CEMENT: {
    GRAY_: {
        TOP_LEFT_:
          [{
            index: [91],
            weight: 1
          }],
        TOP_:
          [{
            index: [92, 93],
            weight: 1
          }],
        TOP_RIGHT_:
          [{
            index: [94],
            weight: 1
          }],
          MID_LEFT_:
          [{
            index: [95],
            weight: 1
          }],
        MID_:
          [{
            index: [96, 97],
            weight: 1
          }],
        MID_RIGHT_:
          [{
            index: [98],
            weight: 1
          }],
          LOWER_LEFT_:
          [{
            index: [99],
            weight: 1
          }],
        LOWER_:
          [{
            index: [100, 101],
            weight: 1
          }],
        LOWER_RIGHT_:
          [{
            index: [102],
            weight: 1
          }],
      },
    FILL_: {
                            },
    RED_YELLOW_WORN_: {
        TOP_LEFT_:
          [{
            index: [103],
            weight: 1
          }],
        TOP_:
          [{
            index: [104, 105, 106],
            weight: 1
          }],
        TOP_RIGHT_:
          [{
            index: [107],
            weight: 1
          }],
          MID_LEFT_:
          [{
            index: [108],
            weight: 1
          }],
        MID_:
          [{
            index: [109, 110, 111],
            weight: 1
          }],
        MID_RIGHT_:
          [{
            index: [112],
            weight: 1
          }],
          LOWER_LEFT_:
          [{
            index: [113],
            weight: 1
          }],
        LOWER_:
          [{
            index: [114, 115, 116],
            weight: 1
          }],
        LOWER_RIGHT_:
          [{
            index: [117],
            weight: 1
          }],
      },
    GREEN_WORN_: {
        TOP_LEFT_:
          [{
            index: [118],
            weight: 1
          }],
        TOP_:
          [{
            index: [119, 120, 121, 122],
            weight: 1
          }],
        TOP_RIGHT_:
          [{
            index: [123],
            weight: 1
          }],
          MID_LEFT_:
          [{
            index: [124],
            weight: 1
          }],
        MID_:
          [{
            index: [125, 126, 127, 128],
            weight: 1
          }],
        MID_RIGHT_:
          [{
            index: [129],
            weight: 1
          }],
          LOWER_LEFT_:
          [{
            index: [130],
            weight: 1
          }],
        LOWER_:
          [{
            index: [131, 132, 133, 134],
            weight: 1
          }],
        LOWER_RIGHT_:
          [{
            index: [135],
            weight: 1
          }],
      },
    BLUE_WORN_: {
        TOP_LEFT_:
          [{
            index: [136],
            weight: 1
          }],
        TOP_:
          [{
            index: [137, 138, 139, 140],
            weight: 1
          }],
        TOP_RIGHT_:
          [{
            index: [141],
            weight: 1
          }],
          MID_LEFT_:
          [{
            index: [142],
            weight: 1
          }],
        MID_:
          [{
            index: [143, 144, 145, 146],
            weight: 1
          }],
        MID_RIGHT_:
          [{
            index: [147],
            weight: 1
          }],
          LOWER_LEFT_:
          [{
            index: [148],
            weight: 1
          }],
        LOWER_:
          [{
            index: [149, 150, 151, 152],
            weight: 1
          }],
        LOWER_RIGHT_:
          [{
            index: [153],
            weight: 1
          }],
      },
},
  STUDS: {
},
  PANELS: {
    DARK_WOOD_VERTICAL_: {
          TOP_:
          [{
            index: [154, 155, 156],
            weight: 1
          }],
              MID_:
          [{
            index: [157, 158, 159],
            weight: 1
          }],
              LOWER_:
          [{
            index: [160, 161, 162],
            weight: 1
          }],
        },
    WHITE_WOOD_VERTICAL_: {
          TOP_:
          [{
            index: [163, 164, 165],
            weight: 1
          }],
              MID_:
          [{
            index: [166, 167, 168],
            weight: 1
          }],
              LOWER_:
          [{
            index: [169, 170, 171],
            weight: 1
          }],
        },
},
  TILE: {
    FILL_: {
                            },
},
  WAINSCOTING: {
    FILL_: {
                            },
},
  BRICK: {
    YELLOW_CEMENT_: {
        TOP_LEFT_:
          [{
            index: [172],
            weight: 1
          }],
        TOP_:
          [{
            index: [173, 174],
            weight: 1
          }],
        TOP_RIGHT_:
          [{
            index: [175],
            weight: 1
          }],
          MID_LEFT_:
          [{
            index: [176],
            weight: 1
          }],
        MID_:
          [{
            index: [177, 178],
            weight: 1
          }],
        MID_RIGHT_:
          [{
            index: [179],
            weight: 1
          }],
          LOWER_LEFT_:
          [{
            index: [180],
            weight: 1
          }],
        LOWER_:
          [{
            index: [181, 182],
            weight: 1
          }],
        LOWER_RIGHT_:
          [{
            index: [183],
            weight: 1
          }],
      },
    RED_CEMENT_: {
        TOP_LEFT_:
          [{
            index: [184],
            weight: 1
          }],
        TOP_:
          [{
            index: [185, 186],
            weight: 1
          }],
        TOP_RIGHT_:
          [{
            index: [187],
            weight: 1
          }],
          MID_LEFT_:
          [{
            index: [188],
            weight: 1
          }],
        MID_:
          [{
            index: [189, 190],
            weight: 1
          }],
        MID_RIGHT_:
          [{
            index: [191],
            weight: 1
          }],
          LOWER_LEFT_:
          [{
            index: [192],
            weight: 1
          }],
        LOWER_:
          [{
            index: [193, 194],
            weight: 1
          }],
        LOWER_RIGHT_:
          [{
            index: [195],
            weight: 1
          }],
      },
    WHITE_CEMENT_: {
        TOP_LEFT_:
          [{
            index: [196],
            weight: 1
          }],
        TOP_:
          [{
            index: [197, 198],
            weight: 1
          }],
        TOP_RIGHT_:
          [{
            index: [199],
            weight: 1
          }],
          MID_LEFT_:
          [{
            index: [200],
            weight: 1
          }],
        MID_:
          [{
            index: [201, 202],
            weight: 1
          }],
        MID_RIGHT_:
          [{
            index: [203],
            weight: 1
          }],
          LOWER_LEFT_:
          [{
            index: [204],
            weight: 1
          }],
        LOWER_:
          [{
            index: [205, 206],
            weight: 1
          }],
        LOWER_RIGHT_:
          [{
            index: [207],
            weight: 1
          }],
      },
    GRAY_CEMENT_: {
        TOP_LEFT_:
          [{
            index: [208],
            weight: 1
          }],
        TOP_:
          [{
            index: [209, 210],
            weight: 1
          }],
        TOP_RIGHT_:
          [{
            index: [211],
            weight: 1
          }],
          MID_LEFT_:
          [{
            index: [212],
            weight: 1
          }],
        MID_:
          [{
            index: [213, 214],
            weight: 1
          }],
        MID_RIGHT_:
          [{
            index: [215],
            weight: 1
          }],
          LOWER_LEFT_:
          [{
            index: [216],
            weight: 1
          }],
        LOWER_:
          [{
            index: [217, 218],
            weight: 1
          }],
        LOWER_RIGHT_:
          [{
            index: [219],
            weight: 1
          }],
      },
    CEMENT_STONE_: {
        TOP_LEFT_:
          [{
            index: [220],
            weight: 1
          }],
        TOP_:
          [{
            index: [221, 222],
            weight: 1
          }],
        TOP_RIGHT_:
          [{
            index: [223],
            weight: 1
          }],
          MID_LEFT_:
          [{
            index: [224],
            weight: 1
          }],
        MID_:
          [{
            index: [225, 226],
            weight: 1
          }],
        MID_RIGHT_:
          [{
            index: [227],
            weight: 1
          }],
          LOWER_LEFT_:
          [{
            index: [228],
            weight: 1
          }],
        LOWER_:
          [{
            index: [229, 230],
            weight: 1
          }],
        LOWER_RIGHT_:
          [{
            index: [231],
            weight: 1
          }],
      },
    BROWN_CEMENT_: {
        TOP_LEFT_:
          [{
            index: [232],
            weight: 1
          }],
        TOP_:
          [{
            index: [233, 234],
            weight: 1
          }],
        TOP_RIGHT_:
          [{
            index: [235],
            weight: 1
          }],
          MID_LEFT_:
          [{
            index: [236],
            weight: 1
          }],
        MID_:
          [{
            index: [237, 238],
            weight: 1
          }],
        MID_RIGHT_:
          [{
            index: [239],
            weight: 1
          }],
          LOWER_LEFT_:
          [{
            index: [240],
            weight: 1
          }],
        LOWER_:
          [{
            index: [241, 242],
            weight: 1
          }],
        LOWER_RIGHT_:
          [{
            index: [243],
            weight: 1
          }],
      },
    RED_WEATHERED_: {
        TOP_LEFT_:
          [{
            index: [262],
            weight: 1
          }],
        TOP_:
          [{
            index: [263, 264, 265, 266],
            weight: 1
          }],
        TOP_RIGHT_:
          [{
            index: [267],
            weight: 1
          }],
          MID_LEFT_:
          [{
            index: [268, 270],
            weight: 1
          }],
        MID_:
          [{
            index: [244, 245, 246, 247, 248, 249, 250, 251, 252, 253, 254, 255, 256, 257, 258, 259, 260, 261],
            weight: 1
          }],
        MID_RIGHT_:
          [{
            index: [269, 271],
            weight: 1
          }],
          LOWER_LEFT_:
          [{
            index: [358],
            weight: 1
          }],
        LOWER_:
          [{
            index: [359, 360, 361, 362],
            weight: 1
          }],
        LOWER_RIGHT_:
          [{
            index: [363],
            weight: 1
          }],
      },
    RED_COMMERCIAL_: {
        TOP_LEFT_:
          [{
            index: [287],
            weight: 1
          }],
        TOP_:
          [{
            index: [288, 289, 290],
            weight: 1
          }],
        TOP_RIGHT_:
          [{
            index: [291],
            weight: 1
          }],
          MID_LEFT_:
          [{
            index: [272, 277],
            weight: 1
          }],
        MID_:
          [{
            index: [273, 274, 275, 278, 279, 280],
            weight: 1
          }],
        MID_RIGHT_:
          [{
            index: [276, 281],
            weight: 1
          }],
          LOWER_LEFT_:
          [{
            index: [282],
            weight: 1
          }],
        LOWER_:
          [{
            index: [283, 284, 285],
            weight: 1
          }],
        LOWER_RIGHT_:
          [{
            index: [286],
            weight: 1
          }],
      },
    YELLOW_COMMERCIAL_: {
        TOP_LEFT_:
          [{
            index: [292],
            weight: 1
          }],
        TOP_:
          [{
            index: [293, 294, 295],
            weight: 1
          }],
        TOP_RIGHT_:
          [{
            index: [296],
            weight: 1
          }],
          MID_LEFT_:
          [{
            index: [297, 302],
            weight: 1
          }],
        MID_:
          [{
            index: [298, 299, 300, 303, 304, 305],
            weight: 1
          }],
        MID_RIGHT_:
          [{
            index: [301, 306],
            weight: 1
          }],
          LOWER_LEFT_:
          [{
            index: [307],
            weight: 1
          }],
        LOWER_:
          [{
            index: [308, 309, 310],
            weight: 1
          }],
        LOWER_RIGHT_:
          [{
            index: [311],
            weight: 1
          }],
      },
    BLACK_COMMERCIAL_: {
        TOP_LEFT_:
          [{
            index: [312],
            weight: 1
          }],
        TOP_:
          [{
            index: [313, 314, 315],
            weight: 1
          }],
        TOP_RIGHT_:
          [{
            index: [316],
            weight: 1
          }],
          MID_LEFT_:
          [{
            index: [317, 322],
            weight: 1
          }],
        MID_:
          [{
            index: [318, 319, 320, 323, 324, 325],
            weight: 1
          }],
        MID_RIGHT_:
          [{
            index: [321, 326],
            weight: 1
          }],
          LOWER_LEFT_:
          [{
            index: [327],
            weight: 1
          }],
        LOWER_:
          [{
            index: [328, 329, 330],
            weight: 1
          }],
        LOWER_RIGHT_:
          [{
            index: [331],
            weight: 1
          }],
      },
    BLUE_COMMERCIAL_: {
        TOP_LEFT_:
          [{
            index: [332],
            weight: 1
          }],
        TOP_:
          [{
            index: [333, 334, 335],
            weight: 1
          }],
        TOP_RIGHT_:
          [{
            index: [336],
            weight: 1
          }],
          MID_LEFT_:
          [{
            index: [337, 342],
            weight: 1
          }],
        MID_:
          [{
            index: [338, 339, 340, 343, 344, 345],
            weight: 1
          }],
        MID_RIGHT_:
          [{
            index: [341, 346],
            weight: 1
          }],
          LOWER_LEFT_:
          [{
            index: [347],
            weight: 1
          }],
        LOWER_:
          [{
            index: [348, 349, 350],
            weight: 1
          }],
        LOWER_RIGHT_:
          [{
            index: [351],
            weight: 1
          }],
      },
    FILL_: {
                            },
    YELLOW_WEATHERED_: {
                        LOWER_LEFT_:
          [{
            index: [352],
            weight: 1
          }],
        LOWER_:
          [{
            index: [353, 354, 355, 356],
            weight: 1
          }],
        LOWER_RIGHT_:
          [{
            index: [357],
            weight: 1
          }],
      },
    GRAY_COMMERCIAL_: {
        TOP_LEFT_:
          [{
            index: [364],
            weight: 1
          }],
        TOP_:
          [{
            index: [365, 366, 367],
            weight: 1
          }],
        TOP_RIGHT_:
          [{
            index: [368],
            weight: 1
          }],
          MID_LEFT_:
          [{
            index: [369, 374],
            weight: 1
          }],
        MID_:
          [{
            index: [370, 371, 372, 375, 376, 377],
            weight: 1
          }],
        MID_RIGHT_:
          [{
            index: [373, 378],
            weight: 1
          }],
          LOWER_LEFT_:
          [{
            index: [379],
            weight: 1
          }],
        LOWER_:
          [{
            index: [380, 381, 382],
            weight: 1
          }],
        LOWER_RIGHT_:
          [{
            index: [383],
            weight: 1
          }],
      },
},
  STONE: {
},
  STUCCO: {
    YELLOW_WORN_: {
        TOP_LEFT_:
          [{
            index: [384],
            weight: 1
          }],
        TOP_:
          [{
            index: [385, 386, 387, 388],
            weight: 1
          }],
        TOP_RIGHT_:
          [{
            index: [389],
            weight: 1
          }],
          MID_LEFT_:
          [{
            index: [390],
            weight: 1
          }],
        MID_:
          [{
            index: [391, 392, 393, 394],
            weight: 1
          }],
        MID_RIGHT_:
          [{
            index: [395],
            weight: 1
          }],
          LOWER_LEFT_:
          [{
            index: [396],
            weight: 1
          }],
        LOWER_:
          [{
            index: [397, 398, 399, 400],
            weight: 1
          }],
        LOWER_RIGHT_:
          [{
            index: [401],
            weight: 1
          }],
      },
},
  BORDER: {
    SECTIONED_: {
        TOP_LEFT_:
          [{
            index: [413],
            weight: 1
          }],
          TOP_RIGHT_:
          [{
            index: [414],
            weight: 1
          }],
          MID_LEFT_:
          [{
            index: [415],
            weight: 1
          }],
          MID_RIGHT_:
          [{
            index: [416],
            weight: 1
          }],
          LOWER_LEFT_:
          [{
            index: [402],
            weight: 1
          }],
          LOWER_RIGHT_:
          [{
            index: [403],
            weight: 1
          }],
      },
    TOPVIEW_: {
        TOP_LEFT_:
          [{
            index: [404],
            weight: 1
          }],
        TOP_:
          [{
            index: [405, 408, 411],
            weight: 1
          }],
        TOP_RIGHT_:
          [{
            index: [406],
            weight: 1
          }],
          MID_LEFT_:
          [{
            index: [407],
            weight: 1
          }],
          MID_RIGHT_:
          [{
            index: [409],
            weight: 1
          }],
          LOWER_LEFT_:
          [{
            index: [410],
            weight: 1
          }],
          LOWER_RIGHT_:
          [{
            index: [412],
            weight: 1
          }],
      },
    SECTIONED_CEMENT_: {
                          LOWER_:
          [{
            index: [417, 418, 419],
            weight: 1
          }],
        },
    SECTIONED_CARPET_: {
                          LOWER_:
          [{
            index: [420, 421, 422],
            weight: 1
          }],
        },
    SECTIONED_TILE_: {
                          LOWER_:
          [{
            index: [423, 424, 425],
            weight: 1
          }],
        },
    SECTIONED_PLANK_: {
                          LOWER_:
          [{
            index: [426, 427, 428],
            weight: 1
          }],
        },
},
  SIDING: {
    BLUE_WOOD_: {
        TOP_LEFT_:
          [{
            index: [429],
            weight: 1
          }],
        TOP_:
          [{
            index: [430, 431, 432, 433],
            weight: 1
          }],
        TOP_RIGHT_:
          [{
            index: [434],
            weight: 1
          }],
          MID_LEFT_:
          [{
            index: [435],
            weight: 1
          }],
        MID_:
          [{
            index: [436, 437, 438, 439],
            weight: 1
          }],
        MID_RIGHT_:
          [{
            index: [440],
            weight: 1
          }],
          LOWER_LEFT_:
          [{
            index: [441],
            weight: 1
          }],
        LOWER_:
          [{
            index: [442, 443, 444, 445],
            weight: 1
          }],
        LOWER_RIGHT_:
          [{
            index: [446],
            weight: 1
          }],
      },
    GRAY_WOOD_: {
        TOP_LEFT_:
          [{
            index: [447],
            weight: 1
          }],
        TOP_:
          [{
            index: [448, 449, 450, 451],
            weight: 1
          }],
        TOP_RIGHT_:
          [{
            index: [452],
            weight: 1
          }],
          MID_LEFT_:
          [{
            index: [453],
            weight: 1
          }],
        MID_:
          [{
            index: [454, 455, 456, 457],
            weight: 1
          }],
        MID_RIGHT_:
          [{
            index: [458],
            weight: 1
          }],
          LOWER_LEFT_:
          [{
            index: [459],
            weight: 1
          }],
        LOWER_:
          [{
            index: [460, 461, 462, 463],
            weight: 1
          }],
        LOWER_RIGHT_:
          [{
            index: [464],
            weight: 1
          }],
      },
    ORANGE_WOOD_: {
        TOP_LEFT_:
          [{
            index: [465],
            weight: 1
          }],
        TOP_:
          [{
            index: [466, 467, 468, 469],
            weight: 1
          }],
        TOP_RIGHT_:
          [{
            index: [470],
            weight: 1
          }],
          MID_LEFT_:
          [{
            index: [471],
            weight: 1
          }],
        MID_:
          [{
            index: [472, 473, 474, 475],
            weight: 1
          }],
        MID_RIGHT_:
          [{
            index: [476],
            weight: 1
          }],
          LOWER_LEFT_:
          [{
            index: [477],
            weight: 1
          }],
        LOWER_:
          [{
            index: [478, 479, 480, 481],
            weight: 1
          }],
        LOWER_RIGHT_:
          [{
            index: [482],
            weight: 1
          }],
      },
    PURPLE_WOOD_: {
        TOP_LEFT_:
          [{
            index: [483],
            weight: 1
          }],
        TOP_:
          [{
            index: [484, 485, 486, 487],
            weight: 1
          }],
        TOP_RIGHT_:
          [{
            index: [488],
            weight: 1
          }],
          MID_LEFT_:
          [{
            index: [489],
            weight: 1
          }],
        MID_:
          [{
            index: [490, 491, 492, 493],
            weight: 1
          }],
        MID_RIGHT_:
          [{
            index: [494],
            weight: 1
          }],
          LOWER_LEFT_:
          [{
            index: [495],
            weight: 1
          }],
        LOWER_:
          [{
            index: [496, 497, 498, 499],
            weight: 1
          }],
        LOWER_RIGHT_:
          [{
            index: [500],
            weight: 1
          }],
      },
    YELLOW_WOOD_: {
        TOP_LEFT_:
          [{
            index: [501],
            weight: 1
          }],
        TOP_:
          [{
            index: [502, 503, 504, 505],
            weight: 1
          }],
        TOP_RIGHT_:
          [{
            index: [506],
            weight: 1
          }],
          MID_LEFT_:
          [{
            index: [507],
            weight: 1
          }],
        MID_:
          [{
            index: [508, 509, 510, 511],
            weight: 1
          }],
        MID_RIGHT_:
          [{
            index: [512],
            weight: 1
          }],
          LOWER_LEFT_:
          [{
            index: [513],
            weight: 1
          }],
        LOWER_:
          [{
            index: [514, 515, 516, 517],
            weight: 1
          }],
        LOWER_RIGHT_:
          [{
            index: [518],
            weight: 1
          }],
      },
    GREEN_DARK_WOOD_: {
        TOP_LEFT_:
          [{
            index: [519],
            weight: 1
          }],
        TOP_:
          [{
            index: [520, 521, 522, 523],
            weight: 1
          }],
        TOP_RIGHT_:
          [{
            index: [524],
            weight: 1
          }],
          MID_LEFT_:
          [{
            index: [525],
            weight: 1
          }],
        MID_:
          [{
            index: [526, 527, 528, 529],
            weight: 1
          }],
        MID_RIGHT_:
          [{
            index: [530],
            weight: 1
          }],
          LOWER_LEFT_:
          [{
            index: [531],
            weight: 1
          }],
        LOWER_:
          [{
            index: [532, 533, 534, 535],
            weight: 1
          }],
        LOWER_RIGHT_:
          [{
            index: [536],
            weight: 1
          }],
      },
    WHITE_WOOD_: {
        TOP_LEFT_:
          [{
            index: [537],
            weight: 1
          }],
        TOP_:
          [{
            index: [538, 539, 540, 541],
            weight: 1
          }],
        TOP_RIGHT_:
          [{
            index: [542],
            weight: 1
          }],
          MID_LEFT_:
          [{
            index: [543],
            weight: 1
          }],
        MID_:
          [{
            index: [544, 545, 546, 547],
            weight: 1
          }],
        MID_RIGHT_:
          [{
            index: [548],
            weight: 1
          }],
          LOWER_LEFT_:
          [{
            index: [549],
            weight: 1
          }],
        LOWER_:
          [{
            index: [550, 551, 552, 553],
            weight: 1
          }],
        LOWER_RIGHT_:
          [{
            index: [554],
            weight: 1
          }],
      },
    RED_WOOD_: {
        TOP_LEFT_:
          [{
            index: [555],
            weight: 1
          }],
        TOP_:
          [{
            index: [556, 557, 558, 559],
            weight: 1
          }],
        TOP_RIGHT_:
          [{
            index: [560],
            weight: 1
          }],
          MID_LEFT_:
          [{
            index: [561],
            weight: 1
          }],
        MID_:
          [{
            index: [562, 563, 564, 565],
            weight: 1
          }],
        MID_RIGHT_:
          [{
            index: [566],
            weight: 1
          }],
          LOWER_LEFT_:
          [{
            index: [567],
            weight: 1
          }],
        LOWER_:
          [{
            index: [568, 569, 570, 571],
            weight: 1
          }],
        LOWER_RIGHT_:
          [{
            index: [572],
            weight: 1
          }],
      },
    GREEN_WEATHERED_WOOD_: {
        TOP_LEFT_:
          [{
            index: [573],
            weight: 1
          }],
        TOP_:
          [{
            index: [574, 575, 576, 577],
            weight: 1
          }],
        TOP_RIGHT_:
          [{
            index: [578],
            weight: 1
          }],
          MID_LEFT_:
          [{
            index: [579],
            weight: 1
          }],
        MID_:
          [{
            index: [580, 581, 582, 583],
            weight: 1
          }],
        MID_RIGHT_:
          [{
            index: [584],
            weight: 1
          }],
          LOWER_LEFT_:
          [{
            index: [585],
            weight: 1
          }],
        LOWER_:
          [{
            index: [586, 587, 588, 589],
            weight: 1
          }],
        LOWER_RIGHT_:
          [{
            index: [590],
            weight: 1
          }],
      },
    DARK_BLUE_WOOD_: {
        TOP_LEFT_:
          [{
            index: [591],
            weight: 1
          }],
        TOP_:
          [{
            index: [592, 593, 594, 595],
            weight: 1
          }],
        TOP_RIGHT_:
          [{
            index: [596],
            weight: 1
          }],
          MID_LEFT_:
          [{
            index: [597],
            weight: 1
          }],
        MID_:
          [{
            index: [598, 599, 600, 601],
            weight: 1
          }],
        MID_RIGHT_:
          [{
            index: [602],
            weight: 1
          }],
          LOWER_LEFT_:
          [{
            index: [603],
            weight: 1
          }],
        LOWER_:
          [{
            index: [604, 605, 606, 607],
            weight: 1
          }],
        LOWER_RIGHT_:
          [{
            index: [608],
            weight: 1
          }],
      },
},
  SHINGLES: {
    FILL_: {
                            },
},

};

export default TILE_WEIGHTS;
