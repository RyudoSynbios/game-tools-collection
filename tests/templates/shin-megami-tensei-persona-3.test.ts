import test from "@playwright/test";

import {
  defaultTests,
  ejectFile,
  extractGameName,
  initPage,
  saveShouldBeRejected,
  snippet,
  type Test,
} from "../";

const game = extractGameName(import.meta.url);

test.beforeAll(async ({ browser }) => initPage(browser, `${game}/save-editor`));

test.beforeEach(async () => ejectFile());

test.describe(game, () => {
  defaultTests(game, ["playstation-2"]);

  test("should not load a deleted standard save", async () => {
    await saveShouldBeRejected(`${game}/playstation-2/deleted.ps2`);
  });

  // prettier-ignore
  const tests: Test[] = [
    // PlayStation 2
    ["should load a filled standard save (USA)"          , "playstation-2/filled.ps2"            , ["r|usa"             , 't|["Slot 3","Slot 16"]', "s|2", "c|0x8f$1", "c|0xe4$2", "i|PASS$1" , "w|QASS$1" , "c|0x90$1", "c|0xe5$2"]],
    ["should load a filled standard save (Japan)"        , "playstation-2/filled.ps2"            , ["r|the answer japan", 't|["Slot 9","Slot 11"]', "s|1", "c|0x6c$1", "c|0xe3$2", "i|28$2"   , "w|29$2"   , "c|0x8a$1", "c|0x01$2"]],
    ["should load a standard save (Europe)"              , "playstation-2/europe.ps2"            , [                      't|["Slot 14"]'         , "s|1", "c|0x66$1", "c|0x4a$2", "i|PASS$1" , "w|QASS$1" , "c|0x67$1", "c|0x4b$2"]],
    ["should load a standard save (Europe) (FES Journey)", "playstation-2/europe-fes-journey.ps2", [                      't|["Slot 1","Slot 7"]' , "s|2", "c|0x9f$1", "c|0xcf$2", "i|PASS$1" , "w|QASS$1" , "c|0xa0$1", "c|0xd0$2"]],
    ["should load a standard save (Europe) (FES Answer)" , "playstation-2/europe-fes-answer.ps2" , [                      't|["Slot 6"]'          , "s|1", "c|0xf6$1", "c|0x2c$2", "i|07$2"   , "w|08$2"   , "c|0x14$1", "c|0x4a$2"]],
    ["should load a standard save (USA)"                 , "playstation-2/usa.ps2"               , [                      't|["Slot 3","Slot 16"]', "s|2", "c|0x8f$1", "c|0xe4$2", "i|PASS$1" , "w|QASS$1" , "c|0x90$1", "c|0xe5$2"]],
    ["should load a standard save (USA) (FES Journey)"   , "playstation-2/usa-fes-journey.ps2"   , [                      't|["Slot 4"]'          , "s|1", "c|0xa9$1", "c|0x09$2", "i|PASS$1" , "w|QASS$1" , "c|0xaa$1", "c|0x0a$2"]],
    ["should load a standard save (USA) (FES Answer)"    , "playstation-2/usa-fes-answer.ps2"    , [                      't|["Slot 2"]'          , "s|1", "c|0xfb$1", "c|0x67$2", "i|14$2"   , "w|15$2"   , "c|0x19$1", "c|0x85$2"]],
    ["should load a standard save (Japan)"               , "playstation-2/japan.ps2"             , [                      't|["Slot 7"]'          , "s|1", "c|0x14$1", "c|0x6e$2", "i|ＰＡＳ$1", "w|ＱＡＳ$1", "c|0x15$1", "c|0x6f$2"]],
    ["should load a standard save (Japan) (FES Journey)" , "playstation-2/japan-fes-journey.ps2" , [                      't|["Slot 11"]'         , "s|1", "c|0x92$1", "c|0x03$2", "i|ＰＡＳ$1", "w|ＱＡＳ$1", "c|0x93$1", "c|0x04$2"]],
    ["should load a standard save (Japan) (FES Answer)"  , "playstation-2/japan-fes-answer.ps2"  , [                      't|["Slot 9","Slot 11"]', "s|1", "c|0x6c$1", "c|0xe3$2", "i|28$2"   , "w|29$2"   , "c|0x8a$1", "c|0x01$2"]],
    ["should load a standard save (Korea)"               , "playstation-2/korea.ps2"             , [                      't|["Slot 15"]'         , "s|1", "c|0x1d$1", "c|0xa0$2", "i|PAS$1"  , "w|QAS$1"  , "c|0x1e$1", "c|0xa1$2"]],
    ["should load a standard save (Korea) (FES Journey)" , "playstation-2/korea-fes-journey.ps2" , [                      't|["Slot 4"]'          , "s|1", "c|0x2d$1", "c|0xf5$2", "i|PAS$1"  , "w|QAS$1"  , "c|0x2e$1", "c|0xf6$2"]],
    ["should load a standard save (Korea) (FES Answer)"  , "playstation-2/korea-fes-answer.ps2"  , [                      't|["Slot 10"]'         , "s|1", "c|0x23$1", "c|0xf5$2", "i|17$2"   , "w|18$2"   , "c|0x41$1", "c|0x13$2"]],
    ["should load a PSV save (Europe)"                   , "playstation-2/europe.psv"            , [                      't|["Slot 14"]'         , "s|1", "c|0x66$1", "c|0x4a$2", "i|PASS$1" , "w|QASS$1" , "c|0x67$1", "c|0x4b$2"]],
    ["should load a PSV save (Europe) (FES Journey)"     , "playstation-2/europe-fes-journey.psv", [                      't|["Slot 7"]'          , "s|1", "c|0x9f$1", "c|0xcf$2", "i|PASS$1" , "w|QASS$1" , "c|0xa0$1", "c|0xd0$2"]],
    ["should load a PSV save (Europe) (FES Answer)"      , "playstation-2/europe-fes-answer.psv" , [                      't|["Slot 6"]'          , "s|1", "c|0xf6$1", "c|0x2c$2", "i|07$2"   , "w|08$2"   , "c|0x14$1", "c|0x4a$2"]],
    ["should load a PSV save (USA)"                      , "playstation-2/usa.psv"               , [                      't|["Slot 16"]'         , "s|1", "c|0x8f$1", "c|0xe4$2", "i|PASS$1" , "w|QASS$1" , "c|0x90$1", "c|0xe5$2"]],
    ["should load a PSV save (USA) (FES Journey)"        , "playstation-2/usa-fes-journey.psv"   , [                      't|["Slot 4"]'          , "s|1", "c|0xa9$1", "c|0x09$2", "i|PASS$1" , "w|QASS$1" , "c|0xaa$1", "c|0x0a$2"]],
    ["should load a PSV save (USA) (FES Answer)"         , "playstation-2/usa-fes-answer.psv"    , [                      't|["Slot 2"]'          , "s|1", "c|0xfb$1", "c|0x67$2", "i|14$2"   , "w|15$2"   , "c|0x19$1", "c|0x85$2"]],
    ["should load a PSV save (Japan)"                    , "playstation-2/japan.psv"             , [                      't|["Slot 7"]'          , "s|1", "c|0x14$1", "c|0x6e$2", "i|ＰＡＳ$1", "w|ＱＡＳ$1", "c|0x15$1", "c|0x6f$2"]],
    ["should load a PSV save (Japan) (FES Journey)"      , "playstation-2/japan-fes-journey.psv" , [                      't|["Slot 11"]'         , "s|1", "c|0x92$1", "c|0x03$2", "i|ＰＡＳ$1", "w|ＱＡＳ$1", "c|0x93$1", "c|0x04$2"]],
    ["should load a PSV save (Japan) (FES Answer)"       , "playstation-2/japan-fes-answer.psv"  , [                      't|["Slot 9"]'          , "s|1", "c|0x6c$1", "c|0xe3$2", "i|28$2"   , "w|29$2"   , "c|0x8a$1", "c|0x01$2"]],
    ["should load a PSV save (Korea)"                    , "playstation-2/korea.psv"             , [                      't|["Slot 15"]'         , "s|1", "c|0x1d$1", "c|0xa0$2", "i|PAS$1"  , "w|QAS$1"  , "c|0x1e$1", "c|0xa1$2"]],
    ["should load a PSV save (Korea) (FES Journey)"      , "playstation-2/korea-fes-journey.psv" , [                      't|["Slot 4"]'          , "s|1", "c|0x2d$1", "c|0xf5$2", "i|PAS$1"  , "w|QAS$1"  , "c|0x2e$1", "c|0xf6$2"]],
    ["should load a PSV save (Korea) (FES Answer)"       , "playstation-2/korea-fes-answer.psv"  , [                      't|["Slot 10"]'         , "s|1", "c|0x23$1", "c|0xf5$2", "i|17$2"   , "w|18$2"   , "c|0x41$1", "c|0x13$2"]],
    ["should load a PSU save (Europe)"                   , "playstation-2/europe.psu"            , [                      't|["Slot 14"]'         , "s|1", "c|0x66$1", "c|0x4a$2", "i|PASS$1" , "w|QASS$1" , "c|0x67$1", "c|0x4b$2"]],
    ["should load a PSU save (Europe) (FES Journey)"     , "playstation-2/europe-fes-journey.psu", [                      't|["Slot 7"]'          , "s|1", "c|0x9f$1", "c|0xcf$2", "i|PASS$1" , "w|QASS$1" , "c|0xa0$1", "c|0xd0$2"]],
    ["should load a PSU save (Europe) (FES Answer)"      , "playstation-2/europe-fes-answer.psu" , [                      't|["Slot 6"]'          , "s|1", "c|0xf6$1", "c|0x2c$2", "i|07$2"   , "w|08$2"   , "c|0x14$1", "c|0x4a$2"]],
    ["should load a PSU save (USA)"                      , "playstation-2/usa.psu"               , [                      't|["Slot 16"]'         , "s|1", "c|0x8f$1", "c|0xe4$2", "i|PASS$1" , "w|QASS$1" , "c|0x90$1", "c|0xe5$2"]],
    ["should load a PSU save (USA) (FES Journey)"        , "playstation-2/usa-fes-journey.psu"   , [                      't|["Slot 4"]'          , "s|1", "c|0xa9$1", "c|0x09$2", "i|PASS$1" , "w|QASS$1" , "c|0xaa$1", "c|0x0a$2"]],
    ["should load a PSU save (USA) (FES Answer)"         , "playstation-2/usa-fes-answer.psu"    , [                      't|["Slot 2"]'          , "s|1", "c|0xfb$1", "c|0x67$2", "i|14$2"   , "w|15$2"   , "c|0x19$1", "c|0x85$2"]],
    ["should load a PSU save (Japan)"                    , "playstation-2/japan.psu"             , [                      't|["Slot 7"]'          , "s|1", "c|0x14$1", "c|0x6e$2", "i|ＰＡＳ$1", "w|ＱＡＳ$1", "c|0x15$1", "c|0x6f$2"]],
    ["should load a PSU save (Japan) (FES Journey)"      , "playstation-2/japan-fes-journey.psu" , [                      't|["Slot 11"]'         , "s|1", "c|0x92$1", "c|0x03$2", "i|ＰＡＳ$1", "w|ＱＡＳ$1", "c|0x93$1", "c|0x04$2"]],
    ["should load a PSU save (Japan) (FES Answer)"       , "playstation-2/japan-fes-answer.psu"  , [                      't|["Slot 9"]'          , "s|1", "c|0x6c$1", "c|0xe3$2", "i|28$2"   , "w|29$2"   , "c|0x8a$1", "c|0x01$2"]],
    ["should load a PSU save (Korea)"                    , "playstation-2/korea.psu"             , [                      't|["Slot 15"]'         , "s|1", "c|0x1d$1", "c|0xa0$2", "i|PAS$1"  , "w|QAS$1"  , "c|0x1e$1", "c|0xa1$2"]],
    ["should load a PSU save (Korea) (FES Journey)"      , "playstation-2/korea-fes-journey.psu" , [                      't|["Slot 4"]'          , "s|1", "c|0x2d$1", "c|0xf5$2", "i|PAS$1"  , "w|QAS$1"  , "c|0x2e$1", "c|0xf6$2"]],
    ["should load a PSU save (Korea) (FES Answer)"       , "playstation-2/korea-fes-answer.psu"  , [                      't|["Slot 10"]'         , "s|1", "c|0x23$1", "c|0xf5$2", "i|17$2"   , "w|18$2"   , "c|0x41$1", "c|0x13$2"]],
   ];

  tests.forEach(([title, saveFilePath, args]) => {
    test(title, async () => {
      await snippet(`${game}/${saveFilePath}`, args);
    });
  });
});
