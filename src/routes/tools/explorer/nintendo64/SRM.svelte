<script lang="ts">
  import FileSaver from "file-saver";
  import { onDestroy, onMount } from "svelte";

  import Directory from "$lib/components/Explorer/Directory.svelte";
  import {
    dataView as dataViewStore,
    fileName as fileNameStore,
    isFileVisualizerOpen,
  } from "$lib/stores";
  import { onSave } from "$lib/stores/explorer";
  import SRM, { type Format } from "$lib/utils/common/nintendo64/srm";

  export let fileName = "";
  export let dataView: DataView;

  interface File {
    type: "file";
    name: Format;
  }

  const srm = new SRM(dataView);

  let currentFile: File;

  function handleFileClick(entry: File): void {
    currentFile = entry;

    $dataViewStore = new DataView(srm.root[entry.name].buffer);
    $fileNameStore = fileName.replace('.srm', `.${entry.name}`);
    $isFileVisualizerOpen = true;
  }

  isFileVisualizerOpen.subscribe((isOpen) => {
    if (!isOpen && $fileNameStore) {
      srm.writeFile(currentFile.name, new Uint8Array($dataViewStore.buffer));

      $dataViewStore = new DataView(new ArrayBuffer(0));
    }
  });

  onMount(() => {
    $onSave = () => {
      const buffer = srm.repack() as ArrayBuffer;

      const blob = new Blob([buffer], {
        type: "application/octet-stream",
      });

      FileSaver.saveAs(blob, fileName);
    };
  });

  onDestroy(() => {
    srm.destroy();
  });
</script>

<div class="gtc-gcm">
  <Directory
    content={Object.keys(srm.root).map((format) => ({
      type: "file",
      name: format,
    }))}
    expanded
    onFileClick={handleFileClick}
  >
    {fileName}
  </Directory>
</div>

<style lang="postcss">
  .gtc-gcm {
    @apply w-1/2 overflow-auto rounded bg-primary-700 p-2;
  }
</style>
