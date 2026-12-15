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
    ["should load an empty save"                        , "master-system/empty.ssm"          , []],
    ["should load a standard save (Europe, USA, Brazil)", "master-system/europeusabrazil.ssm", ['t|["Slot 2","Slot 3"]', "s|2", "i|PASS"]],
  ];

  tests.forEach(([title, saveFilePath, args]) => {
    test(title, async () => {
      await snippet(`${game}/${saveFilePath}`, args);
    });
  });
});
