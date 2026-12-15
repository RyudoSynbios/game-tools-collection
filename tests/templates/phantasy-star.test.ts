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
  defaultTests(game, ["master-system"]);

  // prettier-ignore
  const tests: Test[] = [
    // Master System
    ["should load an empty save"                        , "master-system/empty.ssm"         , ["r|europe"]],
    ["should load a standard save (Europe, USA)"        , "master-system/europeusa.ssm"     , ["r|europe", 't|["Slot 2","Slot 5"]', "s|5", "i|PASS"]],
    ["should load a standard save (Europe, USA) (Rev A)", "master-system/europeusa-reva.ssm", ["r|usa"   , 't|["Slot 3","Slot 4"]', "s|3", "i|PASS"]],
    ["should load a standard save (Japan)"              , "master-system/japan.ssm"         , ["r|japan" , 't|["Slot 4"]'         , "s|4", "i|ゴウカク"]],
    ["should load a standard save (Brazil)"             , "master-system/brazil.ssm"        , ["r|brazil", 't|["Slot 2","Slot 4"]', "s|2", "i|PASS"]],
  ];

  tests.forEach(([title, saveFilePath, args]) => {
    test(title, async () => {
      await snippet(`${game}/${saveFilePath}`, args);
    });
  });
});
