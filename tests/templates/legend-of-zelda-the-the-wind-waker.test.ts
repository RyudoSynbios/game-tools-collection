import test from "@playwright/test";

import {
  defaultTests,
  ejectFile,
  extractGameName,
  initPage,
  snippet,
  type Test,
} from "../";

const game = extractGameName(import.meta.url);

test.beforeAll(async ({ browser }) => initPage(browser, `${game}/save-editor`));

test.beforeEach(async () => ejectFile());

test.describe(game, () => {
  defaultTests(game, ["gamecube", "wiiu"]);

  // prettier-ignore
  const tests: Test[] = [
    // GameCube
    ["should load an empty standard GC save"                , "gamecube/empty.gci"            , [            't|[]']],
    ["should load a deleted standard GC save"               , "gamecube/deleted.gci"          , [            't|[]']],
    ["should load a deleted standard GC save (Slot 1)"      , "gamecube/deleted-slot1.gci"    , [            't|["Slot 1"]'         , "s|1"                  , "c|0x0000442fffffb469$2", "i|PASS", "w|QASS"                      , "c|0x00004430ffffb468$2"]],
    ["should load a standard GC save (Europe)"              , "gamecube/europe.gci"           , [            't|["Slot 1","Slot 2"]', "s|1"                  , "c|0x0000442fffffb469$2", "i|PASS", "w|QASS"                      , "c|0x00004430ffffb468$2"]],
    ["should load a standard GC save (USA, Canada)"         , "gamecube/usacanada.gci"        , [            't|["Slot 2","Slot 3"]', "s|3"                  , "c|0x00004454ffffb444$2", "i|PASS", "w|QASS"                      , "c|0x00004455ffffb443$2"]],
    ["should load a standard GC save (Japan)"               , "gamecube/japan.gci"            , [            't|["Slot 1","Slot 3"]', "s|3"                  , "c|0x000048cbffffafcd$2", "i|PASS", "w|QASS"                      , "c|0x000048ccffffafcc$2"]],
    ["should load a standard GC save (Korea)"               , "gamecube/korea.gci"            , [            't|["Slot 1","Slot 3"]', "s|1"                  , "c|0x0000447cffffb41c$2", "i|PASS", "w|QASS"                      , "c|0x0000447dffffb41b$2"]],
    // Wii U
    ["should load an empty standard Wii U save"             , "wiiu/empty/cking.sav"          , ["r|europe", 't|[]']],
    ["should load a deleted standard Wii U save"            , "wiiu/deleted/cking.sav"        , ["r|europe", 't|[]']],
    // ["should load a deleted standard Wii U save (Slot 1)"   , "wiiu/deleted-slot1/cking.sav"  , ["r|europe", 't|["Slot 1"]'         , "s|1", "c|0xaf622a18$1", "c|0x0000442fffffb469$2", "i|PASS$1", "w|QASS$1", "i|0$2", "w|1$2", "c|0x00004430ffffb468$2", "c|0xaf622a18$1"]],
    // ["should load a standard Wii U save (Europe, Australia)", "wiiu/europeaustralia/cking.sav", ["r|europe", 't|["Slot 1","Slot 2"]', "s|1", "c|0xaf622a18$1", "c|0x0000442fffffb469$2", "i|PASS$1", "w|QASS$1", "i|0$2", "w|1$2", "c|0x00004430ffffb468$2", "c|0xaf622a18$1"]],
    // ["should load a standard Wii U save (USA)"              , "wiiu/usa/cking.sav"            , ["r|usa",    't|["Slot 2","Slot 3"]', "s|3", "c|0xaf622a18$1", "c|0x00004454ffffb444$2", "i|PASS$1", "w|QASS$1", "i|0$2", "w|1$2", "c|0x00004455ffffb443$2", "c|0xaf622a18$1"]],
    // ["should load a standard Wii U save (Japan)"            , "wiiu/japan/cking.sav"          , ["r|japan",  't|["Slot 1","Slot 3"]', "s|3", "c|0xaf622a18$1", "c|0x000048cbffffafcd$2", "i|PASS$1", "w|QASS$1", "i|0$2", "w|1$2", "c|0x000048ccffffafcc$2", "c|0xaf622a18$1"]],
  ];

  tests.forEach(([title, saveFilePath, args]) => {
    test(title, async () => {
      await snippet(`${game}/${saveFilePath}`, args);
    });
  });
});
