(function () {
  const data = window.FRAMEWORK_DATA || {};
  const pageKey = document.body?.dataset?.modulePage;
  if (!pageKey) return;

  const summary = data.summary || {};
  const pageData = (data.pages && data.pages[pageKey]) || {};

  const lookup = {
    formalDataCards: pageData.formalDataCards ?? summary.formalDataCards ?? "",
    storyDirs: pageData.storyDirs ?? "",
    methodDirs: pageData.methodDirs ?? "",
    visualizationDirs: pageData.visualizationDirs ?? "",
    templateFiles: pageData.templateFiles ?? "",
    writingDirs: pageData.writingDirs ?? "",
    standardsDirs: pageData.standardsDirs ?? "",
    keptJournals: pageData.keptJournals ?? "",
    scoutingDirs: pageData.scoutingDirs ?? "",
    externalSkillRepoFiles: pageData.externalSkillRepoFiles ?? "",
    socialPlatformFiles: pageData.socialPlatformFiles ?? "",
    a1ManifestCount: pageData.a1ManifestCount ?? summary.a1ManifestCount ?? "",
    a1HtmlCount: pageData.a1HtmlCount ?? summary.a1HtmlCount ?? "",
    a1PdfCount: pageData.a1PdfCount ?? summary.a1PdfCount ?? "",
    goldRefined: pageData.goldRefined ?? summary.goldRefined ?? "",
    remainingPackets: pageData.remainingPackets ?? summary.remainingPackets ?? "",
    inventoryRange: summary.inventoryRange ?? "",
    inventoryFiles: summary.inventoryFiles ?? "",
    modulesWithSubpages: summary.modulesWithSubpages ?? "",
  };

  document.querySelectorAll("[data-stat]").forEach((node) => {
    const key = node.getAttribute("data-stat");
    if (key && Object.prototype.hasOwnProperty.call(lookup, key)) {
      node.textContent = String(lookup[key]);
    }
  });
})();
