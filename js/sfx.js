import { ZZFX, zzfx } from "zzfx";

// you can use https://killedbyapixel.github.io/ZzFX/ to generate sfx

export const playExplosionSFX = () => {
  if (Math.random() >= 0.5) {
    zzfx(
      ...[
        1.01,
        ,
        690,
        0.02,
        0.3,
        0.55,
        4,
        3.03,
        0.8,
        ,
        ,
        ,
        ,
        1.8,
        ,
        0.2,
        ,
        0.5,
        0.12,
        0.11,
      ],
    );
  } else {
    zzfx(
      ...[
        1.02,
        ,
        203,
        0.05,
        0.06,
        0.52,
        2,
        4.16,
        0.3,
        0.4,
        ,
        ,
        ,
        1.7,
        ,
        0.4,
        ,
        0.32,
        0.14,
      ],
    );
  }
};

export const playPickupSoundPaddleExtension = () => {
  zzfx(
    ...[
      1.17,
      ,
      28,
      0.03,
      0.04,
      0.08,
      ,
      0.52,
      9.3,
      1.3,
      ,
      ,
      ,
      1,
      ,
      ,
      0.01,
      0.9,
      0.07,
    ],
  );
};

export const playPickupSoundExtraLife = () => {
  zzfx(
    ...[
      1.04,
      ,
      53,
      ,
      0.27,
      0.47,
      2,
      1.9,
      ,
      ,
      ,
      ,
      0.08,
      0.1,
      ,
      0.2,
      ,
      0.64,
      0.21,
      0.09,
    ],
  );
};

export const playPickupSoundBonusScore = () => {
  zzfx(...[, , 1532, , 0.08, 0.15, , 1.51, , , , , , , , , , 0.53, 0.02]);
};
