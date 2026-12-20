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
  defaultTests(game, ["gamecube", "wii", "playstation-2"]);

  test("should not load a deleted standard PS2 save", async () => {
    await saveShouldBeRejected(`${game}/playstation-2/deleted.ps2`);
  });

  // prettier-ignore
  const tests: Test[] = [
    // GameCube
    // ["should load a standard GC save (Europe)"        , "gamecube/europe.gci"           , [            't|["Slot 1","Slot 2"]', "s|1", "c|0x0000c464ffff3110", "i|PASS", "w|QASS", "c|0x0000c465ffff310f"]],
    // ["should load a standard GC save (USA)"           , "gamecube/usa.gci"              , [            't|["Slot 2","Slot 3"]', "s|3", "c|0x00005e61ffff9713", "i|PASS", "w|QASS", "c|0x00005e62ffff9712"]],
    // ["should load a standard GC save (Japan)"         , "gamecube/japan.gci"            , [            't|["Slot 1","Slot 3"]', "s|3", "c|0x00006047ffff952d", "i|PASS", "w|QASS", "c|0x00006048ffff952c"]],
    // ["should load a standard GC save (Germany)"       , "gamecube/germany.gci"          , [            't|["Slot 1","Slot 3"]', "s|3", "c|0x00006047ffff952d", "i|PASS", "w|QASS", "c|0x00006048ffff952c"]],
    // Wii
    // ["should load a standard Wii save (Europe)"        , "wii/europe/zeldaTp.dat"       , ["r|europe", 't|["Slot 1","Slot 3"]', "s|1", "c|0x0000b0d6ffff449e", "i|PASS", "w|QASS", "c|0x0000b0d7ffff449d"]],
    // ["should load a standard Wii save (USA)"           , "wii/usa/zeldaTp.dat"          , ["r|usa"   , 't|["Slot 2","Slot 3"]', "s|3", "c|0x00005c43ffff9931", "i|PASS", "w|QASS", "c|0x00005c44ffff9930"]],
    // ["should load a standard Wii save (Japan)"         , "wii/japan/zeldaTp.dat"        , ["r|japan" , 't|["Slot 1","Slot 2"]', "s|1", "c|0x0000beadffff36c7", "i|PASS", "w|QASS", "c|0x0000beaeffff36c6"]],
    // ["should load a standard Wii save (Germany)"       , "wii/japan/zeldaTp.dat"        , ["r|japan" , 't|["Slot 1","Slot 2"]', "s|1", "c|0x0000beadffff36c7", "i|PASS", "w|QASS", "c|0x0000beaeffff36c6"]],
    // PlayStation 2
    // ["should load a filled standard PS2 save (Europe)", "playstation-2/filled.ps2", ["r|europe", 't|["Slot 5","Slot 6","Options"]', "s|6$1", "i|PASS"]],
    // ["should load a filled standard PS2 save (Korea)" , "playstation-2/filled.ps2", ["r|korea" , 't|["Slot 1","Slot 6","Options"]', "s|6$1", "i|PASS"]],
    // ["should load a standard PS2 save (Europe)"       , "playstation-2/europe.ps2", [            't|["Slot 1","Slot 3","Options"]', "s|3$1", "i|PASS"]],
    // ["should load a standard PS2 save (USA)"          , "playstation-2/usa.ps2"   , [            't|["Slot 5","Slot 7","Options"]', "s|5$1", "i|PASS"]],
    // ["should load a standard PS2 save (Japan)"        , "playstation-2/japan.ps2" , [            't|["Slot 5","Slot 7","Options"]', "s|5$1", "i|PASS"]],
    // ["should load a standard PS2 save (Korea)"        , "playstation-2/korea.ps2" , [            't|["Slot 2","Slot 8","Options"]', "s|2$1", "i|PASS"]],
    // ["should load a standard PS2 save (Asia)"         , "playstation-2/asia.ps2"  , [            't|["Slot 2","Slot 8","Options"]', "s|2$1", "i|PASS"]],
    // ["should load a PSV save (Europe)"                , "playstation-2/europe.psv", [            't|["Slot 1","Slot 3","Options"]', "s|3$1", "i|PASS"]],
    // ["should load a PSV save (USA)"                   , "playstation-2/usa.psv"   , [            't|["Slot 5","Slot 7","Options"]', "s|5$1", "i|PASS"]],
    // ["should load a PSV save (Japan)"                 , "playstation-2/japan.psv" , [            't|["Slot 5","Slot 7","Options"]', "s|5$1", "i|PASS"]],
    // ["should load a PSV save (Korea)"                 , "playstation-2/korea.psv" , [            't|["Slot 2","Slot 8","Options"]', "s|2$1", "i|PASS"]],
    // ["should load a PSV save (Asia) "                 , "playstation-2/asia.psv"  , [            't|["Slot 2","Slot 8","Options"]', "s|2$1", "i|PASS"]],
    // ["should load a PSU save (Europe)"                , "playstation-2/europe.psu", [            't|["Slot 1","Slot 3","Options"]', "s|3$1", "i|PASS"]],
    // ["should load a PSU save (USA)"                   , "playstation-2/usa.psu"   , [            't|["Slot 5","Slot 7","Options"]', "s|5$1", "i|PASS"]],
    // ["should load a PSU save (Japan)"                 , "playstation-2/japan.psu" , [            't|["Slot 5","Slot 7","Options"]', "s|5$1", "i|PASS"]],
    // ["should load a PSU save (Korea)"                 , "playstation-2/korea.psu" , [            't|["Slot 2","Slot 8","Options"]', "s|2$1", "i|PASS"]],
    // ["should load a PSU save (Asia) "                 , "playstation-2/asia.psu"  , [            't|["Slot 2","Slot 8","Options"]', "s|2$1", "i|PASS"]],
  ];

  tests.forEach(([title, saveFilePath, args]) => {
    test(title, async () => {
      await snippet(`${game}/${saveFilePath}`, args);
    });
  });
});
